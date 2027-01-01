'use client';
import { useState, type FormEvent } from 'react';
import { useJourney } from './journey-provider';
import { Button } from './ui/button';
import { Modal } from './ui/dialog';
import { downloadText } from './settings-view';
import { parseBackup } from '@/lib/storage';
import type { StudySession } from '@/lib/schema';

export function CloudSettings() {
  const { cloud, localState, blocked } = useJourney();
  const [email, setEmail] = useState('');
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<StudySession[] | null>(null);
  async function signIn(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError('');
    setNotice('');
    try {
      await cloud.signIn(email.trim());
      setNotice('Check your email. Open the sign-in link in this browser.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Sign-in failed.');
    } finally {
      setPending(false);
    }
  }
  return (
    <section className="panel settings-panel cloud-settings">
      <h2>Account & cloud sessions</h2>
      <p className="muted">
        Sign in to keep study sessions across devices. Contributions, streak and study time use
        cloud sessions while signed in. Notes, topic progress, projects and preferences stay in this
        browser.
      </p>
      {!cloud.configured ? (
        <p>
          Supabase is not configured. Add the project URL and publishable key to .env.local and
          restart the app. Local sessions remain available.
        </p>
      ) : !cloud.user ? (
        <form onSubmit={signIn} className="form-stack">
          <label className="field">
            Email
            <input
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <Button type="submit" disabled={pending}>
            {pending ? 'Sending link…' : 'Email sign-in link'}
          </Button>
          {cloud.mode === 'cloud' && (
            <Button
              variant="secondary"
              disabled={pending}
              onClick={async () => {
                try {
                  await cloud.signOut();
                } catch (cause) {
                  setError(cause instanceof Error ? cause.message : 'Could not switch mode.');
                }
              }}
            >
              Use local sessions on this device
            </Button>
          )}
        </form>
      ) : (
        <div className="form-stack">
          <p>
            Signed in as <strong>{cloud.user.email}</strong>. {cloud.rows.length} cloud sessions
            loaded.
          </p>
          <div className="backup-actions">
            <Button
              variant="secondary"
              disabled={cloud.busy || cloud.loading}
              onClick={() => void cloud.refresh()}
            >
              Reload cloud sessions
            </Button>
            <Button
              variant="secondary"
              disabled={pending || cloud.busy}
              onClick={async () => {
                setPending(true);
                setError('');
                try {
                  await cloud.signOut();
                } catch (cause) {
                  setError(cause instanceof Error ? cause.message : 'Sign-out failed.');
                } finally {
                  setPending(false);
                }
              }}
            >
              Sign out · use local
            </Button>
          </div>
          <p className="hint">
            Transfer preview: {localState.sessions.length} local sessions. The local copy is kept;
            existing imported IDs are skipped. Export your local backup first.
          </p>
          <Button
            variant="secondary"
            disabled={
              blocked || !localState.sessions.length || cloud.busy || !cloud.loaded || cloud.loading
            }
            onClick={() => setPreview(localState.sessions)}
          >
            Preview local transfer
          </Button>
          <label className="field">
            Transfer sessions from a v1 backup
            <input
              type="file"
              accept=".json,application/json"
              disabled={cloud.busy || !cloud.loaded || cloud.loading}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (!file) return;
                try {
                  if (file.size > 10 * 1024 * 1024) throw new Error('Backup exceeds 10 MB.');
                  setPreview(parseBackup(await file.text()).sessions);
                  setError('');
                } catch (cause) {
                  setError(cause instanceof Error ? cause.message : 'Cannot read backup.');
                }
              }}
            />
          </label>
          <Button
            variant="secondary"
            disabled={!cloud.loaded || cloud.busy || cloud.loading}
            onClick={() => {
              downloadText(
                JSON.stringify(
                  { ...localState, sessions: cloud.rows.map((r) => r.session) },
                  null,
                  2,
                ),
                `ai-engineer-journey-cloud-sessions-${new Date().toISOString().slice(0, 10)}.json`,
              );
            }}
          >
            Export cloud sessions backup
          </Button>
          <p className="hint">
            This v1 backup includes cloud sessions and this browser&apos;s other learning data.
            Restoring it locally does not write to cloud; use the transfer preview to copy sessions
            to an account.
          </p>
        </div>
      )}
      {notice && (
        <p role="status" className="success-banner">
          {notice}
        </p>
      )}
      {!cloud.user && cloud.error && (
        <p role="alert" className="form-error">
          {cloud.error}
        </p>
      )}
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <Modal
        open={preview !== null}
        onOpenChange={(open) => {
          if (!open && !pending) setPreview(null);
        }}
        title="Transfer sessions to cloud?"
        description="Copy only study sessions to the signed-in account. Local data and topic progress are kept."
      >
        <p>
          {preview?.length ?? 0} sessions → {cloud.user?.email}. Repeating the same source IDs skips
          sessions already imported, including sessions edited in cloud.
        </p>
        <div className="dialog-actions">
          <Button variant="secondary" disabled={pending} onClick={() => setPreview(null)}>
            Cancel
          </Button>
          <Button
            disabled={pending || !preview?.length || cloud.busy}
            onClick={async () => {
              if (!preview || pending) return;
              setPending(true);
              setError('');
              setNotice('');
              try {
                const result = await cloud.importSessions(preview);
                setNotice(
                  `${result.inserted} imported; ${result.skipped} already present. Local sessions kept.`,
                );
                setPreview(null);
              } catch (cause) {
                setError(cause instanceof Error ? cause.message : 'Transfer failed.');
                setPreview(null);
              } finally {
                setPending(false);
              }
            }}
          >
            {pending ? 'Transferring…' : 'Confirm transfer'}
          </Button>
        </div>
      </Modal>
    </section>
  );
}
