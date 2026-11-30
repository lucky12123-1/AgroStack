import { Helmet } from 'react-helmet-async';
import {
  productPageContent,
  seoContent,
  specsContent,
} from '../data/content';
import { Card, Reveal, Section, SectionHeading } from '../components/ui';
import { FinalCTA, HowItWorks, StickSection } from '../components/home';

export function Product() {
  return (
    <>
      <Helmet>
        <title>{seoContent.product.title}</title>
        <meta name="description" content={seoContent.product.description} />
      </Helmet>

      {/* Hero Section */}
      <Section bg="page">
        <Reveal>
          <SectionHeading
            eyebrow="Product"
            heading={productPageContent.heroHeading}
            subheading={productPageContent.heroSubheading}
          />
        </Reveal>
      </Section>

      {/* Smart Stick Feature Breakdown */}
      <StickSection />

      {/* Technical Specifications 2x2 Grid */}
      <Section id="specifications" bg="alt">
        <Reveal>
          <SectionHeading
            eyebrow="Specifications"
            heading="Built for reliable plant sensing"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {specsContent.map((spec, index) => (
            <Reveal key={spec.label} delay={index * 0.08}>
              <Card hover className="h-full">
                <p className="font-heading text-xs font-semibold uppercase tracking-wider text-eyebrow">
                  {spec.label}
                </p>
                <p className="mt-2 font-heading text-xl font-bold text-ink sm:text-2xl">
                  {spec.value}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* System Architecture Diagram: Stick -> Hub -> App */}
      <Section id="system-diagram" bg="page">
        <Reveal>
          <SectionHeading
            eyebrow="Architecture"
            heading={productPageContent.diagramCaption}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="mx-auto mt-12 max-w-4xl overflow-hidden bg-page/60 p-6 sm:p-10">
            <svg
              viewBox="0 0 760 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="System diagram showing Stick sending readings to Hub, and Hub syncing with the App"
              className="h-auto w-full"
            >
              {/* Box 1: Stick */}
              <rect
                x="16"
                y="34"
                width="184"
                height="132"
                rx="18"
                fill="#FFFFFF"
                stroke="#DCE5D8"
                strokeWidth="2"
              />
              <rect
                x="36"
                y="54"
                width="44"
                height="24"
                rx="12"
                fill="#EEF3EA"
              />
              <text
                x="58"
                y="70"
                textAnchor="middle"
                fill="#357048"
                fontFamily="Montserrat, sans-serif"
                fontSize="11"
                fontWeight="600"
              >
                01
              </text>
              <text
                x="108"
                y="108"
                textAnchor="middle"
                fill="#1F3A2D"
                fontFamily="Montserrat, sans-serif"
                fontSize="22"
                fontWeight="700"
              >
                Stick
              </text>
              <text
                x="108"
                y="134"
                textAnchor="middle"
                fill="#52665A"
                fontFamily="Inter, sans-serif"
                fontSize="13"
              >
                Soil, light &amp; climate
              </text>

              {/* Arrow 1: Stick -> Hub */}
              <line
                x1="212"
                y1="100"
                x2="268"
                y2="100"
                stroke="#5A9363"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M260 92L272 100L260 108"
                stroke="#5A9363"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="242"
                y="82"
                textAnchor="middle"
                fill="#357048"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="500"
              >
                2.4 GHz
              </text>

              {/* Box 2: Hub */}
              <rect
                x="288"
                y="34"
                width="184"
                height="132"
                rx="18"
                fill="#2F5240"
              />
              <rect
                x="308"
                y="54"
                width="44"
                height="24"
                rx="12"
                fill="#5A9363"
              />
              <text
                x="330"
                y="70"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Montserrat, sans-serif"
                fontSize="11"
                fontWeight="600"
              >
                02
              </text>
              <text
                x="380"
                y="108"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Montserrat, sans-serif"
                fontSize="22"
                fontWeight="700"
              >
                Hub
              </text>
              <text
                x="380"
                y="134"
                textAnchor="middle"
                fill="#DCE5D8"
                fontFamily="Inter, sans-serif"
                fontSize="13"
              >
                Up to 5 sticks • priority
              </text>

              {/* Arrow 2: Hub -> App */}
              <line
                x1="484"
                y1="100"
                x2="540"
                y2="100"
                stroke="#5A9363"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M532 92L544 100L532 108"
                stroke="#5A9363"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="514"
                y="82"
                textAnchor="middle"
                fill="#357048"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="500"
              >
                Alerts
              </text>

              {/* Box 3: App */}
              <rect
                x="560"
                y="34"
                width="184"
                height="132"
                rx="18"
                fill="#FFFFFF"
                stroke="#DCE5D8"
                strokeWidth="2"
              />
              <rect
                x="580"
                y="54"
                width="44"
                height="24"
                rx="12"
                fill="#EEF3EA"
              />
              <text
                x="602"
                y="70"
                textAnchor="middle"
                fill="#357048"
                fontFamily="Montserrat, sans-serif"
                fontSize="11"
                fontWeight="600"
              >
                03
              </text>
              <text
                x="652"
                y="108"
                textAnchor="middle"
                fill="#1F3A2D"
                fontFamily="Montserrat, sans-serif"
                fontSize="22"
                fontWeight="700"
              >
                App
              </text>
              <text
                x="652"
                y="134"
                textAnchor="middle"
                fill="#52665A"
                fontFamily="Inter, sans-serif"
                fontSize="13"
              >
                Health, trends &amp; care
              </text>
            </svg>
          </Card>
        </Reveal>
      </Section>

      {/* How It Works */}
      <HowItWorks />

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
}

export default Product;
