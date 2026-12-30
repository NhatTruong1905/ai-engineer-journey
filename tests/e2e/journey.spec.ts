import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createInitialState } from '../../src/lib/schema';
import { STORAGE_KEY } from '../../src/lib/storage';

async function go(page: Page, route: string) {
  await page.goto(route);
  await expect(page.locator('.page-heading')).toBeVisible();
  await expect(page.getByText('Loading your learning space…')).toHaveCount(0);
}
async function storage(page: Page) {
  return page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), STORAGE_KEY);
}
async function importJSON(page: Page, contents: string) {
  await page.getByLabel('Import backup file').setInputFiles({
    name: 'backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(contents),
  });
}
const firstTopic = 'Python syntax, collections, functions, modules, exceptions';

test('honest initial dashboard and responsive layout', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await go(page, '/');
  await expect(page.getByRole('heading', { name: 'Small steps. Real progress.' })).toBeVisible();
  await expect(
    page.getByRole('progressbar', { name: 'Overall progress', exact: true }),
  ).toHaveAttribute('aria-valuenow', '0');
  await expect(page.getByText('0 of 40 topics completed')).toBeVisible();
  await expect(page.getByText('0 of 6 stages complete', { exact: false })).toBeVisible();
  await expect(page.getByText('0 real study sessions', { exact: false })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await expect(page.locator('.minutes-chart')).toBeVisible();
  await page.screenshot({
    path: `test-results/dashboard-${info.project.name}.png`,
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test('topic status persists and updates dashboard without changing other learning', async ({
  page,
}) => {
  await go(page, '/roadmap?topic=python-basics');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByLabel('Learning status').selectOption('in-progress');
  await dialog.getByRole('button', { name: 'Done', exact: true }).click();
  await page.reload();
  await page.getByRole('dialog').getByLabel('Learning status').selectOption('completed');
  await page.getByRole('dialog').getByRole('button', { name: 'Done', exact: true }).click();
  await go(page, '/');
  await expect(page.getByText('1 of 40 topics completed')).toBeVisible();
  expect((await storage(page)).progress).toHaveLength(1);
  await go(page, '/roadmap?topic=python-basics');
  await page.getByRole('dialog').getByLabel('Learning status').selectOption('not-started');
  expect((await storage(page)).progress[0].completedAt).toBeNull();
});

test('roadmap filters and graph open actual topic details with keyboard', async ({ page }) => {
  await go(page, '/roadmap');
  await page.getByLabel('Search topics…', { exact: true }).fill('pgvector');
  await expect(page.locator('.topic-row')).toHaveCount(1);
  await page.getByRole('button', { name: 'Graph', exact: true }).click();
  const node = page.locator('.react-flow__node').first();
  await expect(node).toBeVisible();
  await node.focus();
  await page.keyboard.press('Enter');
  await expect(
    page
      .getByRole('dialog')
      .getByRole('heading', { name: 'Embeddings, vector databases, pgvector' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('notes CRUD, topic association and safe text rendering', async ({ page }) => {
  await go(page, '/notes?topic=python-basics');
  await page.getByRole('button', { name: 'New note', exact: true }).click();
  await page
    .getByLabel('Your note', { exact: true })
    .fill('Learned dictionaries. <script>alert(1)</script>');
  await page.getByRole('button', { name: 'Save note', exact: true }).click();
  await expect(page.locator('.note-card')).toContainText(firstTopic);
  await expect(page.locator('.note-card')).toContainText('<script>alert(1)</script>');
  await page.reload();
  await page.getByRole('button', { name: 'Edit note', exact: true }).click();
  await page
    .getByRole('textbox', { name: 'Your note', exact: true })
    .fill('Dictionary practice and questions.');
  await page.getByRole('button', { name: 'Save note', exact: true }).click();
  await expect(page.locator('.note-card')).toContainText('Dictionary practice and questions.');
  expect((await storage(page)).progress).toHaveLength(0);
  await page.getByRole('button', { name: 'Delete note', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(page.locator('.note-card')).toHaveCount(0);
});

test('resource CRUD and search', async ({ page }) => {
  await go(page, '/resources');
  await page.getByRole('button', { name: 'Add resource', exact: true }).click();
  await page.getByLabel('Title', { exact: true }).fill('My Python reference');
  await page.getByLabel('URL', { exact: true }).fill('https://docs.python.org/3/');
  await page.getByRole('button', { name: 'Save resource', exact: true }).click();
  await page.getByLabel('Search resources…', { exact: true }).fill('My Python reference');
  await expect(page.locator('.resource-card')).toHaveCount(1);
  await expect(page.getByRole('link', { name: 'My Python reference' })).toHaveAttribute(
    'href',
    'https://docs.python.org/3/',
  );
  await page.getByRole('button', { name: 'Edit My Python reference', exact: true }).click();
  await page.getByLabel('Title', { exact: true }).fill('Updated Python reference');
  await page.getByRole('button', { name: 'Save resource', exact: true }).click();
  await page.getByLabel('Search resources…', { exact: true }).fill('Updated Python reference');
  await page.getByRole('button', { name: 'Delete Updated Python reference', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(page.locator('.resource-card')).toHaveCount(0);
});

test('projects CRUD and independent milestones', async ({ page }) => {
  await go(page, '/projects');
  await page.getByRole('button', { name: 'New project', exact: true }).click();
  await page.getByLabel('Title', { exact: true }).fill('Python practice app');
  await page.getByLabel('Description', { exact: true }).fill('CLI learning project');
  await page.getByLabel('Milestones (one per line)', { exact: true }).fill('Design CLI\nTest CLI');
  await page
    .getByLabel('Repository URL', { exact: true })
    .fill('https://github.com/example/learning');
  await page.getByRole('button', { name: 'Save project', exact: true }).click();
  await page.getByLabel('Search projects…', { exact: true }).fill('Python practice app');
  await page.getByRole('checkbox', { name: 'Design CLI', exact: true }).check();
  await page.reload();
  await page.getByLabel('Search projects…', { exact: true }).fill('Python practice app');
  await expect(page.getByRole('checkbox', { name: 'Design CLI', exact: true })).toBeChecked();
  await page.getByRole('button', { name: 'Edit Python practice app', exact: true }).click();
  await page
    .getByRole('dialog')
    .getByRole('combobox', { name: 'Status', exact: true })
    .selectOption('in-progress');
  await page.getByRole('button', { name: 'Save project', exact: true }).click();
  await expect(page.locator('.project-card')).toContainText('In Progress');
  expect((await storage(page)).progress).toHaveLength(0);
  await page.getByRole('button', { name: 'Delete Python practice app', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(page.locator('.project-card')).toHaveCount(0);
});

test('real session CRUD updates activity and streak without completing topics', async ({
  page,
}) => {
  await go(page, '/');
  await page.getByRole('button', { name: 'Log study session', exact: true }).click();
  await page.getByLabel('Duration (minutes)', { exact: true }).fill('45');
  await page
    .getByLabel('What did you practice?', { exact: true })
    .fill('Practiced functions and dictionaries.');
  await page.getByRole('button', { name: 'Save session', exact: true }).click();
  await expect(page.getByText('45 / 120 min today', { exact: false })).toBeVisible();
  await expect(page.locator('.topbar-streak')).toContainText('1 day streak');
  expect((await storage(page)).progress).toHaveLength(0);
  await go(page, '/sessions');
  await expect(page.locator('.session-card')).toHaveCount(1);
  await page.getByRole('button', { name: 'Edit session', exact: true }).click();
  await page.getByLabel('Duration (minutes)', { exact: true }).fill('60');
  await page.getByRole('button', { name: 'Save session', exact: true }).click();
  await expect(page.locator('.session-duration')).toContainText('60');
  await page.getByRole('button', { name: 'Delete session', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(page.locator('.session-card')).toHaveCount(0);
  await expect(page.locator('.topbar-streak')).toContainText('0 day streak');
});

test('preferences, export, validated import and confirmed reset', async ({ page }) => {
  await go(page, '/settings');
  await page.getByLabel('Timezone', { exact: true }).fill('UTC');
  await page.getByLabel('Daily study goal (minutes)', { exact: true }).fill('90');
  await page.getByRole('button', { name: 'Save preferences', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Preferences updated');
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export backup', exact: true }).click();
  const download = await downloading;
  expect(download.suggestedFilename()).toContain('ai-engineer-journey-');
  const before = await storage(page);
  const changed = {
    ...before,
    notes: [
      {
        id: 'imported-note',
        topicId: 'python-basics',
        content: 'Imported practice',
        createdAt: '2026-01-01T00:00:00Z',
        updatedAt: '2026-01-01T00:00:00Z',
      },
    ],
  };
  await importJSON(page, JSON.stringify(changed));
  await expect(page.getByRole('dialog')).toContainText('1 notes');
  expect((await storage(page)).notes).toHaveLength(0);
  await page.getByRole('button', { name: 'Replace workspace', exact: true }).click();
  expect((await storage(page)).notes).toHaveLength(1);
  await page.getByRole('button', { name: 'Reset all data', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel', exact: true }).click();
  expect((await storage(page)).notes).toHaveLength(1);
  await page.getByRole('button', { name: 'Reset all data', exact: true }).click();
  await page.getByRole('button', { name: 'Confirm reset', exact: true }).click();
  expect((await storage(page)).notes).toHaveLength(0);
  expect((await storage(page)).settings.timezone).toBe('Asia/Ho_Chi_Minh');
});

test('invalid backups never replace existing data', async ({ page }) => {
  await go(page, '/settings');
  await importJSON(page, '{invalid');
  await expect(page.locator('main').getByRole('alert')).toContainText('Invalid JSON');
  const bad = createInitialState();
  bad.resources[0].url = 'javascript:alert(1)';
  await importJSON(page, JSON.stringify(bad));
  await expect(page.locator('main').getByRole('alert')).toContainText('Invalid backup');
  expect(await storage(page)).toBeNull();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByLabel('Timezone', { exact: true }).fill('bad/zone');
  await page.getByRole('button', { name: 'Save preferences', exact: true }).click();
  await expect(page.locator('main').getByRole('alert')).toContainText('Unknown IANA timezone');
});

test('corrupted storage is preserved until explicit recovery', async ({ page }) => {
  await page.addInitScript((key) => localStorage.setItem(key, '{corrupted'), STORAGE_KEY);
  await go(page, '/settings');
  await expect(page.locator('main').getByRole('alert')).toContainText(
    'Saved data could not be loaded',
  );
  await expect(page.getByRole('button', { name: 'Save preferences', exact: true })).toBeDisabled();
  expect(await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY)).toBe('{corrupted');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export stored data', exact: true }).click();
  await download;
  await importJSON(page, JSON.stringify(createInitialState()));
  await page.getByRole('button', { name: 'Replace workspace', exact: true }).click();
  await expect(page.locator('main').getByRole('alert')).toHaveCount(0);
  expect((await storage(page)).schemaVersion).toBe(1);
});

test('storage quota failure keeps unsaved work and reports it', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('Quota reached', 'QuotaExceededError');
    };
  });
  await go(page, '/notes');
  await page.getByRole('button', { name: 'New note', exact: true }).click();
  await page
    .getByRole('textbox', { name: 'Your note', exact: true })
    .fill('Preserve this work in memory');
  await page.getByRole('button', { name: 'Save note', exact: true }).click();
  await expect(page.locator('main').getByRole('alert')).toContainText('Changes are in memory only');
  await expect(page.locator('.note-card')).toContainText('Preserve this work in memory');
});

test('keyboard navigation, dialog focus and accessibility', async ({ page }, info) => {
  await go(page, '/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content', exact: true })).toBeFocused();
  if (info.project.name.startsWith('mobile')) {
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Open navigation', exact: true })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('link', { name: 'Roadmap', exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
  }
  await page.getByRole('button', { name: 'Log study session', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(
    (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
      .violations,
  ).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(
    (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
      .violations,
  ).toEqual([]);
  await page.screenshot({ path: `test-results/verified-${info.project.name}.png`, fullPage: true });
});

test('all routes render without horizontal overflow or runtime errors', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const route of [
    '/roadmap',
    '/resources',
    '/projects',
    '/notes',
    '/sessions',
    '/settings',
    '/ai-mentor',
  ]) {
    await go(page, route);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    expect(
      (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
        .violations,
    ).toEqual([]);
  }
  await page.goto('/guide');
  await expect(
    page.getByRole('heading', { name: 'Bắt đầu từ một chương trình Python nhỏ.' }),
  ).toBeVisible();
  expect(errors).toEqual([]);
  await page.screenshot({ path: `test-results/guide-${info.project.name}.png`, fullPage: true });
});

test('cross-tab changes block stale writes and reload restores the latest version', async ({
  page,
}) => {
  await go(page, '/settings');
  const other = await page.context().newPage();
  await go(other, '/settings');
  await other.getByLabel('Daily study goal (minutes)', { exact: true }).fill('77');
  await other.getByRole('button', { name: 'Save preferences', exact: true }).click();
  await expect(page.locator('main').getByRole('alert')).toContainText(
    'Data changed in another tab',
  );
  await expect(page.getByRole('button', { name: 'Save preferences', exact: true })).toBeDisabled();
  await page.reload();
  await expect(page.getByLabel('Daily study goal (minutes)', { exact: true })).toHaveValue('77');
  await expect(page.locator('main').getByRole('alert')).toHaveCount(0);
  await other.close();
});

test('unavailable browser storage still allows work in memory with a clear warning', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new DOMException('Denied', 'SecurityError');
    };
    Storage.prototype.setItem = () => {
      throw new DOMException('Denied', 'SecurityError');
    };
  });
  await go(page, '/notes');
  await expect(page.locator('main').getByRole('alert')).toContainText(
    'Browser storage is unavailable',
  );
  await page.getByRole('button', { name: 'New note', exact: true }).click();
  await page
    .getByRole('textbox', { name: 'Your note', exact: true })
    .fill('Work without persistent storage');
  await page.getByRole('button', { name: 'Save note', exact: true }).click();
  await expect(page.locator('.note-card')).toContainText('Work without persistent storage');
  await expect(page.locator('main').getByRole('alert')).toContainText('Changes are in memory only');
});
