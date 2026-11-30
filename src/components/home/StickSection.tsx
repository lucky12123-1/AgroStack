import {
  MessageSquare,
  Radio,
  Sprout,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import { stickContent } from '../../data/content.ts';
import { Reveal, Section, SectionHeading } from '../ui';
import smartStickMvp from '../../assets/smart-stick-mvp.jpg';

const stickIcons: LucideIcon[] = [Sprout, Sun, Radio, MessageSquare];

export function StickSection() {
  return (
    <Section id="smart-stick" bg="page" className="border-t border-card-border/60">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: Heading + feature list */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow={stickContent.eyebrow}
              heading={stickContent.heading}
              centered={false}
            />
          </Reveal>

          <ul className="mt-10 space-y-6">
            {stickContent.features.map((feature, index) => {
              const Icon = stickIcons[index] ?? Sprout;

              return (
                <li key={feature.title}>
                  <Reveal delay={index * 0.08}>
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 rounded-full bg-alt p-3 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-ink">
                          {feature.title}
                        </h3>
                        <p className="mt-1 leading-relaxed text-body">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Smart stick product image */}
        <Reveal delay={0.15} direction="left">
          <div className="overflow-hidden rounded-card border border-card-border bg-card shadow-md">
            <img
              src={smartStickMvp}
              alt="AgroStack smart stick sensor inserted into potted soil"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export default StickSection;
