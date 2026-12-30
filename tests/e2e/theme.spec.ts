import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { THEME_KEY } from '../../src/lib/theme';
import { STORAGE_KEY } from '../../src/lib/storage';

test('dark default, persistent light preference, navigation and independent learner data', async ({
  page,
  context,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('.page-heading')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  if (test.info().project.name === 'mobile-chromium') {
    await expect(page.locator('.next-card .button')).toBeInViewport({ ratio: 1 });
  }
  const before = await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY);
  const toggle = page.getByRole('button', { name: 'Light theme', exact: true });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/roadmap?topic=python-basics');
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Done', exact: true }).click();
  expect(await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY)).toBe(before);
  const other = await context.newPage();
  await other.goto('/');
  await expect(other.getByRole('button', { name: 'Light theme', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await toggle.click();
  await expect(other.locator('html')).toHaveAttribute('data-theme', 'dark');
  await other.close();
});

test('light theme remains usable across routes, forms and viewport sizes', async ({
  page,
}, info) => {
  await page.addInitScript((key) => localStorage.setItem(key, 'light'), THEME_KEY);
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const route of [
    '/',
    '/roadmap',
    '/resources',
    '/notes',
    '/projects',
    '/sessions',
    '/settings',
    '/ai-mentor',
    '/guide',
  ]) {
    await page.goto(route);
    await expect(page.locator('h1')).toBeVisible();
    if (route !== '/guide') await expect(page.locator('.page-heading')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(results.violations, route).toEqual([]);
  }
  await page.goto('/');
  await expect(page.locator('.page-heading')).toBeVisible();
  await page.getByRole('button', { name: 'Log study session', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(
    (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
      .violations,
  ).toEqual([]);
  await page.keyboard.press('Escape');
  await page.screenshot({
    path: `test-results/theme-light-${info.project.name}.png`,
    fullPage: true,
  });
  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
  expect(errors).toEqual([]);
});

test('theme toggle works when browser persistence is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error('Storage denied');
    };
    Storage.prototype.setItem = () => {
      throw new Error('Storage denied');
    };
  });
  await page.goto('/');
  await expect(page.locator('.page-heading')).toBeVisible();
  await page.getByRole('button', { name: 'Light theme', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(
    page.getByText('Theme changed for this visit. Browser storage is unavailable.'),
  ).toBeVisible();
});
