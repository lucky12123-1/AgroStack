import React from 'react';

export type SectionBg = 'page' | 'alt' | 'dark';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bg?: SectionBg;
}

const bgClasses: Record<SectionBg, string> = {
  page: 'bg-page',
  alt: 'bg-alt',
  dark: 'bg-primary text-white',
};

export function Section({
  children,
  className = '',
  id,
  bg = 'page',
  ...rest
}: SectionProps) {
  const sectionClasses = [
    bgClasses[bg],
    'py-16 sm:py-20 lg:py-24',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section id={id} className={sectionClasses} {...rest}>
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
