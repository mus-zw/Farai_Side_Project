import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Mail, ScanLine } from 'lucide-react';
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
        className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(to_right,#16213E_1px,transparent_1px),linear-gradient(to_bottom,#16213E_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-[#32FF00]/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-8 pt-12 sm:px-6 md:pt-20 lg:grid-cols-12 lg:px-8">
        <div className="space-y-7 lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-[#32FF00]/30 bg-[#16213E]/70 py-1.5 pl-3 pr-4 text-xs" data-testid="hero-availability">
            <span className="flex items-center gap-2 font-semibold text-white">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#32FF00] opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#32FF00]" />
              </span>
              Open to graduate &amp; junior roles
            </span>
            <span className="text-[#CCCCCC]">South Africa · Remote</span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#32FF00] sm:text-sm">Computer vision · Software · Data</p>
            <h1 className="text-balance font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Farai B Musariri<span className="text-[#32FF00]">.</span>
            </h1>
          </div>

          <p className="max-w-2xl text-lg leading-relaxed text-[#CCCCCC] sm:text-xl">
            Full-time MSc Computer Science researcher at Rhodes University. I train detection models that find tiny objects in crowded scenes, and build the web apps that run them in the browser.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/home#projects" className="btn-lime inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 text-sm font-bold" data-testid="hero-projects">
              See my work <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/home#contact" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-500 bg-[#16213E]/60 px-5 text-sm font-semibold text-white transition-colors hover:border-white" data-testid="hero-contact">
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact
            </Link>
            <Link to="/about" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-500 bg-[#16213E]/60 px-5 text-sm font-semibold text-white transition-colors hover:border-white" data-testid="hero-cv">
              <FileText className="h-4 w-4" aria-hidden="true" /> Full CV
            </Link>
          </div>

          <ul className="flex flex-wrap items-center gap-2" aria-label="Main stack">
            {STACK.map((s) => (
              <li key={s} className="rounded-full border border-[#16213E] bg-[#0F1419]/80 px-3 py-1 font-mono text-xs text-[#CCCCCC]">
                {s}
              </li>
            ))}
          </ul>
        </div>

        {showcaseOk && (
          <div className="lg:col-span-5">
            <figure className="rounded-2xl border border-[#16213E] bg-[#16213E]/70 p-4 shadow-2xl lime-glow">
              <figcaption className="flex items-center justify-between pb-3 text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-white">
                  <ScanLine className="h-4 w-4 text-[#32FF00]" aria-hidden="true" />
                  Detector output
                </span>
                <span className="whitespace-nowrap rounded-full border border-slate-500 bg-slate-800 px-2.5 py-1 font-mono text-[11px] text-white">26 objects detected</span>
              </figcaption>
              <div className="h-64 w-full overflow-hidden rounded-xl border border-[#16213E] bg-[#0F1419] sm:h-80">
                <img src={showcase.after} alt={`Object detector output: ${showcase.headline}`} className="h-full w-full object-cover" onError={() => setShowcaseOk(false)} />
              </div>
              <p className="mt-3 text-xs text-[#CCCCCC]">Real output from my in-browser detector (YOLO11n), run on a sample photo.</p>
            </figure>
          </div>
        )}
      </div>
    </section>
  );
}
