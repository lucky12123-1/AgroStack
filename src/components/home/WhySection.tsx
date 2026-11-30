import {
  BarChart3,
  Brain,
  Lightbulb,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { whyContent } from '../../data/content.ts';
import { Card, Reveal, Section, SectionHeading } from '../ui';

const whyIcons: LucideIcon[] = [Brain, BarChart3, Lightbulb, TrendingUp];

export function WhySection() {
  return (
    <Section id="why" bg="alt">
      <Reveal>
        <SectionHeading heading={whyContent.heading} />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {whyContent.items.map((item, index) => {
          const Icon = whyIcons[index] ?? Brain;

          return (
            <Reveal key={item.title} delay={index * 0.1}>
              <Card hover className="h-full">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-alt text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-body">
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

export default WhySection;
