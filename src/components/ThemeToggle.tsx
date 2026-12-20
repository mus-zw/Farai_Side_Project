import { Moon, Sun } from 'lucide-react';
import { setTheme, useTheme } from '../utils/theme';

/** A sun/moon button that flips the portfolio between dark and light. */
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`group relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-hub-line bg-hub-surface/50 text-hub-muted transition-colors hover:border-hub-accent/50 hover:text-hub-fg ${className}`}
      data-testid="theme-toggle"
      data-theme-current={theme}
    >
      <Sun className={`absolute h-[18px] w-[18px] transition-all duration-500 ${theme === 'light' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`} aria-hidden="true" />
      <Moon className={`absolute h-[18px] w-[18px] transition-all duration-500 ${theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'}`} aria-hidden="true" />
    </button>
  );
}
