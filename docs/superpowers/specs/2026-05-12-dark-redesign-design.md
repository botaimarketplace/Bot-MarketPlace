# Ultra-Modern Dark Website Redesign — Design Spec

**Project:** AI Automation Marketplace (`automation-ai`)
**Date:** 2026-05-12
**Status:** Approved Design Specification

---

## 1. Overview

Complete visual redesign of the AI Automation Marketplace website — a Next.js App Router site with 65 static pages. The new design uses a **dark premium theme** with cutting-edge visual effects, micro-interactions, and motion design. Every element feels intentional, polished, and alive.

**Stack constraints:** Next.js 16.2.6, TypeScript, Tailwind CSS v4, React 19, App Router, no Framer Motion (use CSS + vanilla JS + GSAP where needed).

---

## 2. Color System

| Token | Role | Value |
|-------|------|-------|
| `--bg-base` | Page background | `#080B14` |
| `--bg-surface` | Card surface | `#0F1623` |
| `--bg-elevated` | Elevated surface | `#141B2D` |
| `--accent-primary` | Primary accent | `#7C3AED` |
| `--accent-secondary` | Secondary accent | `#06B6D4` |
| `--accent-glow` | Highlight glow | `#A855F7` |
| `--text-primary` | Primary text | `#F1F5F9` |
| `--text-secondary` | Secondary text | `#94A3B8` |
| `--border-dim` | Border/stroke | `#1E293B` |
| `--color-danger` | Danger | `#EF4444` |
| `--color-success` | Success | `#10B981` |

**Gradients:**
- Primary gradient: `#7C3AED` → `#06B6D4` (violet → cyan)
- Hero text: `#F1F5F9` → `#A855F7` → `#06B6D4`
- CTA buttons: `#7C3AED` → `#A855F7`
- Per-stat accents: indigo, emerald, cyan, amber

**Usage:** CSS custom properties defined in `globals.css` via `@theme`. All components reference these tokens — never raw hex.

---

## 3. Typography

| Role | Font | Weight | Sizing |
|------|------|--------|--------|
| Hero headlines | `"Outfit", sans-serif` | 700–900 | `clamp(2.5rem, 5vw, 4.5rem)` |
| Section headings | `"Outfit", sans-serif` | 600–700 | `clamp(1.5rem, 3vw, 2.5rem)` |
| Body text | `"Inter", sans-serif` | 400 | `clamp(0.875rem, 1vw, 1.0625rem)` |
| Small/labels | `"Inter", sans-serif` | 500 | `0.75rem–0.875rem` |
| Code/tech | `"JetBrains Mono", monospace` | 400 | `0.8125rem` |

**Rules:**
- Hero headlines: `letter-spacing: -0.03em`, gradient fill on key words
- All font sizes use `clamp()` for fluid scaling
- `font-display: swap` on all web fonts
- Preload critical font files

---

## 4. Layout System

- **Container:** max-width `1280px`, side padding `clamp(1rem, 4vw, 4rem)`
- **Grid:** 12-column CSS grid for complex layouts, standard Tailwind grid for cards
- **Sections:** `py-20 md:py-32` default padding
- **Bento grid:** Asymmetric card layouts for features/industries using CSS Grid `grid-template-areas`
- **Gap system:** `gap-4` on mobile, `gap-6` on desktop

---

## 5. Visual Effects (Priority-Ordered)

### P1 — Must Have (implemented immediately)

| Effect | Implementation | Scope |
|--------|---------------|-------|
| Aurora mesh gradient bg | CSS `@keyframes` with `hue-rotate` + `scale` on radial-gradient blobs with `filter: blur(80px)` | Hero, CTA sections |
| Glassmorphism cards | `backdrop-filter: blur(20px) saturate(180%)`, `bg-white/[0.03]`, `border-white/[0.08]` | All cards |
| Gradient text hero | `bg-gradient-to-r bg-clip-text text-transparent` | Hero headlines |
| Glowing CTA buttons | `box-shadow` with colored blur, `scale(1.02)` on hover | Primary CTAs |
| Scroll-triggered fade-in | `IntersectionObserver` with CSS opacity + translateY transitions | All sections on scroll |
| Staggered card entry | `transition-delay` per card (80ms increments) | Card grids |
| Scroll progress bar | Fixed top bar, `transform: scaleX()` based on scroll | Entire site |
| Noise texture overlay | SVG `feTurbulence` at 3% opacity | Entire site |
| Button ripple | CSS-only `::after` scale animation on click | All buttons |

### P2 — High Impact

| Effect | Implementation | Scope |
|--------|---------------|-------|
| 3D tilt cards | `onMouseMove` handler updating `rotateX/Y` via CSS `transform: perspective()` | Feature/industry cards |
| Typewriter subtitle | `useEffect` cycling through phrases with cursor blink | Hero section |
| Count-up stats | `IntersectionObserver` + `requestAnimationFrame` counting animation | Stats section |
| Prismatic shimmer hover | `conic-gradient` border with `@keyframes` rotation on hover | Feature cards |
| Marquee logos | Pure CSS `translateX(-50%)` infinite animation, two rows opposite directions | Social proof |
| Sticky scroll timeline | CSS `position: sticky` + `IntersectionObserver` step updates | "How it works" section |
| Custom cursor (desktop only) | Canvas-followed 12px dot + 40px ring with spring physics | Desktop only |

### P3 — Polish

| Effect | Implementation | Scope |
|--------|---------------|-------|
| Particle field hero | Canvas API + `requestAnimationFrame` (lightweight, no library) | Hero only |
| Morphing FAQ accordion | `grid-template-rows` transition with rotate icon | FAQ sections |
| Loading screen | Full-screen overlay with logo + morphing progress, `clip-path` exit | Initial page load |
| Prefers-reduced-motion | Global CSS disabling all animations | Accessibility |

