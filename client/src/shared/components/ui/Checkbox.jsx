import { Check } from 'lucide-react';
import { useId } from 'react';

export const Checkbox = ({
  label,
  description,
  checked = false,
  onChange,
  disabled = false,
  id,
  className = '',
}) => {
  const generatedId = useId();
  const checkboxId = id || generatedId;

  return (
    <label
      htmlFor={checkboxId}
      className={`flex items-start gap-3 ${disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'} ${className}`}
    >
      <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          id={checkboxId}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          className="peer sr-only"
        />
        <span className="flex h-5 w-5 items-center justify-center rounded-md border border-slate-300 bg-white transition-colors peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-[#12151c] dark:peer-checked:border-blue-500 dark:peer-checked:bg-blue-500 dark:peer-focus-visible:ring-offset-[#0b0d11]">
          {checked && (
            <Check className="h-3.5 w-3.5 text-white" strokeWidth={2.5} aria-hidden="true" />
          )}
        </span>
      </span>

      {(label || description) && (
        <span className="space-y-0.5">
          {label && (
            <span className="block text-sm font-medium text-slate-800 dark:text-zinc-200">
              {label}
            </span>
          )}
          {description && (
            <span className="block text-xs text-slate-500 dark:text-zinc-400">{description}</span>
          )}
        </span>
      )}
    </label>
  );
};
