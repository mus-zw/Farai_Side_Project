import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EDUCATION, EXPERIENCE } from '../../data/cv';
import { reveal } from '../../utils/motion';

/**
 * Experience as a vertical timeline (dates left, role right), with education as cards beneath.
 * The home page shows a short version that links to the About page; About shows education in full.
 */
export default function ExperienceTimeline({ id = 'cv', title = 'My journey so far', detailed = false }: { id?: string; title?: string; detailed?: boolean }) {
  return (
    <section id={id} className="mx-auto max-w-7xl scroll-mt-24 space-y-10 px-4 sm:px-6 lg:px-8" data-testid="cv-section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Experience" title={title} />
        {!detailed && (
        <Link to="/about#experience" className="inline-flex items-center gap-1.5 text-sm font-semibold text-hub-fg underline-offset-4 hover:text-hub-accent hover:underline">
          Full CV &amp; research <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        )}
      </div>

      <ol className="relative space-y-8 pl-6 sm:ml-40 sm:pl-8">
        {/* The line draws itself down as the section scrolls in. */}
        <span aria-hidden="true" {...reveal(0, 'line')} className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-hub-accent via-hub-line to-transparent" />
        {EXPERIENCE.map((e, i) => (
          <li key={`${e.role}-${e.period}`} {...reveal(i + 1, 'left', 150)} className="relative" data-testid="cv-experience">
            <span
              aria-hidden="true"
              className={`absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 sm:-left-[39px] ${i === 0 ? 'border-hub-accent bg-[#32FF00] shadow-[0_0_12px_#32FF00]' : 'border-hub-accent bg-hub-bg'}`}
            />
            <p className="font-mono text-xs text-hub-accent sm:absolute sm:-left-48 sm:top-1 sm:w-36 sm:text-right">{e.period}</p>
            <div className="spotlight mt-1 rounded-2xl border border-hub-line bg-hub-surface/30 p-5 hover:border-hub-accent/40 sm:mt-0">
              <h3 className="font-display text-lg font-bold text-hub-fg">{e.role}</h3>
              <p className="text-xs text-hub-muted">{e.company}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-hub-muted marker:text-hub-accent">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="space-y-4">
        <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-hub-fg">
          <GraduationCap className="h-4 w-4 text-hub-accent" aria-hidden="true" /> Education
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {EDUCATION.map((e, i) => (
            <article key={`${e.degree}-${e.period}`} {...reveal(i)} className="spotlight rounded-2xl border border-hub-line bg-hub-surface/30 p-5 hover:border-hub-accent/40" data-testid="cv-education">
              <p className="font-mono text-xs text-hub-accent">{e.period}</p>
              <h4 className="mt-1 font-display text-base font-bold text-hub-fg">{e.degree}</h4>
              <p className="mt-0.5 text-xs text-hub-muted">{e.institution}</p>
              {detailed && (
                <>
                  <p className="mt-3 font-mono text-xs text-hub-accent">{e.focus}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-hub-muted">{e.details}</p>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
