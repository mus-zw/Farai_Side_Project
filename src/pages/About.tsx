import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Briefcase, Compass, FlaskConical, Github, GraduationCap, Linkedin, Mail, MapPin, Search, Sparkles, Target } from 'lucide-react';
import ParticleField from '../components/hub/ParticleField';
import SectionHeading from '../components/hub/SectionHeading';
import SkillGroups from '../components/hub/SkillGroups';
import ExperienceTimeline from '../components/hub/ExperienceTimeline';
import ContactCards, { GITHUB_URL, LINKEDIN_URL } from '../components/hub/ContactCards';
import { CONTACT_EMAIL } from '../utils/site';
import { reveal, usePageMotion } from '../utils/motion';

const rise = (ms: number) => ({ style: { '--d': `${ms}ms` } as React.CSSProperties });

const GLANCE = [
  { Icon: GraduationCap, label: 'Now', value: 'Full-time MSc Computer Science, Rhodes University' },
  { Icon: FlaskConical, label: 'Research', value: 'Penguin counting at unseen camera sites' },
  { Icon: BookOpen, label: 'Published', value: 'SATNAC & SACAIR 2026 (accepted)' },
  { Icon: Briefcase, label: 'Work', value: 'IT Technician, Rhodes University' },
  { Icon: Target, label: 'Looking for', value: 'Graduate & junior roles: SWE, data, ML/CV' },
];

const PAPER_PARTS = [
  {
    title: 'Problem',
    body: 'Automated counting of endangered African penguins (Spheniscus demersus) in dense aerial drone surveys of coastal colonies.',
  },
  {
    title: 'Investigation',
    body: 'Compared one-stage detectors that rely on Non-Maximum Suppression (NMS) with transformer-style end-to-end decoding (RF-DETR), under extreme clustering, overlapping boxes and targets around 20 pixels across.',
  },
  {
    title: 'Status',
    body: 'Accepted at SATNAC 2026 and SACAIR 2026. This work uses a separate dataset from my MSc thesis, described below.',
  },
];

const HARD = [
  'Distant cameras: penguins only a few pixels across',
  'Dense huddles where birds overlap',
  'Night infrared frames where rocks look like penguins',
  'Near-duplicate frames from fixed cameras, so data is split by time, not by image',
];

const FOUND = [
  'Error tracks how small penguins appear (camera distance) more than location',
  'Adding empty night frames to training cuts false positives sharply',
  "Higher resolution, scale augmentation and a small-object head don't fix distant cameras",
  'Now testing how few labelled frames from a new camera close the gap',
];

const SPECS = [
  ['Data', 'Penguin Watch, 16 Antarctic sites'],
  ['Model', 'YOLO11 segmentation (Ultralytics, PyTorch)'],
  ['Metrics', 'Counting MAE per site, false positives on empty frames'],
  ['Tooling', 'FiftyOne, Weights & Biases'],
];

