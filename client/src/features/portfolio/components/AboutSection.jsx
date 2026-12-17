import { Code2, GraduationCap, Rocket } from 'lucide-react';
import { Badge, Card } from '../../../shared/components/ui/index.js';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

const HIGHLIGHT_ICONS = {
  education: GraduationCap,
  focus: Code2,
  mindset: Rocket,
};

export const AboutSection = () => {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="scroll-mt-20 py-12">
      <Card padding="lg" className="space-y-6">
        <div className="space-y-2">
          <Badge tone="accent">About Me</Badge>
          <h2 className="ds-heading-2">
            Hi, I&apos;m{' '}
            <span className="text-blue-600 dark:text-blue-400">{about.headingName}</span>
          </h2>
        </div>

        <div className="space-y-4">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="ds-body">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="grid gap-4 pt-2 sm:grid-cols-3">
          {about.highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.id] || Code2;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-[#222736] dark:bg-[#181c26]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </section>
  );
};
