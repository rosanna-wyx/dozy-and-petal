import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import path from 'node:path';
import fs from 'node:fs';

const BASE = '/dozy-and-petal';
const VIEWPORTS = [
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const SCREENSHOT_DIR =
  process.env.SHOT_DIR ||
  '/Users/wangyuanxuan/.gemini/antigravity/brain/b2a8d303-4d07-4eb6-8df6-bef11ac74d8e/scratch/shots-pass2';

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

async function warmLazyImages(page: Page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.8));
    for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
    await Promise.all(
      Array.from(document.querySelectorAll('img')).map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
            })
      )
    );
  });
}

test.describe('Dozy & Petal — Multi-Viewport Layout, Subdirectory Paths & Overflow', () => {
  for (const vp of VIEWPORTS) {
    test(`Homepage renders cleanly without horizontal overflow or broken assets at ${vp.width}px`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      await page.setViewportSize(vp);
      const res = await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
      expect(res?.status()).toBe(200);

      await warmLazyImages(page);

      // Verify zero horizontal overflow
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth - window.innerWidth;
      });
      expect(overflow).toBeLessThanOrEqual(0);

      // Verify every single image on page loaded properly with naturalWidth > 0
      const brokenImages = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('img'))
          .filter((img) => img.naturalWidth === 0)
          .map((img) => img.src);
      });
      expect(brokenImages).toEqual([]);
      expect(consoleErrors).toEqual([]);

      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `home-ja-${vp.width}.png`),
        fullPage: true,
      });
    });
  }
});

test.describe('Dozy & Petal — Core Pages, i18n, Interactive Flows & WCAG 2.2 AA Accessibility', () => {
  test('Key pages capture desktop (1440px) & mobile (390px) screenshots and pass Axe WCAG 2.2 AA', async ({
    page,
  }) => {
    test.setTimeout(90000);
    const routes = [
      { slug: 'home-ja', url: `${BASE}/` },
      { slug: 'home-en', url: `${BASE}/en/` },
      { slug: 'home-zh', url: `${BASE}/zh/` },
      { slug: 'collection-ja', url: `${BASE}/collection/` },
      { slug: 'product-detail-ja', url: `${BASE}/collection/signature-rose-peony-bouquet/` },
      { slug: 'story-ja', url: `${BASE}/story/` },
      { slug: 'journal-ja', url: `${BASE}/journal/` },
      { slug: 'journal-detail-ja', url: `${BASE}/journal/stitching-rose-petals-in-morning-light/` },
      { slug: 'custom-orders-ja', url: `${BASE}/custom-orders/` },
      { slug: 'shop-ja', url: `${BASE}/shop/` },
    ];

    for (const r of routes) {
      await page.setViewportSize({ width: 1440, height: 900 });
      const res = await page.goto(r.url, { waitUntil: 'networkidle' });
      expect(res?.status()).toBe(200);
      await warmLazyImages(page);

      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${r.slug}-1440.png`),
        fullPage: true,
      });

      const axeResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(
        axeResults.violations,
        `Axe violations on ${r.url}: ${JSON.stringify(axeResults.violations, null, 2)}`
      ).toEqual([]);
    }

    // Capture mobile 390px screenshots & verify zero overflow on all key subpages
    for (const r of [
      { slug: 'collection-ja', url: `${BASE}/collection/` },
      { slug: 'product-detail-ja', url: `${BASE}/collection/signature-rose-peony-bouquet/` },
      { slug: 'story-ja', url: `${BASE}/story/` },
      { slug: 'journal-ja', url: `${BASE}/journal/` },
      { slug: 'custom-orders-ja', url: `${BASE}/custom-orders/` },
      { slug: 'shop-ja', url: `${BASE}/shop/` },
    ]) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(r.url, { waitUntil: 'networkidle' });
      await warmLazyImages(page);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${r.slug}-390.png`),
        fullPage: true,
      });
    }
  });

  test('Mobile menu, language switcher persistence, product filtering, video reel playback & custom-order composer work', async ({
    page,
  }) => {
    // 1. Mobile Menu at 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
    const menuBtn = page.locator('#mobile-menu-toggle');
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
    const drawer = page.locator('#mobile-nav-drawer');
    await expect(drawer).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'mobile-drawer-390.png'),
    });

    // 2. Language switcher & localStorage persistence
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
    await page.locator('.lang-switcher [data-lang-switch="en"]').click();
    await expect(page).toHaveURL(new RegExp(`${BASE}/en/$`));
    await expect(page.locator('h1')).toContainText('Flowers that never fade.');
    const storedLocale = await page.evaluate(() => localStorage.getItem('dozy_petal_locale'));
    expect(storedLocale).toBe('en');

    // Switch to Simplified Chinese
    await page.locator('.lang-switcher [data-lang-switch="zh"]').click();
    await expect(page).toHaveURL(new RegExp(`${BASE}/zh/$`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');

    // 3. Collection Category Filtering & URL Sync
    await page.goto(`${BASE}/collection/`, { waitUntil: 'networkidle' });
    const bridalBtn = page.locator('[data-filter-btn="bridal"]');
    await bridalBtn.click();
    await expect(bridalBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page).toHaveURL(/\?category=bridal/);
    const visibleProducts = page.locator('[data-product-item]:not([hidden])');
    await expect(visibleProducts).toHaveCount(1);

    // 4. Vertical 9:16 Video Playback Toggle
    await page.goto(`${BASE}/journal/`, { waitUntil: 'networkidle' });
    const firstToggle = page.locator('[data-reel-toggle]').first();
    await firstToggle.click();
    await expect(firstToggle).toHaveAttribute('aria-pressed', 'true');
    await firstToggle.click();
    await expect(firstToggle).toHaveAttribute('aria-pressed', 'false');

    // 5. Custom Order Inquiry Composer Validation & Generation
    await page.goto(`${BASE}/custom-orders/`, { waitUntil: 'networkidle' });
    await page.locator('#generate-inquiry-btn').click();
    await expect(page.locator('#err-name')).toBeVisible();

    await page.fill('#inq-name', '佐藤 美咲');
    await page.fill('#inq-flowers', 'くすみピンクのローズとカモミール');
    await page.fill('#inq-colors', 'ダスティローズ・アイボリー');
    await page.fill('#inq-budget', '12000');
    await page.locator('#generate-inquiry-btn').click();

    const generated = await page.locator('#generated-message-output').inputValue();
    expect(generated).toContain('佐藤 美咲');
    expect(generated).toContain('くすみピンクのローズとカモミール');
    expect(generated).toContain('12,000');

    // 6. Reduced Motion Behavior
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
    const animDuration = await page.evaluate(() => {
      const el = document.querySelector('.hero-animate-text');
      return el ? getComputedStyle(el).animationDuration : '';
    });
    expect(parseFloat(animDuration)).toBeLessThanOrEqual(0.001);
  });
});
