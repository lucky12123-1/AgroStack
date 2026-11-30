import { Helmet } from 'react-helmet-async';
import { Quote } from 'lucide-react';
import {
  missionContent,
  roadmapContent,
  seoContent,
} from '../data/content';
import { Card, Pill, Reveal, Section, SectionHeading } from '../components/ui';
import { FinalCTA, FounderCard } from '../components/home';

export function About() {
  return (
    <>
      <Helmet>
        <title>{seoContent.about.title}</title>
        <meta name="description" content={seoContent.about.description} />
      </Helmet>

      {/* Mission Statement Section */}
      <Section id="mission" bg="page">
        <Reveal>
          <SectionHeading
            eyebrow="Our mission"
            heading="Making plant care smarter and simpler."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="mx-auto mt-12 max-w-4xl border-l-4 border-l-leaf bg-card p-8 sm:p-12">
            <Quote
              className="mb-4 h-8 w-8 text-leaf/60"
              aria-hidden="true"
            />
            <blockquote className="font-heading text-xl font-medium leading-relaxed text-ink sm:text-2xl lg:text-3xl">
              &ldquo;{missionContent.text}&rdquo;
            </blockquote>
          </Card>
        </Reveal>
      </Section>

      {/* Founder Card Section */}
      <FounderCard />

      {/* Roadmap Timeline Section */}
      <Section id="roadmap" bg="alt">
        <Reveal>
          <SectionHeading
            eyebrow="Roadmap"
            heading="Where we are heading"
          />
        </Reveal>

        <div className="mx-auto mt-14 max-w-3xl">
          <ol className="relative space-y-8 sm:space-y-10">
            {roadmapContent.map((item, index) => {
              const isLast = index === roadmapContent.length - 1;

              return (
                <li key={item.phase} className="relative">
                  <Reveal delay={index * 0.08}>
                    <div className="grid grid-cols-[24px_1fr] gap-4 sm:grid-cols-[130px_28px_1fr] sm:gap-6">
                      {/* Left: Phase label on desktop */}
                      <div className="hidden pt-1 text-right sm:block">
                        <Pill className="border border-card-border bg-white">
                          {item.phase}
                        </Pill>
                      </div>

                      {/* Middle: Connecting vertical line + dot */}
                      <div className="relative flex justify-center">
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-[-2.5rem] top-5 w-0.5 bg-card-border sm:bottom-[-3rem]"
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className="relative z-10 mt-2 h-3.5 w-3.5 rounded-full bg-leaf ring-4 ring-alt"
                        />
                      </div>

                      {/* Right: Title & description */}
                      <Card hover className="p-6">
                        <div className="mb-2 sm:hidden">
                          <Pill>{item.phase}</Pill>
                        </div>
                        <h3 className="font-heading text-xl font-bold text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-2 leading-relaxed text-body">
                          {item.description}
                        </p>
                      </Card>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
}

export default About;
