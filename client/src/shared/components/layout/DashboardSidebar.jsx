import { AnimatePresence, motion as Motion } from 'framer-motion';
import { PanelLeftClose, PanelLeftOpen, Terminal, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DashboardSidebar = ({
  items = [],
  activeItemId,
  onSelectItem,
  collapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const renderNavList = (isMobile = false) => (
    <nav aria-label="Dashboard navigation" className="flex-1 space-y-1 p-3">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = item.id === activeItemId;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onSelectItem?.(item.id);
              if (isMobile) onCloseMobile?.();
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-[#181c26] dark:hover:text-zinc-100'
            }`}
          >
            {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
            {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside
        className={`hidden shrink-0 flex-col border-r border-slate-200 bg-white transition-[width] duration-200 lg:flex dark:border-[#222736] dark:bg-[#12151c] ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-[#222736]">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 overflow-hidden text-sm font-semibold text-slate-900 dark:text-zinc-100"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            {!collapsed && <span className="truncate">DevPlatform</span>}
          </Link>

          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        {renderNavList(false)}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/60"
            />
            <Motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.18 }}
              className="relative z-10 flex w-64 flex-col border-r border-slate-200 bg-white dark:border-[#222736] dark:bg-[#12151c]"
            >
              <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-[#222736]">
                <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>DevPlatform</span>
                </span>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close sidebar"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {renderNavList(true)}
            </Motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
