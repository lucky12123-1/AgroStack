import { finalCtaContent } from '../../data/content.ts';
import { Reveal, Section } from '../ui';
import { WaitlistForm } from '../forms/WaitlistForm';

export function FinalCTA() {
  return (
    <Section id="final-cta" bg="dark">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {finalCtaContent.heading}
          </h2>
          <p className="mt-4 text-lg text-white/80">
            {finalCtaContent.subheading}
          </p>

          <div className="mt-8">
            <WaitlistForm />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export default FinalCTA;
