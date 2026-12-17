import { GraduationCap } from 'lucide-react';
import { Badge, Card } from '../../../shared/components/ui/index.js';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export const EducationSection = () => {
  return (
    <section id="education" className="scroll-mt-20 space-y-6 py-12">
      <div className="space-y-2">
        <Badge tone="neutral">Academic Background</Badge>
        <h2 className="ds-heading-2">Education</h2>
      </div>

      <div className="space-y-4">
        {PORTFOLIO_DATA.education.map((edu) => (
          <Card
            key={edu.id}
            className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="flex items-start gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1.5">
                <h3 className="ds-heading-4">{edu.degree}</h3>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {edu.institution}
                </p>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {edu.description}
                </p>
              </div>
            </div>

            <Badge tone="success" className="self-start">
              {edu.status}
            </Badge>
          </Card>
        ))}
      </div>
    </section>
  );
};
