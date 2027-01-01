import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createInitialState } from '../../src/lib/schema';
import { STORAGE_KEY } from '../../src/lib/storage';

// This suite uses the real Supabase browser SDK with intercepted HTTP responses.
// Build with the documented dummy public configuration and CLOUD_E2E=1.
test.skip(
  process.env.CLOUD_E2E !== '1',
  'Requires an isolated build with dummy Supabase configuration.',
);
const owner = '00000000-0000-4000-8000-000000000001';
async function bootstrap(page: Page) {
  await page.addInitScript(
    ({ owner, key }) => {
      const state = {
        ...key,
        sessions: [
          {
            id: 'legacy-local',
            topicId: 'python-basics',
            date: '2026-01-01T00:00:00.000Z',
            durationMinutes: 15,
            summary: 'My local practice',
          },
        ],
      };
      if (!localStorage.getItem('cloud-test-seeded')) {
        localStorage.setItem('ai-engineer-journey:v1', JSON.stringify(state));
        localStorage.setItem(
          'sb-journey-test-auth-token',
          JSON.stringify({
            access_token: 'test-access-token',
            refresh_token: 'test-refresh-token',
            expires_at: Math.floor(Date.now() / 1000) + 3600,
            expires_in: 3600,
            token_type: 'bearer',
            user: {
              id: owner,
              aud: 'authenticated',
              role: 'authenticated',
              email: 'learner@example.test',
              app_metadata: { provider: 'email' },
              user_metadata: {},
              created_at: '2026-01-01T00:00:00Z',
            },
          }),
        );
        localStorage.setItem('cloud-test-seeded', 'true');
      }
    },
    { owner, key: createInitialState() },
  );
}
test('cloud save failure preserves draft, retry persists once, refresh and sign-out preserve local data', async ({
  page,
}, info) => {
  await bootstrap(page);
  let fail = true;
  let saved: Record<string, unknown>[] = [];
  const ids: string[] = [];
  await page.route('https://journey-test.supabase.co/**', async (route) => {
    const request = route.request();
    if (request.url().includes('/auth/')) {
      await route.fulfill({ status: 204 });
      return;
    }
    if (request.method() === 'POST') {
      const row = request.postDataJSON();
      ids.push(row.id);
      if (fail) {
        fail = false;
        await route.fulfill({
          status: 400,
          json: { message: 'Connection interrupted. Try again.', code: 'test_error' },
        });
        return;
      }
      saved = [
        {
          ...row,
          source_local_id: null,
          created_at: '2026-01-01T00:00:00Z',
          updated_at: '2026-01-01T00:00:01Z',
        },
      ];
      await route.fulfill({ status: 201, json: saved[0] });
      return;
    }
    await route.fulfill({ json: saved });
  });
  await page.goto('/sessions');
  await expect(page.getByText('Cloud sessions · learner@example.test.')).toBeVisible();
  await expect(page.locator('.session-card')).toHaveCount(0);
  await page.getByRole('button', { name: 'Log study session', exact: true }).click();
  await page.getByLabel('What did you practice?').fill('Cloud Python practice');
  await page.getByRole('button', { name: 'Save session', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog').getByRole('alert')).toContainText('Connection interrupted');
  await expect(page.getByLabel('What did you practice?')).toHaveValue('Cloud Python practice');
  await page.getByRole('button', { name: 'Save session', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.session-card')).toContainText('Cloud Python practice');
  expect(new Set(ids).size).toBe(1);
  expect(saved).toHaveLength(1);
  const local = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), STORAGE_KEY);
  expect(local.sessions.map((s: { id: string }) => s.id)).toEqual(['legacy-local']);
  expect(local.progress).toHaveLength(0);
  await page.reload();
  await expect(page.locator('.session-card')).toContainText('Cloud Python practice');
  await page.goto('/settings');
  await expect(page.getByText('1 cloud sessions loaded.', { exact: false })).toBeVisible();
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(axe.violations).toEqual([]);
  await page.screenshot({
    path: `test-results/cloud-settings-${info.project.name}.png`,
    fullPage: true,
  });
  await page.getByRole('button', { name: 'Sign out · use local' }).click();
  await page.goto('/sessions');
  await expect(page.locator('.session-card')).toContainText('My local practice');
  await expect(page.getByText('Cloud Python practice')).toHaveCount(0);
});
test('email sign-in uses the SDK and shows server confirmation and rate-limit errors', async ({
  page,
}) => {
  let fail = false;
  await page.route('https://journey-test.supabase.co/**', async (route) => {
    if (route.request().url().includes('/otp')) {
      expect(route.request().postDataJSON().email).toBe('learner@example.test');
      await route.fulfill(
        fail
          ? {
              status: 429,
              json: { msg: 'Email rate limit exceeded', error_code: 'over_email_send_rate_limit' },
            }
          : { json: {} },
      );
      fail = true;
      return;
    }
    await route.fulfill({ json: [] });
  });
  await page.goto('/settings');
  await page.getByLabel('Email', { exact: true }).fill('learner@example.test');
  await page.getByRole('button', { name: 'Email sign-in link' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Check your email.' })).toBeVisible();
  await page.getByRole('button', { name: 'Email sign-in link' }).click();
  await expect(
    page.getByRole('alert').filter({ hasText: 'Email rate limit exceeded' }),
  ).toBeVisible();
});

test('expired cloud login requires an explicit choice before returning to local sessions', async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem('ai-engineer-journey:session-source', 'cloud');
  });
  await page.route('https://journey-test.supabase.co/**', (route) => route.fulfill({ json: [] }));
  await page.goto('/settings');
  await expect(page.getByText('Sign in again in Settings', { exact: false })).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Use local sessions on this device' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Log study session', exact: true }).click();
  await page.getByLabel('What did you practice?').fill('Draft awaiting login');
  await page.getByRole('button', { name: 'Save session', exact: true }).click();
  await expect(page.getByRole('dialog').getByRole('alert')).toContainText('Sign in again');
  await expect(page.getByLabel('What did you practice?')).toHaveValue('Draft awaiting login');
  expect(await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY)).toBeNull();
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await page.getByRole('button', { name: 'Use local sessions on this device' }).click();
  await expect(page.locator('.local-indicator')).toContainText('Local workspace');
});

