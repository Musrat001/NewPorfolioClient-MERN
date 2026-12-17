import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../src/app/providers/ThemeProvider.jsx';
import { PortfolioPage } from '../src/features/portfolio/pages/PortfolioPage.jsx';
import { ToastProvider } from '../src/shared/components/ui/ToastProvider.jsx';

const renderPortfolio = () =>
  render(
    <ThemeProvider>
      <ToastProvider>
        <MemoryRouter>
          <PortfolioPage />
        </MemoryRouter>
      </ToastProvider>
    </ThemeProvider>
  );

describe('PortfolioPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders all migrated portfolio sections and key content', async () => {
    renderPortfolio();

    expect(await screen.findByRole('heading', { name: /mohd musrat/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /download resume/i })).toHaveAttribute(
      'href',
      '/assets/myResume.pdf'
    );
    expect(screen.getAllByText(/jamia millia islamia, new delhi/i).length).toBeGreaterThanOrEqual(
      1
    );
    expect(screen.getByRole('heading', { name: 'Technical Skills' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Real-Time Chat Application' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Calculator' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Weather App' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Engineering Journey' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Achievements' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Education', level: 2 })).toBeInTheDocument();
    expect(screen.getByText(/© 2026 mohd musrat/i)).toBeInTheDocument();
  });

  it('validates contact form fields before submitting', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    renderPortfolio();

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText('Name must be at least 2 characters.')).toBeInTheDocument();
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByText('Subject must be at least 3 characters.')).toBeInTheDocument();
    expect(screen.getByText('Message must be at least 10 characters.')).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('submits valid contact form to /api/v1/contact and shows success feedback', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        message: 'Message sent successfully',
        data: { id: '123' },
      }),
    });

    renderPortfolio();

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Alex Rivera' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'alex@example.com' } });
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Project Inquiry' } });
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'I would like to collaborate on a web application.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(screen.getByText('Your message has been sent successfully.')).toBeInTheDocument();
    });
  });

  it('toggles mobile navigation menu', () => {
    renderPortfolio();

    const toggleBtn = screen.getByRole('button', { name: /open navigation menu/i });
    fireEvent.click(toggleBtn);
    expect(
      screen.getByRole('navigation', { name: /mobile portfolio navigation/i })
    ).toBeInTheDocument();
  });
});
