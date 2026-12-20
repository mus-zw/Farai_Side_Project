import { useEffect, useId, useRef, useState } from 'react';
import { Droplets } from 'lucide-react';
import { GLASS_AUTO, GLASS_PRESETS, setGlass, useGlass } from '../utils/glass';

function GlassPanel() {
  const level = useGlass();
  const id = useId();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-sm font-bold text-hub-fg">
          <Droplets className="h-4 w-4 text-hub-accent" aria-hidden="true" /> Liquid glass
        </p>
        <span className="font-mono text-xs text-hub-accent" data-testid="glass-value">
          {level === 0 ? 'Off' : `${level}%`}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1 rounded-xl border border-hub-line bg-hub-bg/60 p-1" role="radiogroup" aria-label="Glass presets">
        {GLASS_PRESETS.map((p) => {
          const on = level === p.value;
          return (
            <button
              key={p.label}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setGlass(p.value)}
              className={`min-h-[34px] rounded-lg text-xs font-semibold transition-colors ${on ? 'bg-[#32FF00] text-[#0F1419]' : 'text-hub-muted hover:bg-hub-surface hover:text-hub-fg'}`}
              data-testid={`glass-preset-${p.label.toLowerCase()}`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-1.5">
        <label htmlFor={id} className="flex justify-between text-[11px] font-medium uppercase tracking-wider text-hub-subtle">
          <span>Solid</span>
          <span>Clear</span>
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={1}
          value={level}
          onChange={(e) => setGlass(Number(e.target.value))}
          aria-label="Glass level"
          aria-valuetext={level === 0 ? 'Off' : `${level} percent`}
          className="glass-range w-full"
          data-testid="glass-slider"
        />
      </div>
      <p className="text-[11px] leading-relaxed text-hub-subtle">Blur and see-through glass on cards, header and panels. Saved on this device.</p>
    </div>
  );
}

/**
 * Lets the visitor pick how much "liquid glass" the site uses. A droplet button with a popover on
 * larger screens; `inline` renders the panel directly (used in the phone menu). Not shown on Apple
 * devices, where the level follows the device's own settings.
 */
export default function GlassControl(props: { inline?: boolean; className?: string }) {
  return GLASS_AUTO ? null : <GlassControlInner {...props} />;
}

function GlassControlInner({ inline = false, className = '' }: { inline?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const level = useGlass();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (inline) {
    return (
      <div className={`glass relative rounded-xl border border-hub-line bg-hub-surface/60 p-4 ${className}`} data-testid="glass-inline">
        <GlassPanel />
      </div>
    );
  }

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Glass effect settings"
        title="Glass effect"
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-hub-surface/50 transition-colors hover:border-hub-accent/50 hover:text-hub-fg ${open ? 'border-hub-accent/60 text-hub-fg' : 'border-hub-line text-hub-muted'}`}
        data-testid="glass-toggle"
      >
        <Droplets className="h-[18px] w-[18px]" aria-hidden="true" style={{ opacity: level === 0 ? 0.55 : 1 }} />
      </button>
      {open && (
        <div role="dialog" aria-label="Glass effect" className="glass glass-overlay absolute right-0 top-12 z-[60] w-72 rounded-2xl border border-hub-line bg-hub-bg/95 p-4 shadow-2xl" data-testid="glass-panel">
          <GlassPanel />
        </div>
      )}
    </div>
  );
}
