'use client';

import { useState, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { THEME_EVENT, THEME_KEY, type Theme } from '@/lib/theme';
import { Button } from './ui/button';

function snapshot(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}
function subscribe(notify: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_KEY && event.key !== null) return;
    const next = event.newValue === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle('dark', next === 'dark');
    notify();
  };
  window.addEventListener(THEME_EVENT, notify);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, notify);
    window.removeEventListener('storage', onStorage);
  };
}
const serverSnapshot = (): Theme => 'dark';

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [notice, setNotice] = useState('');
  function toggle() {
    const next = snapshot() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle('dark', next === 'dark');
    window.dispatchEvent(new Event(THEME_EVENT));
    try {
      localStorage.setItem(THEME_KEY, next);
      setNotice('');
    } catch {
      setNotice('Theme changed for this visit. Browser storage is unavailable.');
    }
  }
  return (
    <span className="theme-control">
      <Button
        variant="ghost"
        className="theme-toggle"
        aria-label="Light theme"
        aria-pressed={theme === 'light'}
        title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        onClick={toggle}
      >
        <Sun size={18} className="theme-sun" aria-hidden="true" />
        <Moon size={18} className="theme-moon" aria-hidden="true" />
        <span className="theme-label">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
      </Button>
      {notice && (
        <span role="status" className="theme-notice">
          {notice}
        </span>
      )}
    </span>
  );
}
