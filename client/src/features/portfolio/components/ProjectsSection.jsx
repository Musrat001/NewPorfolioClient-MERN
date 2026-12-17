import { Badge } from '../../../shared/components/ui/index.js';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';
import { ProjectCard } from './ProjectCard.jsx';

export const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-mt-20 space-y-6 py-12">
      <div className="space-y-2">
        <Badge tone="neutral">Selected Work</Badge>
        <h2 className="ds-heading-2">Projects</h2>
        <p className="max-w-2xl ds-body">
          Full-stack and frontend applications built to solve real problems and sharpen engineering
          skills.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};
