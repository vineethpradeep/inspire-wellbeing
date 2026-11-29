import { expect, test } from '@playwright/test';

test('the manifest and icons make the site installable', async ({ request }) => {
  const manifest = await (await request.get('/manifest.webmanifest')).json();
  expect(manifest.display).toBe('standalone');
  for (const icon of manifest.icons) {
    const response = await request.get(icon.src);
    expect(response.headers()['content-type']).toContain('image/png');
  }
});

test('offline: public pages and a fallback work, booking data is never cached', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await page.goto('/about', { waitUntil: 'networkidle' });
  await page.goto('/timetable', { waitUntil: 'networkidle' });
  await page.goto('/account', { waitUntil: 'networkidle' });
  await page.goto('/contact?topic=general', { waitUntil: 'networkidle' });
  await page.evaluate(() => fetch('/api/booking/memberships'));

  const cached = await page.evaluate(async () => {
    const paths: string[] = [];
    for (const key of await caches.keys()) {
      for (const request of await (await caches.open(key)).keys()) paths.push(new URL(request.url).pathname);
    }
    return paths;
  });
  expect(cached).toContain('/about');
  expect(cached.filter((path) => /^\/(api|timetable|account|memberships|contact)/.test(path))).toEqual([]);

  await context.setOffline(true);
  await page.goto('/about');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('holistic wellbeing');
  await page.goto('/timetable');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('You are offline');
});
