import { z } from 'zod';
import { sources, stages, topics } from './curriculum';

export const statuses = ['not-started', 'in-progress', 'completed'] as const;
export const statusLabels = {
  'not-started': 'Not Started',
  'in-progress': 'In Progress',
  completed: 'Completed',
};
const id = z.string().min(1).max(150);
const title = z.string().trim().min(1).max(200);
const text = z.string().trim().max(20000);
const timestamp = z.iso.datetime({ offset: true });
const status = z.enum(statuses);
const topicId = id.refine((value) => topics.some((topic) => topic.id === value), 'Unknown topic');
const stageId = id.refine((value) => stages.some((stage) => stage.id === value), 'Unknown stage');
export const safeUrl = z
  .string()
  .max(2000)
  .refine((value) => {
    if (value === '') return true;
    try {
      return ['http:', 'https:'].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  }, 'Use a valid http:// or https:// URL');
export const noteSchema = z
  .object({ id, topicId, content: text.min(1), createdAt: timestamp, updatedAt: timestamp })
  .strict();
export const resourceSchema = z
  .object({
    id,
    topicId,
    title,
    url: safeUrl.refine(Boolean, 'URL is required'),
    kind: z.enum(['Documentation', 'Video', 'Course', 'Article']),
  })
  .strict();
export const projectSchema = z
  .object({
    id,
    stageId,
    title,
    description: text,
    status,
    milestones: z.array(z.object({ id, title, completed: z.boolean() }).strict()).max(100),
    repositoryUrl: safeUrl,
    demoUrl: safeUrl,
  })
  .strict();
export const sessionSchema = z
  .object({
    id,
    topicId,
    date: timestamp,
    durationMinutes: z.number().int().min(1).max(1440),
    summary: text.min(1),
  })
  .strict();
const progressSchema = z
  .object({
    topicId,
    status,
    startedAt: timestamp.nullable(),
    completedAt: timestamp.nullable(),
    updatedAt: timestamp,
  })
  .strict()
  .superRefine((p, ctx) => {
    if (
      (p.status === 'not-started' && (p.startedAt || p.completedAt)) ||
      (p.status !== 'not-started' && !p.startedAt) ||
      (p.status === 'completed') !== Boolean(p.completedAt) ||
      (p.startedAt && p.completedAt && Date.parse(p.completedAt) < Date.parse(p.startedAt))
    )
      ctx.addIssue({ code: 'custom', message: 'Inconsistent progress timestamps' });
  });
export const settingsSchema = z
  .object({
    timezone: z.string().refine((value) => {
      try {
        new Intl.DateTimeFormat('en', { timeZone: value });
        return true;
      } catch {
        return false;
      }
    }, 'Unknown IANA timezone'),
    dailyGoalMinutes: z.number().int().min(1).max(1440),
    schemaVersion: z.literal(1),
  })
  .strict();
export const stateSchema = z
  .object({
    schemaVersion: z.literal(1),
    progress: z.array(progressSchema).max(1000),
    notes: z.array(noteSchema).max(10000),
    resources: z.array(resourceSchema).max(10000),
    projects: z.array(projectSchema).max(1000),
    sessions: z.array(sessionSchema).max(50000),
    settings: settingsSchema,
  })
  .strict()
  .superRefine((state, ctx) => {
    for (const key of ['progress', 'notes', 'resources', 'projects', 'sessions'] as const) {
      const ids = state[key].map((item) => ('id' in item ? item.id : item.topicId));
      if (new Set(ids).size !== ids.length)
        ctx.addIssue({ code: 'custom', path: [key], message: 'Duplicate IDs' });
    }
    state.projects.forEach((project, i) => {
      if (new Set(project.milestones.map((m) => m.id)).size !== project.milestones.length)
        ctx.addIssue({ code: 'custom', path: ['projects', i], message: 'Duplicate milestone IDs' });
    });
  });
export type LearnerState = z.infer<typeof stateSchema>;
export type Status = (typeof statuses)[number];
export type Note = z.infer<typeof noteSchema>;
export type Resource = z.infer<typeof resourceSchema>;
export type Project = z.infer<typeof projectSchema>;
export type StudySession = z.infer<typeof sessionSchema>;

export function createInitialState(): LearnerState {
  return {
    schemaVersion: 1,
    progress: [],
    notes: [],
    sessions: [],
    resources: topics.flatMap((topic) =>
      topic.resources.map((key) => ({
        id: `seed-${topic.id}-${key}`,
        topicId: topic.id,
        ...sources[key],
        kind: 'Documentation' as const,
      })),
    ),
    projects: stages.map((stage) => ({
      id: `project-${stage.id}`,
      stageId: stage.id,
      title: stage.project,
      description: stage.deliverable,
      status: 'not-started' as const,
      milestones: stage.milestones.map((title, i) => ({
        id: `${stage.id}-m${i + 1}`,
        title,
        completed: false,
      })),
      repositoryUrl: '',
      demoUrl: '',
    })),
    settings: { timezone: 'Asia/Ho_Chi_Minh', dailyGoalMinutes: 120, schemaVersion: 1 },
  };
}
