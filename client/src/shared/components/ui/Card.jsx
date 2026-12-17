import { motion as Motion } from 'framer-motion';

const PADDING_CLASSES = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card = ({
  children,
  interactive = false,
  padding = 'md',
  className = '',
  ...props
}) => {
  const baseClasses = `rounded-2xl border border-slate-200 bg-white dark:border-[#222736] dark:bg-[#12151c] ${PADDING_CLASSES[padding] ?? PADDING_CLASSES.md} ${
    interactive ? 'transition-colors hover:border-slate-300 dark:hover:border-[#2e3548]' : ''
  } ${className}`;

  if (interactive) {
    return (
      <Motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.15 }}
        className={baseClasses}
        {...props}
      >
        {children}
      </Motion.div>
    );
  }

  return (
    <div className={baseClasses} {...props}>
      {children}
    </div>
  );
};
