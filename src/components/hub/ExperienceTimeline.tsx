import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EDUCATION, EXPERIENCE } from '../../data/cv';

/** Experience as a vertical timeline (dates left, role right), with education as compact cards beneath. */
export default function ExperienceTimeline() {
  return (
    <section id="cv" className="mx-auto max-w-7xl scroll-mt-24 space-y-10 px-4 sm:px-6 lg:px-8" data-testid="cv-section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Experience" title="My journey so far" />
        <Link to="/about#experience" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:text-[#32FF00] hover:underline">
          Full CV &amp; research <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <ol className="relative space-y-8 border-l border-[#16213E] pl-6 sm:ml-40 sm:pl-8">
        {EXPERIENCE.map((e, i) => (
          <li key={`${e.role}-${e.period}`} className="relative" data-testid="cv-experience">
            <span
              aria-hidden="true"
              className={`absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 sm:-left-[39px] ${i === 0 ? 'border-[#32FF00] bg-[#32FF00]' : 'border-[#32FF00] bg-[#0F1419]'}`}
            />
            <p className="font-mono text-xs text-[#32FF00] sm:absolute sm:-left-48 sm:top-1 sm:w-36 sm:text-right">{e.period}</p>
            <div className="mt-1 rounded-2xl border border-[#16213E] bg-[#16213E]/30 p-5 sm:mt-0">
              <h3 className="font-display text-lg font-bold text-white">{e.role}</h3>
              <p className="text-xs text-[#CCCCCC]">{e.company}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[#CCCCCC] marker:text-[#32FF00]">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="space-y-4">
        <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-white">
          <GraduationCap className="h-4 w-4 text-[#32FF00]" aria-hidden="true" /> Education
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {EDUCATION.map((e) => (
            <article key={`${e.degree}-${e.period}`} className="rounded-2xl border border-[#16213E] bg-[#16213E]/30 p-5" data-testid="cv-education">
              <p className="font-mono text-xs text-[#32FF00]">{e.period}</p>
              <h4 className="mt-1 font-display text-base font-bold text-white">{e.degree}</h4>
              <p className="mt-0.5 text-xs text-[#CCCCCC]">{e.institution}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
