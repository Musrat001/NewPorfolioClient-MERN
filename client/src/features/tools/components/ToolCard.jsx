import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card } from '../../../shared/components/ui/index.js';

export const ToolCard = ({ tool }) => {
  const Icon = tool.icon;

  return (
    <Card interactive className="flex flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <Badge tone="neutral">{tool.category}</Badge>
        </div>

        <div className="space-y-1.5">
          <h2 className="ds-heading-4">{tool.name}</h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
            {tool.description}
          </p>
        </div>
      </div>

      <div>
        <Link to={tool.route}>
          <Button variant="secondary" size="sm" className="w-full justify-between">
            <span>Open Tool</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </div>
    </Card>
  );
};
