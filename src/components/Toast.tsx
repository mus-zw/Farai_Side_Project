import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export default function Toast({ toasts, onDismiss }: ToastProps) {
  // The fitness area has a bottom tab bar and rest timer; keep messages clear of them.
  const inFitness = useLocation().pathname.startsWith('/fitness');
  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setTimeout(() => {
      onDismiss(toasts[0].id);
    }, 4500);
    return () => clearTimeout(timer);
  }, [toasts, onDismiss]);

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className={`fixed right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none ${inFitness ? 'bottom-44 right-4 left-4 ml-auto' : 'bottom-6'}`}
    >
      {toasts.map((toast) => {
        let icon = <Info className="h-4 w-4 text-hub-accent-2 shrink-0" />;
        let borderClass = 'border-hub-accent-2/30';
        let bgClass = 'bg-hub-bg/95';

        if (toast.type === 'success') {
          icon = <CheckCircle2 className="h-4 w-4 text-hub-accent shrink-0" />;
          borderClass = 'border-hub-accent/40';
        } else if (toast.type === 'error') {
          icon = <AlertCircle className="h-4 w-4 text-hub-danger shrink-0" />;
          borderClass = 'border-hub-danger/40';
        }

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-start justify-between gap-3 p-3.5 rounded-xl border ${borderClass} ${bgClass} shadow-xl backdrop-blur-md transition-all duration-200 animate-in fade-in slide-in-from-bottom-2`}
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5">{icon}</span>
              <p className="text-xs text-hub-muted leading-relaxed font-medium">
                {toast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="text-hub-subtle hover:text-hub-muted p-0.5 transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
