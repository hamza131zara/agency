const { test, expect } = require('@playwright/test');

const CONFIG_URL = '**/assets/data/home-content.json';

test.describe('SDC R6 homepage refresh', () => {
  test('loads editorial hero, owner-managed slides, top announcement and portfolio cards', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/');
    await expect(page.locator('.sdc-topline')).toBeVisible();
    await expect(page.locator('.sdc-topline-message')).not.toBeEmpty();
    await expect(page.locator('.sdc-home-hero h1')).toContainText('Build digital experiences');
    await expect(page.locator('#sh-carousel-stage [data-home-slide]')).toHaveCount(3);
    await expect(page.locator('#sh-portfolio-grid .sh-project-card')).toHaveCount(5);
    await expect(page.locator('#sh-portfolio-grid')).toContainText('STRIDETO');
    await expect(page.locator('#sh-portfolio-grid')).toContainText('SiteIntel Pulse');
    await expect(page.locator('#sh-carousel-count')).toHaveText('01 / 03');
    await expect(page.getByRole('button', { name: 'Next slide' })).toBeVisible();
    await page.getByRole('button', { name: 'Next slide' }).click();
    await expect(page.locator('#sh-carousel-count')).toHaveText('02 / 03');
    await expect(page.locator('#sh-carousel-stage [data-home-slide].is-active h2')).toHaveText('AI that fits real workflows');
    await expect(page.getByRole('button', { name: /Ask SDC/ })).toBeVisible();
  });

  test('public services are clearly listed and About contains the requested quick answers', async ({ page }) => {
    await page.goto('/');
    const serviceSection = page.locator('#services');
    for (const term of ['Software, Websites & Mobile Apps','AI, LLMs & Automation','Graphic Design & Content','Digital Marketing & Growth','E-commerce & Marketplace Operations','Blockchain & Web3']) {
      await expect(serviceSection).toContainText(term);
    }
    await expect(serviceSection).toContainText('Android and iOS');
    await expect(serviceSection).toContainText('data annotation');
    await expect(serviceSection).toContainText('SEO, AEO and GEO');
    await expect(serviceSection).toContainText('product hunting');
    await page.goto('/about.html');
    await expect(page.getByRole('heading', { name: /Before we get started/i })).toBeVisible();
    await expect(page.locator('#quick-answers .faq-list details')).toHaveCount(4);
    await expect(page.locator('#quick-answers')).toContainText('05 / QUICK ANSWERS');
  });

  test('responsive hero and portfolio do not overflow at key widths', async ({ page }) => {
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      await expect(page.locator('.sh-carousel-stage')).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth
      }));
      expect(dimensions.scroll, 'horizontal overflow at ' + width + 'px').toBeLessThanOrEqual(dimensions.viewport + 1);
      await expect(page.getByRole('button', { name: /Ask SDC/ })).toBeVisible();
    }
  });

  test('accepts recognized public media and keeps unrecognized share pages on artwork fallback', async ({ page }) => {
    const config = {
      schemaVersion: 1,
      heroSlides: [
        { id: 'youtube', eyebrow: '01', caption: 'YouTube embed', description: 'Test', artPreset: 'systems', media: { type: 'embed', url: 'https://www.youtube.com/watch?v=abcdefghijk', alt: 'SDC video' } },
        { id: 'video', eyebrow: '02', caption: 'Public video file', description: 'Test', artPreset: 'intelligence', media: { type: 'video', url: 'https://cdn.example.com/hero.mp4', alt: 'Hero video' } },
        { id: 'unsafe', eyebrow: '03', caption: 'Fallback art', description: 'Test', artPreset: 'commerce', media: { type: 'embed', url: 'https://unknown-social.example/post/123', alt: 'Unrecognized embed' } }
      ],
      portfolio: []
    };
    await page.route(CONFIG_URL, route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(config) }));
    await page.route('https://www.youtube-nocookie.com/**', route => route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: '<!doctype html><title>Stubbed video player for test</title>'
    }));
    await page.route('https://cdn.example.com/**', route => route.abort());
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const firstSlide = page.locator('#sh-carousel-stage [data-home-slide]').nth(0);
    await expect(firstSlide.locator('iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/abcdefghijk?rel=0&playsinline=1');
    const secondSlide = page.locator('#sh-carousel-stage [data-home-slide]').nth(1);
    await expect(secondSlide.locator('video')).toHaveAttribute('src', 'https://cdn.example.com/hero.mp4');
    const thirdSlide = page.locator('#sh-carousel-stage [data-home-slide]').nth(2);
    await expect(thirdSlide.locator('.sh-media-placeholder')).toBeVisible();
    await expect(thirdSlide.locator('iframe')).toHaveCount(0);
  });

  test('rejects insecure and arbitrary embed URLs without creating external frames', async ({ page }) => {
    const config = {
      schemaVersion: 1,
      heroSlides: [
        { id: 'bad', caption: 'Unsafe', artPreset: 'systems', media: { type: 'embed', url: 'https://unknown.example/post/1', alt: 'Unsafe' } },
        { id: 'bad-scheme', caption: 'Bad scheme', artPreset: 'commerce', media: { type: 'image', url: 'javascript:alert(1)', alt: 'Bad scheme' } }
      ],
      portfolio: []
    };
    await page.route(CONFIG_URL, route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(config) }));
    await page.goto('/');
    await expect(page.locator('#sh-carousel-stage iframe')).toHaveCount(0);
    await expect(page.locator('#sh-carousel-stage img')).toHaveCount(2);
  });

  test('topline announcement carousel can be paused and resumed', async ({ page }) => {
    await page.goto('/');
    const control = page.locator('.sdc-topline-control');
    await expect(control).toBeVisible();
    await control.click();
    await expect(control).toHaveText('PLAY');
    await expect(control).toHaveAttribute('aria-pressed', 'true');
    await control.click();
    await expect(control).toHaveText('PAUSE');
    await expect(control).toHaveAttribute('aria-pressed', 'false');
  });
});
