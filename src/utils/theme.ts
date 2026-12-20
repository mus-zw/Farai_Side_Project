import { useEffect, useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The portfolio's light/dark theme always follows the device's setting (prefers-color-scheme), like
 * most sites, and updates live when the device switches. There is no in-page switch. Only portfolio
 * pages are themed: the demo and the fitness redirect have their own colours, so they stay dark.
 *
 * index.html applies the same rule before first paint, so there is no flash on load. Keep the two in step.
 */
export type Theme = 'dark' | 'light';

const QUERY = '(prefers-color-scheme: dark)';
const deviceTheme = (): Theme =>
  typeof window === 'undefined' || typeof window.matchMedia !== 'function' || window.matchMedia(QUERY).matches ? 'dark' : 'light';

export function useTheme(): Theme {
  return useSyncExternalStore(
    (l) => {
      if (typeof window.matchMedia !== 'function') return () => undefined;
      const mq = window.matchMedia(QUERY);
      mq.addEventListener('change', l);
      return () => mq.removeEventListener('change', l);
    },
    deviceTheme,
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
    try {
      localStorage.removeItem('hub-theme'); // an older version stored a manual choice; it no longer applies
    } catch {
      /* nothing to clean up */
    }
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#F4F7F3' : '#0F1419');
    if (theme === 'light' && !isUnthemedPath(pathname)) root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
  }, [theme, pathname]);
  return null;
}
