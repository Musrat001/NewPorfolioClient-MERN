import { motion as Motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { Badge, Button } from '../../../shared/components/ui/index.js';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export const HeroSection = () => {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section id="home" className="scroll-mt-20 py-14 sm:py-20">
      <Motion.div
        initial={{ opacity: 1, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="mx-auto max-w-3xl space-y-6 text-center"
      >
        <div className="flex justify-center">
          <Badge tone="accent" className="px-3.5 py-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>{profile.badge}</span>
          </Badge>
        </div>

        <div className="space-y-3">
          <h1 className="ds-heading-1">
            Hi, I&apos;m <span className="text-blue-600 dark:text-blue-400">{profile.name}</span>
          </h1>
          <h2 className="ds-heading-2 font-medium text-slate-700 dark:text-zinc-300">
            {profile.subtitlePrefix}{' '}
            <span className="text-blue-600 dark:text-blue-400">{profile.subtitleAccent}</span>
          </h2>
        </div>

        <p className="mx-auto max-w-2xl ds-body">{profile.intro}</p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a href="#projects">
            <Button size="lg">
              <span>Explore My Projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </a>

          <a href="#about">
            <Button variant="secondary" size="lg">
              About Me
            </Button>
          </a>

          <a href={profile.resumeUrl} download="Mohd_Musrat_Resume.pdf">
            <Button variant="ghost" size="lg">
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </Button>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {profile.techHighlights.map((tech) => (
            <Badge key={tech} tone="neutral">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-sm text-slate-600 dark:text-zinc-400">
          {profile.socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-1 font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </Motion.div>
    </section>
  );
};
