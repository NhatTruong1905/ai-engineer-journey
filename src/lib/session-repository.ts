import type { SupabaseClient } from '@supabase/supabase-js';
import { sessionSchema, type StudySession } from './schema';
import type { Database, SessionRow } from './supabase/database.types';

export type CloudSession = { session: StudySession; version: string; sourceLocalId: string | null };
export function fromRow(row: SessionRow): CloudSession {
  return {
    session: sessionSchema.parse({
      id: row.id,
      topicId: row.topic_id,
      date: row.studied_at,
      durationMinutes: row.duration_minutes,
      summary: row.summary,
    }),
    version: row.updated_at,
    sourceLocalId: row.source_local_id,
  };
}
export function toRow(session: StudySession, userId: string) {
  const value = sessionSchema.parse(session);
  if (Date.parse(value.date) > Date.now()) throw new Error('Choose a time in the past or present.');
  return {
    id: value.id,
    user_id: userId,
    topic_id: value.topicId,
    studied_at: value.date,
    duration_minutes: value.durationMinutes,
    summary: value.summary,
  };
}
const conflict =
  'This session changed on another device or was deleted. Reload sessions before editing again.';
export function sessionRepository(client: SupabaseClient<Database>, userId: string) {
  const table = () => client.from('study_sessions');
  return {
    async list(): Promise<CloudSession[]> {
      const result: CloudSession[] = [];
      let cursor: string | undefined;
      for (;;) {
        let query = table().select('*').eq('user_id', userId).order('id').limit(1000);
        if (cursor) query = query.gt('id', cursor);
        const { data, error } = await query;
        if (error) throw error;
        result.push(...data.map(fromRow));
        if (data.length < 1000) return result;
        cursor = data.at(-1)!.id;
      }
    },
    async save(session: StudySession, version?: string): Promise<CloudSession> {
      const row = toRow(session, userId);
      const matches = (saved: CloudSession) => {
        const a = saved.session;
        return (
          a.topicId === row.topic_id &&
          Date.parse(a.date) === Date.parse(row.studied_at) &&
          a.durationMinutes === row.duration_minutes &&
          a.summary === row.summary
        );
      };
      if (version) {
        const { data, error } = await table()
          .update({
            topic_id: row.topic_id,
            studied_at: row.studied_at,
            duration_minutes: row.duration_minutes,
            summary: row.summary,
          })
          .eq('user_id', userId)
          .eq('id', row.id)
          .eq('updated_at', version)
          .select()
          .maybeSingle();
        if (error) throw error;
        if (!data) {
          const existing = await table()
            .select('*')
            .eq('user_id', userId)
            .eq('id', row.id)
            .maybeSingle();
          if (existing.data && matches(fromRow(existing.data))) return fromRow(existing.data);
          throw new Error(conflict);
        }
        return fromRow(data);
      }
      const { data, error } = await table().insert(row).select().single();
      if (!error) return fromRow(data);
      // A previous attempt may have committed before its response was lost.
      if (error.code === '23505') {
        const existing = await table()
          .select('*')
          .eq('user_id', userId)
          .eq('id', row.id)
          .maybeSingle();
        if (existing.data) {
          const saved = fromRow(existing.data);
          if (matches(saved)) return saved;
          throw new Error(conflict);
        }
      }
      throw error;
    },
    async remove(id: string, version: string) {
      const { data, error } = await table()
        .delete()
        .eq('user_id', userId)
        .eq('id', id)
        .eq('updated_at', version)
        .select('id');
      if (error) throw error;
      if (!data.length) {
        const existing = await table()
          .select('id')
          .eq('user_id', userId)
          .eq('id', id)
          .maybeSingle();
        if (existing.error) throw existing.error;
        if (existing.data) throw new Error(conflict);
      }
    },
    async importOne(session: StudySession) {
      const row = toRow({ ...session, id: crypto.randomUUID() }, userId);
      const { data, error } = await table()
        .upsert(
          { ...row, source_local_id: session.id },
          {
            onConflict: 'user_id,source_local_id',
            ignoreDuplicates: true,
          },
        )
        .select('id');
      if (error) throw error;
      return data.length > 0;
    },
  };
}
