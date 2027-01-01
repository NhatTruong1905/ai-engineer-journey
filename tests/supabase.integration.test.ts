import { createClient } from '@supabase/supabase-js';
import { expect, it } from 'vitest';
import { sessionRepository } from '../src/lib/session-repository';
import type { Database } from '../src/lib/supabase/database.types';

// Opt in only on an isolated test project with two pre-created email/password users.
const enabled = process.env.SUPABASE_TEST_ALLOW_WRITES === 'true';
it.skipIf(!enabled)(
  'Supabase Auth, Data API, RLS, persistence, migration and account isolation',
  async () => {
    const url = process.env.SUPABASE_TEST_URL!;
    const key = process.env.SUPABASE_TEST_PUBLISHABLE_KEY!;
    const options = { auth: { persistSession: false, autoRefreshToken: false } };
    const a = createClient<Database>(url, key, options);
    const secondDevice = createClient<Database>(url, key, options);
    const b = createClient<Database>(url, key, options);
    const anon = createClient<Database>(url, key, options);
    const loginA = await a.auth.signInWithPassword({
      email: process.env.SUPABASE_TEST_EMAIL_A!,
      password: process.env.SUPABASE_TEST_PASSWORD_A!,
    });
    const loginB = await b.auth.signInWithPassword({
      email: process.env.SUPABASE_TEST_EMAIL_B!,
      password: process.env.SUPABASE_TEST_PASSWORD_B!,
    });
    expect(loginA.error).toBeNull();
    expect(loginB.error).toBeNull();
    const owner = loginA.data.user!.id;
    expect(owner).not.toBe(loginB.data.user!.id);
    const repo = sessionRepository(a, owner);
    const local = {
      id: crypto.randomUUID(),
      topicId: 'python-basics',
      date: '2026-01-01T00:00:00.000Z',
      durationMinutes: 25,
      summary: 'Automated integration fixture',
    };
    const createdIds = new Set<string>([local.id]);
    try {
      const saved = await repo.save(local);
      expect((await repo.list()).some((r) => r.session.id === local.id)).toBe(true);
      const refreshed = await a.auth.refreshSession();
      expect(refreshed.error).toBeNull();
      expect(refreshed.data.user?.id).toBe(owner);
      const secondLogin = await secondDevice.auth.signInWithPassword({
        email: process.env.SUPABASE_TEST_EMAIL_A!,
        password: process.env.SUPABASE_TEST_PASSWORD_A!,
      });
      expect(secondLogin.error).toBeNull();
      expect(secondLogin.data.user?.id).toBe(owner);
      expect(
        (await sessionRepository(secondDevice, owner).list()).some(
          (r) => r.session.id === local.id,
        ),
      ).toBe(true);
      expect((await repo.save(local)).session.id).toBe(local.id);
      expect(
        (await anon.from('study_sessions').select('*').eq('id', local.id)).error,
      ).not.toBeNull();
      expect((await b.from('study_sessions').select('*').eq('id', local.id)).data).toEqual([]);
      expect(
        (
          await b
            .from('study_sessions')
            .update({ summary: 'Unauthorized' })
            .eq('id', local.id)
            .select()
        ).data,
      ).toEqual([]);
      expect((await b.from('study_sessions').delete().eq('id', local.id).select()).data).toEqual(
        [],
      );
      expect(
        (
          await b.from('study_sessions').insert({
            id: crypto.randomUUID(),
            user_id: owner,
            topic_id: local.topicId,
            studied_at: local.date,
            duration_minutes: 1,
            summary: 'Unauthorized',
          })
        ).error,
      ).not.toBeNull();
      const changed = await repo.save({ ...local, summary: 'Edited fixture' }, saved.version);
      await expect(
        repo.save({ ...local, summary: 'Stale fixture' }, saved.version),
      ).rejects.toThrow(/changed/);
      await expect(repo.remove(local.id, saved.version)).rejects.toThrow(/changed/);
      const source = { ...local, id: `test-import-${crypto.randomUUID()}` };
      expect(await repo.importOne(source)).toBe(true);
      for (const row of await repo.list())
        if (row.sourceLocalId === source.id) createdIds.add(row.session.id);
      expect(await repo.importOne(source)).toBe(false);
      await repo.remove(local.id, changed.version);
      expect((await repo.list()).some((r) => r.session.id === local.id)).toBe(false);
    } finally {
      const cleanup = await a
        .from('study_sessions')
        .delete()
        .in('id', [...createdIds]);
      expect(cleanup.error).toBeNull();
      const remaining = await a
        .from('study_sessions')
        .select('id')
        .in('id', [...createdIds]);
      expect(remaining.error).toBeNull();
      expect(remaining.data).toEqual([]);
      await Promise.all([a.auth.signOut(), b.auth.signOut(), secondDevice.auth.signOut()]);
    }
  },
  60000,
);
