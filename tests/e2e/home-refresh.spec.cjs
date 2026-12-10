const { test, expect } = require('@playwright/test');

const CONFIG_URL = '**/assets/data/home-content.json';
const TINY_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4//8/AAX+Av4N70a4AAAAAElFTkSuQmCC',
  'base64'
);

test.describe('SDC full-screen campaign and page experience', () => {
  test('renders the six owner-managed campaigns, branded fallback, metrics, portfolio and preserved chat', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/');
    await expect(page.locator('.sdc-topline')).toBeVisible();
    await expect(page.locator('.sdc-topline-message')).toContainText('SOFTWARE & MOBILE');
    await expect(page.locator('.sdc-topline-control')).toHaveCount(0);
    await expect(page.locator('.sdc-topline button')).toHaveCount(0);

    const hero = page.locator('.sdc-campaign-hero');
    await expect(hero).toBeVisible();
    await expect(page.locator('.sdc-disciplines-section, #service-atlas')).toHaveCount(0);
    await expect(hero.locator('#sdc-campaign-heading')).toContainText('Technology that moves your business forward');
    await expect(hero.locator('.sdc-campaign-fallback')).toBeVisible();
    await expect(hero.locator('.sdc-mesh-wrap, #sdc-mesh-canvas')).toHaveCount(0);
    await expect(page.locator('.sdc-metrics-band .sdc-metric')).toHaveCount(4);
    await expect(page.locator('.sdc-metrics-band')).toContainText('5');
    await expect(page.locator('.sdc-metric:nth-child(2) span')).toHaveText('CONNECTED DISCIPLINES');
    await expect(hero.locator('.sdc-campaign-dot')).toHaveCount(6);
    await expect(hero.getByRole('button')).toHaveCount(6);
    await expect(hero.getByRole('button', { name: /next slide|previous slide|pause|play/i })).toHaveCount(0);
    await expect(hero.locator('#sdc-campaign-primary')).toHaveAttribute('href', 'services/software-engineering.html');
    await expect(page.locator('#sh-portfolio-grid .sh-project-card')).toHaveCount(5);
    await expect(page.locator('#sh-portfolio-grid')).toContainText('STRIDETO');
    await expect(page.locator('#sh-portfolio-grid')).toContainText('SiteIntel Pulse');
    await expect(page.getByRole('button', { name: /Ask SDC/ })).toBeVisible();

    const size = await hero.evaluate(el => Math.round(el.getBoundingClientRect().height));
    expect(size).toBeGreaterThanOrEqual(990);
    const countersFollowHero = await hero.evaluate(el => el.nextElementSibling?.matches('.sdc-metrics-band') === true);
    expect(countersFollowHero, 'the counter strip must be the first section after the hero').toBe(true);
    const heroMetricsGap = await hero.evaluate(el => {
      const next = el.nextElementSibling;
      return next ? Math.round(next.getBoundingClientRect().top - el.getBoundingClientRect().bottom) : 999;
    });
    expect(heroMetricsGap, 'metrics band should touch the hero without a gap').toBe(0);
    const pageText = await page.locator('body').innerText();
    expect(pageText).not.toContain('\\n\\n');
    expect(pageText).not.toMatch(/demo text|placeholder campaign|sample headline/i);
  });

  test('homepage campaign and counter styles render correctly at desktop and mobile widths', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const desktop = await page.evaluate(() => {
      const hero = document.querySelector('.sdc-campaign-hero');
      const metrics = document.querySelector('.sdc-metrics-band');
      const grid = document.querySelector('.sdc-metrics-grid');
      const brandArt = document.querySelector('.sdc-campaign-brand-art');
      const brandImage = brandArt?.querySelector('img');
      return {
        heroHeight: Math.round(hero.getBoundingClientRect().height),
        viewportHeight: window.innerHeight,
        heroDisplay: getComputedStyle(hero).display,
        heroBackground: getComputedStyle(hero).backgroundColor,
        metricsBackground: getComputedStyle(metrics).backgroundColor,
        gridDisplay: getComputedStyle(grid).display,
        gridColumns: getComputedStyle(grid).gridTemplateColumns.split(' ').length,
        brandArtWidth: brandArt.getBoundingClientRect().width,
        brandImageWidth: brandImage.getBoundingClientRect().width
      };
    });

    expect(desktop.heroHeight).toBeGreaterThanOrEqual(desktop.viewportHeight - 2);
    expect(desktop.heroDisplay).toBe('grid');
    expect(desktop.heroBackground).toBe('rgb(17, 17, 22)');
    expect(desktop.metricsBackground).toBe('rgb(13, 14, 17)');
    expect(desktop.gridDisplay).toBe('grid');
    expect(desktop.gridColumns).toBe(4);
    expect(desktop.brandArtWidth).toBeGreaterThan(0);
    expect(desktop.brandArtWidth).toBeLessThanOrEqual(280);
    expect(desktop.brandImageWidth).toBeLessThanOrEqual(140);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    const mobile = await page.evaluate(() => {
      const hero = document.querySelector('.sdc-campaign-hero');
      const grid = document.querySelector('.sdc-metrics-grid');
      const brandArt = document.querySelector('.sdc-campaign-brand-art');
      const brandImage = brandArt?.querySelector('img');
      return {
        heroHeight: Math.round(hero.getBoundingClientRect().height),
        viewportHeight: window.innerHeight,
        gridColumns: getComputedStyle(grid).gridTemplateColumns.split(' ').length,
        brandArtWidth: brandArt.getBoundingClientRect().width,
        brandImageWidth: brandImage.getBoundingClientRect().width
      };
    });

    expect(mobile.heroHeight).toBeGreaterThanOrEqual(mobile.viewportHeight - 2);
    expect(mobile.gridColumns).toBe(2);
    expect(mobile.brandArtWidth).toBeGreaterThan(0);
    expect(mobile.brandArtWidth).toBeLessThanOrEqual(146);
    expect(mobile.brandImageWidth).toBeLessThanOrEqual(62);
  });

  test('directional decoration is removed from public copy while FAQ content stays untouched', async ({ page }) => {
    await page.goto('/');
    const faq = page.locator('.faq-list').first();
    await faq.evaluate(el => {
      const probe = document.createElement('span');
      probe.dataset.faqArrowProbe = 'true';
      probe.textContent = 'FAQ arrow ↗';
      el.appendChild(probe);
    });
    await expect(faq.locator('[data-faq-arrow-probe]')).toHaveText('FAQ arrow ↗');

    for (const route of ['/', '/services/website-development.html', '/work/strideto.html', '/products/strideto.html', '/automation.html', '/contact.html']) {
      await page.goto(route);
      const outsideFaq = await page.evaluate(() => {
        const copy = document.body.cloneNode(true);
        copy.querySelectorAll('.faq-list, .faq-section, [data-faq-section]').forEach(node => node.remove());
        return copy.textContent || '';
      });
      expect(outsideFaq, 'decorative arrows should not appear outside FAQs on ' + route).not.toMatch(/[↗↘↑→←↓]/u);
    }
  });

  test('homepage about, service cards, capabilities ribbon and scroll portfolio render as designed', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/');

    const about = page.locator('.sh-about-section');
    const services = page.locator('.sh-home-services');
    const ribbon = page.locator('.sh-capability-ribbon');
    const portfolio = page.locator('#sh-portfolio-grid');

    await expect(about).toBeVisible();
    await expect(about.locator('.sh-about-photo')).toHaveCount(4);
    await expect(about).toContainText('Representative stock photography from Pexels');
    await expect(services).toBeVisible();
    expect(await about.evaluate(el => el.compareDocumentPosition(services) & Node.DOCUMENT_POSITION_FOLLOWING)).toBeTruthy();

    const serviceCards = services.locator('.sh-service-card');
    await expect(serviceCards).toHaveCount(6);
    for (let i = 0; i < 6; i += 1) {
      await expect(serviceCards.nth(i).locator('.sh-service-card-image')).toHaveCSS('background-size', 'cover');
      await expect.poll(() => serviceCards.nth(i).locator('.sh-service-card-image').evaluate(el => getComputedStyle(el).backgroundImage)).not.toBe('none');
      await expect(serviceCards.nth(i).locator('h3')).toBeVisible();
    }

    const firstDescription = serviceCards.first().locator('p');
    expect(Number.parseFloat(await firstDescription.evaluate(el => getComputedStyle(el).opacity))).toBe(0);
    await serviceCards.first().hover();
    await expect.poll(() => firstDescription.evaluate(el => getComputedStyle(el).opacity)).toBe('1');

    await expect(ribbon).toBeVisible();
    const ribbonHeight = Math.round((await ribbon.boundingBox()).height);
    expect(ribbonHeight).toBe(140);

    await expect(portfolio.locator('[data-project-slide]')).toHaveCount(5);
    await expect(portfolio.locator('[data-project-slide="strideto"]')).toContainText('STRIDETO');
    await expect(portfolio.locator('[data-project-slide="regexlab"]')).toContainText('RegexLab');
    await expect(portfolio.locator('[data-project-slide="jotjson"]')).toContainText('JotJSON');
    await expect(portfolio.locator('[data-project-slide="siteintel-pulse"]')).toContainText('SiteIntel Pulse');
    await expect(portfolio.locator('[data-project-slide="free-ai-mixer"]')).toContainText('Free AI Mixer');

    const firstPanel = portfolio.locator('[data-project-slide="strideto"] .sh-project-panel');
    const panelBox = await firstPanel.boundingBox();
    expect(panelBox.width / 1440).toBeGreaterThanOrEqual(0.79);
    expect(panelBox.width / 1440).toBeLessThanOrEqual(0.81);
    expect(panelBox.height / 1000).toBeGreaterThanOrEqual(0.79);
    expect(panelBox.height / 1000).toBeLessThanOrEqual(0.81);

    const viewer = page.locator('.sh-portfolio-viewer');
    expect(Math.round((await viewer.boundingBox()).height)).toBe(1000);
    await viewer.scrollIntoViewIfNeeded();
    const pageScrollBefore = await page.evaluate(() => window.scrollY);
    await page.locator('#sh-project-progress button[data-project-target="regexlab"]').click();
    await expect(portfolio.locator('[data-project-slide="regexlab"]')).toHaveClass(/is-active/);
    await expect(page.locator('#sh-project-progress button[data-project-target="regexlab"]')).toHaveAttribute('aria-current', 'true');
    await expect.poll(() => portfolio.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
    expect(await page.evaluate(() => window.scrollY)).toBe(pageScrollBefore);
    await expect(page.locator('#sh-project-progress button')).toHaveCount(5);
    await expect(portfolio.locator('[data-project-slide="jotjson"] .sh-project-tech')).toContainText('CodeMirror');
    await expect(portfolio.locator('[data-project-slide="siteintel-pulse"] .sh-project-tech')).toContainText('SQLite');
    await expect(portfolio.locator('[data-project-slide="strideto"] .sh-project-tech')).toHaveCount(0);
  });

  test('mobile service cards reveal their copy without hover and portfolio panels fit the screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const services = page.locator('.sh-home-services');
    const cards = services.locator('.sh-service-card');
    await expect(cards).toHaveCount(6);
    await expect(cards.first().locator('p')).toBeVisible();
    expect(Number.parseFloat(await cards.first().locator('p').evaluate(el => getComputedStyle(el).opacity))).toBe(1);

    const ribbon = page.locator('.sh-capability-ribbon');
    expect(Math.round((await ribbon.boundingBox()).height)).toBe(110);

    const stage = page.locator('#sh-portfolio-grid [data-project-slide="strideto"]');
    await expect(stage).toBeVisible();
    const panel = await stage.locator('.sh-project-panel').boundingBox();
    expect(panel.width).toBeLessThanOrEqual(390 * .94);
    expect(panel.width).toBeGreaterThan(320);
    await expect(page.locator('#sh-project-progress button')).toHaveCount(5);
  });

  test('tablet navigation collapses cleanly and opens with the menu toggle', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    const toggle = page.locator('.menu-toggle');
    const navigation = page.locator('.primary-nav');
    await expect(toggle).toBeVisible();
    await expect(navigation).toBeHidden();
    await toggle.click();
    await expect(navigation).toBeVisible();
    await expect(navigation.locator('a[href="index.html"]')).toHaveCount(1);
    await expect(navigation.locator('a[href="services.html"]')).toHaveCount(1);
    await expect(navigation.locator('a[href="contact.html"]')).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth
    }));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 1);
  });

  test('capability ribbon flower separators enlarge and rotate only on hover', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.addStyleTag({ content: '.sh-capability-ribbon-track{animation-play-state:paused!important;transform:none!important}' });
    const flower = page.locator('.sh-capability-ribbon-group').first().locator('i').first();
    await flower.hover({ force: true });
    await expect.poll(() => flower.evaluate(el => getComputedStyle(el).fontSize)).toBe('21px');
    await expect.poll(() => flower.evaluate(el => getComputedStyle(el).animationName)).toBe('sh-flower-spin');
  });

  test('campaign dots switch content and CTA destinations without arrow or playback controls', async ({ page }) => {
    await page.goto('/');
    const dots = page.locator('.sdc-campaign-dot');
    await expect(dots).toHaveCount(6);
    await dots.nth(1).click();
    await expect(page.locator('#sdc-campaign-heading')).toHaveText('Make intelligent systems useful.');
    await expect(page.locator('#sdc-campaign-primary')).toHaveAttribute('href', 'services/ai-automation.html');
    await expect(page.locator('.sdc-campaign-dot').nth(1)).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('.sdc-campaign-hero button')).toHaveCount(6);
  });

  test('shows campaign image first and fades the video in only when it can play', async ({ page }) => {
    await page.addInitScript(() => {
      HTMLMediaElement.prototype.load = function () {};
      HTMLMediaElement.prototype.play = function () { return Promise.resolve(); };
      HTMLMediaElement.prototype.pause = function () {};
    });
    const config = {
      schemaVersion: 2,
      campaignSettings: { autoplayMs: 8500, showPagination: true },
      campaigns: [{
        id: 'test-campaign',
        enabled: true,
        eyebrow: 'SOFTWARE & MOBILE',
        heading: 'A real campaign headline',
        subheading: 'Supporting campaign subheading',
        description: 'Campaign text configured by the site owner.',
        primaryCta: { label: 'Explore services', href: 'services.html' },
        secondaryCta: { label: 'Contact SDC', href: 'contact.html' },
        media: {
          imageUrl: 'https://media.example.test/campaign-poster.png',
          videoUrl: 'https://media.example.test/campaign-video.mp4',
          alt: 'Approved campaign poster'
        }
      }],
      portfolio: []
    };
    await page.route(CONFIG_URL, route => route.fulfill({
      status: 200, contentType: 'application/json', body: JSON.stringify(config)
    }));
    await page.route('https://media.example.test/campaign-poster.png', route => route.fulfill({
      status: 200, contentType: 'image/png', body: TINY_PNG
    }));
    await page.route('https://media.example.test/campaign-video.mp4', route => route.abort());
    await page.goto('/');
    const poster = page.locator('#sdc-campaign-image');
    const video = page.locator('#sdc-campaign-video');
    await expect(poster).toHaveAttribute('src', 'https://media.example.test/campaign-poster.png');
    await expect(poster).toHaveClass(/is-ready/);
    await expect(video).toHaveAttribute('src', 'https://media.example.test/campaign-video.mp4');
    await expect(video).not.toHaveClass(/is-ready/);
    await video.evaluate(el => el.dispatchEvent(new Event('canplay')));
    await expect(video).toHaveClass(/is-ready/);
  });

  test('keeps the full-screen campaign stage within the viewport on mobile and desktop', async ({ page }) => {
    for (const [width, height] of [[320, 780], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]]) {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      await expect(page.locator('.sdc-campaign-hero')).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
        hero: Math.round(document.querySelector('.sdc-campaign-hero').getBoundingClientRect().height),
        overflowElements: Array.from(document.querySelectorAll("body *")).map(el => {
          const r = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return { tag: el.tagName, className: typeof el.className === "string" ? el.className.slice(0,100) : "", id: el.id, left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), position: style.position, display: style.display, overflow: style.overflow };
        }).filter(x => x.display !== "none" && (x.right > window.innerWidth + 1 || x.left < -1)).slice(0,12)
      }));
      expect(dimensions.scroll, 'horizontal overflow at ' + width + 'px: ' + JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.viewport + 1);
      expect(dimensions.hero).toBeGreaterThanOrEqual(height - 2);
    }
  });

  test('About quick answers and existing service catalogue remain available', async ({ page }) => {
    await page.goto('/');
    const services = page.locator('#services');
    for (const term of ['Software, Websites & Mobile Apps','AI, LLMs & Automation','Graphic Design & Content','Digital Marketing & Growth','E-commerce & Marketplace Operations','Blockchain & Web3']) {
      await expect(services).toContainText(term);
    }
    await page.goto('/about.html');
    await expect(page.getByRole('heading', { name: /Before we get started/i })).toBeVisible();
    await expect(page.locator('#quick-answers .faq-list details')).toHaveCount(4);
  });
  test('services mega-menu opens with SDC categories and links to real sub-pages', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const item = page.locator('.nav-services-item');
    await item.hover();
    const menu = page.locator('#sdc-services-mega-menu');
    await expect(menu).toBeVisible();
    await expect(menu).toContainText('SOFTWARE & WEB PLATFORMS');
    await expect(menu).toContainText('AI agent development');
    await expect(menu.locator('a[href="/services/website-development.html"]')).toHaveCount(1);
    await expect(menu.locator('a[href="/services/marketplace-virtual-assistant.html"]')).toHaveCount(1);
  });

  test('service directory filters real sub-pages and the detail page has a managed hero', async ({ page }) => {
    await page.goto('/services.html');
    const cards = page.locator('.sdc-service-directory-card');
    await expect(cards).toHaveCount(16);
    await page.getByRole('button', { name: 'AI & Data' }).click();
    await expect(page.locator('.sdc-service-directory-card:visible')).toHaveCount(4);
    await page.goto('/services/website-development.html');
    await expect(page.locator('.sdc-managed-page-hero')).toBeVisible();
    await expect(page.locator('.sdc-managed-page-hero h1')).toContainText('Websites built around your business');
    await expect(page.locator('.sdc-managed-service-panel li')).toHaveCount(8);
    await expect(page.getByRole('button', { name: /Ask SDC/i })).toBeVisible();
  });

  test('case-study detail pages render a banner and their verified technology carousel', async ({ page }) => {
    await page.goto('/work/jotjson.html');
    await expect(page.locator('.sdc-managed-page-hero')).toBeVisible();
    await expect(page.locator('.sdc-managed-page-hero h1')).toContainText('A local-first JSON toolkit');
    await expect(page.locator('.sdc-tech-carousel')).toBeVisible();
    await expect(page.locator('.sdc-tech-carousel h2')).toHaveText('Technologies behind this project');
    await expect(page.locator('.sdc-tech-track').first()).toContainText('React');
    await expect(page.locator('.sdc-responsive-previews')).toHaveCount(0);
    await page.goto('/work/strideto.html');
    await expect(page.locator('.sdc-managed-page-hero')).toBeVisible();
    await expect(page.locator('.sdc-tech-carousel')).toHaveCount(0);
    await page.goto('/work/free-ai-mixer.html');
    await expect(page.locator('.sdc-managed-page-hero')).toBeVisible();
    await expect(page.locator('.sdc-tech-carousel')).toHaveCount(0);
  });

});
