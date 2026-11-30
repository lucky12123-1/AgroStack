import { founderContent } from '../../data/content.ts';
import { Card, Reveal, Section } from '../ui';

export function FounderCard() {
  return (
    <Section id="founder" bg="page">
      <Reveal>
        <Card className="mx-auto flex max-w-xl flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
          <div
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-xl font-bold text-white"
          >
            {founderContent.initials}
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-ink">
              {founderContent.name}
            </h3>
            <p className="text-body">{founderContent.title}</p>
            <p className="mt-0.5 text-sm text-body">
              {founderContent.institution}
            </p>
          </div>
        </Card>
      </Reveal>
    </Section>
  );
}

export default FounderCard;
