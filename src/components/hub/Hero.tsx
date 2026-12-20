import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Mail, ScanLine } from 'lucide-react';
import ParticleField from './ParticleField';
import TechMarquee from './TechMarquee';
import { PREVIEW_ITEMS } from '../../data/demoPreview';

const STACK = ['Python', 'PyTorch', 'YOLO11', 'TypeScript', 'React', 'SQL', 'FastAPI'];

/**
 * The landing hero: availability, name, one-line pitch, three ways in, and the stack at a glance.
 * The right column is a real result from the in-browser detector; if its image is missing the column
 * drops out and the text takes the full width.
 */
export default function Hero() {
  const showcase = PREVIEW_ITEMS[0];
  const [showcaseOk, setShowcaseOk] = useState(true);

  return (
    <section className="relative isolate overflow-hidden" data-testid="hero">
      {/* Faint grid and a lime glow behind the name; decoration only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(to_right,var(--hub-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--hub-line)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div aria-hidden="true" className="float-slow pointer-events-none absolute -top-40 left-1/2 -z-10 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-hub-accent/10 blur-3xl" />
      <div aria-hidden="true" className="float-slow pointer-events-none absolute -bottom-32 -right-24 -z-10 h-80 w-80 rounded-full bg-hub-accent-2/10 blur-3xl [animation-delay:-3s]" />
      <ParticleField className="absolute inset-0 -z-10 h-full w-full" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-8 pt-12 sm:px-6 md:pt-20 lg:grid-cols-12 lg:px-8">
        <div className="space-y-7 lg:col-span-7">
          <div className="hero-rise inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-hub-accent/30 bg-hub-surface/70 py-1.5 pl-3 pr-4 text-xs backdrop-blur" style={{ '--d': '0ms' } as React.CSSProperties} data-testid="hero-availability">
            <span className="flex items-center gap-2 font-semibold text-hub-fg">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#32FF00] opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#32FF00]" />
              </span>
              Open to graduate &amp; junior roles
            </span>
            <span className="text-hub-muted">South Africa · Remote</span>
          </div>

          <div className="space-y-3">
            <p className="hero-rise font-mono text-xs font-semibold uppercase tracking-[0.25em] text-hub-accent sm:text-sm" style={{ '--d': '120ms' } as React.CSSProperties}>
              Computer vision · Software · Data
            </p>
            <h1 className="hero-rise text-balance font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-hub-fg sm:text-6xl lg:text-7xl" style={{ '--d': '220ms' } as React.CSSProperties}>
              Farai B <span className="text-shimmer">Musariri</span>
              <span className="text-hub-accent">.</span>
            </h1>
          </div>

          <p className="hero-rise max-w-2xl text-lg leading-relaxed text-hub-muted sm:text-xl" style={{ '--d': '340ms' } as React.CSSProperties}>
            Full-time MSc Computer Science researcher at Rhodes University. I train detection models that find tiny objects in crowded scenes, and build the web apps that run them in the browser.
          </p>

          <div className="hero-rise flex flex-wrap items-center gap-3" style={{ '--d': '460ms' } as React.CSSProperties}>
            <Link to="/home#projects" className="btn-lime btn-shine inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 text-sm font-bold" data-testid="hero-projects">
              See my work <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/home#contact" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-hub-line-strong bg-hub-surface/60 px-5 text-sm font-semibold text-hub-fg transition-all hover:-translate-y-0.5 hover:border-hub-fg" data-testid="hero-contact">
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact
            </Link>
            <Link to="/about" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-hub-line-strong bg-hub-surface/60 px-5 text-sm font-semibold text-hub-fg transition-all hover:-translate-y-0.5 hover:border-hub-fg" data-testid="hero-cv">
              <FileText className="h-4 w-4" aria-hidden="true" /> Full CV
            </Link>
          </div>

          <ul className="hero-rise flex flex-wrap items-center gap-2" style={{ '--d': '580ms' } as React.CSSProperties} aria-label="Main stack">
            {STACK.map((s) => (
              <li key={s} className="rounded-full border border-hub-line bg-hub-bg/80 px-3 py-1 font-mono text-xs text-hub-muted transition-colors hover:border-hub-accent/60 hover:text-hub-fg">
                {s}
              </li>
            ))}
          </ul>
        </div>

        {showcaseOk && (
          <div className="hero-rise lg:col-span-5" style={{ '--d': '400ms' } as React.CSSProperties}>
            <figure className="float-slow rounded-2xl border border-hub-line bg-hub-surface/70 p-4 shadow-2xl backdrop-blur lime-glow">
              <figcaption className="flex items-center justify-between pb-3 text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-hub-fg">
                  <ScanLine className="h-4 w-4 text-hub-accent" aria-hidden="true" />
                  Detector output
                </span>
                <span className="whitespace-nowrap rounded-full border border-slate-500 bg-slate-800 px-2.5 py-1 font-mono text-[11px] text-white">26 objects detected</span>
              </figcaption>
              <div className="relative h-64 w-full overflow-hidden rounded-xl border border-hub-line bg-hub-bg sm:h-80">
                <img src={showcase.after} alt={`Object detector output: ${showcase.headline}`} className="h-full w-full object-cover" onError={() => setShowcaseOk(false)} />
                <div className="scan-line" aria-hidden="true" />
                {/* Viewfinder corners */}
                {['left-2 top-2 border-l-2 border-t-2', 'right-2 top-2 border-r-2 border-t-2', 'bottom-2 left-2 border-b-2 border-l-2', 'bottom-2 right-2 border-b-2 border-r-2'].map((c) => (
                  <span key={c} aria-hidden="true" className={`pointer-events-none absolute h-5 w-5 border-[#32FF00] ${c}`} />
                ))}
              </div>
              <p className="mt-3 text-xs text-hub-muted">Real output from my in-browser detector (YOLO11n), run on a sample photo.</p>
            </figure>
          </div>
        )}
      </div>

      <div className="hero-rise mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" style={{ '--d': '700ms' } as React.CSSProperties}>
        <TechMarquee />
      </div>

      <a href="#bio" className="hero-rise mx-auto mt-6 flex w-fit flex-col items-center gap-2 pb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-hub-subtle transition-colors hover:text-hub-accent" style={{ '--d': '900ms' } as React.CSSProperties} aria-label="Scroll to the About section">
        <span className="flex h-8 w-5 justify-center rounded-full border border-current pt-1.5" aria-hidden="true">
          <span className="scroll-wheel h-1.5 w-0.5 rounded-full bg-current" />
        </span>
        Scroll to explore
      </a>
    </section>
  );
}
