import { expect, test } from '@playwright/test';
import { PAGES } from './pages';

const VIEWPORTS = [
  { name: '320 portrait', width: 320, height: 640 },
  { name: '375 portrait', width: 375, height: 812 },
  { name: 'phone landscape', width: 812, height: 375 },
  { name: '768 tablet', width: 768, height: 1024 },
  { name: '1024 landscape', width: 1024, height: 768 },
  { name: '1440 desktop', width: 1440, height: 900 },
  { name: '1920 wide', width: 1920, height: 1080 },
];

for (const viewport of VIEWPORTS) {
  test(`no page scrolls sideways or clips headings: ${viewport.name}`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const path of PAGES) {
      await page.goto(path);
      const result = await page.evaluate(() => {
        const width = document.documentElement.clientWidth;
        // Content inside a deliberate horizontal scroller (carousel, marquee) is not clipped.
        const inScroller = (element: Element) => {
          for (let node = element.parentElement; node && node.tagName !== 'MAIN'; node = node.parentElement) {
            if (['auto', 'scroll'].includes(getComputedStyle(node).overflowX)) return true;
          }
          return false;
        };
        const clipped = [...document.querySelectorAll('h1, h2, h3, button, main a')]
          .filter((element) => !inScroller(element))
          .filter((element) => {
            const box = element.getBoundingClientRect();
            return box.width > 1 && (box.right > width + 1 || box.left < -1);
          })
          .map((element) => `${element.tagName} ${element.textContent?.slice(0, 40)}`);
        return { overflow: document.documentElement.scrollWidth - width, clipped };
      });
      expect(result, path).toEqual({ overflow: 0, clipped: [] });
    }
  });
}

test('the moving strip shows its words on phones, with and without motion', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/');
    const strip = page.locator('[data-paused] [aria-hidden="true"]').filter({ hasText: 'Wing Chun' });
    expect((await strip.boundingBox())?.width ?? 0).toBeGreaterThan(200);
  }
});
