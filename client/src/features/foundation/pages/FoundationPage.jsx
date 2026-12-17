import { motion as Motion } from 'framer-motion';
import { Layers, ShieldCheck, Wrench } from 'lucide-react';
import { Card } from '../../../shared/components/ui/Card.jsx';
import { SystemStatusCard } from '../components/SystemStatusCard.jsx';
import { useHealthStatus } from '../hooks/useHealthStatus.js';

const ARCHITECTURE_PILLARS = [
  {
    icon: Layers,
    title: 'Modular Architecture',
    description:
      'Isolated frontend features and independent backend modules with clear route, controller, service, and validation boundaries.',
  },
  {
    icon: ShieldCheck,
    title: 'Production Standards',
    description:
      'Validated environment configuration, Helmet security headers, structured error envelopes, ESLint, and Prettier enforced.',
  },
  {
    icon: Wrench,
    title: 'Ready for Phase 2+',
    description:
      'Prepared for personal portfolio modules, developer tools (starting with JSON Formatter & Diff), and JWT-authenticated dashboards.',
  },
];

export const FoundationPage = () => {
  const { health, isLoading, error, refresh } = useHealthStatus();

  return (
    <Motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-8"
    >
      <section className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Phase 1 · Project Foundation
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
          Developer Portfolio &amp; Tools Platform
        </h1>
        <p className="max-w-2xl text-base text-slate-600 dark:text-slate-400">
          A modular MERN foundation built for maintainability, clean UI consistency, and real-time
          frontend-to-backend connectivity.
        </p>
      </section>

      <SystemStatusCard health={health} isLoading={isLoading} error={error} onRefresh={refresh} />

      <section aria-labelledby="pillars-heading" className="space-y-4">
        <h2
          id="pillars-heading"
          className="text-lg font-semibold text-slate-900 dark:text-slate-100"
        >
          Foundation Architecture
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {ARCHITECTURE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} className="flex flex-col gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-blue-600 dark:bg-slate-800 dark:text-blue-400">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>
    </Motion.div>
  );
};
