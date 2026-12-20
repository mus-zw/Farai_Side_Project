import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Search } from 'lucide-react';

const PLACES = [
  { to: '/home', label: 'Home' },
  { to: '/home#projects', label: 'Projects' },
  { to: '/about', label: 'About & CV' },
  { to: '/contact', label: 'Contact' },
];

/** Shown for any URL the site doesn't know, instead of silently rendering the home page. */
export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center" data-testid="not-found">
      <p className="hero-rise font-mono text-xs font-semibold uppercase tracking-[0.25em] text-hub-accent" style={{ '--d': '0ms' } as React.CSSProperties}>
        Error 404 · nothing detected
      </p>
      <h1 className="hero-rise mt-4 font-display text-6xl font-extrabold tracking-tight text-hub-fg sm:text-7xl" style={{ '--d': '120ms' } as React.CSSProperties}>
        Lost in <span className="text-shimmer">space</span>
        <span className="text-hub-accent">.</span>
      </h1>
      <p className="hero-rise mt-5 max-w-xl text-lg leading-relaxed text-hub-muted" style={{ '--d': '240ms' } as React.CSSProperties}>
        That page doesn't exist, or it has moved. Here are the places that do:
      </p>
      <div className="hero-rise mt-8 flex flex-wrap justify-center gap-3" style={{ '--d': '360ms' } as React.CSSProperties}>
        <Link to="/home" className="btn-lime btn-shine inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 text-sm font-bold">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
        </Link>
        {PLACES.slice(1).map((p) => (
          <Link key={p.to} to={p.to} className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-hub-line-strong bg-hub-surface/60 px-5 text-sm font-semibold text-hub-fg transition-all hover:-translate-y-0.5 hover:border-hub-fg">
            <Compass className="h-4 w-4 text-hub-accent" aria-hidden="true" /> {p.label}
          </Link>
        ))}
      </div>
      <p className="hero-rise mt-8 flex items-center gap-2 text-sm text-hub-subtle" style={{ '--d': '480ms' } as React.CSSProperties}>
        <Search className="h-4 w-4" aria-hidden="true" /> Or press <kbd className="rounded border border-hub-line-strong bg-hub-bg px-1.5 font-mono text-xs">⌘K</kbd> to search.
      </p>
    </section>
  );
}
