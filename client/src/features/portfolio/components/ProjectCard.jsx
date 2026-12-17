import { ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { Badge, Button, Card } from '../../../shared/components/ui/index.js';

export const ProjectCard = ({ project }) => {
  return (
    <Card interactive padding="none" className="flex flex-col overflow-hidden">
      <div className="aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-950 dark:border-[#222736]">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <Badge tone="accent">{project.status}</Badge>
          </div>

          <div className="space-y-2">
            <h3 className="ds-heading-3">{project.name}</h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {project.description}
            </p>
          </div>

          {project.features?.length > 0 && (
            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-zinc-400">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} size="sm" tone="neutral">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <Button size="sm">
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </a>
          )}

          {project.githubLinks?.map((repo) => (
            <a key={repo.url} href={repo.url} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="sm">
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{repo.label}</span>
              </Button>
            </a>
          ))}
        </div>
      </div>
    </Card>
  );
};
