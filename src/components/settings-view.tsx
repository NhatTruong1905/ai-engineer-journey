'use client';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Download, Upload, ShieldCheck, HardDrive, RotateCcw } from 'lucide-react';
import { useJourney } from './journey-provider';
import { createInitialState, settingsSchema, type LearnerState } from '@/lib/schema';
import { parseBackup, STORAGE_KEY } from '@/lib/storage';
import { Button } from './ui/button';
import { Modal } from './ui/dialog';
import { ThemeToggle } from './theme-toggle';
import { CloudSettings } from './cloud-settings';

export function downloadText(raw: string, filename: string) {
  const url = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function SettingsView() {
  const { localState: state, update, blocked, cloud } = useJourney();
  const [timezone, setTimezone] = useState(state.settings.timezone);
  const [goal, setGoal] = useState(state.settings.dailyGoalMinutes);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [pending, setPending] = useState<LearnerState | null>(null);
  const [reset, setReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  function save(e: FormEvent) {
    e.preventDefault();
    const parsed = settingsSchema.safeParse({
      timezone: timezone.trim(),
      dailyGoalMinutes: goal,
      schemaVersion: 1,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    if (update((s) => ({ ...s, settings: parsed.data }))) {
      setError('');
      setNotice('Preferences updated.');
    }
  }
  async function readFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      if (file.size > 10 * 1024 * 1024) throw new Error('Backup exceeds the 10 MB limit.');
      setPending(parseBackup(await file.text()));
      setError('');
      setNotice('');
    } catch (cause) {
      setError(
        cause instanceof SyntaxError
          ? 'Invalid JSON. Select an exported journey backup.'
          : cause instanceof Error
            ? cause.message
            : 'The file could not be read.',
      );
    }
  }
  function exportStored() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) throw new Error('No stored data was found.');
      downloadText(raw, 'ai-engineer-journey-stored-recovery.json');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Storage is unavailable.');
    }
  }
  return (
    <div className="settings-grid">
      <CloudSettings key={cloud.user?.id ?? 'guest'} />
      <section className="panel appearance-panel">
        <div>
          <h2>Appearance</h2>
          <p className="muted">
            Dark by default. Choose the theme that feels comfortable for studying.
          </p>
        </div>
        <ThemeToggle />
      </section>
      <section className="panel settings-panel">
        <div className="panel-heading">
          <h2>Learning preferences</h2>
          <ShieldCheck size={20} />
        </div>
        <p className="muted">
          Set a realistic goal. The roadmap timeline is a guide, not a deadline.
        </p>
        <form className="form-stack" onSubmit={save}>
          <label className="field">
            Timezone
            <input
              required
              value={timezone}
              placeholder="Asia/Ho_Chi_Minh"
              onChange={(e) => setTimezone(e.target.value)}
              list="timezones"
            />
            <datalist id="timezones">
              {[
                'Asia/Ho_Chi_Minh',
                'Asia/Tokyo',
                'UTC',
                'Europe/London',
                'America/New_York',
                'America/Los_Angeles',
                'Australia/Sydney',
              ].map((t) => (
                <option key={t} value={t} />
              ))}
            </datalist>
          </label>
          <p className="hint">
            Use an IANA timezone. Existing activity will regroup by that timezone.
          </p>
          <label className="field">
            Daily study goal (minutes)
            <input
              type="number"
              min={1}
              max={1440}
              required
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
            />
          </label>
          <Button type="submit" disabled={blocked}>
            Save preferences
          </Button>
        </form>
      </section>
      <section className="panel settings-panel">
        <div className="panel-heading">
          <h2>Backup & restore</h2>
          <HardDrive size={20} />
        </div>
        <p>
          This backup covers local browser data. Export backups regularly, especially before
          clearing browser data or moving devices.
        </p>
        <div className="backup-actions">
          <Button
            variant="secondary"
            onClick={() => {
              downloadText(
                JSON.stringify(state, null, 2),
                `ai-engineer-journey-${new Date().toISOString().slice(0, 10)}.json`,
              );
              setNotice('Backup download started.');
            }}
          >
            <Download size={17} />
            Export backup
          </Button>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            <Upload size={17} />
            Import backup
          </Button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json"
          className="sr-only"
          aria-label="Import backup file"
          onChange={readFile}
        />
        <p className="hint">
          Schema v1 · JSON · Up to 10 MB. Imports are validated before you confirm replacing your
          workspace.
        </p>
        {blocked && (
          <div className="recovery-box">
            <h3>Recover existing data</h3>
            <p>
              Export the original stored value before importing a valid backup or resetting. Reload
              if another tab changed the data.
            </p>
            <Button variant="secondary" onClick={exportStored}>
              <Download size={16} />
              Export stored data
            </Button>
          </div>
        )}
      </section>
      <section className="panel settings-panel privacy-panel">
        <h2>One workspace. Under your control.</h2>
        <p>
          Notes, topic progress, resources, projects and preferences stay in this browser. Study
          sessions use Supabase while signed in, and local storage while signed out. This
          device&apos;s browser storage is not encrypted by this app; use it on a trusted device.
        </p>
        <p>
          Local backup, restore and reset do not modify cloud sessions. AI assistance is planned.
        </p>
      </section>
      <section className="panel settings-panel danger-zone">
        <h2>Reset workspace</h2>
        <p>
          Remove your local notes, sessions, custom resources, project changes and topic progress.
          Cloud sessions are kept. The original curriculum resources and project templates will be
          restored.
        </p>
        <Button variant="destructive" onClick={() => setReset(true)}>
          <RotateCcw size={16} />
          Reset all data
        </Button>
      </section>
      {error && (
        <p role="alert" className="error-banner settings-notice">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="success-banner settings-notice">
          {notice}
        </p>
      )}
      <Modal
        open={!!pending}
        onOpenChange={(open) => {
          if (!open) setPending(null);
        }}
        title="Replace workspace from backup?"
        description="This replaces all current progress, notes, resources, projects, study sessions and preferences. Export your current data first."
      >
        {pending && (
          <div className="import-summary">
            <p>
              Validated schema v{pending.schemaVersion}: {pending.progress.length} progress records,{' '}
              {pending.notes.length} notes, {pending.resources.length} resources,{' '}
              {pending.projects.length} projects, {pending.sessions.length} sessions.
            </p>
            <div className="dialog-actions">
              <Button variant="secondary" onClick={() => setPending(null)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  if (update(() => pending, true)) {
                    setTimezone(pending.settings.timezone);
                    setGoal(pending.settings.dailyGoalMinutes);
                    setPending(null);
                    setNotice('Backup restored.');
                  }
                }}
              >
                Replace workspace
              </Button>
            </div>
          </div>
        )}
      </Modal>
      <Modal
        open={reset}
        onOpenChange={setReset}
        title="Reset all workspace data?"
        description="This cannot be undone without a backup. Learning progress will return to Not Started."
      >
        <div className="dialog-actions">
          <Button variant="secondary" onClick={() => setReset(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              if (update(() => createInitialState(), true)) {
                setTimezone('Asia/Ho_Chi_Minh');
                setGoal(120);
                setReset(false);
                setNotice('Workspace reset. No learning has been marked completed.');
              }
            }}
          >
            Confirm reset
          </Button>
        </div>
      </Modal>
    </div>
  );
}
