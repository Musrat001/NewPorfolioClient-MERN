import { ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Input,
  Textarea,
  useToast,
} from '../../../shared/components/ui/index.js';
import { submitContactMessage } from '../api/contactApi.js';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateForm = (form) => {
  const errors = {};
  if (form.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }
  if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (form.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }
  if (form.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }
  return errors;
};

export const ContactSection = () => {
  const { addToast } = useToast();
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitted(false);
    setSubmitError(null);

    const clientErrors = validateForm(form);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });

      setForm(INITIAL_FORM);
      setFieldErrors({});
      setIsSubmitted(true);
      addToast({
        title: 'Message sent',
        description: "Thanks for reaching out! I'll get back to you soon.",
        tone: 'success',
      });
    } catch (error) {
      const apiFieldErrors = error?.details?.fieldErrors;
      if (apiFieldErrors) {
        setFieldErrors(apiFieldErrors);
      }
      const message = error instanceof Error ? error.message : 'Unable to send message right now.';
      setSubmitError(message);
      addToast({
        title: 'Could not send message',
        description: message,
        tone: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 space-y-8 py-12">
      <div className="space-y-2">
        <Badge tone="accent">Get In Touch</Badge>
        <h2 className="ds-heading-2">
          Let&apos;s <span className="text-blue-600 dark:text-blue-400">Connect</span>
        </h2>
        <p className="max-w-2xl ds-body">
          Have a project idea, an opportunity, or just want to connect? Feel free to reach out.
          I&apos;d love to hear from you!
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Name"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange('name')}
                error={fieldErrors.name}
                required
              />
              <Input
                label="Email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange('email')}
                error={fieldErrors.email}
                required
              />
            </div>

            <Input
              label="Subject"
              name="subject"
              placeholder="Project inquiry or collaboration"
              value={form.subject}
              onChange={handleChange('subject')}
              error={fieldErrors.subject}
              required
            />

            <Textarea
              label="Message"
              name="message"
              rows={5}
              placeholder="Tell me about your idea, role, or question..."
              value={form.message}
              onChange={handleChange('message')}
              error={fieldErrors.message}
              required
            />

            {submitError && (
              <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {submitError}
              </p>
            )}

            {isSubmitted && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Your message has been sent successfully.</span>
              </div>
            )}

            <div className="pt-1">
              <Button type="submit" isLoading={isSubmitting}>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </Button>
            </div>
          </form>
        </Card>

        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
          {PORTFOLIO_DATA.contactChannels.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              target={channel.external ? '_blank' : undefined}
              rel={channel.external ? 'noopener noreferrer' : undefined}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-500/60 dark:border-[#222736] dark:bg-[#12151c] dark:hover:border-blue-500/60"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-600 dark:bg-[#181c26] dark:text-zinc-300 dark:group-hover:bg-blue-950/60 dark:group-hover:text-blue-400">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    {channel.label}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-zinc-400">
                    {channel.value}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
