export interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  subheading,
  centered = true,
  className = '',
}: SectionHeadingProps) {
  const wrapperClasses = [centered ? 'text-center' : '', className]
    .filter(Boolean)
    .join(' ');

  const subheadingClasses = [
    'mt-4 max-w-2xl text-lg text-body',
    centered ? 'mx-auto' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses}>
      {eyebrow && (
        <p className="mb-3 font-heading text-sm font-semibold uppercase tracking-wider text-eyebrow">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
        {heading}
      </h2>
      {subheading && <p className={subheadingClasses}>{subheading}</p>}
    </div>
  );
}
