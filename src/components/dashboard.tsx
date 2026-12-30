'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCheck,
  Clock3,
  Flame,
  Target,
  BookOpen,
  Circle,
} from 'lucide-react';
import { useJourney } from './journey-provider';
import { stages, stageTopics, topics } from '@/lib/curriculum';
import { metrics, topicStatus, activity } from '@/lib/domain';
import { ProgressBar } from './shared';
import { Button } from './ui/button';
import { Heatmap } from './heatmap';
const MinutesChart = dynamic(() => import('./minutes-chart'), {
  ssr: false,
  loading: () => <div className="chart-loading">Loading chart…</div>,
});

export function Dashboard({ onLog }: { onLog: () => void }) {
  const { state, now } = useJourney();
  const stats = metrics(state);
  const study = activity(state.sessions, state.settings.timezone, now);
  const nextStage = stages.find((s) => s.id === stats.next?.stageId);
  return (
    <div className="dashboard-stack">
      <div className="stat-grid">
        <article className="stat-card">
          <div className="stat-label">
            Overall progress
            <Target size={17} />
          </div>
          <div className="stat-value">
            {stats.percent}
            <span>%</span>
          </div>
          <ProgressBar value={stats.percent} label="Overall progress" />
          <small>
            {stats.completed} of {topics.length} topics completed
          </small>
        </article>
        <article className="stat-card">
          <div className="stat-label">
            Topics completed
            <CheckCheck size={17} />
          </div>
          <div className="stat-value">
            {stats.completed}
            <span>/ {topics.length}</span>
          </div>
          <small>
            <span className="orange-text">{stats.inProgress} in progress</span> · Keep the momentum
          </small>
        </article>
        <article className="stat-card">
          <div className="stat-label">
            Study time
            <Clock3 size={17} />
          </div>
          <div className="stat-value">
            {Number((study.totalMinutes / 60).toFixed(1))}
            <span>hrs</span>
          </div>
          <small>{state.sessions.length} study sessions logged</small>
        </article>
        <article className="stat-card">
          <div className="stat-label">
            Current streak
            <Flame size={17} />
          </div>
          <div className="stat-value">
            {study.streak}
            <span>days</span>
          </div>
          <small>
            {study.streak
              ? 'One session at a time. Keep going!'
              : 'Your first session starts your streak'}
          </small>
        </article>
      </div>
      <div className="dashboard-primary">
        <section className="panel roadmap-summary">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">THE BIG PICTURE</span>
              <h2>Your learning path</h2>
            </div>
            <Link className="text-link" href="/roadmap">
              View roadmap
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="path-list">
            {stages.map((stage) => {
              const list = stageTopics(stage.id);
              const done = list.filter((t) => topicStatus(state, t.id) === 'completed').length;
              const pct = Math.round((done / list.length) * 100);
              const isNext = stage.id === nextStage?.id;
              return (
                <Link
                  href={`/roadmap?stage=${stage.id}`}
                  key={stage.id}
                  className={`path-row ${isNext ? 'path-current' : ''}`}
                >
                  <span className={`stage-number ${pct === 100 ? 'stage-done' : ''}`}>
                    {pct === 100 ? <CheckCheck size={17} /> : stage.number}
                  </span>
                  <div className="path-details">
                    <div className="path-title">
                      <h3>{stage.title}</h3>
                      {isNext && <span className="current-label">UP NEXT</span>}
                    </div>
                    <span>
                      {stage.branch} <span className="dot-separator">·</span> Weeks {stage.weeks}
                    </span>
                  </div>
                  <span className="path-count">
                    {done}/{list.length}
                  </span>
                  <div className="path-progress">
                    <ProgressBar value={pct} label={`${stage.title} progress`} />
                    <span>{pct}%</span>
                  </div>
                  <ArrowRight size={16} className="path-arrow" />
                </Link>
              );
            })}
          </div>
          <div className="panel-footnote">
            <Circle size={12} />
            <span>
              {stats.completedStages} of 6 stages complete · Stage 4 includes both branches
            </span>
          </div>
        </section>
        <div className="dashboard-side">
          <section className="next-card">
            <div className="next-card-top">
              <span className="tag">YOUR NEXT STEP</span>
              <BookOpen size={21} />
            </div>
            <span className="next-stage">
              STAGE {nextStage?.number ?? '—'} · {nextStage?.branch.toUpperCase() ?? 'COMPLETE'}
            </span>
            <h2>{stats.next?.title ?? 'You made it through the roadmap.'}</h2>
            <p>
              {stats.next?.description ??
                'Keep revisiting your projects and practicing what you learned.'}
            </p>
            {stats.next && (
              <>
                <div className="next-time">
                  <Clock3 size={14} />
                  About {stats.next.estimatedHours} hours · At your pace
                </div>
                <Button asChild>
                  <Link href={`/roadmap?topic=${stats.next.id}`}>
                    {topicStatus(state, stats.next.id) === 'in-progress'
                      ? 'Continue learning'
                      : 'Explore topic'}
                    <ArrowRight size={17} />
                  </Link>
                </Button>
              </>
            )}
          </section>
          <section className="panel daily-goal">
            <div className="panel-heading">
              <h3>Make time for growth</h3>
              <span className="icon-tile">
                <Flame size={18} />
              </span>
            </div>
            <p>
              <strong>{study.todayMinutes}</strong> / {state.settings.dailyGoalMinutes} min today
            </p>
            <ProgressBar
              value={Math.min(
                100,
                Math.round((study.todayMinutes / state.settings.dailyGoalMinutes) * 100),
              )}
              label="Daily study goal"
            />
            <small>
              {study.todayMinutes >= state.settings.dailyGoalMinutes
                ? 'Daily goal reached. Well done.'
                : 'Even a little practice moves you forward.'}
            </small>
            <button className="text-link" onClick={onLog}>
              Log your time
              <ArrowRight size={15} />
            </button>
          </section>
        </div>
      </div>
      <section className="panel activity-panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">CONSISTENCY OVER INTENSITY</span>
            <h2>Your learning activity</h2>
          </div>
          <Link href="/sessions" className="text-link">
            View sessions
            <ArrowUpRight size={16} />
          </Link>
        </div>
        <Heatmap />
        <div className="activity-bottom">
          <span>{state.sessions.length} real study sessions · Last 364 days</span>
          <span>
            Less
            <span className="heatmap-cell heat-0" />
            <span className="heatmap-cell heat-1" />
            <span className="heatmap-cell heat-2" />
            <span className="heatmap-cell heat-3" />
            More
          </span>
        </div>
      </section>
      <div className="dashboard-lower">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">YOUR LAST 7 DAYS</span>
              <h2>Time well spent</h2>
            </div>
            <Clock3 size={18} />
          </div>
          <MinutesChart days={study.days.slice(-7)} />
          <p className="chart-note">
            Study minutes in {state.settings.timezone}. Only your logged sessions count.
          </p>
        </section>
        <section className="panel practice-card">
          <span className="tag">LEARN BY BUILDING</span>
          <h2>
            Knowledge becomes real
            <br />
            when you use it.
          </h2>
          <p>
            Every stage has a practical project. Start small, document your decisions and build
            something you understand.
          </p>
          <div className="practice-meta">
            <FolderIcon />
            {state.projects.filter((p) => p.status === 'completed').length} /{' '}
            {state.projects.length} projects completed
          </div>
          <Button asChild variant="secondary">
            <Link href="/projects">
              Open your projects
              <ArrowUpRight size={16} />
            </Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
function FolderIcon() {
  return <BookOpen size={16} />;
}
