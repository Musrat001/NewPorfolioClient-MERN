import { useId, useState } from 'react';

const POSITION_CLASSES = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
};

export const Tooltip = ({ content, children, position = 'top' }) => {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      <span aria-describedby={visible ? tooltipId : undefined}>{children}</span>

      {visible && content && (
        <span
          id={tooltipId}
          role="tooltip"
          className={`pointer-events-none absolute z-40 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-900 px-2.5 py-1 text-xs font-medium text-white shadow-sm dark:border-[#2e3548] dark:bg-zinc-800 dark:text-zinc-100 ${POSITION_CLASSES[position] || POSITION_CLASSES.top}`}
        >
          {content}
        </span>
      )}
    </span>
  );
};
