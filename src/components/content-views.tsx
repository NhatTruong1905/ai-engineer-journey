'use client';
import { Suspense, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { Plus, Pencil, Trash2, ExternalLink, BookOpen, CodeXml, Globe, Check } from 'lucide-react';
import { topics, stages } from '@/lib/curriculum';
import {
  type Note,
  type Resource,
  type Project,
  type Status,
  resourceSchema,
  noteSchema,
  projectSchema,
  statuses,
  statusLabels,
} from '@/lib/schema';
import { useJourney } from './journey-provider';
import { Button } from './ui/button';
import { Modal } from './ui/dialog';
import {
  EmptyState,
  SearchField,
  TopicSelect,
  StageSelect,
  StatusBadge,
  StatusSelect,
  ProgressBar,
} from './shared';

function getFormError(event: { error: { issues: { message: string }[] } }) {
  return event.error.issues[0]?.message ?? 'Please check your input.';
}
function ConfirmDelete({
  title,
  open,
  onClose,
  onConfirm,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal
      open={open}
      onOpenChange={(v) => {
        if (!v) onClose();
      }}
      title={`Delete ${title}?`}
      description="This removes the item from your workspace. Export a backup first if you want to keep a copy."
    >
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="destructive" onClick={onConfirm}>
          Delete
        </Button>
      </div>
    </Modal>
  );
}

export function ResourcesView() {
  const { state, update, blocked } = useJourney();
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('all');
  const [kind, setKind] = useState('all');
  const [editing, setEditing] = useState<Resource | 'new' | null>(null);
  const [removing, setRemoving] = useState<Resource | null>(null);
  const filtered = state.resources.filter(
    (r) =>
      (topic === 'all' || r.topicId === topic) &&
      (kind === 'all' || r.kind === kind) &&
      `${r.title} ${topics.find((t) => t.id === r.topicId)?.title}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="toolbar">
        <SearchField value={search} onChange={setSearch} placeholder="Search resources…" />
        <TopicSelect value={topic} onChange={setTopic} all />
        <label className="field">
          Type
          <select value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="all">All types</option>
            {['Documentation', 'Video', 'Course', 'Article'].map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        <Button onClick={() => setEditing('new')}>
          <Plus size={16} />
          Add resource
        </Button>
      </div>
      <p className="view-caption">
        {filtered.length} resources · Curated starting references, plus anything you add.
      </p>
      {!filtered.length ? (
        <EmptyState title="No resources found">
          Add a useful reference or adjust your filters.
        </EmptyState>
      ) : (
        <div className="resource-grid">
          {filtered.map((r) => (
            <article key={r.id} className="panel resource-card">
              <div className="resource-card-top">
                <span className="icon-tile">
                  <BookOpen size={19} />
                </span>
                <span className="tag">{r.kind}</span>
              </div>
              <h2>
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.title}
                  <ExternalLink size={15} />
                </a>
              </h2>
              <p>{topics.find((t) => t.id === r.topicId)?.title}</p>
              <div className="card-bottom">
                <span>{new URL(r.url).hostname}</span>
                <div className="inline-actions">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Edit ${r.title}`}
                    onClick={() => setEditing(r)}
                  >
                    <Pencil size={15} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Delete ${r.title}`}
                    onClick={() => setRemoving(r)}
                  >
                    <Trash2 size={15} />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      {editing && (
        <ResourceEditor
          key={editing === 'new' ? 'new' : editing.id}
          resource={editing === 'new' ? undefined : editing}
          topic={topic === 'all' ? topics[0].id : topic}
          onClose={() => setEditing(null)}
        />
      )}
      <ConfirmDelete
        title="resource"
        open={!!removing}
        onClose={() => setRemoving(null)}
        onConfirm={() => {
          if (
            !blocked &&
            update((s) => ({ ...s, resources: s.resources.filter((r) => r.id !== removing?.id) }))
          )
            setRemoving(null);
        }}
      />
    </>
  );
}
function ResourceEditor({
  resource,
  topic,
  onClose,
}: {
  resource?: Resource;
  topic: string;
  onClose: () => void;
}) {
  const { update, blocked } = useJourney();
  const [title, setTitle] = useState(resource?.title ?? '');
  const [url, setUrl] = useState(resource?.url ?? '');
  const [topicId, setTopicId] = useState(resource?.topicId ?? topic);
  const [kind, setKind] = useState<Resource['kind']>(resource?.kind ?? 'Documentation');
  const [error, setError] = useState('');
  function submit(e: FormEvent) {
    e.preventDefault();
    const parsed = resourceSchema.safeParse({
      id: resource?.id ?? crypto.randomUUID(),
      topicId,
      title,
      url: url.trim(),
      kind,
    });
    if (!parsed.success) {
      setError(getFormError(parsed));
      return;
    }
    if (
      update((s) => ({
        ...s,
        resources: [...s.resources.filter((r) => r.id !== parsed.data.id), parsed.data],
      }))
    )
      onClose();
  }
  return (
    <Modal
      open
      onOpenChange={(v) => {
        if (!v) onClose();
      }}
      title={resource ? 'Edit resource' : 'Add resource'}
    >
      <form onSubmit={submit} className="form-stack">
        <label className="field">
          Title
          <input
            required
            maxLength={200}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label className="field">
          URL
          <input
            type="url"
            required
            placeholder="https://…"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </label>
        <TopicSelect value={topicId} onChange={setTopicId} />
        <label className="field">
          Type
          <select value={kind} onChange={(e) => setKind(e.target.value as Resource['kind'])}>
            {['Documentation', 'Video', 'Course', 'Article'].map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        <div className="dialog-actions">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={blocked}>
            Save resource
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export function NotesView() {
  return (
    <Suspense fallback={<div className="loading">Loading notes…</div>}>
      <NotesFromQuery />
    </Suspense>
  );
}
function NotesFromQuery() {
  const params = useSearchParams();
  return <NotesContent key={params.toString()} initialTopic={params.get('topic') ?? 'all'} />;
}
function NotesContent({ initialTopic }: { initialTopic: string }) {
  const { state, update, blocked } = useJourney();
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState(
    topics.some((t) => t.id === initialTopic) ? initialTopic : 'all',
  );
  const [editing, setEditing] = useState<Note | 'new' | null>(null);
  const [removing, setRemoving] = useState<Note | null>(null);
  const filtered = state.notes
    .filter(
      (n) =>
        (topic === 'all' || n.topicId === topic) &&
        n.content.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return (
    <>
      <div className="toolbar">
        <SearchField value={search} onChange={setSearch} placeholder="Search notes…" />
        <TopicSelect value={topic} onChange={setTopic} all />
        <Button onClick={() => setEditing('new')}>
          <Plus size={16} />
          New note
        </Button>
      </div>
      <p className="view-caption">
        {filtered.length} notes · Keep explanations, questions and evidence of practice.
      </p>
      {!filtered.length ? (
        <EmptyState title="A space for your own understanding">
          Write your first note after a lesson or practice session.
        </EmptyState>
      ) : (
        <div className="notes-grid">
          {filtered.map((note) => (
            <article className="panel note-card" key={note.id}>
              <div className="card-bottom">
                <span className="tag">
                  {
                    stages.find((s) => s.id === topics.find((t) => t.id === note.topicId)?.stageId)
                      ?.title
                  }
                </span>
                <div className="inline-actions">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Edit note"
                    onClick={() => setEditing(note)}
                  >
                    <Pencil size={15} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Delete note"
                    onClick={() => setRemoving(note)}
                  >
                    <Trash2 size={15} />
                  </Button>
                </div>
              </div>
              <h2>{topics.find((t) => t.id === note.topicId)?.title}</h2>
              <p className="note-content">{note.content}</p>
              <small className="muted">
                Updated{' '}
                {new Date(note.updatedAt).toLocaleString('en', {
                  timeZone: state.settings.timezone,
                })}
              </small>
            </article>
          ))}
        </div>
      )}
      {editing && (
        <NoteEditor
          key={editing === 'new' ? 'new' : editing.id}
          note={editing === 'new' ? undefined : editing}
          topic={topic === 'all' ? topics[0].id : topic}
          onClose={() => setEditing(null)}
        />
      )}
      <ConfirmDelete
        title="note"
        open={!!removing}
        onClose={() => setRemoving(null)}
        onConfirm={() => {
          if (
            !blocked &&
            update((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== removing?.id) }))
          )
            setRemoving(null);
        }}
      />
    </>
  );
}
function NoteEditor({ note, topic, onClose }: { note?: Note; topic: string; onClose: () => void }) {
  const { update, blocked } = useJourney();
  const [topicId, setTopicId] = useState(note?.topicId ?? topic);
  const [content, setContent] = useState(note?.content ?? '');
  const [error, setError] = useState('');
  function submit(e: FormEvent) {
    e.preventDefault();
    const now = new Date().toISOString();
    const parsed = noteSchema.safeParse({
      id: note?.id ?? crypto.randomUUID(),
      topicId,
      content,
      createdAt: note?.createdAt ?? now,
      updatedAt: now,
    });
    if (!parsed.success) {
      setError(getFormError(parsed));
      return;
    }
    if (
      update((s) => ({
        ...s,
        notes: [...s.notes.filter((n) => n.id !== parsed.data.id), parsed.data],
      }))
    )
      onClose();
  }
  return (
    <Modal
      open
      onOpenChange={(v) => {
        if (!v) onClose();
      }}
      title={note ? 'Edit note' : 'New note'}
    >
      <form onSubmit={submit} className="form-stack">
        <TopicSelect value={topicId} onChange={setTopicId} />
        <label className="field">
          Your note
          <textarea
            required
            rows={9}
            maxLength={20000}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What did you learn? Explain it in your own words. Add links to your practice or questions for later."
          />
        </label>
        <p className="hint">
          Plain text is preserved exactly as text. Saving a note never changes topic progress.
        </p>
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        <div className="dialog-actions">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={blocked}>
            Save note
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export function ProjectsView() {
  return (
    <Suspense fallback={<div className="loading">Loading projects…</div>}>
      <ProjectsFromQuery />
    </Suspense>
  );
}
function ProjectsFromQuery() {
  const params = useSearchParams();
  return <ProjectsContent key={params.toString()} initialStage={params.get('stage') ?? 'all'} />;
}
function ProjectsContent({ initialStage }: { initialStage: string }) {
  const { state, update, blocked } = useJourney();
  const [search, setSearch] = useState('');
  const [stage, setStage] = useState(
    stages.some((s) => s.id === initialStage) ? initialStage : 'all',
  );
  const [status, setStatus] = useState('all');
  const [editing, setEditing] = useState<Project | 'new' | null>(null);
  const [removing, setRemoving] = useState<Project | null>(null);
  const filtered = state.projects.filter(
    (p) =>
      (stage === 'all' || p.stageId === stage) &&
      (status === 'all' || p.status === status) &&
      `${p.title} ${p.description}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="toolbar">
        <SearchField value={search} onChange={setSearch} placeholder="Search projects…" />
        <StageSelect value={stage} onChange={setStage} all />
        <label className="field">
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {statusLabels[s]}
              </option>
            ))}
          </select>
        </label>
        <Button onClick={() => setEditing('new')}>
          <Plus size={16} />
          New project
        </Button>
      </div>
      <p className="view-caption">
        {filtered.length} projects · Milestones track deliverables. Topic progress stays under your
        control.
      </p>
      {!filtered.length ? (
        <EmptyState title="No projects found">Add a project or adjust your filters.</EmptyState>
      ) : (
        <div className="projects-grid">
          {filtered.map((p) => {
            const done = p.milestones.filter((m) => m.completed).length;
            const pct = p.milestones.length ? Math.round((done / p.milestones.length) * 100) : 0;
            return (
              <article className="panel project-card" key={p.id}>
                <div className="card-bottom">
                  <span className="tag">
                    STAGE {stages.find((s) => s.id === p.stageId)?.number}
                  </span>
                  <StatusBadge status={p.status} />
                </div>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <div className="milestone-heading">
                  <span>Milestones</span>
                  <span>
                    {done}/{p.milestones.length}
                  </span>
                </div>
                <ProgressBar value={pct} label={`${p.title} milestones`} />
                <ul className="milestones">
                  {p.milestones.map((m) => (
                    <li key={m.id}>
                      <label>
                        <input
                          type="checkbox"
                          checked={m.completed}
                          onChange={(e) =>
                            update((s) => ({
                              ...s,
                              projects: s.projects.map((item) =>
                                item.id === p.id
                                  ? {
                                      ...item,
                                      milestones: item.milestones.map((v) =>
                                        v.id === m.id ? { ...v, completed: e.target.checked } : v,
                                      ),
                                    }
                                  : item,
                              ),
                            }))
                          }
                        />
                        <span>{m.completed && <Check size={12} />}</span>
                        {m.title}
                      </label>
                    </li>
                  ))}
                </ul>
                <div className="card-bottom">
                  <div className="project-links">
                    {p.repositoryUrl && (
                      <a href={p.repositoryUrl} target="_blank" rel="noreferrer">
                        <CodeXml size={15} />
                        Repository
                      </a>
                    )}
                    {p.demoUrl && (
                      <a href={p.demoUrl} target="_blank" rel="noreferrer">
                        <Globe size={15} />
                        Demo
                      </a>
                    )}
                    {!p.repositoryUrl && !p.demoUrl && (
                      <span className="muted">Add your links when ready</span>
                    )}
                  </div>
                  <div className="inline-actions">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Edit ${p.title}`}
                      onClick={() => setEditing(p)}
                    >
                      <Pencil size={15} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete ${p.title}`}
                      onClick={() => setRemoving(p)}
                    >
                      <Trash2 size={15} />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
      {editing && (
        <ProjectEditor
          key={editing === 'new' ? 'new' : editing.id}
          project={editing === 'new' ? undefined : editing}
          stage={stage === 'all' ? 's1' : stage}
          onClose={() => setEditing(null)}
        />
      )}
      <ConfirmDelete
        title="project"
        open={!!removing}
        onClose={() => setRemoving(null)}
        onConfirm={() => {
          if (
            !blocked &&
            update((s) => ({ ...s, projects: s.projects.filter((p) => p.id !== removing?.id) }))
          )
            setRemoving(null);
        }}
      />
    </>
  );
}
function ProjectEditor({
  project,
  stage,
  onClose,
}: {
  project?: Project;
  stage: string;
  onClose: () => void;
}) {
  const { update, blocked } = useJourney();
  const [title, setTitle] = useState(project?.title ?? '');
  const [description, setDescription] = useState(project?.description ?? '');
  const [stageId, setStageId] = useState(project?.stageId ?? stage);
  const [status, setStatus] = useState<Status>(project?.status ?? 'not-started');
  const [repositoryUrl, setRepositoryUrl] = useState(project?.repositoryUrl ?? '');
  const [demoUrl, setDemoUrl] = useState(project?.demoUrl ?? '');
  const [milestones, setMilestones] = useState(
    project?.milestones.map((m) => m.title).join('\n') ?? '',
  );
  const [error, setError] = useState('');
  function submit(e: FormEvent) {
    e.preventDefault();
    const remaining = [...(project?.milestones ?? [])];
    const parsed = projectSchema.safeParse({
      id: project?.id ?? crypto.randomUUID(),
      stageId,
      title,
      description,
      status,
      repositoryUrl: repositoryUrl.trim(),
      demoUrl: demoUrl.trim(),
      milestones: milestones
        .split('\n')
        .map((v) => v.trim())
        .filter(Boolean)
        .map((title) => {
          const i = remaining.findIndex((m) => m.title === title);
          return i >= 0
            ? remaining.splice(i, 1)[0]
            : { id: crypto.randomUUID(), title, completed: false };
        }),
    });
    if (!parsed.success) {
      setError(getFormError(parsed));
      return;
    }
    if (
      update((s) => ({
        ...s,
        projects: [...s.projects.filter((p) => p.id !== parsed.data.id), parsed.data],
      }))
    )
      onClose();
  }
  return (
    <Modal
      open
      onOpenChange={(v) => {
        if (!v) onClose();
      }}
      title={project ? 'Edit project' : 'New project'}
    >
      <form className="form-stack" onSubmit={submit}>
        <label className="field">
          Title
          <input
            required
            maxLength={200}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label className="field">
          Description
          <textarea
            rows={3}
            maxLength={20000}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <div className="form-columns">
          <StageSelect value={stageId} onChange={setStageId} />
          <StatusSelect value={status} onChange={setStatus} />
        </div>
        <label className="field">
          Milestones (one per line)
          <textarea rows={4} value={milestones} onChange={(e) => setMilestones(e.target.value)} />
        </label>
        <p className="hint">
          Unchanged milestones keep their completion. New or renamed milestones start unchecked.
        </p>
        <label className="field">
          Repository URL
          <input
            type="url"
            value={repositoryUrl}
            onChange={(e) => setRepositoryUrl(e.target.value)}
            placeholder="https://github.com/…"
          />
        </label>
        <label className="field">
          Demo URL
          <input
            type="url"
            value={demoUrl}
            onChange={(e) => setDemoUrl(e.target.value)}
            placeholder="https://…"
          />
        </label>
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        <div className="dialog-actions">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={blocked}>
            Save project
          </Button>
        </div>
      </form>
    </Modal>
  );
}
