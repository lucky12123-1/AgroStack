import {
  Activity,
  ArrowUpFromDot,
  Clock,
  Droplets,
  Eye,
  FlaskConical,
  Sparkles,
  Sun,
  Thermometer,
  type LucideIcon,
} from 'lucide-react';
import { aiAdviceContent } from '../../data/content.ts';
import { Card, Pill, Reveal, Section, SectionHeading } from '../ui';

const adviceIcons: LucideIcon[] = [
  Droplets,
  Clock,
  Sun,
  Thermometer,
  Activity,
  FlaskConical,
  ArrowUpFromDot,
  Eye,
];

export function AiCareAdvice() {
  return (
    <Section id="ai-care-advice" bg="page">
      <Reveal>
        <div className="flex flex-col items-center text-center">
          <Pill className="mb-4 gap-1.5">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {aiAdviceContent.badge}
          </Pill>
          <SectionHeading heading={aiAdviceContent.heading} />
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {aiAdviceContent.items.map((item, index) => {
          const Icon = adviceIcons[index] ?? Sparkles;

          return (
            <Reveal key={item.title} delay={index * 0.05}>
              <Card hover className="h-full p-5">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-alt text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">
                  {item.description}
                </p>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export default AiCareAdvice;