/** The CV and research profile, in the same visual language as the home page. */
export default function About() {
  usePageMotion();

  return (
    <div className="space-y-24 pb-16 md:space-y-32">
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden" data-testid="about-hero">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(to_right,var(--hub-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--hub-line)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        />
        <div aria-hidden="true" className="float-slow pointer-events-none absolute -top-40 left-1/3 -z-10 h-[420px] w-[640px] rounded-full bg-hub-accent/10 blur-3xl" />
        <div aria-hidden="true" className="float-slow pointer-events-none absolute -bottom-32 right-0 -z-10 h-72 w-72 rounded-full bg-hub-accent-2/10 blur-3xl [animation-delay:-3s]" />
        <ParticleField className="absolute inset-0 -z-10 h-full w-full" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-8 pt-12 sm:px-6 md:pt-20 lg:grid-cols-12 lg:px-8">
          <div className="space-y-7 lg:col-span-7">
            <div className="hero-rise inline-flex items-center gap-2 rounded-full border border-hub-accent/30 bg-hub-surface/70 py-1.5 pl-3 pr-4 text-xs font-semibold text-hub-fg backdrop-blur" {...rise(0)}>
              <span className="h-2 w-2 rounded-full bg-[#32FF00]" aria-hidden="true" />
              Curriculum vitae &amp; research profile
            </div>

            <div className="space-y-3">
              <p className="hero-rise font-mono text-xs font-semibold uppercase tracking-[0.25em] text-hub-accent sm:text-sm" {...rise(120)}>
                Computer vision researcher &amp; developer
              </p>
              <h1 className="hero-rise text-balance font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-hub-fg sm:text-6xl lg:text-7xl" {...rise(220)}>
                Farai B <span className="text-shimmer">Musariri</span>
                <span className="text-hub-accent">.</span>
              </h1>
            </div>

            <p className="hero-rise max-w-2xl text-lg leading-relaxed text-hub-muted sm:text-xl" {...rise(340)}>
              I'm a full-time MSc Computer Science student at Rhodes University, researching how penguin detectors trained on some camera sites hold up at sites they have never seen. My background spans computer science and information systems, and I build full-stack web apps alongside my research.
            </p>

            <ul className="hero-rise flex flex-wrap gap-2 text-xs" {...rise(440)}>
              <li className="flex items-center gap-1.5 rounded-full border border-hub-line bg-hub-bg/80 px-3 py-1.5 text-hub-muted">
                <MapPin className="h-3.5 w-3.5 text-hub-accent" aria-hidden="true" /> Kempton Park &amp; Grahamstown, South Africa
              </li>
              <li className="flex items-center gap-1.5 rounded-full border border-hub-line bg-hub-bg/80 px-3 py-1.5 text-hub-muted">
                <GraduationCap className="h-3.5 w-3.5 text-hub-accent" aria-hidden="true" /> Rhodes University
              </li>
            </ul>

            <div className="hero-rise flex flex-wrap items-center gap-3" {...rise(540)}>
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn-lime btn-shine inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 text-sm font-bold" data-testid="about-email">
                <Mail className="h-4 w-4" aria-hidden="true" /> Email me
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-hub-line-strong bg-hub-surface/60 px-5 text-sm font-semibold text-hub-fg transition-all hover:-translate-y-0.5 hover:border-hub-fg">
                <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-hub-line-strong bg-hub-surface/60 px-5 text-sm font-semibold text-hub-fg transition-all hover:-translate-y-0.5 hover:border-hub-fg">
                <Github className="h-4 w-4" aria-hidden="true" /> GitHub
              </a>
            </div>
          </div>

          <div className="hero-rise lg:col-span-5" {...rise(400)}>
            <aside className="float-slow rounded-2xl border border-hub-line bg-hub-surface/70 p-6 shadow-2xl backdrop-blur lime-glow" aria-label="At a glance">
              <div className="flex items-center gap-2 pb-4 text-xs font-semibold text-hub-fg">
                <Sparkles className="h-4 w-4 text-hub-accent" aria-hidden="true" /> At a glance
              </div>
              <dl className="space-y-4">
                {GLANCE.map(({ Icon, label, value }) => (
                  <div key={label} className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-hub-accent/30 bg-hub-accent/10">
                      <Icon className="h-4 w-4 text-hub-accent" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-hub-subtle">{label}</dt>
                      <dd className="text-sm font-semibold text-hub-fg">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Published papers */}
      <section id="research" className="mx-auto max-w-7xl scroll-mt-24 space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Research" title="Peer-reviewed papers" />
          <span {...reveal(1)} className="w-fit rounded-full border border-hub-accent/30 bg-hub-accent/10 px-3 py-1 font-mono text-xs text-hub-accent">
            SATNAC 2026 · SACAIR 2026
          </span>
        </div>

        <article {...reveal(0, 'scale')} className="spotlight space-y-6 rounded-2xl border border-hub-line border-l-4 border-l-hub-accent bg-hub-surface/50 p-6 hover:border-hub-accent/40 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-hub-accent">Conference papers · 2026 · Accepted</span>
              <h3 className="mt-1 text-balance font-display text-xl font-bold text-hub-fg sm:text-2xl">NMS vs End-to-End Decoding for Small-Object Detection in Aerial Imagery</h3>
            </div>
            <div className="flex shrink-0 gap-2">
              {['SATNAC 2026', 'SACAIR 2026'].map((v) => (
                <span key={v} className="rounded-lg border border-hub-accent/40 bg-hub-bg px-3 py-1.5 font-mono text-xs text-hub-accent">
                  {v}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PAPER_PARTS.map((p, i) => (
              <div key={p.title} {...reveal(i + 1)} className="rounded-xl border border-hub-line bg-hub-bg p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-hub-accent">
                  {String(i + 1).padStart(2, '0')} · {p.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-hub-muted">{p.body}</p>
              </div>
            ))}
          </div>

          <ul className="flex flex-wrap gap-2" aria-label="Topics">
            {['African Penguin Monitoring', 'NMS vs End-to-End', 'Aerial UAV Imagery', 'YOLOv8', 'RF-DETR', 'Small Object Recall'].map((t) => (
              <li key={t} className="rounded-md border border-hub-line bg-hub-bg px-2.5 py-1 font-mono text-xs text-hub-muted transition-colors hover:border-hub-accent/60 hover:text-hub-fg">
                {t}
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* 3. Current MSc thesis */}
      <section id="project" className="mx-auto max-w-7xl scroll-mt-24 space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="MSc thesis · Supervised by Prof. Dane Brown" title="Penguin counting at unseen camera sites">
          Penguin Watch has fixed cameras at colonies across Antarctica. A detector trained on some of those cameras usually works well there, but counts get worse at cameras it has never seen. My thesis measures how much worse, finds out why, and tests what closes the gap.
        </SectionHeading>

        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { title: 'What makes it hard', Icon: Search, items: HARD },
            { title: "What I've found so far", Icon: FlaskConical, items: FOUND },
          ].map(({ title, Icon, items }, i) => (
            <article key={title} {...reveal(i)} className="spotlight rounded-2xl border border-hub-line bg-hub-surface/30 p-6 hover:border-hub-accent/40">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-hub-accent/30 bg-hub-accent/10">
                  <Icon className="h-4 w-4 text-hub-accent" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-hub-fg">{title}</h3>
              </div>
              <ol className="mt-4 space-y-3">
                {items.map((it, n) => (
                  <li key={it} className="flex gap-3 text-sm leading-relaxed text-hub-muted">
                    <span className="font-mono text-xs font-bold text-hub-accent">{String(n + 1).padStart(2, '0')}</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ol>
            </article>
          ))}

          <aside {...reveal(2)} className="spotlight flex flex-col rounded-2xl border border-hub-accent/30 bg-hub-surface/50 p-6 hover:border-hub-accent/50">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-hub-fg">
              <Sparkles className="h-4 w-4 text-hub-accent" aria-hidden="true" /> Engineering takeaway
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-hub-muted">
              "A model that scores well on its own validation set can still fail somewhere new. I test on sites the model has never seen, and I report error per site rather than one average."
            </p>
            <dl className="mt-5 space-y-2 border-t border-hub-line pt-4 font-mono text-xs">
              {SPECS.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[72px_1fr] gap-2">
                  <dt className="text-hub-accent">{k}</dt>
                  <dd className="text-hub-muted">{v}</dd>
                </div>
              ))}
            </dl>
            <Link to="/demo?sample=african-penguins" className="btn-lime btn-shine mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 text-xs font-bold">
              Try a penguin sample in the browser demo <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      {/* 4. Skills (full version) */}
      <SkillGroups detailed />

      {/* 5. Experience and education (full version) */}
      <ExperienceTimeline id="experience" title="Experience & education" detailed />

      {/* 6. Philosophy */}
      <section id="philosophy" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div {...reveal(0, 'scale')} className="relative overflow-hidden rounded-3xl border border-hub-accent/30 bg-hub-surface/40 p-8 sm:p-12">
          <div aria-hidden="true" className="float-slow pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-hub-accent/10 blur-3xl" />
          <div aria-hidden="true" className="float-slow pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-hub-accent-2/10 blur-3xl [animation-delay:-3s]" />
          <div className="max-w-3xl space-y-4">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-hub-accent">
              <Compass className="h-4 w-4" aria-hidden="true" /> Research &amp; engineering philosophy
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-hub-fg sm:text-4xl">
              Honest results, <span className="text-shimmer">working code</span>
            </h2>
            <p className="text-lg font-medium leading-relaxed text-hub-fg sm:text-xl">
              "Good ML work needs both careful evaluation and code that actually runs. I'd rather show where a model fails than report one flattering number."
            </p>
            <p className="text-sm leading-relaxed text-hub-muted sm:text-base">
              Whether I'm working out why a detector misses distant penguins or keeping a web app fast on a phone, I care about what actually works. I prefer being honest about model limitations, failure cases and real-world hurdles rather than overpromising.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Contact */}
      <ContactCards />
    </div>
  );
}
