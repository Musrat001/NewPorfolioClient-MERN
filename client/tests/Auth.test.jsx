import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthProvider } from '../src/features/auth/context/AuthProvider.jsx';
import { LoginPage } from '../src/features/auth/pages/LoginPage.jsx';
import { RegisterPage } from '../src/features/auth/pages/RegisterPage.jsx';
import { ToastProvider } from '../src/shared/components/ui/ToastProvider.jsx';

const renderWithAuth = (ui) => {
  // Initial /auth/me check returns 401
  vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
    ok: false,
    status: 401,
    json: async () => ({ success: false, message: 'Authentication required' }),
  });

  return render(
    <ToastProvider>
      <AuthProvider>
        <MemoryRouter>{ui}</MemoryRouter>
      </AuthProvider>
    </ToastProvider>
  );
};

describe('Authentication Pages', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('validates LoginPage fields, toggles password visibility, and signs in', async () => {
    renderWithAuth(<LoginPage />);

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
    expect(await screen.findByText('Email or username is required.')).toBeInTheDocument();
    expect(screen.getByText('Password is required.')).toBeInTheDocument();

    const passwordInput = screen.getByLabelText('Password');
    expect(passwordInput).toHaveAttribute('type', 'password');
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(passwordInput).toHaveAttribute('type', 'text');

    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: { csrfToken: 'csrf-123' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          data: { user: { id: '1', name: 'Mohd Musrat', username: 'musrat_dev' } },
        }),
      });

    fireEvent.change(screen.getByLabelText('Email or Username'), {
      target: { value: 'musrat_dev' },
    });
    fireEvent.change(passwordInput, { target: { value: 'Password123' } });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText(/welcome back, mohd musrat/i)).toBeInTheDocument();
    });
  });

  it('validates RegisterPage fields and submits registration', async () => {
    renderWithAuth(<RegisterPage />);

    fireEvent.click(screen.getByRole('button', { name: /create account/i }));
    expect(await screen.findByText('Name must be at least 2 characters.')).toBeInTheDocument();
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();

    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: { csrfToken: 'csrf-123' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          data: { user: { id: '2', name: 'Alex Rivera', username: 'alex_dev' } },
        }),
      });

    fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'Alex Rivera' } });
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'alex_dev' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'alex@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'Password123' } });
    fireEvent.click(screen.getByRole('button', { name: /create account/i }));

    await waitFor(() => {
      expect(screen.getByText('Account created')).toBeInTheDocument();
    });
  });
});
