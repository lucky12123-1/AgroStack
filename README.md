# AgroStack Web

Marketing and product landing website for **AgroStack** — *Smart plant monitoring, simplified.* AgroStack is an IoT + AI platform building smart plant and farm monitoring hardware (the Smart Stick) and an intelligent companion app that turns soil, light, temperature, and humidity readings into simple, actionable care alerts—from a single balcony pot to an entire field.

---

## Tech Stack

- **React 18 + Vite + TypeScript** (`react`, `vite`, `typescript`) — Fast modern build tooling with strict TypeScript (`ES2020` target)
- **Tailwind CSS** (`tailwindcss`) — Utility-first styling with custom AgroStack design tokens in `tailwind.config.ts`
- **React Router v6** (`react-router-dom`) — Multi-page SPA routing with lazy-loaded route chunks
- **Framer Motion** (`framer-motion`) — Scroll reveals, page transitions, and interactive animations (with reduced-motion support)
- **react-hook-form + zod** (`react-hook-form`, `@hookform/resolvers`, `zod`) — Type-safe form state management and schema validation
- **react-helmet-async** (`react-helmet-async`) — Per-route SEO `<title>` and `<meta>` management
- **Lucide React** (`lucide-react`) — Clean, consistent SVG iconography

---

## Quick Start

```bash
git clone <repo-url>
cd agrostack-web
cp .env.example .env
npm install
npm run dev
```

The development server starts on `http://localhost:5173` by default.

> **Note:** `VITE_WAITLIST_API_URL` in `.env` is optional. Leave it empty to run the waitlist form in local simulation mode.

---

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production (`tsc -b && vite build`)
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint across TypeScript/TSX files (`--max-warnings 0`)
- `npm run format` - Format code with Prettier (`src/**/*.{ts,tsx,css}` and `index.html`)

---

## Project Structure

```text
agrostack-web/
├── .env.example                  # Example environment variables template
├── .eslintrc.cjs                 # ESLint configuration
├── .prettierrc                   # Prettier + Tailwind class sorting configuration
├── index.html                    # HTML entry point, inline SVG favicon, Google Fonts CDN links
├── package.json                  # Project metadata, dependencies, and npm scripts
├── postcss.config.js             # PostCSS setup for Tailwind CSS and Autoprefixer
├── tailwind.config.ts            # Custom design tokens (colors, fonts, radii, max-widths)
├── tsconfig.json                 # Root TypeScript project references config
├── tsconfig.app.json             # App TypeScript compiler options (ES2020, path alias @/*)
├── tsconfig.node.json            # Node/Vite config TypeScript settings
├── vite.config.ts                # Vite configuration with React plugin and @/ alias
├── public/                       # Static files served directly at root
└── src/
    ├── main.tsx                  # React root mount
    ├── App.tsx                   # App shell (HelmetProvider, BrowserRouter, Loader, Navbar, Footer)
    ├── routes.tsx                # Lazy-loaded route definitions and AnimatePresence transitions
    ├── vite-env.d.ts             # Vite client type declarations
    ├── assets/
    │   ├── logo.png              # Brand logo asset
    │   └── smart-stick-mvp.jpg   # Smart Stick hardware MVP photo
    ├── components/
    │   ├── forms/                # Validated form components
    │   │   ├── ContactForm.tsx   # Contact inquiry form (react-hook-form + zod)
    │   │   ├── WaitlistForm.tsx  # Waitlist signup form with light/dark variants
    │   │   └── index.ts          # Barrel exports for forms
    │   ├── home/                 # Landing & shared marketing page sections
    │   │   ├── AiCareAdvice.tsx  # AI-driven care recommendations showcase
    │   │   ├── AppPreview.tsx    # Interactive-style mobile app moisture preview
    │   │   ├── FinalCTA.tsx      # Bottom conversion band with embedded waitlist CTA
    │   │   ├── FounderCard.tsx   # Founder profile / story card
    │   │   ├── Hero.tsx          # Above-the-fold hero headline, CTAs, and sensor chips
    │   │   ├── HowItWorks.tsx    # Step-by-step setup and monitoring flow
    │   │   ├── NumbersStrip.tsx  # Animated key metrics strip
    │   │   ├── PotToFarm.tsx     # Scalability progression from home pots to farms
    │   │   ├── ProblemSection.tsx# Common plant-care pain points grid
    │   │   ├── StickSection.tsx  # Smart Stick hardware overview and features
    │   │   ├── WhySection.tsx    # Value propositions and differentiators
    │   │   └── index.ts          # Barrel exports for home sections
    │   ├── layout/               # Global layout & navigation wrappers
    │   │   ├── Footer.tsx        # Site footer with navigation columns and brand info
    │   │   ├── Navbar.tsx        # Top navigation bar and mobile menu
    │   │   ├── PageTransition.tsx# Framer Motion page enter/exit wrapper
    │   │   ├── ScrollToTop.tsx   # Resets scroll position on route changes
    │   │   └── index.ts          # Barrel exports for layout components
    │   ├── loader/
    │   │   ├── PlantLoader.tsx   # Initial animated plant loading screen
    │   │   └── index.ts          # Barrel export for loader
    │   └── ui/                   # Reusable design-system primitives
    │       ├── Button.tsx        # Primary/outlined button & link component
    │       ├── Card.tsx          # Rounded surface card primitive
    │       ├── CountUp.tsx       # Animated number counter
    │       ├── Pill.tsx          # Status/feature badge pill
    │       ├── ProgressBar.tsx   # Moisture/metric bar with good/low/dry states
    │       ├── Reveal.tsx        # Scroll-triggered reveal animation wrapper
    │       ├── Section.tsx       # Page band wrapper supporting page/alt backgrounds
    │       ├── SectionHeading.tsx# Standardized eyebrow, heading, and subheading block
    │       └── index.ts          # Barrel exports for UI primitives
    ├── data/
    │   └── content.ts            # Single source of truth for all site copy, SEO, nav, and lists
    ├── hooks/
    │   ├── useInView.ts          # Intersection Observer hook for scroll animations
    │   └── useReducedMotion.ts   # Accessibility hook respecting prefers-reduced-motion
    ├── lib/
    │   ├── api.ts                # Waitlist submission helper (API POST or simulated fallback)
    │   └── seo.ts                # SEO metadata helper types and utility
    ├── pages/                    # Route-level page components
    │   ├── Home.tsx              # Landing page (/)
    │   ├── Product.tsx           # Smart Stick product & specs page (/product)
    │   ├── AppPage.tsx           # Companion mobile app page (/app)
    │   ├── About.tsx             # Mission, founder, and roadmap page (/about)
    │   ├── Waitlist.tsx          # Dedicated waitlist signup page (/waitlist)
    │   ├── NotFound.tsx          # 404 fallback page (*)
    │   └── index.ts              # Barrel exports for pages
    └── styles/
        └── index.css             # Tailwind layers, base typography, skip-link, custom scrollbar
```

