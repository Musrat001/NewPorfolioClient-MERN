import { Inbox } from 'lucide-react';

export const EmptyState = ({
  icon = Inbox,
  title = 'Nothing here yet',
  description = 'Items you create or save will appear in this space.',
  action = null,
}) => {
  const Icon = icon;
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 px-6 py-12 text-center dark:border-[#222736] dark:bg-[#12151c]/50">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 dark:border-[#222736] dark:bg-[#181c26] dark:text-zinc-400">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-sm font-semibold text-slate-900 dark:text-zinc-100">{title}</h3>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
};
