import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '../ui';
import { submitWaitlist } from '../../lib/api';

const INTEREST_OPTIONS = [
  'Home plant owner',
  'Balcony gardener',
  'Farm or agri business',
  'Other',
] as const;

const waitlistSchema = z.object({
  name: z.string().trim().optional(),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  interest: z.enum(INTEREST_OPTIONS, {
    errorMap: () => ({ message: 'Please select an option' }),
  }),
});

type WaitlistFormValues = z.infer<typeof waitlistSchema>;

export type WaitlistFormVariant = 'light' | 'dark';

export interface WaitlistFormProps {
  variant?: WaitlistFormVariant;
  className?: string;
}

export function WaitlistForm({
  variant = 'light',
  className = '',
}: WaitlistFormProps) {
  const formId = useId();
  const nameId = `${formId}-name`;
  const emailId = `${formId}-email`;
  const emailErrorId = `${formId}-email-error`;
  const interestId = `${formId}-interest`;
  const interestErrorId = `${formId}-interest-error`;

  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      name: '',
      email: '',
      interest: 'Home plant owner',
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

  const errorTextClasses = [
    'text-sm mt-1',
    isDark ? 'text-red-200' : 'text-status-dry-text',
  ].join(' ');

  const onSubmit = async (values: WaitlistFormValues) => {
    setSubmitError(null);
    setSubmitSuccess(null);

    try {
      const response = await submitWaitlist({
        name: values.name ? values.name : undefined,
        email: values.email,
        interest: values.interest,
      });

      setSubmitSuccess(
        response.message || 'You have been added to the waitlist!'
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
          placeholder="Your name"
          aria-invalid={Boolean(errors.name)}
          className={[baseInputClasses, inputVariantClasses].join(' ')}
          {...register('name')}
        />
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
            errors.email
              ? isDark
                ? 'border-red-300 focus:border-red-200 focus:ring-red-200/40'
                : 'border-status-dry focus:border-status-dry focus:ring-status-dry/30'
              : '',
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
        <label htmlFor={interestId} className={labelClasses}>
          I&apos;m interested as
        </label>
        <select
          id={interestId}
          aria-invalid={Boolean(errors.interest)}
          aria-describedby={errors.interest ? interestErrorId : undefined}
          className={[
            baseInputClasses,
            inputVariantClasses,
            errors.interest
              ? isDark
                ? 'border-red-300 focus:border-red-200 focus:ring-red-200/40'
                : 'border-status-dry focus:border-status-dry focus:ring-status-dry/30'
              : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...register('interest')}
        >
          {INTEREST_OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-white text-ink">
              {option}
            </option>
          ))}
        </select>
        {errors.interest && (
          <p id={interestErrorId} role="alert" className={errorTextClasses}>
            {errors.interest.message}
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
        Join the waitlist
      </Button>
    </form>
  );
}

export default WaitlistForm;
