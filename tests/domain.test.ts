import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { stages, topics, stageTopics } from '../src/lib/curriculum';
import { createInitialState, stateSchema } from '../src/lib/schema';
import { metrics, setProgress, activity, dayKey, shiftDay } from '../src/lib/domain';
import { parseBackup, loadState, saveState, STORAGE_KEY } from '../src/lib/storage';

describe('official curriculum and honest progress', () => {
  it('covers every source checklist item and both Stage 4 branches', () => {
    const source = readFileSync('docs/product/AI_ENGINEER_ROADMAP.md', 'utf8');
    const learningPart = source.split('## 3.')[0];
    expect(topics).toHaveLength((learningPart.match(/-\s+\[ \]/g) ?? []).length);
    expect(new Set(topics.map((t) => t.id)).size).toBe(40);
    expect(stages.map((s) => s.id)).toEqual(['s1', 's2', 's3', 's4a', 's4b', 's5', 's6']);
    for (const t of topics) {
      expect(t.acceptanceCriteria.length).toBeGreaterThan(0);
      expect(t.resources.length).toBeGreaterThan(0);
      expect(t.prerequisites.every((id) => topics.some((p) => p.id === id))).toBe(true);
    }
  });
  it('starts empty and does not infer completion from notes, milestones or sessions', () => {
    const state = createInitialState();
    expect(stateSchema.safeParse(state).success).toBe(true);
    expect(metrics(state)).toMatchObject({
      completed: 0,
      inProgress: 0,
      percent: 0,
      completedStages: 0,
    });
    expect(state.sessions).toEqual([]);
    expect(state.notes).toEqual([]);
    state.projects[0].milestones.forEach((m) => {
      m.completed = true;
    });
    expect(metrics(state).completed).toBe(0);
  });
  it('handles timestamps, reopening and clearing a topic', () => {
    const a = '2026-12-01T12:00:00Z',
      b = '2026-12-02T12:00:00Z';
    let s = setProgress(createInitialState(), 'python-basics', 'in-progress', a);
    expect(metrics(s)).toMatchObject({ inProgress: 1, completed: 0 });
    s = setProgress(s, 'python-basics', 'completed', b);
    expect(s.progress[0]).toMatchObject({ startedAt: a, completedAt: b });
    expect(metrics(s).percent).toBe(3);
    s = setProgress(s, 'python-basics', 'in-progress', b);
    expect(s.progress[0].completedAt).toBeNull();
    s = setProgress(s, 'python-basics', 'not-started', b);
    expect(s.progress[0]).toMatchObject({ startedAt: null, completedAt: null });
  });
  it('counts Stage 4 only after both branches complete', () => {
    let s = createInitialState();
    for (const t of stageTopics('s4a')) s = setProgress(s, t.id, 'completed');
    expect(metrics(s).completedStages).toBe(0);
    for (const t of stageTopics('s4b')) s = setProgress(s, t.id, 'completed');
    expect(metrics(s).completedStages).toBe(1);
    for (const t of topics) s = setProgress(s, t.id, 'completed');
    expect(metrics(s)).toMatchObject({ completedStages: 6, percent: 100, next: undefined });
  });
});

describe('timezone-aware activity', () => {
  const session = (date: string, durationMinutes = 30) => ({
    id: date,
    topicId: 'python-basics',
    date,
    durationMinutes,
    summary: 'Practice',
  });
  it('groups midnight in the chosen timezone', () => {
    expect(dayKey('2026-12-01T18:00:00Z', 'Asia/Ho_Chi_Minh')).toBe('2026-12-02');
    expect(dayKey('2026-12-01T18:00:00Z', 'America/Los_Angeles')).toBe('2026-12-01');
    const result = activity(
      [session('2026-12-01T18:00:00Z'), session('2026-12-02T01:00:00Z', 20)],
      'Asia/Ho_Chi_Minh',
      new Date('2026-12-02T05:00:00Z'),
    );
    expect(result.todayMinutes).toBe(50);
    expect(result.streak).toBe(1);
    expect(result.days).toHaveLength(364);
  });
  it('keeps yesterday streak alive, breaks gaps and ignores older isolated days', () => {
    const now = new Date('2026-12-10T12:00:00Z');
    expect(activity([], 'UTC', now).streak).toBe(0);
    expect(
      activity(
        [
          session('2026-12-09T10:00:00Z'),
          session('2026-12-08T10:00:00Z'),
          session('2026-12-06T10:00:00Z'),
        ],
        'UTC',
        now,
      ).streak,
    ).toBe(2);
    expect(activity([session('2026-12-08T10:00:00Z')], 'UTC', now).streak).toBe(0);
  });
  it('uses calendar days through DST and leap days', () => {
    expect(shiftDay('2024-03-01', -1)).toBe('2024-02-29');
    const result = activity(
      [session('2026-03-08T06:00:00Z'), session('2026-03-09T05:00:00Z')],
      'America/New_York',
      new Date('2026-03-09T12:00:00Z'),
    );
    expect(result.streak).toBe(2);
  });
});

describe('backup validation and persistence', () => {
  it('rejects oversized backup files before parsing', () => {
    expect(() => parseBackup(' '.repeat(10 * 1024 * 1024 + 1))).toThrow('10 MB');
  });
  it('round-trips the entire state', () => {
    const s = setProgress(createInitialState(), 'python-basics', 'completed');
    const values = new Map<string, string>();
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => {
        values.set(key, value);
      },
    };
    saveState(storage, s);
    expect(loadState(storage).state).toEqual(s);
    expect(parseBackup(values.get(STORAGE_KEY)!)).toEqual(s);
  });
  it('preserves corrupt storage and blocks silent overwrites', () => {
    let writes = 0;
    const storage = {
      getItem: () => '{bad',
      setItem: () => {
        writes++;
      },
    };
    expect(loadState(storage).blocked).toBe(true);
    expect(writes).toBe(0);
    expect(
      loadState({
        ...storage,
        getItem: () => {
          throw new Error('Denied');
        },
      }).error,
    ).toBeTruthy();
    expect(() =>
      saveState(
        {
          ...storage,
          setItem: () => {
            throw new Error('Quota');
          },
        },
        createInitialState(),
      ),
    ).toThrow('Quota');
  });
  it.each([
    'version',
    'unsafe URL',
    'unknown topic',
    'duplicate ID',
    'invalid timezone',
    'timestamp',
    'future session',
    'unknown field',
    'duplicate milestone',
  ])('rejects %s', (which) => {
    const s = createInitialState();
    if (which === 'version') Object.assign(s, { schemaVersion: 999 });
    if (which === 'unsafe URL') s.resources[0].url = 'javascript:alert(1)';
    if (which === 'unknown topic') s.resources[0].topicId = 'nonexistent';
    if (which === 'duplicate ID') s.resources.push(s.resources[0]);
    if (which === 'invalid timezone') s.settings.timezone = 'invalid/zone';
    if (which === 'timestamp')
      s.progress.push({
        topicId: 'python-basics',
        status: 'completed',
        startedAt: null,
        completedAt: null,
        updatedAt: 'bad',
      });
    if (which === 'future session')
      s.sessions.push({
        id: 'future',
        topicId: 'python-basics',
        date: '2999-01-01T00:00:00Z',
        durationMinutes: 1,
        summary: 'future',
      });
    if (which === 'unknown field') Object.assign(s, { extra: true });
    if (which === 'duplicate milestone') s.projects[0].milestones.push(s.projects[0].milestones[0]);
    expect(() => parseBackup(JSON.stringify(s))).toThrow();
  });
});
