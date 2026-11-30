import React, { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'filled' | 'outlined' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  className?: string;
  asChild?: boolean;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  isLoading?: boolean;
  target?: string;
  rel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  filled: 'bg-primary text-white hover:bg-primary/90 active:bg-primary/95',
  outlined:
    'border-2 border-primary text-primary hover:bg-primary/5 active:bg-primary/10',
  ghost: 'text-primary hover:text-primary/80',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const baseClasses =
  'inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full font-heading font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-page disabled:pointer-events-none disabled:opacity-50';

function isExternalHref(href: string): boolean {
  return /^(https?:\/\/|mailto:|tel:|\/\/|#)/i.test(href);
}

export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(
  {
    variant = 'filled',
    size = 'md',
    children,
    className = '',
    asChild = false,
    href,
    onClick,
    type = 'button',
    disabled = false,
    isLoading = false,
    target,
    rel,
    ...rest
  },
  ref
) {
  const isDisabled = disabled || isLoading;
  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    isDisabled ? 'pointer-events-none opacity-50' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{
      className?: string;
      onClick?: React.MouseEventHandler<HTMLElement>;
      'aria-disabled'?: boolean;
      'aria-busy'?: boolean;
      ref?: React.Ref<unknown>;
    }>;

    return React.cloneElement(child, {
      ...rest,
      ref,
      className: [classes, child.props.className].filter(Boolean).join(' '),
      'aria-disabled': isDisabled || undefined,
      'aria-busy': isLoading || undefined,
      onClick: (event: React.MouseEvent<HTMLElement>) => {
        if (isDisabled) {
          event.preventDefault();
          return;
        }
        child.props.onClick?.(event);
        (onClick as unknown as React.MouseEventHandler<HTMLElement>)?.(event);
      },
    });
  }

  const content = (
    <>
      {isLoading && (
        <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
      )}
      {children}
    </>
  );

  if (href) {
    const handleAnchorClick: React.MouseEventHandler<HTMLAnchorElement> = (
      event
    ) => {
      if (isDisabled) {
        event.preventDefault();
        return;
      }
      (onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>)?.(
        event
      );
    };

    if (isExternalHref(href)) {
      const computedRel =
        rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined);

      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={isDisabled ? undefined : href}
          target={target}
          rel={computedRel}
          className={classes}
          aria-disabled={isDisabled || undefined}
          aria-busy={isLoading || undefined}
          tabIndex={isDisabled ? -1 : rest.tabIndex}
          onClick={handleAnchorClick}
          {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        to={href}
        className={classes}
        aria-disabled={isDisabled || undefined}
        aria-busy={isLoading || undefined}
        tabIndex={isDisabled ? -1 : rest.tabIndex}
        onClick={handleAnchorClick}
        {...(rest as Omit<
          React.AnchorHTMLAttributes<HTMLAnchorElement>,
          'href'
        >)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={classes}
      onClick={onClick}
      {...rest}
    >
      {content}
    </button>
  );
});
