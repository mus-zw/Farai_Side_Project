import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, useSeenOnce } from '../../utils/motion';

/**
 * A number that counts up the first time it scrolls into view. It always renders the final value
 * first, so without script, with reduced motion, or before it is seen, the figure is correct
 * (never a stray "0"). "50+" counts to 50 and keeps the "+".
 */
export default function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? Number(m[1]) : NaN;
  const suffix = m ? m[2] : '';
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeenOnce(ref);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    if (!seen || Number.isNaN(target) || prefersReducedMotion()) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      setShown(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, target]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true">{shown === null || Number.isNaN(target) ? value : `${shown}${suffix}`}</span>
    </span>
  );
}
