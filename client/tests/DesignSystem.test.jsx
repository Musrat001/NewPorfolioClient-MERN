import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../src/app/providers/ThemeProvider.jsx';
import { Navbar } from '../src/shared/components/layout/Navbar.jsx';
import {
  Button,
  Checkbox,
  Dropdown,
  EmptyState,
  ErrorState,
  Input,
  Modal,
  Select,
  Switch,
  Tabs,
  ToastProvider,
  useToast,
} from '../src/shared/components/ui/index.js';

const ToastTrigger = () => {
  const { addToast } = useToast();
  return (
    <Button onClick={() => addToast({ title: 'Saved changes', tone: 'success' })}>
      Trigger Toast
    </Button>
  );
};

describe('Design System Primitives', () => {
  it('renders Button loading state and disables interaction', () => {
    render(<Button isLoading>Saving</Button>);
    expect(screen.getByRole('button', { name: /saving/i })).toBeDisabled();
  });

  it('renders Input error message and aria-invalid', () => {
    render(<Input label="Email" error="Invalid email" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Invalid email')).toBeInTheDocument();
  });

  it('renders Select options and handles change', () => {
    const onChange = vi.fn();
    render(
      <Select
        label="Stack"
        value="react"
        onChange={onChange}
        options={[
          { value: 'react', label: 'React' },
          { value: 'node', label: 'Node' },
        ]}
      />
    );
    fireEvent.change(screen.getByLabelText('Stack'), { target: { value: 'node' } });
    expect(onChange).toHaveBeenCalled();
  });

  it('toggles Checkbox and Switch accessibly', () => {
    const onCheck = vi.fn();
    const onSwitch = vi.fn();
    render(
      <>
        <Checkbox label="Accept terms" checked={false} onChange={onCheck} />
        <Switch label="Public mode" checked={false} onChange={onSwitch} />
      </>
    );

    fireEvent.click(screen.getByLabelText('Accept terms'));
    expect(onCheck).toHaveBeenCalledWith(true);

    const switchBtn = screen.getByRole('switch', { name: 'Public mode' });
    expect(switchBtn).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(switchBtn);
    expect(onSwitch).toHaveBeenCalledWith(true);
  });

  it('switches Tabs content on click', () => {
    render(
      <Tabs
        tabs={[
          { id: 'one', label: 'First', content: <p>First panel</p> },
          { id: 'two', label: 'Second', content: <p>Second panel</p> },
        ]}
      />
    );

    expect(screen.getByText('First panel')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Second' }));
    expect(screen.getByText('Second panel')).toBeInTheDocument();
  });

  it('opens and closes Modal via close button', () => {
    const onClose = vi.fn();
    render(
      <Modal isOpen title="Demo Modal" onClose={onClose}>
        <p>Modal body</p>
      </Modal>
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }));
    expect(onClose).toHaveBeenCalled();
  });

  it('opens Dropdown menu and triggers item action', () => {
    const onSelect = vi.fn();
    render(<Dropdown triggerLabel="Menu" items={[{ id: 'copy', label: 'Copy', onSelect }]} />);

    fireEvent.click(screen.getByRole('button', { name: /menu/i }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Copy' }));
    expect(onSelect).toHaveBeenCalled();
  });

  it('displays Toast notifications when triggered', () => {
    render(
      <ToastProvider>
        <ToastTrigger />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Trigger Toast' }));
    expect(screen.getByText('Saved changes')).toBeInTheDocument();
  });

  it('renders EmptyState and ErrorState with retry action', () => {
    const onRetry = vi.fn();
    render(
      <>
        <EmptyState title="No items" description="Nothing found" />
        <ErrorState title="Failed" message="Network error" onRetry={onRetry} />
      </>
    );

    expect(screen.getByText('No items')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalled();
  });

  it('persists theme toggle in localStorage via Navbar', () => {
    window.localStorage.setItem('devplatform-theme', 'dark');
    render(
      <ThemeProvider>
        <MemoryRouter>
          <Navbar />
        </MemoryRouter>
      </ThemeProvider>
    );

    const toggle = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(toggle);
    expect(window.localStorage.getItem('devplatform-theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
});
