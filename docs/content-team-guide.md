# Content Team Guide — Automation AI Website

## URL Structure

All URLs follow flat hierarchy (max 3 levels):

- `/industries/{industry-slug}/` — Industry hub pages
- `/services/bots/{bot-slug}/` — Individual bot pages
- `/blog/{post-slug}/` — Blog posts
- `/case-studies/{case-study-slug}/` — Case studies
- `/use-cases/{use-case-slug}/` — Use case pages

## Page Templates

### Industry Hub Page (minimum 2,500 words)
Required sections:
1. H1: "{Industry Name} Automation"
2. Business problems the industry faces
3. AI automation opportunities
4. List of bots (with internal links to /services/bots/{slug}/)
5. Use cases
6. FAQs with schema markup
7. CTA (Book a demo)

### Bot Page (minimum 1,500 words)
Required sections:
1. H1: "{Bot Name}"
2. H2: What is [Bot Name]?
3. H2: Business Problems It Solves
4. H2: How the Bot Works (4 steps)
5. H2: Features
6. H2: Use Cases by Industry
7. H2: Integrations
8. H2: Compliance & Security
9. H2: Pricing Model
10. H2: FAQs

### Blog Post (minimum 1,800 words)
Required:
- Category selection
- Meta title (max 60 chars)
- Meta description (max 160 chars)
- Internal links to relevant bot/industry pages

## SEO Requirements

### Meta Titles
- Industry page: "{Industry} Automation | AI Bots for {Industry}"
- Bot page: "{Bot Name} | {Subtitle}"
- Blog: "{Title} | Automation AI Blog"

### Meta Descriptions
- 150-160 characters
- Include primary keyword
- Include benefit-driven language

### Internal Linking Rules
- Every bot page links to its parent industry page
- Every industry page links to all bots under that industry
- Blog posts link to at least 1 bot page and 1 industry page
- Use descriptive anchor text (not "click here")

## Schema Markup
Auto-generated on every page:
- BreadcrumbList: all pages
- Organization: all pages
- Product: bot pages
- SoftwareApplication: bot pages
- FAQPage: pages with FAQ sections

## Adding New Bots via CMS

Creating a new bot in Payload CMS requires:
1. Name (required)
2. Subtitle (required)
3. Slug (auto-generated from name, editable)
4. Description (required) — 150-250 words
5. Industry relationship (required)
6. Problems — minimum 4 items
7. How It Works — exactly 4 steps
8. Features — minimum 4 items
9. Use Cases — minimum 4 items
10. Integrations — minimum 4 items
11. Compliance — minimum 2 items
12. Pricing text
13. FAQs — minimum 3 items
14. Meta title + description

## Page Speed Requirements
- LCP < 2.0s
- CLS < 0.1
- INP < 200ms
- All images must use WebP/AVIF
- No heavy animations on critical pages

## Programmatic SEO Pages

The site auto-generates programmatic SEO pages under:
- `/bots-for-{industry}/`
- `/ai-bots-for-{industry}/`
- `/automation-for-{industry}/`
- `/custom-ai-bots-for-{audience}/`

These pull content from `src/lib/programmatic-seo.ts` and automatically link to relevant bots. To add more, edit that file.
