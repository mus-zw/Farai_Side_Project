import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { CONTACT_EMAIL, LIVE_FITNESS_URL } from '../utils/site';
import { GITHUB_URL, LINKEDIN_URL } from './hub/ContactCards';

interface Command {
  id: string;
  label: string;
  group: 'Go to' | 'Links';
  keywords: string;
  /** An in-site route (with optional #section), or a URL to open. */
  to?: string;
  href?: string;
}

const COMMANDS: Command[] = [
  { id: 'home', label: 'Home', group: 'Go to', keywords: 'top start', to: '/home' },
  { id: 'about-me', label: 'About me', group: 'Go to', keywords: 'bio location availability', to: '/home#bio' },
  { id: 'research', label: 'Research', group: 'Go to', keywords: 'thesis msc penguin papers satnac sacair', to: '/home#research' },
  { id: 'projects', label: 'Projects', group: 'Go to', keywords: 'work apps auto-labeler fitness', to: '/home#projects' },
  { id: 'experience', label: 'Experience & education', group: 'Go to', keywords: 'cv jobs tutor it technician degree', to: '/home#cv' },
  { id: 'skills', label: 'Skills', group: 'Go to', keywords: 'stack tools python pytorch react', to: '/home#skills' },
  { id: 'contact', label: 'Contact', group: 'Go to', keywords: 'email hire reach', to: '/home#contact' },
  { id: 'full-cv', label: 'Full CV & research (About page)', group: 'Go to', keywords: 'resume about', to: '/about' },
  { id: 'email', label: `Email ${CONTACT_EMAIL}`, group: 'Links', keywords: 'mail contact', href: `mailto:${CONTACT_EMAIL}` },
  { id: 'linkedin', label: 'LinkedIn profile', group: 'Links', keywords: 'social', href: LINKEDIN_URL },
  { id: 'github', label: 'GitHub profile', group: 'Links', keywords: 'code repos', href: GITHUB_URL },
  { id: 'fitness', label: 'Fitness Hub (live app)', group: 'Links', keywords: 'gym workout nutrition training app', href: LIVE_FITNESS_URL },
];

/**
 * A ⌘K / Ctrl+K palette for jumping around the portfolio. Renders its own trigger button; the
 * shortcut works from anywhere on the hub. Arrow keys move, Enter opens, Escape closes.
 */
export default function CommandPalette({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? COMMANDS.filter((c) => `${c.label} ${c.keywords}`.toLowerCase().includes(q)) : COMMANDS;
  }, [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      requestAnimationFrame(() => input.current?.focus());
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  const run = (c: Command) => {
    setOpen(false);
    if (c.to) navigate(c.to);
    else if (c.href?.startsWith('mailto:')) window.location.href = c.href;
    else if (c.href) window.open(c.href, '_blank', 'noopener,noreferrer');
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        className={`min-h-[40px] min-w-[40px] justify-center items-center gap-2 rounded-xl border border-hub-line bg-hub-surface/50 px-3 text-sm text-hub-muted transition-colors hover:border-hub-accent/40 hover:text-hub-fg ${className}`}
        aria-label="Search the site"
        aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
        data-testid="palette-trigger"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
        <span className="hidden md:inline">Search</span>
        <kbd className="hidden md:inline rounded border border-hub-line-strong bg-hub-bg px-1.5 font-mono text-[10px] text-hub-muted">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div role="dialog" aria-modal="true" aria-label="Search the site" className="glass glass-overlay relative w-full max-w-lg overflow-hidden rounded-2xl border border-hub-accent/30 bg-hub-bg shadow-2xl" data-testid="palette">
            <div className="flex items-center gap-3 border-b border-hub-line px-4">
              <Search className="h-4 w-4 shrink-0 text-hub-accent" aria-hidden="true" />
              <input
                ref={input}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Jump to a section or link…"
                className="h-14 w-full bg-transparent text-sm text-hub-fg placeholder:text-hub-subtle focus:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[active] ? `palette-${results[active].id}` : undefined}
                aria-autocomplete="list"
              />
              <kbd className="rounded border border-hub-line-strong px-1.5 font-mono text-[10px] text-hub-muted">Esc</kbd>
            </div>
            <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-hub-muted">No matches.</li>}
              {results.map((c, i) => {
                const firstOfGroup = i === 0 || results[i - 1].group !== c.group;
                return (
                  <li key={c.id} role="presentation">
                    {firstOfGroup && <div className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-hub-subtle">{c.group}</div>}
                    <div
                      id={`palette-${c.id}`}
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => run(c)}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm ${i === active ? 'bg-hub-accent/10 text-hub-fg' : 'text-hub-muted'}`}
                    >
                      <span className="truncate">{c.label}</span>
                      {c.href ? <ExternalLink className="h-3.5 w-3.5 shrink-0 text-hub-accent" aria-hidden="true" /> : <ArrowRight className="h-3.5 w-3.5 shrink-0 text-hub-accent" aria-hidden="true" />}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
