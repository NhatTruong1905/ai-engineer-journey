'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { type LearnerState, stateSchema, createInitialState } from '@/lib/schema';
import { loadState, saveState, STORAGE_KEY } from '@/lib/storage';
import { useCloudSessions } from './use-cloud-sessions';
import { sessionSchema, type StudySession } from '@/lib/schema';

type Context = {
  state: LearnerState;
  localState: LearnerState;
  cloud: ReturnType<typeof useCloudSessions>;
  saveSession: (session: StudySession, version?: string) => Promise<void>;
  deleteSession: (id: string, version?: string) => Promise<void>;
  now: Date;
  ready: boolean;
  error: string | null;
  blocked: boolean;
  update: (updater: (state: LearnerState) => LearnerState, recovery?: boolean) => boolean;
  dismiss: () => void;
};
const JourneyContext = createContext<Context | null>(null);
export function JourneyProvider({ children }: { children: ReactNode }) {
  const cloud = useCloudSessions();
  const [state, setState] = useState(createInitialState);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [unsaved, setUnsaved] = useState(false);
  useEffect(() => {
    let result: ReturnType<typeof loadState>;
    try {
      result = loadState(window.localStorage);
    } catch {
      result = {
        state: createInitialState(),
        blocked: false,
        error:
          'Browser storage is unavailable. Changes will remain in memory only. Export a backup before leaving.',
      };
    }
    // Hydrate only after mount; never persist defaults over existing learner data.
    /* eslint-disable react-hooks/set-state-in-effect */
    setState(result.state);
    setError(result.error);
    setBlocked(result.blocked);
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        setBlocked(true);
        setError(
          'Data changed in another tab. Reload to use that version, or export your current work before restoring a backup.',
        );
      }
    };
    window.addEventListener('storage', handleStorage);
    const clock = window.setInterval(() => setNow(new Date()), 60_000);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.clearInterval(clock);
    };
  }, []);
  useEffect(() => {
    if (!unsaved) return;
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener('beforeunload', warnBeforeLeaving);
    return () => window.removeEventListener('beforeunload', warnBeforeLeaving);
  }, [unsaved]);
  function update(updater: (state: LearnerState) => LearnerState, recovery = false) {
    if (!ready || (blocked && !recovery)) return false;
    const result = stateSchema.safeParse(updater(state));
    if (!result.success) {
      setError('The change contains invalid data. Please check your input.');
      return false;
    }
    try {
      saveState(window.localStorage, result.data);
      setError(null);
      setBlocked(false);
      setUnsaved(false);
    } catch {
      if (blocked) {
        setError(
          'Recovery could not be saved because browser storage is full or unavailable. The original stored data has been preserved.',
        );
        return false;
      }
      setError(
        'Changes are in memory only: browser storage is full or unavailable. Export a backup before leaving.',
      );
      setUnsaved(true);
    }
    setState(result.data);
    return true;
  }
  return (
    <JourneyContext.Provider
      value={{
        state:
          cloud.mode === 'cloud' ? { ...state, sessions: cloud.rows.map((r) => r.session) } : state,
        localState: state,
        cloud,
        async saveSession(session, version) {
          if (cloud.user) {
            await cloud.save(session, version);
            return;
          }
          if (cloud.mode === 'cloud')
            throw new Error(
              'Your cloud session expired. Sign in again or explicitly choose local mode in Settings.',
            );
          if (!cloud.authReady) throw new Error('Wait for authentication to finish.');
          const parsed = sessionSchema.parse(session);
          if (Date.parse(parsed.date) > Date.now())
            throw new Error('Choose a time in the past or present.');
          if (
            !update((s) => ({
              ...s,
              sessions: [...s.sessions.filter((v) => v.id !== parsed.id), parsed],
            }))
          )
            throw new Error('Session could not be saved. Check the storage notice.');
        },
        async deleteSession(id, version) {
          if (cloud.user) {
            if (!version) throw new Error('Reload sessions before deleting.');
            await cloud.remove(id, version);
            return;
          }
          if (cloud.mode === 'cloud')
            throw new Error('Sign in again before changing cloud sessions.');
          if (
            !cloud.authReady ||
            !update((s) => ({ ...s, sessions: s.sessions.filter((v) => v.id !== id) }))
          )
            throw new Error('Session could not be deleted.');
        },
        now,
        ready: ready && cloud.authReady,
        error,
        blocked,
        update,
        dismiss: () => setError(null),
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
}
export function useJourney() {
  const value = useContext(JourneyContext);
  if (!value) throw new Error('JourneyProvider is required');
  return value;
}
