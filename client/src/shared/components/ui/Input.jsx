import { useId } from 'react';

export const Input = ({
  label,
  helperText,
  error,
  leftIcon: LeftIcon,
  rightSlot,
  id,
  className = '',
  ...props
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const feedbackId = `${inputId}-feedback`;

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-slate-800 dark:text-zinc-200"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {LeftIcon && (
          <LeftIcon
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500"
            aria-hidden="true"
          />
        )}

        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? feedbackId : undefined}
          className={`h-10 w-full rounded-xl border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-55 dark:bg-[#12151c] dark:text-zinc-100 dark:placeholder:text-zinc-500 ${
            LeftIcon ? 'pl-9' : ''
          } ${rightSlot ? 'pr-10' : ''} ${
            error
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
              : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-[#222736] dark:focus:border-blue-500'
          } ${className}`}
          {...props}
        />

        {rightSlot && (
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2">{rightSlot}</div>
        )}
      </div>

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
