import { Briefcase, Code2, MapPin, Target } from 'lucide-react';
import SectionHeading from './SectionHeading';
import CountUp from './CountUp';
import { reveal } from '../../utils/motion';

const FACTS = [
  { Icon: MapPin, title: 'Location', body: 'Grahamstown (Makhanda) and Kempton Park, South Africa. Open to relocating or remote.' },
  { Icon: Briefcase, title: 'Availability', body: 'Looking for graduate and junior roles in software engineering, data analysis and ML/computer vision.' },
  { Icon: Target, title: 'Focus right now', body: 'Finishing my MSc thesis on penguin counting at camera sites the model has never seen.' },
];

/** CountUp renders these final values first, so they are right even if scripts or motion are off. */
const NUMBERS = [
  { value: '2', label: 'Accepted papers', note: 'SATNAC & SACAIR 2026' },
  { value: '16', label: 'Camera sites', note: 'in my thesis data' },
  { value: '50+', label: 'Students tutored', note: 'Rhodes CS & IS' },
  { value: '2', label: 'Apps built', note: 'Fitness Hub (live), Auto-Labeler' },
];

/** "About me" as a card grid: one main bio card, three short fact cards, then a row of numbers. */
export default function AboutCards() {
  return (
    <section id="bio" className="mx-auto max-w-7xl scroll-mt-24 space-y-8 px-4 sm:px-6 lg:px-8" data-testid="about-cards">
      <SectionHeading eyebrow="About" title="Research rigour, working code" />

      <div className="grid gap-4 lg:grid-cols-3 lg:grid-rows-3">
        <article {...reveal(0, 'left')} className="spotlight rounded-2xl border border-hub-line border-l-4 border-l-hub-accent bg-hub-surface/50 p-6 sm:p-8 lg:col-span-2 lg:row-span-3">
          <Code2 className="h-6 w-6 text-hub-accent" aria-hidden="true" />
          <h3 className="mt-4 font-display text-xl font-bold text-hub-fg">About me</h3>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-hub-muted sm:text-base">
            <p>
              I'm a computer science researcher and developer in South Africa. My MSc research is about detecting small objects in crowded scenes, such as counting penguins in Antarctic camera-trap images, and finding out why models fail at sites they were not trained on.
            </p>
            <p>
              Alongside research I build full-stack web apps in TypeScript and React, including the in-browser detector on this site. My background spans computer science and information systems, plus IT support work and two years of tutoring at Rhodes.
            </p>
          </div>
        </article>

        {FACTS.map(({ Icon, title, body }, i) => (
          <article key={title} {...reveal(i + 1)} className="spotlight rounded-2xl border border-hub-line bg-hub-surface/30 p-5 hover:border-hub-accent/40">
            <div className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-hub-accent" aria-hidden="true" />
              <h3 className="text-sm font-bold text-hub-fg">{title}</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-hub-muted sm:text-sm">{body}</p>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4" data-testid="numbers-row">
        {NUMBERS.map((n, i) => (
          <div key={n.label} {...reveal(i, 'scale')} className="spotlight rounded-2xl border border-hub-line bg-hub-bg p-5 hover:border-hub-accent/40">
            <CountUp value={n.value} className="block font-mono text-3xl font-bold tabular-nums text-hub-fg sm:text-4xl" />
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-hub-accent">{n.label}</p>
            <p className="mt-0.5 text-xs text-hub-muted">{n.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
