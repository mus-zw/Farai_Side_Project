import { Briefcase, Code2, MapPin, Target } from 'lucide-react';
import SectionHeading from './SectionHeading';

const FACTS = [
  { Icon: MapPin, title: 'Location', body: 'Grahamstown (Makhanda) and Kempton Park, South Africa. Open to relocating or remote.' },
  { Icon: Briefcase, title: 'Availability', body: 'Looking for graduate and junior roles in software engineering, data analysis and ML/computer vision.' },
  { Icon: Target, title: 'Focus right now', body: 'Finishing my MSc thesis on penguin counting at camera sites the model has never seen.' },
];

/** Static on purpose: no count-up animation, so the numbers are right even if scripts or motion are off. */
const NUMBERS = [
  { value: '2', label: 'Accepted papers', note: 'SATNAC & SACAIR 2026' },
  { value: '16', label: 'Camera sites', note: 'in my thesis data' },
  { value: '50+', label: 'Students tutored', note: 'Rhodes CS & IS' },
  { value: '2', label: 'Apps built', note: 'Auto-Labeler, Fitness Hub' },
];

/** "About me" as a card grid: one main bio card, three short fact cards, then a row of numbers. */
export default function AboutCards() {
  return (
    <section id="bio" className="mx-auto max-w-7xl scroll-mt-24 space-y-8 px-4 sm:px-6 lg:px-8" data-testid="about-cards">
      <SectionHeading eyebrow="About" title="Research rigour, working code" />

      <div className="grid gap-4 lg:grid-cols-3 lg:grid-rows-3">
        <article className="rounded-2xl border border-[#16213E] border-l-4 border-l-[#32FF00] bg-[#16213E]/50 p-6 sm:p-8 lg:col-span-2 lg:row-span-3">
          <Code2 className="h-6 w-6 text-[#32FF00]" aria-hidden="true" />
          <h3 className="mt-4 font-display text-xl font-bold text-white">About me</h3>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#CCCCCC] sm:text-base">
            <p>
              I'm a computer science researcher and developer in South Africa. My MSc research is about detecting small objects in crowded scenes, such as counting penguins in Antarctic camera-trap images, and finding out why models fail at sites they were not trained on.
            </p>
            <p>
              Alongside research I build full-stack web apps in TypeScript and React, including the in-browser detector on this site. My background spans computer science and information systems, plus IT support work and two years of tutoring at Rhodes.
            </p>
          </div>
        </article>

        {FACTS.map(({ Icon, title, body }) => (
          <article key={title} className="rounded-2xl border border-[#16213E] bg-[#16213E]/30 p-5 transition-colors hover:border-[#32FF00]/40">
            <div className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-[#32FF00]" aria-hidden="true" />
              <h3 className="text-sm font-bold text-white">{title}</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#CCCCCC] sm:text-sm">{body}</p>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4" data-testid="numbers-row">
        {NUMBERS.map((n) => (
          <div key={n.label} className="rounded-2xl border border-[#16213E] bg-[#0F1419] p-5">
            <p className="font-mono text-3xl font-bold tabular-nums text-white sm:text-4xl">{n.value}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#32FF00]">{n.label}</p>
            <p className="mt-0.5 text-xs text-[#CCCCCC]">{n.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
