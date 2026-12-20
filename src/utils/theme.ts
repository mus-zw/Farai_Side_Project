import { useEffect, useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The portfolio's light/dark preference. Dark is the default (it is the brand); a visitor who picks
 * light keeps it on their next visit. Only portfolio pages are themed: the demo and the fitness app
 * have their own colours, so on those routes the page is always dark whatever the preference.
 *
 * index.html applies a saved "light" before first paint, with the same key and route rule, so there
 * is no dark flash on load. Keep the two in step.
 */
export type Theme = 'dark' | 'light';
export const THEME_KEY = 'hub-theme';

const listeners = new Set<() => void>();

function read(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

let current: Theme = typeof window === 'undefined' ? 'dark' : read();

export function setTheme(next: Theme) {
  current = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  listeners.forEach((l) => l());
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => 'dark',
  );
}

/** Routes with their own (dark-only) styling. */
export const isUnthemedPath = (pathname: string) => /^\/(demo|fitness)(\/|$)/.test(pathname);

/** Keeps <html data-theme> in step with the preference and the current route. Mount once. */
export function ThemeSync() {
  const theme = useTheme();
  const { pathname } = useLocation();
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light' && !isUnthemedPath(pathname)) root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
  }, [theme, pathname]);
  return null;
}
