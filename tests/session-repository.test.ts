import { createClient } from '@supabase/supabase-js';
import { describe, expect, it, vi } from 'vitest';
import { fromRow, sessionRepository, toRow } from '../src/lib/session-repository';
import type { Database, SessionRow } from '../src/lib/supabase/database.types';

const owner = '00000000-0000-4000-8000-000000000001';
const row: SessionRow = {
  id: '10000000-0000-4000-8000-000000000001',
  user_id: owner,
  topic_id: 'python-basics',
  studied_at: '2026-01-01T00:00:00Z',
  duration_minutes: 30,
  summary: 'SQL practice',
  source_local_id: null,
  created_at: '2026-01-01T00:00:00Z',
  updated_at: '2026-01-01T00:00:01Z',
};
function setup(responses: { body: unknown; status?: number }[]) {
  const fetcher = vi.fn<(input: RequestInfo | URL, options?: RequestInit) => Promise<Response>>(
    async () => {
      const next = responses.shift();
      if (!next) throw new Error('Unexpected request');
      return new Response(JSON.stringify(next.body), {
        status: next.status ?? 200,
        headers: { 'Content-Type': 'application/json' },
      });
    },
  );
  const client = createClient<Database>('https://test.supabase.co', 'sb_publishable_test', {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: fetcher },
  });
  return { repo: sessionRepository(client, owner), fetcher };
}
describe('cloud sessions repository', () => {
  it('maps UTC dates without changing them and validates incoming records', () => {
    const session = fromRow(row).session;
    expect(toRow(session, owner).studied_at).toBe(row.studied_at);
    expect(() => fromRow({ ...row, topic_id: 'unknown' })).toThrow();
    expect(() => toRow({ ...session, date: '2099-01-01T00:00:00Z' }, owner)).toThrow(/past/);
  });
  it('loads every page using a stable cursor instead of the default 1000-row limit', async () => {
    const firstPage = Array.from({ length: 1000 }, (_, i) => ({
      ...row,
      id: `10000000-0000-4000-8000-${String(i).padStart(12, '0')}`,
    }));
    const { repo, fetcher } = setup([
      { body: firstPage },
      { body: [{ ...row, id: '20000000-0000-4000-8000-000000000001' }] },
    ]);
    expect(await repo.list()).toHaveLength(1001);
    const secondUrl = new URL(String(fetcher.mock.calls[1][0]));
    expect(secondUrl.searchParams.get('id')).toBe(`gt.${firstPage[999].id}`);
    expect(secondUrl.searchParams.get('user_id')).toBe(`eq.${owner}`);
  });
  it('recovers a create whose previous response was lost without inserting a new ID', async () => {
    const { repo, fetcher } = setup([
      { body: { code: '23505', message: 'duplicate' }, status: 409 },
      { body: row },
    ]);
    expect((await repo.save(fromRow(row).session)).session.id).toBe(row.id);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
  it('rejects a stale edit and preserves the newer cloud contents', async () => {
    const { repo } = setup([{ body: null }, { body: { ...row, summary: 'Newer cloud edit' } }]);
    await expect(
      repo.save({ ...fromRow(row).session, summary: 'My stale edit' }, row.updated_at),
    ).rejects.toThrow(/changed/);
  });
  it('recovers a repeated update with identical contents', async () => {
    const { repo } = setup([{ body: null }, { body: row }]);
    expect((await repo.save(fromRow(row).session, 'old-version')).session.summary).toBe(
      row.summary,
    );
  });
  it('treats a retried delete of an already-deleted session as success', async () => {
    const { repo } = setup([{ body: [] }, { body: null }]);
    await expect(repo.remove(row.id, row.updated_at)).resolves.toBeUndefined();
  });
  it('preserves import source identity and skips existing sources', async () => {
    const { repo, fetcher } = setup([{ body: [] }]);
    expect(await repo.importOne({ ...fromRow(row).session, id: 'old-non-uuid' })).toBe(false);
    const options = fetcher.mock.calls[0][1] as RequestInit;
    const body = JSON.parse(String(options.body));
    expect(body.source_local_id).toBe('old-non-uuid');
    expect(body.id).not.toBe('old-non-uuid');
    expect(String(new Headers(options.headers).get('Prefer'))).toContain('ignore-duplicates');
  });
});
