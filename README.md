# Automation AI — AI Automation Marketplace

A production-ready **AI Automation Bots Marketplace** built with Next.js 16, TypeScript, and Tailwind CSS v4. Features 65 static pages with programmatic SEO, dark premium design, and Payload CMS integration.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 16.2.6](https://nextjs.org) (App Router, SSR + SSG) |
| Language | TypeScript |
| Styling | Tailwind CSS v4, CSS custom properties |
| Animations | CSS keyframes, GSAP, IntersectionObserver |
| Icons | Lucide React |
| CMS (optional) | Payload CMS 3.x |
| Fonts | Outfit (display), Inter (body), JetBrains Mono (code) |

## Features

- **65 Static Pages** — 12 industry hubs, 6 bot detail pages, 34 programmatic SEO landing pages, blog, pricing, use cases, case studies, integrations, contact
- **Dark Premium Design** — Glassmorphism cards, aurora gradient backgrounds, 3D tilt cards, scroll-reveal animations, animated mesh gradients, glow effects
- **SEO Optimized** — JSON-LD schema markup (Product, SoftwareApplication, FAQPage, BreadcrumbList, Organization), sitemap.xml, robots.ts, hreflang-ready
- **Programmatic SEO** — 34 auto-generated landing pages via `[...slug]` catch-all route with industry-specific content
- **Accessible** — WCAG AA contrast ratios, keyboard navigation, `prefers-reduced-motion` support, skip-to-content, ARIA labels
- **Payload CMS Ready** — Collections for Industries, Bots, Blog Posts, Case Studies, Pages (config in `cms-config/`)
- **Responsive** — Mobile-first, fluid typography with `clamp()`, touch-friendly (44×44px minimum tap targets)

## Pages & Routes

| Route | Type | Content |
|-------|------|---------|
| `/` | Static | Homepage — hero, stats, marquee, industries, featured bots, FAQ, CTA |
| `/industries` | Static | All industry listings |
| `/industries/[slug]` | SSG | 12 industry hubs (e-commerce, finance, healthcare, etc.) |
| `/services/bots` | Static | Bot marketplace listing |
| `/services/bots/[slug]` | SSG | 6 bot detail pages with features, use cases, pricing |
| `/[...slug]` | SSG | 34 programmatic SEO landing pages |
| `/pricing` | Static | Pricing tiers (Starter, Growth, Enterprise) |
| `/blog` | Static | Blog listing |
| `/blog/[slug]` | Dynamic | Blog posts |
| `/use-cases` | Static | Use cases listing |
| `/use-cases/[slug]` | Dynamic | Use case detail |
| `/case-studies` | Static | Case studies listing |
| `/case-studies/[slug]` | Dynamic | Case study detail |
| `/contact` | Static | Contact form |
| `/integrations` | Static | Integrations listing |
| `/_not-found` | Static | Custom 404 page |

## Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `bg-base` | `#080B14` | Page background |
| `bg-surface` | `#0F1623` | Card surfaces |
| `bg-elevated` | `#141B2D` | Elevated surfaces |
| `accent-primary` | `#7C3AED` | Primary actions, buttons |
| `accent-secondary` | `#06B6D4` | Secondary accents, links |
| `accent-glow` | `#A855F7` | Hover/glow states |
| `text-primary` | `#F1F5F9` | Primary text |
| `text-secondary` | `#94A3B8` | Secondary text |
| `border-dim` | `#1E293B` | Borders, dividers |

### Effects

- **Aurora backgrounds** — animated mesh gradient blobs with `hue-rotate` behind hero/CTA sections
- **Glassmorphism** — `backdrop-filter: blur(20px)` with subtle border on cards
- **3D tilt** — `perspective()` transform following cursor on feature cards
- **Scroll-reveal** — IntersectionObserver-based fade+slide entrance animations
- **Typewriter** — Cycling text animation in hero subtitle
- **Count-up** — Number counters that animate on scroll into view
- **Marquee** — Horizontal scrolling brand ticker with pause-on-hover
- **Glowing CTAs** — `box-shadow` glow on primary action buttons

## Getting Started

```bash
# Clone the repository
git clone https://github.com/your-username/automation-ai.git
cd automation-ai

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

> **Note for Windows:** If you encounter an execution policy error, use:
> ```powershell
> powershell -ExecutionPolicy Bypass -Command "npm run dev"
> ```

## Project Structure

```
automation-ai/
├── src/
│   ├── app/
│   │   ├── [...slug]/          # Programmatic SEO pages
│   │   ├── blog/               # Blog pages
│   │   ├── case-studies/       # Case study pages
│   │   ├── contact/            # Contact page
│   │   ├── industries/         # Industry hub pages
│   │   ├── integrations/       # Integrations page
│   │   ├── pricing/            # Pricing page
│   │   ├── services/bots/      # Bot detail pages
│   │   ├── use-cases/          # Use case pages
│   │   ├── globals.css         # Global styles + design tokens
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   ├── robots.ts           # Robots.txt
│   │   └── sitemap.ts          # Sitemap.xml
│   ├── components/
│   │   ├── effects/            # ScrollReveal, AuroraBackground,
│   │   │                       # TypewriterText, Marquee, CountUp,
│   │   │                       # TiltCard, ScrollProgressBar
│   │   ├── layout/             # Header, Footer, Breadcrumbs, StickyCTA
│   │   ├── schema/             # JSON-LD schema components
│   │   └── ui/                 # Button, Card, Section, Container,
│   │                           # IndustryCard, BotCard, ContactForm
│   └── lib/
│       ├── constants.ts        # Site config, industries, bots
│       ├── programmatic-seo.ts # 34 programmatic page data
│       ├── schema-utils.ts     # Schema helpers
│       └── utils.ts            # Tailwind merge utility
├── cms-config/                 # Payload CMS configuration
├── docs/                       # Documentation
└── public/                     # Static assets
```

## Deployment

The site generates fully static HTML — deploy to any static hosting:

```bash
npm run build
# Output in .next/ — deploy via Vercel, Netlify, Cloudflare Pages, etc.
```

For **Vercel**, connect your Git repository and it auto-detects Next.js.

## Payload CMS (Optional)

To enable the headless CMS:

1. Install the database adapter:
   ```bash
   npm install @payloadcms/db-postgres
   ```

2. Set environment variables:
   ```bash
   DATABASE_URL=postgres://...
   PAYLOAD_SECRET=your-secret-key
   ```

3. Run the admin panel:
   ```bash
   npm run dev
   # Visit /admin to access the CMS
   ```

## License

MIT
