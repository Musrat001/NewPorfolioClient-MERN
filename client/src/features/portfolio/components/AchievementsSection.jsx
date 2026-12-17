import { Award } from 'lucide-react';
import { Badge, Card } from '../../../shared/components/ui/index.js';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export const AchievementsSection = () => {
  return (
    <section id="achievements" className="scroll-mt-20 space-y-6 py-12">
      <div className="space-y-2">
        <Badge tone="neutral">Milestones</Badge>
        <h2 className="ds-heading-2">Achievements</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PORTFOLIO_DATA.achievements.map((item) => (
          <Card key={item.id} interactive className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <Badge tone="accent" size="sm">
                {item.badge}
              </Badge>
            </div>

            <h3 className="ds-heading-4">{item.title}</h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
              {item.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
};
