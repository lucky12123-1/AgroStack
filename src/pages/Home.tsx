import { Helmet } from 'react-helmet-async';
import { seoContent } from '../data/content';
import {
  AiCareAdvice,
  AppPreview,
  FinalCTA,
  FounderCard,
  Hero,
  HowItWorks,
  NumbersStrip,
  PotToFarm,
  ProblemSection,
  StickSection,
  WhySection,
} from '../components/home';

export function Home() {
  return (
    <>
      <Helmet>
        <title>{seoContent.home.title}</title>
        <meta name="description" content={seoContent.home.description} />
      </Helmet>

      <Hero />
      <NumbersStrip />
      <ProblemSection />
      <StickSection />
      <HowItWorks />
      <AppPreview />
      <WhySection />
      <AiCareAdvice />
      <PotToFarm />
      <FounderCard />
      <FinalCTA />
    </>
  );
}

export default Home;
