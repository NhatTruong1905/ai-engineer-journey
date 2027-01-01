import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { topics } from '../src/lib/curriculum';

// PostgreSQL executes the actual migration and RLS. This auth.uid fixture does
// not replace the separate Supabase Auth/Data API integration test.
const db = new PGlite();
const a = '00000000-0000-4000-8000-000000000001';
const b = '00000000-0000-4000-8000-000000000002';
const sid = '10000000-0000-4000-8000-000000000001';
const migration = readFileSync('supabase/migrations/20270101000000_study_sessions.sql', 'utf8');
beforeAll(async () => {
  await db.exec(`
    create role anon; create role authenticated;
    create schema auth;
    create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql stable as
      'select nullif(current_setting(''request.jwt.claim.sub'', true), '''')::uuid';
    grant usage on schema auth, public to anon, authenticated;
    grant execute on function auth.uid() to anon, authenticated;
    insert into auth.users values ('${a}'), ('${b}');
  `);
  await db.exec(migration);
}, 30000);
afterAll(() => db.close());
async function asUser<T>(user: string | null, work: () => Promise<T>) {
  await db.exec(`set role ${user ? 'authenticated' : 'anon'};`);
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [user ?? '']);
  try {
    return await work();
  } finally {
    await db.exec('reset role');
  }
}
const insert = (
  owner: string,
  id = sid,
  overrides: { topic?: string; time?: string; minutes?: number; summary?: string } = {},
) =>
  db.query(
    `insert into public.study_sessions(id,user_id,topic_id,studied_at,duration_minutes,summary,source_local_id)
   values ($1,$2,$3,$4,$5,$6,'legacy-session') returning *`,
    [
      id,
      owner,
      overrides.topic ?? topics[0].id,
      overrides.time ?? '2026-01-01T00:00:00Z',
      overrides.minutes ?? 30,
      overrides.summary ?? '  SQL practice  ',
    ],
  );
describe('study sessions migration on embedded PostgreSQL', () => {
  it('keeps the database topic allowlist aligned with the curriculum', () => {
    const sqlIds = migration
      .match(/topic_id in \(([\s\S]*?)\)/)![1]
      .match(/'([^']+)'/g)!
      .map((s) => s.slice(1, -1));
    expect(sqlIds).toEqual(topics.map((t) => t.id));
  });
  it('allows owner CRUD and denies anonymous and cross-account access', async () => {
    await asUser(a, async () => {
      expect((await insert(a)).rows).toHaveLength(1);
    });
    await asUser(null, async () => {
      await expect(db.query('select * from public.study_sessions')).rejects.toThrow(
        /permission denied/,
      );
      await expect(insert(a, crypto.randomUUID())).rejects.toThrow(/permission denied/);
    });
    await asUser(b, async () => {
      expect((await db.query('select * from public.study_sessions')).rows).toHaveLength(0);
      await expect(insert(a, crypto.randomUUID())).rejects.toThrow(/row-level security/);
      expect(
        (
          await db.query('update public.study_sessions set summary=$1 where id=$2 returning id', [
            'stolen',
            sid,
          ])
        ).rows,
      ).toHaveLength(0);
      expect(
        (await db.query('delete from public.study_sessions where id=$1 returning id', [sid])).rows,
      ).toHaveLength(0);
    });
    await asUser(a, async () => {
      expect(
        (await db.query<{ summary: string }>('select summary from public.study_sessions')).rows[0]
          .summary,
      ).toBe('SQL practice');
      await expect(
        db.query('update public.study_sessions set user_id=$1 where id=$2', [b, sid]),
      ).rejects.toThrow(/permission denied/);
      const before = (
        await db.query<{ updated_at: Date }>(
          'select updated_at from public.study_sessions where id=$1',
          [sid],
        )
      ).rows[0].updated_at;
      const after = (
        await db.query<{ updated_at: Date }>(
          'update public.study_sessions set summary=$1 where id=$2 and updated_at=$3 returning updated_at',
          ['Updated SQL practice', sid, before],
        )
      ).rows[0].updated_at;
      expect(new Date(after).getTime()).toBeGreaterThanOrEqual(new Date(before).getTime());
      expect(
        (
          await db.query(
            'update public.study_sessions set summary=$1 where id=$2 and updated_at=$3 returning id',
            ['stale edit', sid, before],
          )
        ).rows,
      ).toHaveLength(0);
      expect(
        (
          await db.query(
            'delete from public.study_sessions where id=$1 and updated_at=$2 returning id',
            [sid, after],
          )
        ).rows,
      ).toHaveLength(1);
    });
  });
  it('rejects invalid topics, empty summaries, invalid minutes and future study dates', async () => {
    await asUser(a, async () => {
      for (const overrides of [
        { topic: 'fake-topic' },
        { summary: '   ' },
        { minutes: 0 },
        { minutes: 1441 },
        { time: '2099-01-01T00:00:00Z' },
      ]) {
        await expect(insert(a, crypto.randomUUID(), overrides)).rejects.toThrow();
      }
    });
  });
  it('deduplicates imported source IDs per owner without overwriting cloud edits', async () => {
    await asUser(a, async () => {
      await insert(a);
      await db.query('update public.study_sessions set summary=$1 where id=$2', [
        'Cloud edit',
        sid,
      ]);
      expect(
        (
          await db.query(
            `insert into public.study_sessions(id,user_id,topic_id,studied_at,duration_minutes,summary,source_local_id)
        values ($1,$2,$3,'2026-01-01',20,'Original local','legacy-session') on conflict(user_id,source_local_id) do nothing returning id`,
            [crypto.randomUUID(), a, topics[0].id],
          )
        ).rows,
      ).toHaveLength(0);
      expect(
        (await db.query<{ summary: string }>('select summary from public.study_sessions')).rows[0]
          .summary,
      ).toBe('Cloud edit');
    });
    await asUser(b, async () => {
      expect((await insert(b, crypto.randomUUID())).rows).toHaveLength(1);
    });
  });
});
