// Types for all content sections

export interface HeroContent {
  headline: string;
  highlightedText: string;
  subheading: string;
  primaryCta: string;
  secondaryCta: string;
  chips: string[];
}

export interface NumberItem {
  value: number;
  label: string;
}

export interface ProblemItem {
  title: string;
  description: string;
}

export interface StickFeature {
  title: string;
  description: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface AppPreviewPlant {
  name: string;
  percentage: number;
  status: 'good' | 'low' | 'dry';
}

export interface WhyItem {
  title: string;
  description: string;
}

export interface AiAdviceItem {
  title: string;
  description: string;
}

export interface PotToFarmStage {
  title: string;
  subtitle: string;
}

export interface SpecItem {
  label: string;
  value: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SeoData {
  title: string;
  description: string;
}

// Content constants - use EXACTLY this wording:

export const siteConfig = {
  name: 'AgroStack',
  tagline: 'Smart plant monitoring, simplified.',
  email: '[YOUR EMAIL]',
  socialLinks: '[SOCIAL LINKS]',
};

export const navLinks: NavLink[] = [
  { label: 'Product', href: '/product' },
  { label: 'App', href: '/app' },
  { label: 'About', href: '/about' },
];

export const heroContent: HeroContent = {
  headline: "Your plants can't tell you what they need.",
  highlightedText: "AgroStack can.",
  subheading: "A smart stick in every pot reads soil, light and climate, then turns it into simple alerts on what to do and when. From one balcony plant to an entire field.",
  primaryCta: "Join the waitlist",
  secondaryCta: "See how it works",
  chips: ["Soil moisture", "Light", "Temperature", "Humidity"],
};

export const numbersContent: NumberItem[] = [
  { value: 5, label: "plants per hub" },
  { value: 4, label: "conditions: soil, light, temp, humidity" },
  { value: 111, label: "plant profiles with care thresholds" },
  { value: 106, label: "with full action rules" },
];

export const problemContent = {
  heading: "Plant care is still a daily struggle.",
  items: [
    { title: "Busy lives", description: "Little time and little plant-care knowledge mean plants slowly decline." },
    { title: "Too much, too little", description: "Overwatering, underwatering and poor sunlight are the most common mistakes." },
    { title: "Too manual", description: "Existing solutions are inconsistent, or too technical for regular users." },
    { title: "Plants that fail", description: "Many indoor and balcony plants never grow the way they should." },
  ] as ProblemItem[],
};

export const stickContent = {
  eyebrow: "The smart stick",
  heading: "One stick per plant. Slides into any pot.",
  features: [
    { title: "Soil probes", description: "A capacitive probe reads soil moisture, so you water on data, not guesses." },
    { title: "Light + climate", description: "Light, temperature and humidity measured right at the plant." },
    { title: "2.4 GHz radio", description: "Sends readings to the hub. One hub serves up to five sticks." },
    { title: "Plain-language alerts", description: "History and trends that say what to do, and when. No technical knowledge needed." },
  ] as StickFeature[],
};

export const howItWorksContent = {
  heading: "From soil to decision in four steps.",
  steps: [
    { step: "01", title: "Place", description: "Put a stick in each plant's soil." },
    { step: "02", title: "Sense", description: "Each stick reads soil, light, temperature and humidity." },
    { step: "03", title: "Connect", description: "Readings go wirelessly to the hub, which ranks which plant needs help first." },
    { step: "04", title: "Act", description: "The app shows plant health, alerts and trends." },
  ] as HowItWorksStep[],
};

export const appPreviewContent = {
  eyebrow: "The app",
  heading: "Understand every plant at a glance.",
  lines: [
    "View each plant separately.",
    "See moisture and other sensor values.",
    "Get alerts when attention is needed.",
    "Review history and trends in a clean, simple interface.",
  ],
  plants: [
    { name: "Pothos", percentage: 82, status: "good" },
    { name: "Aloe Vera", percentage: 64, status: "good" },
    { name: "Holy Basil", percentage: 28, status: "low" },
    { name: "Peace Lily", percentage: 18, status: "dry" },
  ] as AppPreviewPlant[],
};

export const whyContent = {
  heading: "More than a sensor: a system that understands your plants.",
  items: [
    { title: "Local plant intelligence", description: "The hub interprets patterns and decides which plant needs attention first." },
    { title: "Multi-plant comparison", description: "See which of five plants dries fastest, gets least light, or is stressed." },
    { title: "Action-based advice", description: 'Not "moisture is 32%" but "move it near light and water within 12 hours."' },
    { title: "Continuous history", description: "Trends, recovery after watering and recurring stress, not single readings." },
  ] as WhyItem[],
};

export const aiAdviceContent = {
  badge: "Coming soon",
  heading: "AI care advice",
  items: [
    { title: "Water more or less", description: "Personalized watering volume based on current soil conditions and plant type." },
    { title: "Best watering time", description: "Optimal watering schedule matched to your plant's natural rhythm." },
    { title: "Light adjustment", description: "Guidance on repositioning your plant for better light exposure." },
    { title: "Temperature warnings", description: "Alerts when ambient conditions fall outside your plant's comfort zone." },
    { title: "Early stress detection", description: "Catch problems before visible symptoms appear using sensor trend analysis." },
    { title: "Fertilizer reminders", description: "Timely nudges based on growth stage and soil nutrient patterns." },
    { title: "Repotting reminders", description: "Know when your plant has outgrown its current pot based on growth data." },
    { title: "Closer monitoring", description: "Automatic increase in check frequency when a plant shows signs of trouble." },
  ] as AiAdviceItem[],
};

export const potToFarmContent = {
  eyebrow: "One system, from a pot to a farm",
  stages: [
    { title: "Smart stick", subtitle: "Indoor plants" },
    { title: "Balcony gardens", subtitle: "" },
    { title: "Crop rover", subtitle: "Farms" },
  ] as PotToFarmStage[],
};

export const specsContent: SpecItem[] = [
  { label: "Sensors per stick", value: "3 (soil moisture, light, temperature + humidity)" },
  { label: "Wireless link", value: "2.4 GHz stick-to-hub" },
  { label: "Sensing voltage", value: "3.3 V low-voltage electronics" },
  { label: "Sticks per hub", value: "Up to 5" },
];

export const founderContent = {
  initials: "LD",
  name: "Lakshit Doyal",
  title: "Founder & CEO",
  institution: "School of Mechanical Engineering, VIT Chennai",
};

export const missionContent = {
  text: "AgroStack builds intelligent, connected solutions for indoor plants and agriculture, using IoT and AI to make plant monitoring, care and decision-making easier, smarter and more reliable.",
};

export const roadmapContent: RoadmapPhase[] = [
  { phase: "Phase 1", title: "Design & Define", description: "Finalize product design, define features, divide tasks." },
  { phase: "Phase 2", title: "Build & Test", description: "Build prototype, create app UI, test communication." },
  { phase: "Phase 3", title: "Iterate & Scale", description: "Improve based on feedback, add AI features, prepare for next version." },
];

export const finalCtaContent = {
  heading: "Ready to stop guessing?",
  subheading: "Join the waitlist for early access to AgroStack.",
};

export const footerContent = {
  columns: [
    {
      title: "Product",
      links: [
        { label: "Smart Stick", href: "/product" },
        { label: "App", href: "/app" },
        { label: "How It Works", href: "/product" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Waitlist", href: "/waitlist" },
      ],
    },
  ] as FooterColumn[],
};

export const seoContent: Record<string, SeoData> = {
  home: {
    title: "AgroStack — Smart Plant Monitoring, Simplified",
    description: "AgroStack turns soil, light and climate data into simple plant care alerts. One smart stick per pot, one hub for five plants, one app for everything.",
  },
  product: {
    title: "Smart Stick — AgroStack",
    description: "The AgroStack smart stick reads soil moisture, light, temperature and humidity right at the plant and sends plain-language alerts to your phone.",
  },
  app: {
    title: "The App — AgroStack",
    description: "See every plant's health at a glance, get alerts when attention is needed, and review history and trends in a clean, simple interface.",
  },
  about: {
    title: "About — AgroStack",
    description: "AgroStack builds intelligent, connected solutions for indoor plants and agriculture, using IoT and AI to make plant care smarter and more reliable.",
  },
  waitlist: {
    title: "Join the Waitlist — AgroStack",
    description: "Sign up for early access to AgroStack smart plant monitoring. Be the first to know when we launch.",
  },
  notFound: {
    title: "Page Not Found — AgroStack",
    description: "The page you are looking for does not exist.",
  },
};

// Product page specific
export const productPageContent = {
  heroHeading: "The smart stick",
  heroSubheading: "Every stick packs three sensors, a 2.4 GHz radio, and low-power electronics into a slim probe that slides into any pot.",
  diagramCaption: "Stick, hub and app: a connected system.",
};

// App page specific
export const appPageContent = {
  heroHeading: "The AgroStack app",
  heroSubheading: "Your plants, in your pocket. Health, alerts and trends for every plant, all in one place.",
};

// Waitlist page specific
export const waitlistPageContent = {
  heading: "Join the AgroStack waitlist",
  subheading: "Be among the first to try smart plant monitoring. We will reach out when early access opens.",
};
