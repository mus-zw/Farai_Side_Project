import { useEffect, useState } from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Turns on the page's scroll reveals and card spotlights. Call once per page that uses them.
 *
 * Elements with data-reveal are visible by default. Only after this hook has an IntersectionObserver
 * watching them does it add .reveal-on to <html>, which hides them until they scroll into view. So if
 * script fails, the observer is missing, or the visitor prefers reduced motion, everything just shows.
 * New elements (route changes, filters) are picked up by a MutationObserver.
 */
export function usePageMotion() {
  useEffect(() => {
    const root = document.documentElement;

    // Cursor spotlight: one delegated listener sets --mx/--my on the card under the pointer.
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.('.spotlight') as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      return () => document.removeEventListener('pointermove', onMove);
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const watch = (scope: ParentNode) => scope.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => io.observe(el));
    watch(document);
    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof Element && (n.matches('[data-reveal]') ? io.observe(n) : watch(n)));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    root.classList.add('reveal-on');

    return () => {
      document.removeEventListener('pointermove', onMove);
      io.disconnect();
      mo.disconnect();
      root.classList.remove('reveal-on');
    };
  }, []);
}

/** Props for a staggered reveal: <div {...reveal(2)}> waits 2 × step ms after it scrolls in. */
export const reveal = (index = 0, kind: 'up' | 'left' | 'scale' | 'line' = 'up', step = 90) => ({
  'data-reveal': kind === 'up' ? '' : kind,
  style: { '--reveal-delay': `${index * step}ms` } as React.CSSProperties,
});

/** True once the element has been on screen (for one-shot effects like count-ups). */
export function useSeenOnce(ref: React.RefObject<Element | null>) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, seen]);
  return seen;
}
