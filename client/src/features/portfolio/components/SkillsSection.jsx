import { Badge, Card } from '../../../shared/components/ui/index.js';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export const SkillsSection = () => {
  return (
    <section id="skills" className="scroll-mt-20 space-y-6 py-12">
      <div className="space-y-2">
        <Badge tone="neutral">Tech Stack</Badge>
        <h2 className="ds-heading-2">Technical Skills</h2>
        <p className="max-w-2xl ds-body">
          Technologies and tools I use to build applications and solve problems.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PORTFOLIO_DATA.skills.map((skill) => (
          <Card key={skill.name} interactive className="flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {skill.category}
              </p>
              <h3 className="ds-heading-4">{skill.name}</h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                {skill.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {skill.tags.map((tag) => (
                <Badge key={tag} size="sm" tone="neutral">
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
