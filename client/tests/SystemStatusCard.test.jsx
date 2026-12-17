import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SystemStatusCard } from '../src/features/foundation/components/SystemStatusCard.jsx';

describe('SystemStatusCard', () => {
  it('renders healthy Express and MongoDB status when connected', () => {
    render(
      <SystemStatusCard
        health={{
          status: 'healthy',
          environment: 'development',
          uptimeSeconds: 42,
          database: { status: 'connected', name: 'devplatform' },
        }}
        isLoading={false}
        error={null}
        onRefresh={vi.fn()}
      />
    );

    expect(screen.getByText('All Systems Healthy')).toBeInTheDocument();
    expect(screen.getByText('Express API')).toBeInTheDocument();
    expect(screen.getByText('MongoDB')).toBeInTheDocument();
    expect(screen.getByText('Database: devplatform')).toBeInTheDocument();
  });

  it('renders error alert when backend API is unreachable', () => {
    render(
      <SystemStatusCard
        health={null}
        isLoading={false}
        error="Failed to fetch"
        onRefresh={vi.fn()}
      />
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Backend API unreachable');
    expect(screen.getByRole('alert')).toHaveTextContent('Failed to fetch');
  });
});