---

## 6. Site Architecture & Page Updates

### New/Modified Files

| File | Change |
|------|--------|
| `src/app/globals.css` | Complete rewrite — dark theme, CSS variables, keyframes, utilities |
| `src/app/layout.tsx` | Add ScrollProgressBar, NoiseOverlay, LoadingScreen (client components) |
| `src/app/page.tsx` | Complete rewrite — hero with particles, bento grid, marquee, sticky timeline, testimonials |
| `src/components/ui/Button.tsx` | Add ripple effect, glow variant, scale interactions |
| `src/components/ui/Card.tsx` | Glassmorphism base, 3D tilt, prismatic hover |
| `src/components/ui/Section.tsx` | Dark theme defaults, scroll-reveal wrapper |
| `src/components/layout/Header.tsx` | Glassmorphic floating nav, mobile overlay, active section pill |
| `src/components/layout/Footer.tsx` | Multi-column dark footer, gradient accent border, back-to-top |
| `src/components/layout/Breadcrumbs.tsx` | Dark theme styling |
| `src/components/layout/StickyCTA.tsx` | Glassmorphic floating CTA bar |
| `src/components/ui/IndustryCard.tsx` | Bento variant, 3D tilt, per-industry color dot |
| `src/components/ui/BotCard.tsx` | Enhanced with glow hover, tech badge |
| `src/components/ui/ContactForm.tsx` | Dark inputs with neon focus ring, floating labels |
| `src/components/effects/` | **NEW directory** — scroll-reveal, particles, cursor, typewriter, marquee, count-up, tilt, progress-bar, noise-overlay, loading-screen |

### Effects Components (new)

| Component | Description |
|-----------|-------------|
| `ScrollReveal.tsx` | Wrapper — IntersectionObserver + fade-up animation with configurable delay/stagger |
| `ParticleField.tsx` | Canvas-based starfield with interactive connections |
| `CustomCursor.tsx` | Desktop-only glowing dot + ring with spring physics |
| `TypewriterText.tsx` | Cycling phrases with type animation and caret |
| `Marquee.tsx` | Infinite horizontal scroll with pause-on-hover |
| `CountUp.tsx` | Number animation from 0 to target on viewport entry |
| `TiltCard.tsx` | Mouse-follow 3D rotation with perspective |
| `ScrollProgressBar.tsx` | Fixed top bar tracking scroll position |
| `NoiseOverlay.tsx` | SVG feTurbulence grain at 3% opacity |
| `LoadingScreen.tsx` | Full-screen preloader with clip-path reveal |
| `AuroraBackground.tsx` | Animated mesh gradient blobs with hue rotation |

---

## 7. Animation Timing Reference

| Animation | Duration | Easing | Delay |
|-----------|----------|--------|-------|
| Page load: preloader exit | 800ms | `cubic-bezier(0.76, 0, 0.24, 1)` | 0ms |
| Page load: navbar slide | 500ms | `ease-out` | 200ms |
| Page load: hero badge | 400ms | `back-out` (spring) | 400ms |
| Page load: headline words | 600ms per word | `ease-out` | 600ms staggered |
| Page load: subtitle typewriter | per character | linear | 1200ms |
| Page load: CTA buttons | 400ms | `ease-out` | 1800ms |
| Scroll: card fade-in | 600ms | `ease-out` | 0–400ms staggered |
| Scroll: count-up | 2s | `ease-out` | on viewport |
| Hover: button glow | 200ms | `ease-out` | 0ms |
| Hover: card tilt follow | 100ms | linear | 0ms |
| Hover: card tilt reset | 300ms | `ease-out` | 0ms |
| Marquee scroll | 30s per loop | linear | 0ms |

---

## 8. Responsive Behavior

- **Mobile ( < 768px ):** Disable particles, custom cursor, 3D tilt. Single column grids. Full-screen nav overlay.
- **Tablet (768–1024px):** 2-column bento grids. Simplified parallax. Keep glassmorphism.
- **Desktop ( > 1024px ):** Full effects. 12-column grid. 3D tilt. Particle field. Custom cursor.

---

## 9. Accessibility

- `prefers-reduced-motion` disables ALL animations
- All interactive elements keyboard-navigable with visible `focus-visible` rings
- ARIA labels on icon-only controls
- Color contrast: all text/background combinations meet WCAG AA (4.5:1)
- Skip-to-content link at top of page
- Semantic HTML throughout (`<main>`, `<nav>`, `<section>`, `<article>`)

---

## 10. Implementation Phases

### Phase 1: Foundation (globals.css, layout, effects infrastructure)
- Rewrite globals.css with dark theme + all keyframes
- Create effects components directory and all effect components
- Update layout.tsx with progress bar, noise overlay, loading screen

### Phase 2: Core Components (Button, Card, Section, Header, Footer)
- Update Button with ripple + glow variant
- Update Card with glassmorphism + tilt
- Update Section with dark defaults + scroll-reveal
- Update Header with glassmorphic nav + mobile overlay
- Update Footer with gradient accent

### Phase 3: Homepage Rewrite
- Hero with particles, typewriter, gradient text, aurora background
- Marquee social proof
- Bento grid for industries
- Sticky scroll "how it works"
- Stats with count-up
- Testimonials carousel
- Pricing comparison
- FAQ accordion
- Final CTA with mouse-follow spotlight

### Phase 4: Page Templates (industries, bots, pricing)
- Apply dark theme to all existing page templates
- Update breadcrumbs, sticky CTA, contact form
- Ensure all 65 pages render correctly

### Phase 5: Polish & Performance
- Verify `prefers-reduced-motion` disables animations
- Test all interactive elements
- Verify build succeeds with zero errors
- Run Playwright tests
