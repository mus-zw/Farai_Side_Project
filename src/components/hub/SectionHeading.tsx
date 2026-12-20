import type { ReactNode } from 'react';

/** The eyebrow + title + optional line that opens every home-page section, so they all read the same. */
export default function SectionHeading({ eyebrow, title, children, center = false }: { eyebrow: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <div className={`space-y-2 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#32FF00]">{eyebrow}</span>
      <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {children && <p className="text-sm leading-relaxed text-[#CCCCCC] sm:text-base">{children}</p>}
    </div>
  );
}
