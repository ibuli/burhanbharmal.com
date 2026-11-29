'use client';
import { useEffect, useRef, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark' | null>(null);
  const transition = useRef<ViewTransition | null>(null);
  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)');
    const sync = () =>
      setTheme(
        document.documentElement.dataset.theme === 'dark'
          ? 'dark'
          : document.documentElement.dataset.theme === 'light'
            ? 'light'
            : system.matches
              ? 'dark'
              : 'light',
      );
    sync();
    system.addEventListener('change', sync);
    return () => system.removeEventListener('change', sync);
  }, []);
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    const applyTheme = () => {
      document.documentElement.dataset.theme = next;
    };
    transition.current?.skipTransition();
    if (
      document.startViewTransition &&
      CSS.supports('selector(:active-view-transition-type(theme-change))') &&
      matchMedia('(prefers-reduced-motion: no-preference)').matches
    ) {
      const active = document.startViewTransition({ update: applyTheme, types: ['theme-change'] });
      transition.current = active;
      void active.ready.catch(() => {});
      void active.finished
        .catch(() => {})
        .finally(() => {
          if (transition.current === active) transition.current = null;
        });
    } else {
      applyTheme();
    }
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      /* The theme still works for this page. */
    }
    setTheme(next);
  }
  const label = theme === null ? 'Theme' : theme === 'dark' ? 'Light' : 'Dark';
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={theme ? `Switch to ${label.toLowerCase()} theme` : 'Change color theme'}
    >
      <Sun className="theme-sun" size={17} strokeWidth={1.5} aria-hidden="true" />
      <Moon className="theme-moon" size={17} strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
