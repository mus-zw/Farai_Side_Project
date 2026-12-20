import { useEffect, useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';
import { isUnthemedPath } from './theme';
import { deviceGlass, isAppleDevice } from './device';

/**
 * The "liquid glass" level, 0 to 100. On Apple devices (iPhone, iPad, Mac) it follows the device's
 * settings (see deviceGlass) and there is no control. Elsewhere (Android, Windows, ...) the visitor
 * chooses it and it is kept on this device.
 * 0 turns the effect off (solid cards, as before). Higher values blur more, let more of the
 * background through, and brighten the glass edge and sheen, like iOS's Clear glass.
 *
 * index.html applies a saved level before first paint, with the same key and maths, so the cards
 * don't flash solid on load. Keep the two in step.
 */
export const GLASS_KEY = 'hub-glass';
export const GLASS_DEFAULT = 60;
export const GLASS_PRESETS = [
  { label: 'Off', value: 0 },
  { label: 'Subtle', value: 30 },
  { label: 'Regular', value: 60 },
  { label: 'Clear', value: 90 },
] as const;

/** True on Apple devices: the level follows the device and the control is hidden. */
export const GLASS_AUTO = typeof navigator !== 'undefined' && isAppleDevice(navigator.userAgent, navigator.platform);

const mq = (q: string) => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(q).matches;
const autoLevel = () => deviceGlass({ reducedTransparency: mq('(prefers-reduced-transparency: reduce)'), moreContrast: mq('(prefers-contrast: more)') }, GLASS_DEFAULT);

const listeners = new Set<() => void>();

function clamp(v: number) {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function read(): number {
  try {
    const raw = localStorage.getItem(GLASS_KEY);
    if (raw === null) return GLASS_DEFAULT;
    const n = Number(raw);
    return Number.isFinite(n) ? clamp(n) : GLASS_DEFAULT;
  } catch {
    return GLASS_DEFAULT;
  }
}

let current = typeof window === 'undefined' ? GLASS_DEFAULT : GLASS_AUTO ? autoLevel() : read();

// On Apple devices, follow accessibility changes live.
if (GLASS_AUTO && typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  for (const q of ['(prefers-reduced-transparency: reduce)', '(prefers-contrast: more)']) {
    window.matchMedia(q).addEventListener?.('change', () => {
      current = autoLevel();
      listeners.forEach((l) => l());
    });
  }
}

export function setGlass(v: number) {
  if (GLASS_AUTO) return;
  current = clamp(v);
  try {
    localStorage.setItem(GLASS_KEY, String(current));
  } catch {
    /* private mode: lasts for this page only */
  }
  listeners.forEach((l) => l());
}

export function useGlass(): number {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => GLASS_DEFAULT,
  );
}

/** The CSS variables for a level. Mirrored by the inline script in index.html. */
export function glassVars(v: number): Record<string, string> {
  return {
    '--glass-blur': `${(6 + v * 0.22).toFixed(1)}px`,
    '--glass-tint': `${(88 - v * 0.68).toFixed(1)}%`,
    '--glass-sat': `${(110 + v * 0.7).toFixed(0)}%`,
    '--glass-sheen': (0.04 + v * 0.0018).toFixed(3),
    '--glass-hi': (0.06 + v * 0.0024).toFixed(3),
  };
}

/** Keeps <html data-glass> and the glass variables in step with the level and route. Mount once. */
export function GlassSync() {
  const level = useGlass();
  const { pathname } = useLocation();
  useEffect(() => {
    const root = document.documentElement;
    const vars = glassVars(level);
    if (level > 0 && !isUnthemedPath(pathname)) {
      root.setAttribute('data-glass', '');
      for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
    } else {
      root.removeAttribute('data-glass');
      for (const k of Object.keys(vars)) root.style.removeProperty(k);
    }
  }, [level, pathname]);
  return null;
}
