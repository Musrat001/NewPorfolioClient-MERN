import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageLayout } from '../../../shared/components/layout/index.js';
import { Badge } from '../../../shared/components/ui/index.js';

export const ToolShell = ({ title, category, description, instructions, actions, children }) => {
  return (
    <PageLayout
      eyebrow={
        <span className="inline-flex items-center gap-2">
          <Link
            to="/tools"
            className="inline-flex items-center gap-1 text-slate-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Developer Tools</span>
          </Link>
          {category && <Badge tone="accent">{category}</Badge>}
        </span>
      }
      title={title}
      description={description}
      actions={actions}
    >
      {instructions && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs leading-relaxed text-slate-600 dark:border-[#222736] dark:bg-[#12151c] dark:text-zinc-400">
          <span className="font-semibold text-slate-800 dark:text-zinc-200">How to use: </span>
          {instructions}
        </div>
      )}

      {children}
    </PageLayout>
  );
};
