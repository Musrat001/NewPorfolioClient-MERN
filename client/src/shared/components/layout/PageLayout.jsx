import { motion as Motion } from 'framer-motion';

export const PageLayout = ({ eyebrow, title, description, actions = null, children }) => {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="space-y-8"
    >
      {(eyebrow || title || description || actions) && (
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {eyebrow}
              </p>
            )}
            {title && <h1 className="ds-heading-1">{title}</h1>}
            {description && <p className="max-w-2xl ds-body">{description}</p>}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </div>
      )}

      {children}
    </Motion.div>
  );
};
