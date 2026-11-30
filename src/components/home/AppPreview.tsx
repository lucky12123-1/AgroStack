import { CheckCircle } from 'lucide-react';
import {
  appPreviewContent,
  type AppPreviewPlant,
} from '../../data/content.ts';
import {
  Card,
  Pill,
  ProgressBar,
  Reveal,
  Section,
  SectionHeading,
  type PillVariant,
} from '../ui';

const statusConfig: Record<
  AppPreviewPlant['status'],
  { label: string; variant: PillVariant }
> = {
  good: { label: 'Good', variant: 'status-good' },
  low: { label: 'Low', variant: 'status-low' },
  dry: { label: 'Too dry', variant: 'status-dry' },
};

export function AppPreview() {
  return (
    <Section id="app-preview" bg="page">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: Eyebrow, heading, and feature list */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow={appPreviewContent.eyebrow}
              heading={appPreviewContent.heading}
              centered={false}
            />
          </Reveal>

          <ul className="mt-8 space-y-4">
            {appPreviewContent.lines.map((line, index) => (
              <li key={line}>
                <Reveal delay={index * 0.08}>
                  <div className="flex items-start gap-3">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-leaf"
                      aria-hidden="true"
                    />
                    <span className="text-base leading-relaxed text-body sm:text-lg">
                      {line}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Plant Monitor mock card */}
        <Reveal delay={0.15} direction="left">
          <Card className="shadow-md">
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-card-border pb-4">
              <h3 className="font-heading text-lg font-semibold text-ink">
                Plant Monitor
              </h3>
              <Pill className="text-xs">Illustrative</Pill>
            </div>

            <div className="space-y-5">
              {appPreviewContent.plants.map((plant) => {
                const statusInfo = statusConfig[plant.status];

                return (
                  <div
                    key={plant.name}
                    className="flex items-end gap-3 rounded-xl border border-card-border/60 bg-page/60 p-3.5"
                  >
                    <ProgressBar
                      value={plant.percentage}
                      status={plant.status}
                      label={plant.name}
                      className="min-w-0 flex-1"
                    />
                    <Pill
                      variant={statusInfo.variant}
                      className="w-20 shrink-0 justify-center px-2.5 py-0.5 text-xs"
                    >
                      {statusInfo.label}
                    </Pill>
                  </div>
                );
              })}
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

export default AppPreview;
