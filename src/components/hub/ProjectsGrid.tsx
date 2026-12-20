import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SiteLink from '../SiteLink';
import LaunchBadge from '../LaunchBadge';
import SectionHeading from './SectionHeading';
import { linkTo } from '../../utils/site';
import { reveal } from '../../utils/motion';
import { useFitnessGate } from '../../utils/fitnessGate';
import { useDemoGate } from '../../utils/demoGate';

type Filter = 'all' | 'cv' | 'web' | 'research';
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cv', label: 'Computer vision' },
  { id: 'web', label: 'Full-stack' },
  { id: 'research', label: 'Research' },
];

interface Project {
  id: string;
  kind: string;
  title: string;
  body: string;
  stack: string[];
  tags: Filter[];
  /** Internal route, or a product that may live on its own domain. */
  link: { route: string } | { tool: 'lab' | 'fitness' };
  cta: string;
}

const PROJECTS: Project[] = [
  {
    id: 'thesis',
    kind: 'MSc thesis · in progress',
    title: 'Penguin counting at unseen camera sites',
    body: 'Training a penguin detector on some Antarctic Penguin Watch cameras and measuring how well it counts at cameras it has never seen, then testing what closes the gap.',
    stack: ['PyTorch', 'YOLO11-seg', 'FiftyOne', 'W&B'],
    tags: ['cv', 'research'],
    link: { route: '/about#project' },
    cta: 'Read about the thesis',
  },
  {
    id: 'papers',
    kind: 'Papers · SATNAC & SACAIR 2026',
    title: 'NMS vs end-to-end decoding for small objects',
    body: 'Two accepted conference papers comparing NMS-based detectors with end-to-end decoding (RF-DETR) on dense, small targets around 20 pixels across.',
    stack: ['YOLOv8', 'RF-DETR', 'PyTorch'],
    tags: ['cv', 'research'],
    link: { route: '/about#research' },
    cta: 'Read about the papers',
  },
  {
    id: 'lab',
    kind: 'Product · CV tool',
    title: 'CV Auto-Labeler',
    body: 'Browser-native YOLO11 detection with batch folders, video-frame extraction and YOLO / COCO dataset export. Runs on the visitor’s device, so there is no server cost per user.',
    stack: ['TypeScript', 'React', 'ONNX Runtime Web', 'WebGPU'],
    tags: ['cv', 'web'],
    link: { tool: 'lab' },
    cta: 'Open the Auto-Labeler',
  },
  {
    id: 'fitness',
    kind: 'Product · live web app',
    title: 'Fitness Hub',
    body: 'A training and nutrition app: Push/Pull/Legs workout logging, calorie and macro targets, progress trends, an on-device Form Coach (camera video never leaves the phone) and a finder for gyms and trainers nearby. Works offline, with optional account sync and Google sign-in. Try it as a guest with sample data.',
    stack: ['React', 'TypeScript', 'Dexie', 'Firebase', 'MediaPipe'],
    tags: ['web', 'cv'],
    link: { tool: 'fitness' },
    cta: 'Open Fitness Hub',
  },
];

/** "Featured work": research and products in one grid, with filter tabs. Replaces the old two-card list. */
export default function ProjectsGrid() {
  const [filter, setFilter] = useState<Filter>('all');
  const fitnessLocked = Boolean(useFitnessGate().badge);
  const demoLocked = Boolean(useDemoGate().badge);
  const shown = PROJECTS.filter((p) => filter === 'all' || p.tags.includes(filter));

  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-24 space-y-8 px-4 sm:px-6 lg:px-8" data-testid="case-studies">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Projects" title="Featured work">
          Research and the products I've built from it. Fitness Hub is live; the Auto-Labeler is finished and launching soon.
        </SectionHeading>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`min-h-[40px] rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                filter === f.id ? 'border-hub-accent bg-[#32FF00] text-[#0F1419]' : 'border-hub-line bg-hub-surface/40 text-hub-muted hover:border-hub-line-strong hover:text-hub-fg'
              }`}
              data-testid={`project-filter-${f.id}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {shown.map((p) => {
          const n = String(PROJECTS.indexOf(p) + 1).padStart(2, '0');
          const locked = 'tool' in p.link && ((p.link.tool === 'fitness' && fitnessLocked) || (p.link.tool === 'lab' && demoLocked));
          const body = (
            <>
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-3xl font-bold text-hub-accent/30 transition-colors group-hover:text-hub-accent/70">{n}</span>
                <ArrowUpRight className="h-5 w-5 text-hub-subtle transition-colors group-hover:text-hub-accent" aria-hidden="true" />
              </div>
              <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-hub-muted">{p.kind}</div>
              <h3 className="mt-1 flex flex-wrap items-center gap-2 font-display text-lg font-bold text-hub-fg">
                {p.title}
                {'tool' in p.link && <LaunchBadge product={p.link.tool === 'lab' ? 'demo' : 'fitness'} />}
                {'tool' in p.link && !locked && p.link.tool === 'fitness' && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-hub-accent/40 bg-hub-accent/10 px-2.5 py-1 text-[11px] font-bold leading-none text-hub-accent" data-testid="live-badge">
                    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#32FF00] opacity-70" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#32FF00]" />
                    </span>
                    Live
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-hub-muted">{p.body}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-md border border-hub-line bg-hub-bg px-2 py-0.5 font-mono text-[11px] text-hub-muted transition-colors group-hover:border-hub-accent/40">
                    {s}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-block text-sm font-semibold text-hub-fg underline underline-offset-4 group-hover:text-hub-accent">{locked ? "See what's coming" : p.cta} →</span>
            </>
          );
          const card = 'spotlight group flex h-full flex-col rounded-2xl border border-hub-line bg-hub-surface/30 p-6 hover:border-hub-accent/50';
          const motion = reveal(shown.indexOf(p) % 2);
          return 'route' in p.link ? (
            <Link key={p.id} to={p.link.route} {...motion} className={card} data-testid={`case-${p.id}`}>
              {body}
            </Link>
          ) : (
            <SiteLink key={p.id} to={linkTo(p.link.tool)} {...motion} className={card} data-testid={`case-${p.id}`}>
              {body}
            </SiteLink>
          );
        })}
      </div>
    </section>
  );
}
