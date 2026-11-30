import { Helmet } from 'react-helmet-async';
import { seoContent, waitlistPageContent } from '../data/content';
import { Card, Reveal, Section, SectionHeading } from '../components/ui';
import { WaitlistForm } from '../components/forms';

export function Waitlist() {
  return (
    <>
      <Helmet>
        <title>{seoContent.waitlist.title}</title>
        <meta name="description" content={seoContent.waitlist.description} />
      </Helmet>

      <Section bg="page" className="min-h-[calc(100vh-12rem)]">
        <div className="mx-auto max-w-xl">
          <Reveal>
            <SectionHeading
              eyebrow="Early access"
              heading={waitlistPageContent.heading}
              subheading={waitlistPageContent.subheading}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="mt-10 p-6 sm:p-8">
              <WaitlistForm variant="light" />
            </Card>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

export default Waitlist;