---

## How to Edit Content

**All website text, headings, metrics, navigation links, specifications, roadmap items, and SEO metadata live in [`src/data/content.ts`](src/data/content.ts).** You do not need to modify any React component files to update copy or add list items.

### Editing Existing Copy

Open `src/data/content.ts` and update the exported constants directly. For example, to update the hero section copy or sensor chips:

```ts
export const heroContent: HeroContent = {
  headline: "Your plants can't tell you what they need.",
  highlightedText: "AgroStack can.",
  subheading:
    "A smart stick in every pot reads soil, light and climate, then turns it into simple alerts on what to do and when. From one balcony plant to an entire field.",
  primaryCta: "Join the waitlist",
  secondaryCta: "See how it works",
  chips: ["Soil moisture", "Light", "Temperature", "Humidity"],
};
```

To update global brand contact details or SEO tags, edit `siteConfig` and `seoContent` in the same file:

```ts
export const siteConfig = {
  name: 'AgroStack',
  tagline: 'Smart plant monitoring, simplified.',
  email: 'hello@agrostack.io',
  socialLinks: '...',
};
```

### Adding New Items

Sections driven by arrays (`numbersContent`, `problemContent.items`, `stickContent`, `howItWorksContent`, `appPreviewContent`, `specsContent`, `roadmapContent`, `navLinks`, `footerContent`) automatically render new entries when you append objects matching their TypeScript interface:

```ts
export const specsContent: SpecItem[] = [
  // Existing specs...
  { label: 'Battery life', value: 'Up to 6 months per charge' },
];
```

---

## Environment Variables

