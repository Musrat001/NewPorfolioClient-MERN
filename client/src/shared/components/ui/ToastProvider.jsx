import { AnimatePresence, motion as Motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { ToastContext } from './useToast.js';

const TONE_STYLES = {
  info: {
    icon: Info,
    classes:
      'border-blue-200 bg-white text-slate-900 dark:border-blue-900/60 dark:bg-[#12151c] dark:text-zinc-100',
    iconColor: 'text-blue-600 dark:text-blue-400',
  },
  success: {
    icon: CheckCircle2,
    classes:
      'border-emerald-200 bg-white text-slate-900 dark:border-emerald-900/60 dark:bg-[#12151c] dark:text-zinc-100',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
  },
  warning: {
    icon: TriangleAlert,
    classes:
      'border-amber-200 bg-white text-slate-900 dark:border-amber-900/60 dark:bg-[#12151c] dark:text-zinc-100',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
  error: {
    icon: AlertCircle,
    classes:
      'border-rose-200 bg-white text-slate-900 dark:border-rose-900/60 dark:bg-[#12151c] dark:text-zinc-100',
    iconColor: 'text-rose-600 dark:text-rose-400',
  },
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToast = useCallback(
    ({ title, description, tone = 'info', duration = 4000 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, title, description, tone }]);

      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }

      return id;
    },
    [dismissToast]
  );

  const value = useMemo(() => ({ addToast, dismissToast }), [addToast, dismissToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div
        aria-live="polite"
        aria-label="Notifications"
        className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
      >
        <AnimatePresence>
          {toasts.map((toast) => {
            const style = TONE_STYLES[toast.tone] || TONE_STYLES.info;
            const Icon = style.icon;

            return (
              <Motion.div
                key={toast.id}
                role="status"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-4 shadow-md ${style.classes}`}
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconColor}`} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  {toast.title && <p className="text-sm font-medium">{toast.title}</p>}
                  {toast.description && (
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-zinc-400">
                      {toast.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Dismiss notification"
                  className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </Motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
