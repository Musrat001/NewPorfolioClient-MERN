import { useId } from 'react';

export const Switch = ({
  label,
  description,
  checked = false,
  onChange,
  disabled = false,
  id,
  className = '',
}) => {
  const generatedId = useId();
  const switchId = id || generatedId;

  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      {(label || description) && (
        <label
          htmlFor={switchId}
          className={disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'}
        >
          {label && (
            <span className="block text-sm font-medium text-slate-800 dark:text-zinc-200">
              {label}
            </span>
          )}
          {description && (
            <span className="block text-xs text-slate-500 dark:text-zinc-400">{description}</span>
          )}
        </label>
      )}

      <button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55 dark:focus-visible:ring-offset-[#0b0d11] ${
          checked ? 'bg-blue-600 dark:bg-blue-500' : 'bg-slate-200 dark:bg-zinc-700'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
};
