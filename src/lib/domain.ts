import { topics, stages } from './curriculum';
import { type LearnerState, type Status, type StudySession } from './schema';

export const topicStatus = (state: LearnerState, id: string): Status =>
  state.progress.find((p) => p.topicId === id)?.status ?? 'not-started';
export function setProgress(
  state: LearnerState,
  topicId: string,
  status: Status,
  now = new Date().toISOString(),
): LearnerState {
  const previous = state.progress.find((p) => p.topicId === topicId);
  return {
    ...state,
    progress: [
      ...state.progress.filter((p) => p.topicId !== topicId),
      {
        topicId,
        status,
        startedAt: status === 'not-started' ? null : (previous?.startedAt ?? now),
        completedAt: status === 'completed' ? (previous?.completedAt ?? now) : null,
        updatedAt: now,
      },
    ],
  };
}
export function metrics(state: LearnerState) {
  const completed = topics.filter((t) => topicStatus(state, t.id) === 'completed').length;
  const inProgress = topics.filter((t) => topicStatus(state, t.id) === 'in-progress').length;
  const completedStageCount = stages.filter((stage) =>
    topics
      .filter((t) => t.stageId === stage.id)
      .every((t) => topicStatus(state, t.id) === 'completed'),
  ).length;
  // Stage 4 has two branches, but is counted as one of the six curriculum stages.
  const bothBranchesComplete = ['s4a', 's4b'].every((id) =>
    topics.filter((t) => t.stageId === id).every((t) => topicStatus(state, t.id) === 'completed'),
  );
  const completedStages =
    completedStageCount -
    ['s4a', 's4b'].filter((id) =>
      topics.filter((t) => t.stageId === id).every((t) => topicStatus(state, t.id) === 'completed'),
    ).length +
    Number(bothBranchesComplete);
  const next =
    topics.find((t) => topicStatus(state, t.id) === 'in-progress') ??
    topics.find((t) => topicStatus(state, t.id) !== 'completed');
  return {
    completed,
    inProgress,
    completedStages,
    percent: Math.round((completed / topics.length) * 100),
    next,
  };
}
export function dayKey(date: string | Date, timezone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(date));
  return ['year', 'month', 'day']
    .map((type) => parts.find((p) => p.type === type)!.value)
    .join('-');
}
export function shiftDay(key: string, offset: number) {
  const date = new Date(`${key}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}
export function activity(sessions: StudySession[], timezone: string, now = new Date()) {
  const today = dayKey(now, timezone);
  const minutes: Record<string, number> = {};
  for (const session of sessions) {
    const day = dayKey(session.date, timezone);
    minutes[day] = (minutes[day] ?? 0) + session.durationMinutes;
  }
  let cursor = minutes[today] ? today : shiftDay(today, -1);
  let streak = 0;
  while (minutes[cursor] > 0) {
    streak++;
    cursor = shiftDay(cursor, -1);
  }
  const days = Array.from({ length: 364 }, (_, i) => {
    const date = shiftDay(today, i - 363);
    return { date, minutes: minutes[date] ?? 0 };
  });
  return {
    today,
    todayMinutes: minutes[today] ?? 0,
    streak,
    days,
    totalMinutes: sessions.reduce((sum, s) => sum + s.durationMinutes, 0),
  };
}
