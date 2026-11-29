import { expect, test } from '@playwright/test';

test('desktop mega menu opens, nests submenus and marks the current section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const main = page.getByRole('navigation', { name: 'Main' });
  const services = main.getByRole('button', { name: 'Services', exact: true });
  await services.click();
  await expect(services).toHaveAttribute('aria-expanded', 'true');
  await main.getByRole('button', { name: 'Show submenu for Inspire Wellbeing workshops' }).first().click();
  await expect(main.getByRole('link', { name: 'Wing Chun' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(services).toHaveAttribute('aria-expanded', 'false');
  await expect(services).toBeFocused();
  await services.press('Enter');
  await main.getByRole('link', { name: 'Sound healing sessions' }).first().click();
  await expect(page).toHaveURL(/\/services\/sound-healing-sessions$/);
  await expect(services).toHaveAttribute('aria-expanded', 'false');
  await expect(services).toHaveAttribute('data-current', 'true');
});

test('mobile submenus disclose each level', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const dialog = page.getByRole('dialog', { name: 'Menu' });
  await expect(dialog.getByRole('link', { name: 'Handpan' })).toBeHidden();
  await dialog.getByRole('button', { name: 'Submenu for Booking' }).click();
  await dialog.getByRole('button', { name: /^Submenu for .*workshops/i }).first().click();
  await dialog.getByRole('button', { name: 'Submenu for Sound' }).click();
  await dialog.getByRole('link', { name: 'Handpan' }).click();
  await expect(dialog).toBeHidden();
});

test('mobile menu works from the keyboard and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Open menu' });
  await toggle.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Menu' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await dialog.getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(dialog).toBeHidden();
});

test('the first Tab reaches a working skip link', async ({ page }) => {
  await page.goto('/about');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: /skip to/i });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('demonstration booking journey never reports a booking', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/timetable');
  await expect(page.getByText('Demonstration timetable')).toBeVisible();
  await page.getByRole('button', { name: 'Week', exact: true }).click();
  await page.getByRole('button', { name: 'Next week' }).click();
  await page.locator('main a[href^="/timetable/"]').first().click();
  await expect(page).toHaveURL(/\/timetable\/\d{4}-\d{2}-\d{2}_/);
  await page.getByRole('button', { name: /^Preview/ }).first().click();
  const dialog = page.getByRole('dialog', { name: 'Demonstration only' });
  await expect(dialog).toContainText('No booking or payment has been made');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('a network failure offers a retry that recovers', async ({ page }) => {
  await page.goto('/timetable');
  await page.route('**/api/booking/sessions**', (route) => route.abort());
  await page.getByRole('button', { name: 'Next month' }).click();
  await expect(page.getByText(/could not reach the booking service/i)).toBeVisible();
  await page.unroute('**/api/booking/sessions**');
  await page.getByRole('button', { name: /try again/i }).click();
  await expect(page.locator('main a[href^="/timetable/"]').first()).toBeVisible();
});

test('the calendar can be used with the keyboard', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/timetable');
  const grid = page.getByRole('grid');
  const start = grid.locator('button[tabindex="0"]');
  await start.focus();
  const first = await start.getAttribute('data-day');
  await page.keyboard.press('PageDown');
  await expect(grid.locator('button:focus')).not.toHaveAttribute('data-day', first!);
  await page.keyboard.press('Enter');
  await expect(grid.locator('button:focus')).toHaveAttribute('aria-pressed', 'true');
});

test('the custom select and date picker work from the keyboard', async ({ page }) => {
  await page.goto('/contact');
  const subject = page.getByRole('combobox', { name: /Subject/ });
  await subject.focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(subject).toHaveAttribute('aria-expanded', 'false');
  await expect(subject).not.toHaveText('');
  const date = page.getByLabel(/Preferred date/);
  await date.focus();
  await page.keyboard.press('Enter');
  const picker = page.getByRole('dialog', { name: /Choose preferred date/ });
  await expect(picker).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(picker).toBeHidden();
  await expect(date).toBeFocused();
});

test('the enquiry demonstration sends nothing', async ({ page }) => {
  const writes: string[] = [];
  page.on('request', (request) => request.method() !== 'GET' && writes.push(request.url()));
  await page.goto('/contact?audience=organisation');
  await page.getByLabel('Full name').fill('Test Person');
  await page.getByLabel('Email address').fill('test@example.com');
  await page.getByLabel('Organisation name').fill('Test Organisation');
  await page.getByRole('combobox', { name: /Subject/ }).click();
  await page.getByRole('option').nth(1).click();
  await page.getByLabel('Message').fill('A message used only by automated tests.');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Test the enquiry form' }).click();
  await expect(page.getByRole('status').filter({ hasText: /demonstration|not/i }).first()).toBeVisible();
  expect(writes).toEqual([]);
});

test('visitors make no third-party requests', async ({ page }) => {
  const external = new Set<string>();
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith('http') && url.hostname !== 'localhost') external.add(url.hostname);
  });
  for (const path of ['/', '/timetable', '/contact', '/cookies']) await page.goto(path, { waitUntil: 'networkidle' });
  expect([...external]).toEqual([]);
});

test('reduced motion presents a static, fully visible page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('[data-animated]')).toHaveCount(0);
  const hidden = await page.locator('[data-reveal]').evaluateAll((items) => items.filter((item) => getComputedStyle(item).opacity !== '1').length);
  expect(hidden).toBe(0);
});

test('scrolling reveals content when motion is allowed', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-animated]').first()).toBeAttached();
  const heading = page.getByRole('heading', { name: /Find the support/ });
  await heading.scrollIntoViewIfNeeded();
  await expect(page.locator('[data-reveal]').filter({ has: heading }).first()).toHaveAttribute('data-visible', 'true');
});

test('content is readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of ['/', '/about', '/services', '/contact']) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
  const hidden = await page.locator('[data-reveal]').evaluateAll((items) => items.filter((item) => getComputedStyle(item).opacity !== '1').length);
  expect(hidden).toBe(0);
  await context.close();
});
