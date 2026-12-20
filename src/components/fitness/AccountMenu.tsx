import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Cloud, LogIn, LogOut, Moon, RefreshCw, ShieldCheck, Sun, UserRound } from 'lucide-react';
import { displayName } from '../../utils/fitness';
import { fitnessStatus } from '../../utils/entitlements';
import { useEntitlements } from '../../utils/useEntitlements';
import { useFitness } from './FitnessProvider';
import { useFitnessAuth } from './FitnessAuthProvider';
import { useFitnessTheme } from './FitnessTheme';

/** The one account control in the app bar: Sign in when signed out, otherwise a pill that opens the account menu. */
export default function AccountMenu({ pathname }: { pathname: string }) {
  const { athlete } = useFitness();
  const { status, user, sync, syncNow, signOut, busy } = useFitnessAuth();
  const { mode, setPref } = useFitnessTheme();
  const pro = fitnessStatus(useEntitlements()).active;
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', key);
    };
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);

  if (status === 'signedOut') {
    if (pathname.startsWith('/fitness/auth')) return null;
    return (
      <Link to="/fitness/auth" state={{ from: pathname }} className="f-btn" style={{ minHeight: 36, padding: '0 12px', fontSize: 12 }} data-testid="header-signin" aria-label="Sign in or create an account to sync your data">
        <LogIn className="h-4 w-4" aria-hidden="true" /> Sign in
      </Link>
    );
  }
  if (!athlete) return null;

  const name = displayName(athlete.name);
  const signedIn = status === 'signedIn';
  const syncLine = !signedIn
    ? 'On this device only'
    : sync.phase === 'error'
      ? `Sync problem. Your data is safe on this device.`
      : sync.phase === 'syncing' || sync.queued > 0
        ? `Syncing${sync.queued ? ` · ${sync.queued} waiting` : ''}`
        : sync.lastSyncedAt
          ? `Synced to your account at ${new Date(sync.lastSyncedAt).toLocaleTimeString()}`
          : 'Synced to your account';
  const item = 'flex w-full min-h-[44px] items-center gap-2 rounded-lg px-3 text-left text-sm font-semibold hover:bg-[var(--f-surface-2)]';

  return (
    <div className="relative" ref={root}>
      <button ref={trigger} type="button" className="f-athlete" aria-haspopup="menu" aria-expanded={open} aria-label={`Account menu for ${name}`} data-testid="athlete-chip" onClick={() => setOpen((o) => !o)}>
        <span className="f-avatar" aria-hidden="true">
          {name.charAt(0)}
        </span>
        {athlete.mode === 'guest' ? <span className="f-guesttag">Guest</span> : <span className="f-athlete-name">{name}</span>}
        {pro && (
          <span className="f-guesttag" style={{ color: 'var(--f-accent)', borderColor: 'var(--f-accent)' }} data-testid="pro-badge">
            Pro
          </span>
        )}
        {signedIn && <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: sync.phase === 'error' ? 'var(--f-bad)' : sync.phase === 'syncing' ? 'var(--f-gold)' : 'var(--f-good)' }} data-testid="sync-dot" data-phase={sync.phase} aria-hidden="true" />}
        <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" style={{ transform: open ? 'rotate(180deg)' : undefined }} />
      </button>

      {open && (
        <div role="menu" aria-label="Account" className="absolute right-0 top-full mt-2 w-[min(300px,calc(100vw-24px))] rounded-xl border p-2 shadow-2xl" style={{ background: 'var(--f-top-bg)', borderColor: 'var(--f-border-strong)', zIndex: 60 }} data-testid="account-menu">
          <div className="px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="truncate font-bold">{name}</span>
              <span className="f-guesttag" style={pro ? { color: 'var(--f-accent)', borderColor: 'var(--f-accent)' } : undefined}>{pro ? 'Pro' : 'Free'}</span>
            </div>
            <div className="f-small truncate">{signedIn ? (user?.email ?? 'Signed in') : athlete.mode === 'guest' ? 'Guest · sample data' : 'Not signed in'}</div>
          </div>
          <div className="my-1 h-px" style={{ background: 'var(--f-border)' }} role="separator" />
          <Link role="menuitem" to="/fitness/profile" className={item} data-testid="menu-profile">
            <UserRound className="h-4 w-4" aria-hidden="true" /> Profile &amp; targets
          </Link>
          <div className="px-3 py-2" data-testid="menu-sync">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Cloud className="h-4 w-4" aria-hidden="true" /> Sync
            </div>
            <div className="f-small mt-0.5">{syncLine}</div>
            {signedIn && (
              <button type="button" role="menuitem" className="f-btn mt-2" style={{ minHeight: 36, fontSize: 12 }} disabled={sync.phase === 'syncing'} onClick={() => void syncNow()} data-testid="menu-sync-now">
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" /> Sync now
              </button>
            )}
          </div>
          <div className="flex items-center justify-between gap-2 px-3 py-2">
            <span className="text-sm font-semibold">Theme</span>
            <div className="flex gap-1.5" role="group" aria-label="Theme">
              {([['light', Sun, 'Light'], ['dark', Moon, 'Dark']] as const).map(([m, Icon, label]) => (
                <button key={m} type="button" className="f-chip" aria-pressed={mode === m} onClick={() => setPref(m)} data-testid={`menu-theme-${m}`}>
                  <Icon className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="px-3 py-2">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Privacy &amp; data
            </div>
            <p className="f-small mt-0.5">
              Your log lives on this device first. Camera and body data stay on-device and are never uploaded.{' '}
              <Link to="/privacy" className="f-accent hover:underline">
                Details
              </Link>
            </p>
          </div>
          {signedIn && (
            <>
              <div className="my-1 h-px" style={{ background: 'var(--f-border)' }} role="separator" />
              <button type="button" role="menuitem" className={item} disabled={busy} onClick={() => { setOpen(false); void signOut(); }} data-testid="menu-signout">
                <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
