'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  LayoutDashboard,
  Waypoints,
  LibraryBig,
  FolderKanban,
  NotebookPen,
  Sparkles,
  Settings2,
  ArrowUpRight,
  Plus,
  Menu,
  X,
  Terminal,
  CircleHelp,
  Flame,
  AlertTriangle,
  CalendarDays,
} from 'lucide-react';
import { useJourney } from './journey-provider';
import { Button } from './ui/button';
import { Dashboard } from './dashboard';
import { RoadmapView } from './roadmap-view';
import { NotesView, ResourcesView, ProjectsView } from './content-views';
import { SettingsView } from './settings-view';
import { SessionsView, SessionEditor } from './sessions-view';
import { metrics, activity } from '@/lib/domain';
import { ThemeToggle } from './theme-toggle';

export const sections = [
  'dashboard',
  'roadmap',
  'resources',
  'projects',
  'notes',
  'sessions',
  'ai-mentor',
  'settings',
] as const;
export type Section = (typeof sections)[number];
const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'roadmap', label: 'Roadmap', icon: Waypoints },
  { id: 'resources', label: 'Resources', icon: LibraryBig },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'notes', label: 'Notes', icon: NotebookPen },
  { id: 'sessions', label: 'Study sessions', icon: CalendarDays },
  { id: 'ai-mentor', label: 'AI Mentor', icon: Sparkles },
] as const;

