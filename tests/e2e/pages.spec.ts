import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { PAGES } from './pages';

/** Scrolls the whole page so lazy content loads, then returns to the top. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForLoadState('networkidle');
}

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
}

for (const path of PAGES) {
  test(`${path} renders with metadata, headings and no errors`, async ({ page }) => {
    const errors = collectErrors(page);
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await settle(page);

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toHaveCount(1);
    expect(await page.title()).toContain('Inspire Wellbeing');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{20,}/);

    const levels = await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll((items) => items.map((item) => Number(item.tagName[1])));
    levels.forEach((level, index) => expect(level - (levels[index - 1] ?? 0), `heading order ${levels.join()}`).toBeLessThanOrEqual(1));

    const broken = await page.locator('img').evaluateAll((images) =>
      (images as HTMLImageElement[]).filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.src),
    );
    expect(broken).toEqual([]);
    expect(errors).toEqual([]);
  });

  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 800 }]) {
    test(`${path} passes automated WCAG 2.2 AA checks at ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      await settle(page);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 5).map((n) => `${n.target.join(' ')} -- ${n.failureSummary}`).join(' | ')}`)).toEqual([]);
    });
  }
}

test('internal links all resolve', async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const found = await page.locator('a[href^="/"]').evaluateAll((items) => items.map((item) => item.getAttribute('href')!));
    found.forEach((href) => links.add(href.split('#')[0]!));
  }
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
});

test('unknown pages return 404', async ({ page }) => {
  const response = await page.goto('/nothing-here');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
});

test('an unknown session returns 404', async ({ page }) => {
  expect((await page.goto('/timetable/not-a-session'))?.status()).toBe(404);
});

test('search engines stay blocked until launch is approved', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  expect(await (await request.get('/')).text()).toContain('noindex');
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
});

test('security headers are set', async ({ request }) => {
  const headers = (await request.get('/')).headers();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['referrer-policy']).toBeDefined();
});
