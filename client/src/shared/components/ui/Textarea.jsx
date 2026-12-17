import { useId } from 'react';

export const Textarea = ({ label, helperText, error, rows = 4, id, className = '', ...props }) => {
  const generatedId = useId();
  const textareaId = id || generatedId;
  const feedbackId = `${textareaId}-feedback`;

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-slate-800 dark:text-zinc-200"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? feedbackId : undefined}
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-55 dark:bg-[#12151c] dark:text-zinc-100 dark:placeholder:text-zinc-500 ${
          error
            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
            : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-[#222736] dark:focus:border-blue-500'
        } ${className}`}
        {...props}
      />

      {(error || helperText) && (
        <p
          id={feedbackId}
          className={`text-xs ${
            error ? 'text-rose-600 dark:text-rose-400' : 'text-slate-500 dark:text-zinc-400'
          }`}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
};
