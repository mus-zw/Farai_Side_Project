import { Code2, Cpu, Database, Globe, Server, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { TECHNICAL_SKILL_CATEGORIES, type SkillCategory } from '../../utils/skillsData';

const ICONS: Partial<Record<SkillCategory['iconName'], typeof Cpu>> = { ai: Cpu, code: Code2, web: Globe, database: Database, tools: Wrench, it: Server };

/** Skills as grouped cards with a tool count. Soft skills stay on the About page; here they would be noise. */
export default function SkillGroups() {
  const groups = TECHNICAL_SKILL_CATEGORIES.filter((c) => c.iconName !== 'soft');
  return (
    <section id="skills" className="mx-auto max-w-7xl scroll-mt-24 space-y-8 px-4 sm:px-6 lg:px-8" data-testid="skill-groups">
      <SectionHeading eyebrow="Skills" title="Tech stack & tools">
        What I use day to day, grouped by area. The full list with details is on the About page.
      </SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => {
          const Icon = ICONS[g.iconName] ?? Code2;
          return (
            <article key={g.id} className="flex flex-col rounded-2xl border border-[#16213E] bg-[#16213E]/30 p-5 transition-colors hover:border-[#32FF00]/40">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#32FF00]/30 bg-[#32FF00]/10">
                  <Icon className="h-5 w-5 text-[#32FF00]" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-[#16213E] bg-[#0F1419] px-2.5 py-1 font-mono text-[11px] text-[#CCCCCC]">
                  {g.skills.length} {g.skills.length === 1 ? 'tool' : 'tools'}
                </span>
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-white">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {g.skills.map((s) => (
                  <li key={s} className="rounded-md border border-[#16213E] bg-[#0F1419] px-2 py-1 text-xs text-[#CCCCCC]">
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