test('an expired email link reports an actionable authentication error', async ({ page }) => {
  await page.route('https://journey-test.supabase.co/**', (route) => route.fulfill({ json: [] }));
  await page.goto(
    '/settings#error=access_denied&error_code=otp_expired&error_description=Email%20link%20expired',
  );
  await expect(page.getByRole('alert').filter({ hasText: 'Email link expired' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Email sign-in link' })).toBeVisible();
});

test('local transfer previews the account, deduplicates retries and keeps local sessions', async ({
  page,
}) => {
  await bootstrap(page);
  let imported: Record<string, unknown> | null = null;
  await page.route('https://journey-test.supabase.co/**', async (route) => {
    if (route.request().method() === 'POST') {
      const input = route.request().postDataJSON();
      expect(input.source_local_id).toBe('legacy-local');
      expect(input.user_id).toBe(owner);
      if (imported) {
        await route.fulfill({ json: [] });
        return;
      }
      imported = {
        ...input,
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:01Z',
      };
      await route.fulfill({ status: 201, json: [{ id: input.id }] });
      return;
    }
    await route.fulfill({ json: imported ? [imported] : [] });
  });
  await page.goto('/settings');
  await page.getByRole('button', { name: 'Preview local transfer' }).click();
  await expect(page.getByRole('dialog')).toContainText('1 sessions → learner@example.test');
  await page.getByRole('button', { name: 'Confirm transfer' }).click();
  await expect(
    page.getByRole('status').filter({ hasText: '1 imported; 0 already present' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Preview local transfer' }).click();
  await page.getByRole('button', { name: 'Confirm transfer' }).click();
  await expect(
    page.getByRole('status').filter({ hasText: '0 imported; 1 already present' }),
  ).toBeVisible();
  const local = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), STORAGE_KEY);
  expect(local.sessions).toHaveLength(1);
  expect(local.progress).toHaveLength(0);
});

test('late responses from the previous account cannot appear in the next account', async ({
  page,
}) => {
  await bootstrap(page);
  let release!: () => void;
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  let sawFirst = false;
  const nextOwner = '00000000-0000-4000-8000-000000000002';
  await page.route('https://journey-test.supabase.co/**', async (route) => {
    const userId = new URL(route.request().url()).searchParams.get('user_id');
    if (userId === `eq.${owner}`) {
      sawFirst = true;
      await held;
    }
    await route.fulfill({
      json: [
        {
          id: '10000000-0000-4000-8000-000000000001',
          user_id: userId?.slice(3),
          topic_id: 'python-basics',
          studied_at: '2026-01-01T00:00:00Z',
          duration_minutes: 30,
          summary: userId === `eq.${owner}` ? 'Private A session' : 'Private B session',
          source_local_id: null,
          created_at: '2026-01-01T00:00:00Z',
          updated_at: '2026-01-01T00:00:01Z',
        },
      ],
    });
  });
  await page.goto('/sessions');
  await expect.poll(() => sawFirst).toBe(true);
  await page.evaluate((id) => {
    const raw = JSON.parse(localStorage.getItem('sb-journey-test-auth-token')!);
    const session = { ...raw, user: { ...raw.user, id, email: 'second@example.test' } };
    localStorage.setItem('sb-journey-test-auth-token', JSON.stringify(session));
    const channel = new BroadcastChannel('sb-journey-test-auth-token');
    channel.postMessage({ event: 'SIGNED_IN', session });
    channel.close();
  }, nextOwner);
  await expect(
    page.getByText('Cloud sessions · second@example.test.', { exact: false }),
  ).toBeVisible();
  await expect(page.locator('.session-card')).toContainText('Private B session');
  release();
  await expect(page.getByText('Private A session')).toHaveCount(0);
  await expect(page.locator('.session-card')).toContainText('Private B session');
});
