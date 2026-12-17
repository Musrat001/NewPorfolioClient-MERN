import { Loader2 } from 'lucide-react';

const SIZE_CLASSES = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
};

export const LoadingIndicator = ({ label = 'Loading...', size = 'md', inline = false }) => {
  if (inline) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-zinc-400">
        <Loader2
          className={`animate-spin text-blue-600 dark:text-blue-400 ${SIZE_CLASSES[size] || SIZE_CLASSES.md}`}
          aria-hidden="true"
        />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center dark:border-[#222736] dark:bg-[#12151c]"
    >
      <Loader2
        className={`animate-spin text-blue-600 dark:text-blue-400 ${SIZE_CLASSES[size] || SIZE_CLASSES.md}`}
        aria-hidden="true"
      />
      <p className="text-sm font-medium text-slate-700 dark:text-zinc-300">{label}</p>
    </div>
  );
};
