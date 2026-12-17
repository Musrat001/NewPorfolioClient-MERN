import { AtSign, Eye, EyeOff, Lock, Mail, User, UserPlus } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PageLayout } from '../../../shared/components/layout/index.js';
import { Button, Card, Input, useToast } from '../../../shared/components/ui/index.js';
import { useAuth } from '../context/useAuth.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[a-z0-9_]{3,30}$/;

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formError) setFormError(null);
  };

  const validate = () => {
    const errors = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters.';
    }
    if (!USERNAME_REGEX.test(form.username.trim().toLowerCase())) {
      errors.username =
        'Username must be 3–30 characters using lowercase letters, numbers, or underscores.';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.password.length < 8) {
      errors.password = 'Password must be at least 8 characters.';
    } else if (!/[A-Za-z]/.test(form.password) || !/[0-9]/.test(form.password)) {
      errors.password = 'Password must include at least one letter and one number.';
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError(null);

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await register({
        name: form.name.trim(),
        username: form.username.trim().toLowerCase(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      addToast({
        title: 'Account created',
        description: `Welcome, ${user.name}!`,
        tone: 'success',
      });
      navigate('/');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to register account.';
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
      title="Create Account"
      description="Register a developer account with secure HTTP-only cookie sessions."
    >
      <div className="mx-auto max-w-md">
        <Card>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
              label="Full Name"
              name="name"
              placeholder="Mohd Musrat"
              leftIcon={User}
              value={form.name}
              onChange={handleChange('name')}
              error={fieldErrors.name}
              autoComplete="name"
              required
            />

            <Input
              label="Username"
              name="username"
              placeholder="musrat_dev"
              leftIcon={AtSign}
              value={form.username}
              onChange={handleChange('username')}
              error={fieldErrors.username}
              helperText="3–30 lowercase letters, numbers, or underscores."
              autoComplete="username"
              required
            />

            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              leftIcon={Mail}
              value={form.email}
              onChange={handleChange('email')}
              error={fieldErrors.email}
              autoComplete="email"
              required
            />

            <Input
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="At least 8 characters with a number"
              leftIcon={Lock}
              value={form.password}
              onChange={handleChange('password')}
              error={fieldErrors.password}
              helperText="Minimum 8 characters, including at least one letter and one number."
              autoComplete="new-password"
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
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>{isSubmitting ? 'Creating account...' : 'Create Account'}</span>
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-600 dark:text-zinc-400">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              Sign in
            </Link>
          </p>
        </Card>
      </div>
    </PageLayout>
  );
};
