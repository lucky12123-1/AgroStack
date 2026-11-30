import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '../ui';

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type ContactFormVariant = 'light' | 'dark';

export interface ContactFormProps {
  variant?: ContactFormVariant;
  className?: string;
  onSubmitMessage?: (values: ContactFormValues) => Promise<void>;
}

export function ContactForm({
  variant = 'light',
  className = '',
  onSubmitMessage,
}: ContactFormProps) {
  const formId = useId();
  const nameId = `${formId}-name`;
  const nameErrorId = `${formId}-name-error`;
  const emailId = `${formId}-email`;
  const emailErrorId = `${formId}-email-error`;
  const messageId = `${formId}-message`;
  const messageErrorId = `${formId}-message-error`;

  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const isDark = variant === 'dark';

  const labelClasses = [
    'block text-sm font-heading font-medium mb-1.5',
    isDark ? 'text-white/90' : 'text-ink',
  ].join(' ');

  const baseInputClasses =
    'w-full min-h-[44px] rounded-xl border px-4 py-3 font-body outline-none transition focus:ring-2';

  const inputVariantClasses = isDark
    ? 'border-white/25 bg-white/10 text-white placeholder:text-white/55 focus:border-white focus:bg-white/15 focus:ring-white/40'
    : 'border-card-border bg-white text-ink placeholder:text-body/60 focus:border-leaf focus:ring-leaf';

  const errorBorderClasses = isDark
    ? 'border-red-300 focus:border-red-200 focus:ring-red-200/40'
    : 'border-status-dry focus:border-status-dry focus:ring-status-dry/30';

  const errorTextClasses = [
    'text-sm mt-1',
    isDark ? 'text-red-200' : 'text-status-dry-text',
  ].join(' ');

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitError(null);
    setSubmitSuccess(null);

    try {
      if (onSubmitMessage) {
        await onSubmitMessage(values);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      setSubmitSuccess(
        'Thanks for reaching out! We have received your message.'
      );
      reset();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    }
  };

  if (submitSuccess) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={[
          'flex items-start gap-3 rounded-xl border p-4',
          isDark
            ? 'border-white/25 bg-white/10 text-white'
            : 'border-status-good/30 bg-status-good/10 text-status-good',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <CheckCircle
          className={[
            'mt-0.5 h-5 w-5 shrink-0',
            isDark ? 'text-green-300' : 'text-status-good',
          ].join(' ')}
          aria-hidden="true"
        />
        <p className="font-body text-sm font-medium sm:text-base">
          {submitSuccess}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={['space-y-5 text-left', className].filter(Boolean).join(' ')}
    >
      {submitError && (
        <div
          role="alert"
          className={[
            'flex items-start gap-3 rounded-xl border p-4',
            isDark
              ? 'border-red-300/40 bg-red-500/20 text-red-100'
              : 'border-status-dry/30 bg-status-dry/10 text-status-dry-text',
          ].join(' ')}
        >
          <AlertCircle
            className={[
              'mt-0.5 h-5 w-5 shrink-0',
              isDark ? 'text-red-200' : 'text-status-dry-text',
            ].join(' ')}
            aria-hidden="true"
          />
          <p className="font-body text-sm font-medium">{submitError}</p>
        </div>
      )}

      <div>
        <label htmlFor={nameId} className={labelClasses}>
          Name
        </label>
        <input
          id={nameId}
          type="text"
          autoComplete="name"
          required
          placeholder="Your name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? nameErrorId : undefined}
          className={[
            baseInputClasses,
            inputVariantClasses,
            errors.name ? errorBorderClasses : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...register('name')}
        />
        {errors.name && (
          <p id={nameErrorId} role="alert" className={errorTextClasses}>
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={emailId} className={labelClasses}>
          Email
        </label>
        <input
          id={emailId}
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? emailErrorId : undefined}
          className={[
            baseInputClasses,
            inputVariantClasses,
            errors.email ? errorBorderClasses : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...register('email')}
        />
        {errors.email && (
          <p id={emailErrorId} role="alert" className={errorTextClasses}>
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={messageId} className={labelClasses}>
          Message
        </label>
        <textarea
          id={messageId}
          rows={4}
          required
          placeholder="Tell us how we can help..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? messageErrorId : undefined}
          className={[
            baseInputClasses,
            inputVariantClasses,
            'resize-y',
            errors.message ? errorBorderClasses : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...register('message')}
        />
        {errors.message && (
          <p id={messageErrorId} role="alert" className={errorTextClasses}>
            {errors.message.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="filled"
        isLoading={isSubmitting}
        disabled={isSubmitting}
        className={
          isDark
            ? 'w-full bg-white text-primary hover:bg-alt focus-visible:ring-white focus-visible:ring-offset-primary'
            : 'w-full'
        }
      >
        Send message
      </Button>
    </form>
  );
}

export default ContactForm;
