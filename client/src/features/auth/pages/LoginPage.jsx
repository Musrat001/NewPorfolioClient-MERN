import { Eye, EyeOff, Lock, LogIn, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PageLayout } from '../../../shared/components/layout/index.js';
import { Button, Card, Input, useToast } from '../../../shared/components/ui/index.js';
import { useAuth } from '../context/useAuth.js';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError(null);

    const errors = {};
    if (!identifier.trim()) {
      errors.identifier = 'Email or username is required.';
    }
    if (!password) {
      errors.password = 'Password is required.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await login({ identifier: identifier.trim(), password });
      addToast({
        title: `Welcome back, ${user.name}`,
        tone: 'success',
      });
      navigate('/');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to sign in.';
      setFormError(message);
      if (error?.details?.fieldErrors) {
        setFieldErrors(error.details.fieldErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageLayout
      eyebrow="Authentication"
      title="Sign In"
      description="Access your developer account using your email address or username."
    >
      <div className="mx-auto max-w-md">
        <Card>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
              label="Email or Username"
              name="identifier"
              placeholder="you@example.com or musrat_dev"
              leftIcon={User}
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (fieldErrors.identifier) {
                  setFieldErrors((prev) => ({ ...prev, identifier: undefined }));
                }
              }}
              error={fieldErrors.identifier}
              autoComplete="username"
              required
            />

            <Input
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              leftIcon={Lock}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              error={fieldErrors.password}
              autoComplete="current-password"
              rightSlot={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="rounded-md p-1 text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              }
              required
            />

            {formError && (
              <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {formError}
              </p>
            )}

            <Button type="submit" isLoading={isSubmitting} className="w-full">
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>{isSubmitting ? 'Signing in...' : 'Sign In'}</span>
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-600 dark:text-zinc-400">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              Create an account
            </Link>
          </p>
        </Card>
      </div>
    </PageLayout>
  );
};
