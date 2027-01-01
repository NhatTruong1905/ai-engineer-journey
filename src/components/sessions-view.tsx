'use client';
import { useRef, useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, Clock3 } from 'lucide-react';
import { useJourney } from './journey-provider';
import { sessionSchema, type StudySession } from '@/lib/schema';
import { topics } from '@/lib/curriculum';
import { activity } from '@/lib/domain';
import { Button } from './ui/button';
import { Modal } from './ui/dialog';
import { EmptyState, TopicSelect, SearchField } from './shared';
import { Heatmap } from './heatmap';

export function SessionsView() {
  const { state, now, deleteSession, blocked, cloud } = useJourney();
  const [editing, setEditing] = useState<StudySession | 'new' | null>(null);
  const [removing, setRemoving] = useState<{ id: string; version?: string } | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('all');
  const study = activity(state.sessions, state.settings.timezone, now);
  const filtered = state.sessions
    .filter(
      (s) =>
        (topic === 'all' || s.topicId === topic) &&
        s.summary.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="dashboard-stack">
      <section className="panel activity-panel">
        <div className="panel-heading">
          <h2>Your time adds up</h2>
          <span className="muted">
            {study.streak} day streak · {study.totalMinutes} minutes total
          </span>
        </div>
        <Heatmap />
        <p className="hint">
          Activity dates use {state.settings.timezone}. Only logged sessions count; learning status
          is updated separately.
        </p>
      </section>
      <div className="toolbar">
        <SearchField value={search} onChange={setSearch} placeholder="Search sessions…" />
        <TopicSelect value={topic} onChange={setTopic} all />
        <Button onClick={() => setEditing('new')}>
          <Plus size={16} />
          Add session
        </Button>
      </div>
      {!filtered.length ? (
        <EmptyState title="Your first session is a fresh start">
          After you study, log the time and what you practiced.
        </EmptyState>
      ) : (
        <div className="session-list">
          {filtered.map((session) => (
            <article className="panel session-card" key={session.id}>
              <span className="icon-tile">
                <Clock3 size={19} />
              </span>
              <div className="session-details">
                <span className="eyebrow">
                  {new Date(session.date).toLocaleString('en', {
                    timeZone: state.settings.timezone,
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </span>
                <h2>{topics.find((t) => t.id === session.topicId)?.title}</h2>
                <p>{session.summary}</p>
              </div>
              <strong className="session-duration">
                {session.durationMinutes}
                <small>minutes</small>
              </strong>
              <div className="inline-actions">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Edit session"
                  onClick={() => setEditing(session)}
                >
                  <Pencil size={15} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Delete session"
                  onClick={() => {
                    setDeleteError('');
                    setRemoving({
                      id: session.id,
                      version: cloud.rows.find((r) => r.session.id === session.id)?.version,
                    });
                  }}
                >
                  <Trash2 size={15} />
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
      {editing && (
        <SessionEditor
          key={editing === 'new' ? 'new' : editing.id}
          open
          session={editing === 'new' ? undefined : editing}
          onOpenChange={(open) => {
            if (!open) setEditing(null);
          }}
        />
      )}
      <Modal
        open={!!removing}
        onOpenChange={(open) => {
          if (!open) setRemoving(null);
        }}
        title="Delete study session?"
        description="Activity totals and streak will be recalculated from your remaining sessions."
      >
        {deleteError && (
          <p role="alert" className="form-error">
            {deleteError}
          </p>
        )}
        <div className="dialog-actions">
          <Button variant="secondary" disabled={deleting} onClick={() => setRemoving(null)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            disabled={blocked || deleting || cloud.busy}
            onClick={async () => {
              if (!removing || deleting) return;
              setDeleting(true);
              try {
                await deleteSession(removing.id, removing.version);
                setRemoving(null);
              } catch (cause) {
                setDeleteError(
                  cause instanceof Error ? cause.message : 'Delete failed. Try again.',
                );
              } finally {
                setDeleting(false);
              }
            }}
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
function localDateTime(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}T${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}
export function SessionEditor({
  open,
  onOpenChange,
  session,
}: {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  session?: StudySession;
}) {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={session ? 'Edit study session' : 'Log study session'}
      description="Record time you actually spent learning. This does not mark a topic completed."
    >
      {open && (
        <SessionForm
          key={session?.id ?? 'new'}
          session={session}
          onClose={() => onOpenChange(false)}
        />
      )}
    </Modal>
  );
}
function SessionForm({ session, onClose }: { session?: StudySession; onClose: () => void }) {
  const { saveSession, blocked, cloud } = useJourney();
  const [id] = useState(() => session?.id ?? crypto.randomUUID());
  const [version] = useState(() => cloud.rows.find((r) => r.session.id === session?.id)?.version);
  const saving = useRef(false);
  const [pending, setPending] = useState(false);
  const [topicId, setTopicId] = useState(session?.topicId ?? topics[0].id);
  const [date, setDate] = useState(() => localDateTime(new Date(session?.date ?? Date.now())));
  const [minutes, setMinutes] = useState(session?.durationMinutes ?? 30);
  const [summary, setSummary] = useState(session?.summary ?? '');
  const [error, setError] = useState('');
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (saving.current) return;
    const time = new Date(date);
    if (Number.isNaN(time.getTime()) || time.getTime() > Date.now()) {
      setError('Choose a valid time in the past or present.');
      return;
    }
    const parsed = sessionSchema.safeParse({
      id,
      topicId,
      date: time.toISOString(),
      durationMinutes: minutes,
      summary,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    saving.current = true;
    setPending(true);
    setError('');
    try {
      await saveSession(parsed.data, version);
      onClose();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Save failed. Try again.');
    } finally {
      saving.current = false;
      setPending(false);
    }
  }
  return (
    <form onSubmit={submit} className="form-stack">
      <TopicSelect value={topicId} onChange={setTopicId} />
      <div className="form-columns">
        <label className="field">
          Session time
          <input
            type="datetime-local"
            required
            max={localDateTime(new Date())}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label className="field">
          Duration (minutes)
          <input
            type="number"
            min={1}
            max={1440}
            required
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
          />
        </label>
      </div>
      <p className="hint">
        Enter time in your device timezone ({Intl.DateTimeFormat().resolvedOptions().timeZone}).
        Activity is grouped using your workspace timezone.
      </p>
      <label className="field">
        What did you practice?
        <textarea
          rows={4}
          required
          maxLength={20000}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="A short, honest summary of your study session."
        />
      </label>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <div className="dialog-actions">
        <Button variant="secondary" disabled={pending} onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={
            blocked || pending || cloud.busy || (!!cloud.user && (!cloud.loaded || cloud.loading))
          }
        >
          {pending ? 'Saving…' : 'Save session'}
        </Button>
      </div>
    </form>
  );
}
