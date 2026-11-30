import React from 'react';

export type PillVariant =
  | 'default'
  | 'status-good'
  | 'status-low'
  | 'status-dry';

export interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: PillVariant;
  className?: string;
}

const variantClasses: Record<PillVariant, string> = {
  default: 'bg-alt text-eyebrow',
  'status-good': 'bg-status-good/10 text-status-good',
  'status-low': 'bg-status-low/10 text-status-low-text',
  'status-dry': 'bg-status-dry/10 text-status-dry-text',
};

export function Pill({
  children,
  variant = 'default',
  className = '',
  ...rest
}: PillProps) {
  const classes = [
    'inline-flex items-center rounded-full px-3 py-1 font-heading text-sm font-medium',
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  );
}
