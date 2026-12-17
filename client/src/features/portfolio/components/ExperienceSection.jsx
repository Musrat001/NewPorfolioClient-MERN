import { Briefcase } from 'lucide-react';
import { Badge, Card } from '../../../shared/components/ui/index.js';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export const ExperienceSection = () => {
  return (
    <section id="experience" className="scroll-mt-20 space-y-6 py-12">
      <div className="space-y-2">
        <Badge tone="neutral">Experience</Badge>
        <h2 className="ds-heading-2">Engineering Journey</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {PORTFOLIO_DATA.experience.map((item) => (
          <Card key={item.id} className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="ds-heading-4">{item.role}</h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">{item.organization}</p>
                </div>
              </div>
              <Badge tone="neutral" size="sm">
                {item.period}
              </Badge>
            </div>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {item.summary}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {item.highlights.map((tag) => (
                <Badge key={tag} size="sm" tone="accent">
                  {tag}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
