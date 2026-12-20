import { Code2, Cpu, Database, Globe, Server, Users, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { reveal } from '../../utils/motion';
import { TECHNICAL_SKILL_CATEGORIES, type SkillCategory } from '../../utils/skillsData';

const ICONS: Partial<Record<SkillCategory['iconName'], typeof Cpu>> = { ai: Cpu, code: Code2, web: Globe, database: Database, tools: Wrench, it: Server, soft: Users };

/**
 * Skills as grouped cards with a count. The home page shows the technical groups only; the About page
 * (detailed) adds professional skills and each group's one-line description.
 */
export default function SkillGroups({ detailed = false }: { detailed?: boolean }) {
  const groups = detailed ? TECHNICAL_SKILL_CATEGORIES : TECHNICAL_SKILL_CATEGORIES.filter((c) => c.iconName !== 'soft');
  return (
    <section id="skills" className="mx-auto max-w-7xl scroll-mt-24 space-y-8 px-4 sm:px-6 lg:px-8" data-testid="skill-groups">
      <SectionHeading eyebrow="Skills" title="Tech stack & tools">
        {detailed ? 'Everything I work with, grouped by area, and how I use it.' : 'What I use day to day, grouped by area. The full list with details is on the About page.'}
      </SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => {
          const Icon = ICONS[g.iconName] ?? Code2;
          return (
            <article key={g.id} {...reveal(i % 3)} className="spotlight group flex flex-col rounded-2xl border border-hub-line bg-hub-surface/30 p-5 hover:border-hub-accent/40">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-hub-accent/30 bg-hub-accent/10 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="h-5 w-5 text-hub-accent" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-hub-line bg-hub-bg px-2.5 py-1 font-mono text-[11px] text-hub-muted">
                  {g.skills.length} {g.iconName === 'soft' ? 'skills' : g.skills.length === 1 ? 'tool' : 'tools'}
                </span>
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-hub-fg">{g.title}</h3>
              {detailed && g.description && <p className="mt-1.5 text-xs leading-relaxed text-hub-muted">{g.description}</p>}
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {g.skills.map((s) => (
                  <li key={s} className="rounded-md border border-hub-line bg-hub-bg px-2 py-1 text-xs text-hub-muted transition-colors hover:border-hub-accent/60 hover:text-hub-fg">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
