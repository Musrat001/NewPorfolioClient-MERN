import { AlertCircle, CheckCircle2, Database, RefreshCw, Server } from 'lucide-react';
import { Badge } from '../../../shared/components/ui/Badge.jsx';
import { Button } from '../../../shared/components/ui/Button.jsx';
import { Card } from '../../../shared/components/ui/Card.jsx';

export const SystemStatusCard = ({ health, isLoading, error, onRefresh }) => {
  const isDbConnected = health?.database?.status === 'connected';
  const overallTone = error ? 'danger' : isDbConnected ? 'success' : 'warning';
  const overallLabel = error
    ? 'Disconnected'
    : isLoading && !health
      ? 'Checking...'
      : isDbConnected
        ? 'All Systems Healthy'
        : 'API Online · DB Disconnected';

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            System Connectivity
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Live verification of React, Express API, and MongoDB connection.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge tone={isLoading && !health ? 'neutral' : overallTone}>{overallLabel}</Badge>
          <Button variant="secondary" onClick={onRefresh} disabled={isLoading}>
            <RefreshCw
              className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{isLoading ? 'Checking' : 'Refresh'}</span>
          </Button>
        </div>
      </div>

      {isLoading && !health ? (
        <div
          className="mt-6 grid gap-3 sm:grid-cols-2"
          aria-busy="true"
          aria-label="Loading status"
        >
          <div className="h-20 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
          <div className="h-20 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
        </div>
      ) : error ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-medium">Backend API unreachable</p>
            <p className="mt-0.5 text-rose-700 dark:text-rose-300">{error}</p>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <Server
              className="mt-0.5 h-5 w-5 text-blue-600 dark:text-blue-400"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  Express API
                </span>
                <Badge tone="success">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  Online
                </Badge>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Env: {health?.environment} · Uptime: {health?.uptimeSeconds}s
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <Database
              className="mt-0.5 h-5 w-5 text-blue-600 dark:text-blue-400"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  MongoDB
                </span>
                <Badge tone={isDbConnected ? 'success' : 'warning'}>
                  {health?.database?.status || 'unknown'}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {health?.database?.name
                  ? `Database: ${health.database.name}`
                  : 'Check MONGODB_URI / local mongod'}
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};
