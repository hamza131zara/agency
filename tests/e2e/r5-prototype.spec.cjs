const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test.describe('SDC Concept 02 homepage prototype', () => {
  test('renders the editorial homepage structure and approved brand assets', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/r5-prototype.html');
    await expect(page).toHaveTitle('SDC — Homepage Design Preview');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('main#main')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('We make complex technology feel');
    await expect(page.locator('.r5-brand img').first()).toHaveAttribute('src', '/assets/brand/sdc-logo.webp');
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    for (const name of ['Software & Digital Product Engineering','AI, LLMs & Intelligent Automation','Blockchain & Web3','Graphic Design & Creative Services','Digital Marketing & Growth','E-commerce & Marketplace Operations']) {
      await expect(page.getByRole('link', { name: new RegExp(name) })).toBeVisible();
    }
    await expect(page.locator('[data-work-card]')).toHaveCount(5);
    await expect(page.getByRole('link', { name: 'Explore the product catalogue' })).toHaveAttribute('href', 'products.html');
    await expect(page.locator('body')).not.toContainText('Tegano');
    await expect(page.locator('body')).not.toContainText('A Clarine Tomarson');
    await expect(page.locator('body')).not.toContainText('RepoHealth');
    await expect(page.locator('a[href*="strideto.com"]')).toHaveCount(0);
  });

  test('mobile navigation opens, follows keyboard order and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/r5-prototype.html');
    const toggle = page.locator('.r5-menu-toggle');
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle).toHaveAttribute('aria-label', 'Close navigation');
    await expect(page.locator('#r5-primary-nav')).toBeVisible();
    await expect(page.locator('#r5-primary-nav a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toHaveAttribute('aria-label', 'Open navigation');
    await expect(toggle).toBeFocused();
    await expect(page.locator('#r5-primary-nav')).toBeHidden();
  });

  test('work filters update visible project records and announce the count', async ({ page }) => {
    await page.goto('/r5-prototype.html');
    await page.getByRole('button', { name: 'In development' }).click();
    await expect(page.locator('[data-work-card]:visible')).toHaveCount(2);
    await expect(page.locator('#r5-work-result-count')).toHaveText('Showing 2 of 5 project records.');
    await expect(page.getByRole('button', { name: 'In development' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Existing references' }).click();
    await expect(page.locator('[data-work-card]:visible')).toHaveCount(3);
    await expect(page.locator('#r5-work-result-count')).toHaveText('Showing 3 of 5 project records.');
    await page.getByRole('button', { name: 'All work' }).click();
    await expect(page.locator('[data-work-card]:visible')).toHaveCount(5);
    await expect(page.locator('#r5-work-result-count')).toHaveText('Showing all 5 project records.');
  });

  test('project quick view supports Escape, detail navigation and focus restoration', async ({ page }) => {
    await page.goto('/r5-prototype.html');
    const trigger = page.getByRole('button', { name: 'Quick view: STRIDETO' });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'STRIDETO' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Owner-reported Public Live');
    await expect(dialog).toContainText(/independent current workflow smoke test/i);
    await expect(dialog.getByRole('link', { name: 'Read project notes' })).toHaveAttribute('href', 'work/strideto.html');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('reduced motion retains visible content and disables smooth transitions', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/r5-prototype.html');
    await expect(page.getByRole('heading', { name: /We make complex technology feel clear/i })).toBeVisible();
    const duration = await page.locator('.r5-service-card').first().evaluate(element => getComputedStyle(element).transitionDuration);
    expect(Number.parseFloat(duration)).toBeLessThanOrEqual(0.00001);
  });

  test('prototype has no horizontal overflow at required review widths', async ({ page }) => {
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/r5-prototype.html');
      const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth }));
      expect(dimensions.scrollWidth, 'Horizontal overflow at ' + width + 'px').toBeLessThanOrEqual(dimensions.width);
      const menuToggle = page.locator('.r5-menu-toggle');
      const primaryNav = page.locator('#r5-primary-nav');
      if (width <= 760) {
        await expect(menuToggle).toBeVisible();
        await expect(primaryNav).toBeHidden();
        await menuToggle.click();
        await expect(primaryNav).toBeVisible();
      } else {
        await expect(menuToggle).toBeHidden();
        await expect(primaryNav).toBeVisible();
      }
      await expect(page.getByRole('link', { name: 'Start a conversation' })).toBeVisible();
    }
  });
});

  test('prototype and project quick view pass automated WCAG 2.1 AA checks', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/r5-prototype.html');
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({
      content: '.r5-motion-ready [data-reveal] { opacity: 1 !important; transform: none !important; } *, *::before, *::after { animation: none !important; transition: none !important; }'
    });

    const inspectAccessibility = async label => {
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      const materialViolations = results.violations.filter(item =>
        item.impact === 'critical' || item.impact === 'serious'
      );
      expect(
        materialViolations.map(item => ({
          id: item.id,
          impact: item.impact,
          description: item.help,
          nodes: item.nodes.map(node => ({ target: node.target, summary: node.failureSummary }))
        })),
        'WCAG 2.1 AA violations in ' + label
      ).toEqual([]);
    };

    await inspectAccessibility('homepage');
    await page.getByRole('button', { name: 'Quick view: STRIDETO' }).click();
    await expect(page.getByRole('dialog', { name: 'STRIDETO' })).toBeVisible();
    await inspectAccessibility('project quick-view dialog');
  });