export function Workspace({ section }: { section: Section }) {
  const { state, now, ready, error, blocked, dismiss, cloud } = useJourney();
  const [menu, setMenu] = useState(false);
  const [logging, setLogging] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menu) return;
    const previous = document.activeElement as HTMLElement | null;
    const sidebar = sidebarRef.current;
    const focusable = () =>
      Array.from(
        sidebar?.querySelectorAll<HTMLElement>('a[href],button:not(:disabled)') ?? [],
      ).filter((el) => el.getClientRects().length > 0);
    focusable()[0]?.focus();
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenu(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      const first = items[0];
      const last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      previous?.focus();
    };
  }, [menu]);
  const stats = metrics(state);
  const active = activity(state.sessions, state.settings.timezone, now);
  const label =
    section === 'settings' ? 'Settings' : navigation.find((n) => n.id === section)?.label;
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {menu && (
        <button
          className="mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setMenu(false)}
        />
      )}
      <aside
        ref={sidebarRef}
        className={`sidebar ${menu ? 'sidebar-open' : ''}`}
        role={menu ? 'dialog' : undefined}
        aria-modal={menu ? true : undefined}
        aria-label="Main navigation"
      >
        <Button
          variant="ghost"
          size="icon"
          className="mobile-close"
          aria-label="Close navigation"
          onClick={() => setMenu(false)}
        >
          <X size={19} />
        </Button>
        <Link href="/" className="brand" onClick={() => setMenu(false)}>
          <span className="brand-mark">
            <Terminal size={23} />
          </span>
          <span>
            AI Engineer<span className="brand-subtitle">JOURNEY</span>
          </span>
        </Link>
        <div className="sidebar-label">YOUR WORKSPACE</div>
        <nav>
          {navigation.map(({ id, label, icon: Icon }) => (
            <Link
              key={id}
              href={id === 'dashboard' ? '/' : `/${id}`}
              className={`nav-link ${section === id ? 'nav-active' : ''}`}
              aria-current={section === id ? 'page' : undefined}
              onClick={() => setMenu(false)}
            >
              <Icon size={18} />
              {label}
              {id === 'ai-mentor' && <span className="soon-badge">SOON</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-journey">
          <h3>
            Your future starts
            <br />
            with today.
          </h3>
          <p>
            Build knowledge.
            <br />
            Ship something real.
          </p>
          <span className="journey-decor" aria-hidden="true">
            ↗
          </span>
        </div>
        <div className="sidebar-bottom">
          <Link
            href="/settings"
            className={`nav-link ${section === 'settings' ? 'nav-active' : ''}`}
            aria-current={section === 'settings' ? 'page' : undefined}
            onClick={() => setMenu(false)}
          >
            <Settings2 size={18} />
            Settings
          </Link>
          <Link className="nav-link" href="/guide">
            <CircleHelp size={18} />
            Getting started
            <ArrowUpRight size={14} />
          </Link>
          <div className="profile">
            <span className="avatar">ME</span>
            <div>
              <strong>My learning space</strong>
              <small>
                {cloud.mode === 'cloud' ? 'Sessions · Supabase' : 'Personal · stored locally'}
              </small>
            </div>
            <span className="online-dot" />
          </div>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            <Button
              variant="ghost"
              size="icon"
              className="mobile-toggle"
              aria-label={menu ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={20} /> : <Menu size={20} />}
            </Button>
            <span>Workspace</span>
            <span className="breadcrumb-slash">/</span>
            <strong>{label}</strong>
          </div>
          <div className="topbar-right">
            <ThemeToggle />
            <span className="local-indicator">
              <span className="online-dot" />
              {cloud.mode === 'cloud' ? 'Cloud sessions' : 'Local workspace'}
            </span>
            <span className="topbar-streak">
              <Flame size={15} />
              {ready ? active.streak : 0} day streak
            </span>
            <span className="avatar small-avatar">ME</span>
          </div>
        </header>
        <main id="main-content" tabIndex={-1} className="main-content">
          {cloud.mode === 'cloud' && (
            <div className="panel" role="status">
              <p>
                Cloud sessions · {cloud.user?.email ?? 'Sign in again in Settings'}. Notes,
                progress, projects and preferences remain local.
              </p>
              {!cloud.user && <Link href="/settings">Open account settings →</Link>}
              {cloud.loading && <p>Loading cloud activity…</p>}
              {cloud.busy && <p>Saving to Supabase…</p>}
              {cloud.error && (
                <p className="form-error">
                  {cloud.error} Your draft is kept. Reload sessions to retry.
                </p>
              )}
              <Button
                variant="secondary"
                disabled={cloud.loading || cloud.busy}
                onClick={() => void cloud.refresh()}
              >
                Reload cloud sessions
              </Button>
            </div>
          )}
          {error && (
            <div role="alert" className="error-banner">
              <AlertTriangle size={19} />
              <div>
                <strong>{blocked ? 'Your data needs attention' : 'Storage notice'}</strong>
                <p>{error}</p>
                {blocked && section !== 'settings' && (
                  <Link href="/settings">Open recovery settings →</Link>
                )}
              </div>
              {!blocked && (
                <button aria-label="Dismiss notice" onClick={dismiss}>
                  <X size={18} />
                </button>
              )}
            </div>
          )}
          {!ready ? (
            <div role="status" className="loading">
              Loading your learning space…
            </div>
          ) : (
            <>
              <div className="page-heading">
                <div>
                  <h1>{section === 'dashboard' ? 'Small steps. Real progress.' : label}</h1>
                  <p>
                    {
                      {
                        dashboard:
                          'From your first Python function to production-ready AI. Make it happen.',
                        roadmap: 'A clear path, at your own pace. Every topic is a step forward.',
                        resources: 'The right references, right when you need them.',
                        projects: 'Turn what you learn into something you can show.',
                        notes: 'Capture the ideas you want to come back to.',
                        sessions: 'Give your learning time a place in your story.',
                        'ai-mentor': 'Your next chapter in applied AI.',
                        settings: 'Your workspace, your preferences, your data.',
                      }[section]
                    }
                  </p>
                </div>
                <Button
                  disabled={
                    blocked || (!!cloud.user && (!cloud.loaded || cloud.loading || cloud.busy))
                  }
                  onClick={() => setLogging(true)}
                >
                  <Plus size={17} />
                  Log study session
                </Button>
              </div>
              <fieldset disabled={blocked && section !== 'settings'} className="workspace-fieldset">
                {section === 'dashboard' && <Dashboard onLog={() => setLogging(true)} />}
                {section === 'roadmap' && <RoadmapView />}
                {section === 'resources' && <ResourcesView />}
                {section === 'notes' && <NotesView />}
                {section === 'projects' && <ProjectsView />}
                {section === 'sessions' && <SessionsView key={cloud.user?.id ?? 'guest'} />}
                {section === 'settings' && <SettingsView />}
                {section === 'ai-mentor' && (
                  <section className="panel mentor-panel">
                    <span className="mentor-icon">
                      <Sparkles size={32} />
                    </span>
                    <span className="tag">PLANNED · MILESTONE 6</span>
                    <h2>
                      Learn the foundations.
                      <br />
                      Then build your AI mentor.
                    </h2>
                    <p>
                      Topic explanations, practice quizzes, document-grounded answers and interview
                      practice are planned for the AI phase. This feature is not implemented yet.
                    </p>
                    <p>
                      You can already track topics, keep notes and record study sessions. No AI
                      service is connected.
                    </p>
                    <Button asChild>
                      <Link href="/roadmap">
                        Explore the roadmap
                        <ArrowUpRight size={16} />
                      </Link>
                    </Button>
                  </section>
                )}
              </fieldset>
              <footer className="page-footer">
                <span>
                  <span className="online-dot" />
                  Your pace. Your progress.
                </span>
                <span>{stats.completed} topics completed · One journey ahead</span>
              </footer>
            </>
          )}
        </main>
      </div>
      <SessionEditor key={cloud.user?.id ?? 'guest'} open={logging} onOpenChange={setLogging} />
    </div>
  );
}
