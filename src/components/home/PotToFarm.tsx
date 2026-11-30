import { motion } from 'framer-motion';
import { potToFarmContent } from '../../data/content.ts';
import { Reveal, Section } from '../ui';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const stageNodeColors = ['bg-[#8CC494]', 'bg-leaf', 'bg-primary'];

interface StageNodeProps {
  index: number;
  inView: boolean;
  prefersReducedMotion: boolean;
  className?: string;
}

function StageNode({
  index,
  inView,
  prefersReducedMotion,
  className = '',
}: StageNodeProps) {
  const isVisible = inView || prefersReducedMotion;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
      animate={isVisible ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.4,
        delay: prefersReducedMotion ? 0 : 0.15 + index * 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative z-10 h-6 w-6 rounded-full border-4 border-alt shadow-sm ${
        stageNodeColors[index] ?? 'bg-primary'
      } ${className}`}
    />
  );
}

export function PotToFarm() {
  const [ref, inView] = useInView<HTMLDivElement>({ triggerOnce: true });
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="pot-to-farm" bg="alt">
      <Reveal>
        <div className="text-center">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-eyebrow">
            {potToFarmContent.eyebrow}
          </h2>
        </div>
      </Reveal>

      <div ref={ref} className="mt-12">
        {/* Desktop horizontal progression */}
        <div className="relative hidden md:block">
          {/* Background track & animated gradient progress line */}
          <div
            aria-hidden="true"
            className="absolute left-[16.6667%] right-[16.6667%] top-3 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-card-border/70"
          >
            <motion.div
              initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
              animate={{ scaleX: inView ? 1 : prefersReducedMotion ? 1 : 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#8CC494] via-leaf to-primary"
            />
          </div>

          <div className="grid grid-cols-3 gap-8">
            {potToFarmContent.stages.map((stage, index) => (
              <div
                key={stage.title}
                className="flex flex-col items-center text-center"
              >
                <StageNode
                  index={index}
                  inView={inView}
                  prefersReducedMotion={prefersReducedMotion}
                />
                <h3 className="mt-4 font-heading text-lg font-semibold text-ink">
                  {stage.title}
                </h3>
                {stage.subtitle && (
                  <p className="mt-1 text-sm text-body">{stage.subtitle}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile vertical progression */}
        <div className="relative mx-auto max-w-sm md:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-[10px] top-3 w-1 overflow-hidden rounded-full bg-card-border/70"
          >
            <motion.div
              initial={{ scaleY: prefersReducedMotion ? 1 : 0 }}
              animate={{ scaleY: inView ? 1 : prefersReducedMotion ? 1 : 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#8CC494] via-leaf to-primary"
            />
          </div>

          <div className="flex flex-col gap-8">
            {potToFarmContent.stages.map((stage, index) => (
              <div key={stage.title} className="flex items-start gap-4">
                <StageNode
                  index={index}
                  inView={inView}
                  prefersReducedMotion={prefersReducedMotion}
                  className="mt-0.5 shrink-0"
                />
                <div>
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {stage.title}
                  </h3>
                  {stage.subtitle && (
                    <p className="mt-1 text-sm text-body">{stage.subtitle}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default PotToFarm;
