const TONE_CLASSES = {
  neutral: 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
  accent: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
  success: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  warning: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  danger: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
};

const SIZE_CLASSES = {
  sm: 'px-2 py-0.5 text-[11px]',
  md: 'px-2.5 py-0.5 text-xs',
};

export const Badge = ({ children, tone = 'neutral', size = 'md', className = '' }) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${TONE_CLASSES[tone] || TONE_CLASSES.neutral} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
    >
      {children}
    </span>
  );
};
