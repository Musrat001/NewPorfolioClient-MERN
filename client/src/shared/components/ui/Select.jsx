import { ChevronDown } from 'lucide-react';
import { useId } from 'react';

export const Select = ({
  label,
  options = [],
  placeholder,
  helperText,
  error,
  id,
  className = '',
  ...props
}) => {
  const generatedId = useId();
  const selectId = id || generatedId;
  const feedbackId = `${selectId}-feedback`;

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-slate-800 dark:text-zinc-200"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? feedbackId : undefined}
          className={`h-10 w-full appearance-none rounded-xl border bg-white pl-3.5 pr-9 text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-55 dark:bg-[#12151c] dark:text-zinc-100 ${
            error
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
              : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-[#222736] dark:focus:border-blue-500'
          } ${className}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500"
          aria-hidden="true"
        />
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