Configure environment variables in `.env` (copied from `.env.example`):

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_WAITLIST_API_URL` | Optional | Endpoint URL that receives `POST` JSON payloads (`{ name?, email, interest }`) when users submit the waitlist form (`src/lib/api.ts`). If unset or empty, submissions are simulated client-side with a short `1200ms` delay and return a success confirmation. |

---

## Pages & Routes

Routes are defined in `src/routes.tsx` with lazy loading and animated transitions:

| Path | Page Component | Purpose |
| --- | --- | --- |
| `/` | `Home` (`src/pages/Home.tsx`) | Main marketing landing page covering hero, metrics, problem, Smart Stick, how it works, app preview, AI advice, pot-to-farm vision, founder card, and CTA |
| `/product` | `Product` (`src/pages/Product.tsx`) | Smart Stick hardware breakdown, setup steps, and technical specifications grid |
| `/app` | `AppPage` (`src/pages/AppPage.tsx`) | Mobile app experience, live plant status preview, AI care advice, and differentiators |
| `/about` | `About` (`src/pages/About.tsx`) | Company mission statement, founder story, and development roadmap |
| `/waitlist` | `Waitlist` (`src/pages/Waitlist.tsx`) | Dedicated early-access waitlist signup page |
| `*` | `NotFound` (`src/pages/NotFound.tsx`) | Friendly 404 page with navigation back to `/` |

---

## Design System

Custom design tokens are configured in `tailwind.config.ts` and base styles in `src/styles/index.css`:

### Color Palette

| Token | Hex | Usage |
| --- | --- | --- |
| `page` | `#FAF9F4` | Warm off-white primary page background |
| `alt` | `#EEF3EA` | Soft sage alternating section background |
| `card` | `#FFFFFF` | Card surface fill |
| `card-border` | `#DCE5D8` | Subtle sage-gray card border |
| `ink` | `#1F3A2D` | Deep forest green for headings and strong text |
| `body` | `#52665A` | Muted green-slate for body copy |
| `eyebrow` | `#357048` | Section eyebrow labels |
| `primary` | `#2F5240` | Primary brand actions and accents |
| `leaf` | `#5A9363` | Secondary botanical accent, borders, scrollbar thumb |
| `highlight` | `#4C8A5C` | Highlighted copy and emphasis |
| `status-good` | `#2F7A47` | Healthy plant moisture/status indicator |
| `status-low` / `status-low-text` | `#E8A33D` / `#8F5600` | Low moisture warning indicator and accessible text |
| `status-dry` / `status-dry-text` | `#E05A4D` / `#B3382C` | Critical/dry alert indicator and accessible text |

### Typography

- **Headings (`font-heading`)**: `Montserrat` (weights `500`, `600`, `700`), applied automatically to `h1`–`h6` with `#1F3A2D` (`ink`).
- **Body (`font-body`)**: `Inter` (weights `400`, `500`), applied to `body` with `#52665A` (`body`) and antialiased rendering.

### Spacing, Layout & Components

- **Container & Radii**: `max-w-content` (`1200px`) centered content width and `rounded-card` (`20px`) surface corners.
- **Core UI Primitives (`src/components/ui/`)**: `Section` (alternating `page` / `alt` backgrounds), `SectionHeading` (eyebrow + heading + subheading), `Card`, `Button`, `Pill`, `ProgressBar`, `CountUp`, and `Reveal`.
- **Accessibility**: Includes a keyboard-accessible skip-to-content link, semantic landmarks, form field error associations (`aria-*`), and `useReducedMotion` support for Framer Motion and smooth scrolling.

---

## Deployment

### Vercel

```bash
npm run build
# Upload dist/ or connect GitHub repo
# Set framework: Vite
# Build command: npm run build
# Output directory: dist
```

> Tip: Add a `vercel.json` rewrite (`/(.*) -> /index.html`) if needed so direct visits to sub-routes like `/product` or `/waitlist` resolve to the SPA entry point.

### Netlify

```bash
npm run build
# Upload dist/ or connect GitHub repo
# Build command: npm run build
# Publish directory: dist
# Add _redirects file for SPA: /* /index.html 200
```

Place the `_redirects` file in `public/_redirects` (containing `/* /index.html 200`) so Vite copies it into `dist/` automatically on build.

---

## Assumptions

- **No backend**: Forms operate standalone and simulate success after a short delay (`1200ms`) when `VITE_WAITLIST_API_URL` is not configured.
- **Static assets**: Logo (`src/assets/logo.png`) and product imagery (`src/assets/smart-stick-mvp.jpg`) are bundled as static assets.
- **Web fonts**: Google Fonts (`Montserrat` and `Inter`) are loaded via CDN in `index.html`.
- **Browser support**: Designed for modern evergreen browsers supporting `ES2020+` (`tsconfig.app.json`).
- **Localization**: All copy in `src/data/content.ts` and form validation messages are currently in English.
- **Favicon**: Inline SVG favicon is embedded in `index.html` matching the AgroStack brand mark and palette.

---

## License

MIT
