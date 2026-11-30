import { howItWorksContent } from '../../data/content.ts';
import { Reveal, Section, SectionHeading } from '../ui';

export function HowItWorks() {
  return (
    <Section id="how-it-works" bg="alt">
      <Reveal>
        <SectionHeading heading={howItWorksContent.heading} />
      </Reveal>

      <div className="relative mt-14">
        {/* Horizontal dotted connector line on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[10%] right-[10%] top-6 hidden border-t-2 border-dotted border-leaf/40 md:block"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {howItWorksContent.steps.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.1}>
              <div className="relative flex flex-col">
                <div className="mb-4 inline-flex w-fit items-center bg-alt pr-3">
                  <span className="font-heading text-5xl font-bold leading-none text-leaf/20">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-body">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default HowItWorks;
