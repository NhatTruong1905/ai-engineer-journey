'use client';
import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowUpRight, Check, Clock3, List, Network, ExternalLink } from 'lucide-react';
import { stages, topics, type Topic } from '@/lib/curriculum';
import { topicStatus, setProgress } from '@/lib/domain';
import { statuses, statusLabels, type Status } from '@/lib/schema';
import { useJourney } from './journey-provider';
import { Button } from './ui/button';
import { Modal } from './ui/dialog';
import { SearchField, StageSelect, StatusBadge, StatusSelect, EmptyState } from './shared';
const RoadmapGraph = dynamic(() => import('./roadmap-graph'), {
  ssr: false,
  loading: () => <div className="loading">Loading interactive graph…</div>,
});

export function RoadmapView() {
  return (
    <Suspense fallback={<div className="loading">Loading roadmap…</div>}>
      <RoadmapFromQuery />
    </Suspense>
  );
}
function RoadmapFromQuery() {
  const query = useSearchParams();
  return (
    <RoadmapContent
      key={query.toString()}
      initialStage={query.get('stage') ?? 'all'}
      initialTopic={query.get('topic')}
    />
  );
}
function RoadmapContent({
  initialStage,
  initialTopic,
}: {
  initialStage: string;
  initialTopic: string | null;
}) {
  const { state } = useJourney();
  const [search, setSearch] = useState('');
  const [stage, setStage] = useState(
    stages.some((s) => s.id === initialStage) ? initialStage : 'all',
  );
  const [status, setStatus] = useState('all');
  const [view, setView] = useState<'list' | 'graph'>('list');
  const [selected, setSelected] = useState<string | null>(initialTopic);
  const filtered = useMemo(
    () =>
      topics.filter(
        (t) =>
          (stage === 'all' || t.stageId === stage) &&
          (status === 'all' || topicStatus(state, t.id) === status) &&
          `${t.title} ${t.description}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [search, stage, status, state],
  );
  const topic = topics.find((t) => t.id === selected);
  return (
    <>
      <div className="toolbar">
        <SearchField value={search} onChange={setSearch} placeholder="Search topics…" />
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
        <div className="segmented" aria-label="Roadmap view">
          <Button
            variant={view === 'list' ? 'secondary' : 'ghost'}
            aria-pressed={view === 'list'}
            onClick={() => setView('list')}
          >
            <List size={16} />
            List
          </Button>
          <Button
            variant={view === 'graph' ? 'secondary' : 'ghost'}
            aria-pressed={view === 'graph'}
            onClick={() => setView('graph')}
          >
            <Network size={16} />
            Graph
          </Button>
        </div>
      </div>
      <p className="view-caption">
        {filtered.length} topics · Prerequisites guide your learning. All topics remain available.
      </p>
      {!filtered.length ? (
        <EmptyState title="No topics found">Try a different search or filter.</EmptyState>
      ) : view === 'graph' ? (
        <section className="panel graph-panel">
          <RoadmapGraph visible={filtered} onSelect={setSelected} />
          <p>
            Drag to pan. Use the controls to zoom or fit the graph. Press Tab to focus nodes and
            Enter to open a topic; the list view provides the same details.
          </p>
        </section>
      ) : (
        <div className="roadmap-stages">
          {stages
            .filter((s) => filtered.some((t) => t.stageId === s.id))
            .map((s) => (
              <section key={s.id} className="panel stage-section">
                <div className="stage-section-heading">
                  <span className="stage-number">{s.number}</span>
                  <div>
                    <span className="eyebrow">
                      {s.branch} · WEEKS {s.weeks}
                    </span>
                    <h2>{s.title}</h2>
                    <p>{s.description}</p>
                  </div>
                  <span className="stage-topic-count">
                    {filtered.filter((t) => t.stageId === s.id).length} topics
                  </span>
                </div>
                <div className="topic-list">
                  {filtered
                    .filter((t) => t.stageId === s.id)
                    .map((t) => (
                      <button key={t.id} onClick={() => setSelected(t.id)} className="topic-row">
                        <span
                          className={`topic-check ${topicStatus(state, t.id) === 'completed' ? 'checked' : ''}`}
                        >
                          {topicStatus(state, t.id) === 'completed' && <Check size={14} />}
                        </span>
                        <span className="topic-title">
                          {t.title}
                          <small>{t.estimatedHours} estimated hours</small>
                        </span>
                        <StatusBadge status={topicStatus(state, t.id)} />
                        <ArrowUpRight size={17} />
                      </button>
                    ))}
                </div>
                <Link className="stage-project-link" href={`/projects?stage=${s.id}`}>
                  Practice project: {s.project}
                  <ArrowUpRight size={15} />
                </Link>
              </section>
            ))}
        </div>
      )}
      {topic && (
        <TopicDetail
          topic={topic}
          open={Boolean(topic)}
          onClose={() => setSelected(null)}
          onSelect={setSelected}
        />
      )}
    </>
  );
}
function TopicDetail({
  topic,
  open,
  onClose,
  onSelect,
}: {
  topic: Topic;
  open: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  const { state, update, blocked } = useJourney();
  const stage = stages.find((s) => s.id === topic.stageId)!;
  return (
    <Modal
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
      title={topic.title}
      description={`Stage ${stage.number} · ${stage.title}`}
    >
      <div className="topic-detail">
        <p>{topic.description}</p>
        <div className="detail-meta">
          <Clock3 size={16} />
          About {topic.estimatedHours} hours<span className="tag">{topic.branch}</span>
        </div>
        <fieldset disabled={blocked}>
          <StatusSelect
            label="Learning status"
            value={topicStatus(state, topic.id)}
            onChange={(status: Status) => update((s) => setProgress(s, topic.id, status))}
          />
        </fieldset>
        <p className="hint">
          Only mark this topic completed after you can explain it and have evidence of practice.
        </p>
        <h3>What you should be able to do</h3>
        <ul className="criteria-list">
          {topic.acceptanceCriteria.map((c) => (
            <li key={c}>
              <Check size={15} />
              {c}
            </li>
          ))}
        </ul>
        <h3>Suggested prerequisites</h3>
        {topic.prerequisites.length ? (
          <div className="prerequisite-list">
            {topic.prerequisites.map((id) => (
              <button key={id} onClick={() => onSelect(id)} className="text-link">
                {topics.find((t) => t.id === id)?.title}
                <ArrowUpRight size={14} />
              </button>
            ))}
          </div>
        ) : (
          <p className="muted">No prerequisites. This is a great place to begin.</p>
        )}
        <h3>Resources</h3>
        <div className="detail-links">
          {state.resources
            .filter((r) => r.topicId === topic.id)
            .map((r) => (
              <a key={r.id} href={r.url} target="_blank" rel="noreferrer">
                {r.title}
                <ExternalLink size={14} />
              </a>
            ))}
          {!state.resources.some((r) => r.topicId === topic.id) && (
            <p className="muted">No resources yet. Add one in Resources.</p>
          )}
        </div>
        <h3>Related project</h3>
        <Link href={`/projects?stage=${stage.id}`} className="text-link">
          {stage.project}
          <ArrowUpRight size={15} />
        </Link>
        <div className="dialog-actions">
          <Button asChild variant="secondary">
            <Link href={`/notes?topic=${topic.id}`}>Open topic notes</Link>
          </Button>
          <Button onClick={onClose}>Done</Button>
        </div>
      </div>
    </Modal>
  );
}
