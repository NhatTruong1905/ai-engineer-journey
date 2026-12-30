import { createInitialState, stateSchema, type LearnerState } from './schema';

export const STORAGE_KEY = 'ai-engineer-journey:v1';
export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}
export function parseBackup(raw: string): LearnerState {
  if (new Blob([raw]).size > 10 * 1024 * 1024) throw new Error('Backup exceeds the 10 MB limit.');
  const result = stateSchema.safeParse(JSON.parse(raw));
  if (!result.success)
    throw new Error(
      'Invalid backup: unsupported schema, invalid fields, timestamps, or references.',
    );
  if (result.data.sessions.some((session) => Date.parse(session.date) > Date.now()))
    throw new Error('Backup contains future study sessions.');
  return result.data;
}
export function loadState(storage: StorageLike): {
  state: LearnerState;
  error: string | null;
  blocked: boolean;
} {
  let raw: string | null;
  try {
    raw = storage.getItem(STORAGE_KEY);
  } catch {
    return {
      state: createInitialState(),
      blocked: false,
      error:
        'Browser storage is unavailable. Changes will remain in memory only. Export a backup before leaving.',
    };
  }
  try {
    return {
      state: raw === null ? createInitialState() : parseBackup(raw),
      error: null,
      blocked: false,
    };
  } catch {
    return {
      state: createInitialState(),
      error:
        'Saved data could not be loaded. Your existing storage has been preserved. Export the stored data or import a valid backup before continuing.',
      blocked: true,
    };
  }
}
export function saveState(storage: StorageLike, state: LearnerState) {
  storage.setItem(STORAGE_KEY, JSON.stringify(stateSchema.parse(state)));
}
