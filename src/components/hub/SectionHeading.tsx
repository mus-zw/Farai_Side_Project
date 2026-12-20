import type { ReactNode } from 'react';
import { reveal } from '../../utils/motion';

/** The eyebrow + title + optional line that opens every home-page section, so they all read the same. */
export default function SectionHeading({ eyebrow, title, children, center = false }: { eyebrow: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <div {...reveal()} className={`space-y-2 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-hub-accent">{eyebrow}</span>
      <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-hub-fg sm:text-4xl">{title}</h2>
      {children && <p className="text-sm leading-relaxed text-hub-muted sm:text-base">{children}</p>}
    </div>
  );
}
