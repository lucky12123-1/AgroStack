import { motion } from 'framer-motion';
import { heroContent } from '../../data/content.ts';
import { Button, Card, Pill, Reveal } from '../ui';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import smartStickMvp from '../../assets/smart-stick-mvp.jpg';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="flex min-h-[calc(100vh-4rem)] items-center bg-page py-12 sm:py-16 lg:min-h-[90vh] lg:py-20"
    >
      <div className="mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
          {/* Left column: Copy, CTAs, feature chips */}
          <div className="w-full lg:w-1/2">
            <Reveal delay={0}>
              <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
                {heroContent.headline}{' '}
                <span className="text-highlight">
                  {heroContent.highlightedText}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-body sm:text-xl">
                {heroContent.subheading}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button variant="filled" size="lg" href="/waitlist">
                  {heroContent.primaryCta}
                </Button>
                <Button variant="outlined" size="lg" href="/product">
                  {heroContent.secondaryCta}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div
                className="mt-8 flex flex-wrap items-center gap-2.5"
                aria-label="Monitored plant conditions"
              >
                {heroContent.chips.map((chip) => (
                  <Pill key={chip}>{chip}</Pill>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right column: Floating MVP product card (image first on mobile) */}
          <div className="order-first w-full max-w-lg lg:order-last lg:w-1/2 lg:max-w-none">
            <Reveal delay={0.15} direction="up">
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, -8, 0],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: 4.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }
                }
              >
                <Card className="relative overflow-hidden !p-0 shadow-md">
                  <span className="absolute left-4 top-4 z-10 inline-flex items-center rounded-full bg-primary/90 px-3 py-1 font-heading text-xs font-semibold uppercase tracking-wider text-white shadow-sm backdrop-blur-sm">
                    MVP
                  </span>
                  <img
                    src={smartStickMvp}
                    alt="AgroStack smart plant monitoring stick MVP prototype"
                    className="aspect-[16/10] w-full object-cover sm:aspect-[4/3]"
                  />
                </Card>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
