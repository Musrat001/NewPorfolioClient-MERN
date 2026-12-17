import { Menu } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle.jsx';

export const DashboardHeader = ({
  title = 'Workspace',
  subtitle,
  actions = null,
  onOpenMobileMenu,
}) => {
  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 dark:border-[#222736] dark:bg-[#12151c]">
      <div className="flex min-w-0 items-center gap-3">
        {onOpenMobileMenu && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open sidebar"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden dark:border-[#222736] dark:text-zinc-200 dark:hover:bg-[#181c26]"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-slate-900 sm:text-base dark:text-zinc-100">
            {title}
          </h2>
          {subtitle && (
            <p className="truncate text-xs text-slate-500 dark:text-zinc-400">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {actions}
        <ThemeToggle />
      </div>
    </header>
  );
};
