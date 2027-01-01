'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { getSupabase } from '@/lib/supabase/client';
import { sessionRepository, type CloudSession } from '@/lib/session-repository';
import type { StudySession } from '@/lib/schema';

function message(cause: unknown) {
  return cause && typeof cause === 'object' && 'message' in cause
    ? String(cause.message)
    : 'Cloud request failed. Check your connection and try again.';
}
const modeKey = 'ai-engineer-journey:session-source';
export function useCloudSessions() {
  const [client] = useState(getSupabase);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!client);
  const [cloudMode, setCloudMode] = useState(false);
  const [rows, setRows] = useState<CloudSession[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const identity = useRef<string | null>(null);
  const generation = useRef(0);
  const request = useRef(0);
  const lock = useRef(false);
  const refresh = useCallback(async () => {
    const id = identity.current;
    if (!client || !id || lock.current) return;
    const epoch = generation.current;
    const ticket = ++request.current;
    setLoading(true);
    try {
      const data = await sessionRepository(client, id).list();
      if (epoch !== generation.current || ticket !== request.current) return;
      setRows(data);
      setLoaded(true);
      setError(null);
    } catch (cause) {
      if (epoch === generation.current && ticket === request.current) setError(message(cause));
    } finally {
      if (epoch === generation.current && ticket === request.current) setLoading(false);
    }
  }, [client]);
  useEffect(() => {
    if (!client) return;
    let active = true;
    const selectCloud = (value: boolean) => {
      setCloudMode(value);
      try {
        localStorage.setItem(modeKey, value ? 'cloud' : 'local');
      } catch {
        /* Mode remains explicit for this visit. */
      }
    };
    try {
      // An expired login must never silently turn a cloud draft into a local write.
      if (localStorage.getItem(modeKey) === 'cloud')
        queueMicrotask(() => {
          if (active) setCloudMode(true);
        });
    } catch {
      /* Browser storage can be unavailable in local mode. */
    }
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      const next = session?.user ?? null;
      if (next) selectCloud(true);
      if (identity.current !== (next?.id ?? null)) {
        identity.current = next?.id ?? null;
        generation.current++;
        request.current++;
        lock.current = false;
        setRows([]);
        setLoaded(false);
        setBusy(false);
        setLoading(!!next);
        setError(null);
      }
      setUser(next);
      setAuthReady(true);
    });
    void client.auth
      .initialize()
      .then(({ error }) => {
        if (active && error) {
          setError(error.message);
          setAuthReady(true);
        }
      })
      .catch((cause) => {
        if (active) {
          setError(message(cause));
          setAuthReady(true);
        }
      });
    const invalidate = () => {
      generation.current++;
    };
    return () => {
      active = false;
      data.subscription.unsubscribe();
      invalidate();
    };
  }, [client]);
  const userId = user?.id;
  useEffect(() => {
    if (!userId) return;
    // Defer data requests outside the Auth callback to avoid SDK lock contention.
    const timer = window.setTimeout(() => void refresh(), 0);
    const onFocus = () => {
      if (document.visibilityState === 'visible') void refresh();
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
    };
  }, [userId, refresh]);

  async function mutate<T>(
    operation: (
      repo: ReturnType<typeof sessionRepository>,
      stillCurrent: () => boolean,
    ) => Promise<T>,
  ): Promise<T> {
    const id = identity.current;
    if (!client || !id) throw new Error('Sign in again before saving cloud sessions.');
    if (lock.current || !loaded || loading)
      throw new Error('Wait for sessions to finish loading, then try again.');
    const epoch = generation.current;
    const current = () => epoch === generation.current && identity.current === id;
    lock.current = true;
    ++request.current;
    setLoading(false);
    setBusy(true);
    setError(null);
    try {
      const result = await operation(sessionRepository(client, id), current);
      if (!current())
        throw new Error('The account changed. Reopen the form for your current workspace.');
      return result;
    } catch (cause) {
      if (current()) setError(message(cause));
      throw new Error(message(cause));
    } finally {
      if (current()) {
        lock.current = false;
        setBusy(false);
      }
    }
  }
  return {
    mode: cloudMode || user ? ('cloud' as const) : ('local' as const),
    configured: !!client,
    user,
    authReady,
    rows,
    loading,
    loaded,
    busy,
    error,
    refresh,
    async signIn(email: string) {
      if (!client) throw new Error('Supabase is not configured.');
      const { error } = await client.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${location.origin}/settings` },
      });
      if (error) throw new Error(error.message);
    },
    async signOut() {
      if (lock.current) throw new Error('Wait for the current save to finish before signing out.');
      const result = await client?.auth.signOut({ scope: 'local' });
      if (result?.error) throw new Error(result.error.message);
      setCloudMode(false);
      try {
        localStorage.setItem(modeKey, 'local');
      } catch {
        /* In-memory choice still applies. */
      }
    },
    save: (session: StudySession, version?: string) =>
      mutate(async (repo, current) => {
        const saved = await repo.save(session, version);
        if (current())
          setRows((old) => [...old.filter((r) => r.session.id !== saved.session.id), saved]);
      }),
    remove: (id: string, version: string) =>
      mutate(async (repo, current) => {
        await repo.remove(id, version);
        if (current()) setRows((old) => old.filter((r) => r.session.id !== id));
      }),
    importSessions: (sessions: StudySession[]) =>
      mutate(async (repo, current) => {
        let inserted = 0;
        let skipped = 0;
        try {
          for (const session of sessions) {
            if (!current()) throw new Error('Account changed; import stopped.');
            const added = await repo.importOne(session);
            if (added) inserted++;
            else skipped++;
          }
        } catch (cause) {
          throw new Error(
            `${inserted} imported, ${skipped} already present. Import stopped: ${message(cause)} Retry the same source to continue safely.`,
          );
        } finally {
          if (current()) {
            try {
              const data = await repo.list();
              if (current()) setRows(data);
            } catch {
              if (current())
                setError('Import may have saved data. Reload sessions before continuing.');
            }
          }
        }
        return { inserted, skipped };
      }),
  };
}
