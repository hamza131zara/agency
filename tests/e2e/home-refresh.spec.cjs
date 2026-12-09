const { test, expect } = require('@playwright/test');

const CONFIG_URL = '**/assets/data/home-content.json';
const TINY_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4//8/AAX+Av4N70a4AAAAAElFTkSuQmCC',
  'base64'
);

test.describe('SDC R6 full-screen campaign hero', () => {
  test('renders the six real service campaigns, animated mesh, portfolio and preserved chat', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/');
    await expect(page.locator('.sdc-topline')).toBeVisible();
    await expect(page.locator('.sdc-topline-message')).toContainText('SOFTWARE & MOBILE');
    await expect(page.locator('.sdc-topline-control')).toHaveCount(0);
    await expect(page.locator('.sdc-topline button')).toHaveCount(0);

    const hero = page.locator('.sdc-campaign-hero');
    await expect(hero).toBeVisible();
    await expect(hero.locator('#sdc-campaign-heading')).toContainText('Technology that moves your business forward');
    await expect(hero.locator('#sdc-mesh-canvas')).toBeVisible();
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
    const pageText = await page.locator('body').innerText();
    expect(pageText).not.toContain('\\n\\n');
    expect(pageText).not.toMatch(/demo text|placeholder campaign|sample headline/i);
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
        hero: Math.round(document.querySelector('.sdc-campaign-hero').getBoundingClientRect().height)
      }));
      expect(dimensions.scroll, 'horizontal overflow at ' + width + 'px').toBeLessThanOrEqual(dimensions.viewport + 1);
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
});
