import { Helmet } from 'react-helmet-async';
import { appPageContent, seoContent } from '../data/content';
import { Reveal, Section, SectionHeading } from '../components/ui';
import {
  AiCareAdvice,
  AppPreview,
  FinalCTA,
  WhySection,
} from '../components/home';

export function AppPage() {
  return (
    <>
      <Helmet>
        <title>{seoContent.app.title}</title>
        <meta name="description" content={seoContent.app.description} />
      </Helmet>

      {/* Hero Section */}
      <Section bg="page">
        <Reveal>
          <SectionHeading
            eyebrow="Mobile App"
            heading={appPageContent.heroHeading}
            subheading={appPageContent.heroSubheading}
          />
        </Reveal>
      </Section>

      {/* App Preview */}
      <AppPreview />

      {/* AI Care Advice */}
      <AiCareAdvice />

      {/* Why AgroStack */}
      <WhySection />

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
}

export default AppPage;
