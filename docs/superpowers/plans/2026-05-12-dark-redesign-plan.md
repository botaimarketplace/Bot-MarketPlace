# Dark Premium Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use subagent-driven-development (recommended) or executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform all 65 pages of the AI Automation Marketplace from a light blue theme to a dark premium design with glassmorphism, animations, and cutting-edge visual effects.

**Architecture:** 5 sequential phases — (1) Foundation: globals.css + layout + effect components, (2) Core components: Button, Card, Section, Header, Footer, (3) Homepage rewrite, (4) Page template updates, (5) Polish & build verification. Each phase depends on the previous.

**Tech Stack:** Next.js 16.2.6, TypeScript, Tailwind CSS v4, React 19, App Router, Lucide React, GSAP (added), tsParticles (added)

---

## Phase 1: Foundation

### Task 1.1: Rewrite globals.css — Dark Theme + Keyframes + Utilities

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Write the complete dark theme globals.css**

```css
@import "tailwindcss";

@theme inline {
  --color-bg-base: #080B14;
  --color-bg-surface: #0F1623;
  --color-bg-elevated: #141B2D;
  --color-accent-primary: #7C3AED;
  --color-accent-secondary: #06B6D4;
  --color-accent-glow: #A855F7;
  --color-text-primary: #F1F5F9;
  --color-text-secondary: #94A3B8;
  --color-border-dim: #1E293B;
  --color-danger: #EF4444;
  --color-success: #10B981;
  --font-display: "Outfit", sans-serif;
  --font-sans: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --animate-aurora: aurora 8s ease infinite;
  --animate-spin-slow: spin 20s linear infinite;
  --animate-float: float 6s ease-in-out infinite;
  --animate-shimmer: shimmer 3s linear infinite;
}

@keyframes aurora {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
  25% { transform: translate(30px, -20px) scale(1.1); opacity: 0.4; }
  50% { transform: translate(-20px, 10px) scale(0.9); opacity: 0.2; }
  75% { transform: translate(10px, 30px) scale(1.05); opacity: 0.35; }
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

body {
  background: #080B14;
  color: #F1F5F9;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.bg-aurora {
  position: relative;
  overflow: hidden;
}
.bg-aurora::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 60% at 10% 20%, rgba(124, 58, 237, 0.15), transparent),
    radial-gradient(ellipse 60% 80% at 80% 40%, rgba(6, 182, 212, 0.1), transparent),
    radial-gradient(ellipse 70% 50% at 50% 80%, rgba(168, 85, 247, 0.08), transparent);
  animation: aurora 8s ease infinite;
  pointer-events: none;
  z-index: 0;
}

.glass {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.text-gradient {
  background: linear-gradient(135deg, #F1F5F9, #A855F7, #06B6D4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.btn-glow {
  box-shadow: 0 0 24px rgba(124, 58, 237, 0.3), 0 0 48px rgba(124, 58, 237, 0.1);
}

.noise-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 256px 256px;
}

.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  z-index: 9998;
  background: linear-gradient(90deg, #7C3AED, #06B6D4);
  transform-origin: left;
  transform: scaleX(0);
}

.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .reveal { opacity: 1; transform: none; transition: none; }
  .noise-overlay { display: none; }
  .scroll-progress { display: none; }
}
```

- [ ] **Verify CSS compiles** — `npm run build` should not error on CSS

### Task 1.2: Install New Dependencies

**Files:**
- Modify: `package.json`

- [ ] **Install GSAP and tsParticles**

```powershell
cd "$env:USERPROFILE\Documents\ai-automation-site\automation-ai"
npm install gsap @tsparticles/react @tsparticles/slim
```

### Task 1.3: Create ScrollReveal Component

**Files:**
- Create: `src/components/effects/ScrollReveal.tsx`

```tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollReveal({ children, className = "", delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
```

### Task 1.4: Create AuroraBackground Component

**Files:**
- Create: `src/components/effects/AuroraBackground.tsx`

```tsx
import { type ReactNode } from "react";

export function AuroraBackground({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-aurora ${className}`}>
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
```

### Task 1.5: Create ScrollProgressBar Component

**Files:**
- Create: `src/components/effects/ScrollProgressBar.tsx`

```tsx
"use client";

import { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const [width, setWidth] = useState("0%");

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setWidth(`${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, height: 2,
      zIndex: 9998, background: "linear-gradient(90deg, #7C3AED, #06B6D4)",
      transformOrigin: "left", transform: `scaleX(${parseFloat(width) / 100})`,
      transition: "transform 0.1s linear",
    }} />
  );
}
```

### Task 1.6: Create TypewriterText Component

**Files:**
- Create: `src/components/effects/TypewriterText.tsx`

```tsx
"use client";

import { useState, useEffect } from "react";

interface TypewriterTextProps {
  phrases: string[];
  className?: string;
}

export function TypewriterText({ phrases, className = "" }: TypewriterTextProps) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex < currentPhrase.length) {
      timeout = setTimeout(() => {
        setText(currentPhrase.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 40);
    } else if (!deleting && charIndex === currentPhrase.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setText(currentPhrase.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 20);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setPhraseIndex((phraseIndex + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, phraseIndex, phrases]);

  return (
    <span className={className}>
      {text}
      <span style={{ animation: "pulse 1s step-end infinite", opacity: 1 }}>|</span>
    </span>
  );
}
```

### Task 1.7: Create Marquee Component

**Files:**
- Create: `src/components/effects/Marquee.tsx`

```tsx
interface MarqueeProps {
  items: string[];
  direction?: "left" | "right";
  className?: string;
}

export function Marquee({ items, direction = "left", className = "" }: MarqueeProps) {
  return (
    <div className={`overflow-hidden ${className}`}
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
      }}>
      <div
        className="flex gap-8"
        style={{
          width: "fit-content",
          animation: `marquee-${direction} 30s linear infinite`,
          animationPlayState: "running",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.animationPlayState = "paused")}
        onMouseLeave={(e) => (e.currentTarget.style.animationPlayState = "running")}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-text-secondary text-sm font-medium whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
```

Add marquee keyframes to globals.css:
```css
@keyframes marquee-left {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes marquee-right {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}
```

### Task 1.8: Create CountUp Component

**Files:**
- Create: `src/components/effects/CountUp.tsx`

```tsx
"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function CountUp({ end, suffix = "", duration = 2000, className = "" }: CountUpProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || started.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref} className={className}>{count}{suffix}</span>;
}
```

### Task 1.9: Create TiltCard Component

**Files:**
- Create: `src/components/effects/TiltCard.tsx`

```tsx
"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className = "" }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    el.style.transition = "transform 0.3s ease-out";
    setTimeout(() => { if (el) el.style.transition = ""; }, 300);
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: "preserve-3d", willChange: "transform" }}
    >
      {children}
    </div>
  );
}
```

### Task 1.10: Create ButtonRipple Utility

Add to Button component's click handler — CSS-only approach:

In `src/app/globals.css`:
```css
.btn-ripple {
  position: relative;
  overflow: hidden;
}
.btn-ripple::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(255,255,255,0.15);
  border-radius: inherit;
  transform: scale(0);
  opacity: 0;
  transition: none;
}
.btn-ripple:active::after {
  animation: ripple 0.4s ease-out;
}
@keyframes ripple {
  from { transform: scale(0); opacity: 0.5; }
  to { transform: scale(2); opacity: 0; }
}
```

### Task 1.11: Update Root Layout

**Files:**
- Modify: `src/app/layout.tsx`

Add new imports and components:
```tsx
import { ScrollProgressBar } from "@/components/effects/ScrollProgressBar";
// Add after <OrganizationSchema />
<ScrollProgressBar />
<div className="noise-overlay" />
```

---

## Phase 2: Core Components

### Task 2.1: Enhanced Button Component

**Files:**
- Modify: `src/components/ui/Button.tsx`

Replace with dark-theme version:
```tsx
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "glow";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-accent-primary text-white hover:bg-accent-glow btn-glow btn-ripple",
  secondary: "bg-bg-surface text-text-primary hover:bg-bg-elevated border border-border-dim",
  outline: "border border-border-dim text-text-primary hover:bg-white/5 btn-ripple",
  ghost: "text-text-secondary hover:text-text-primary hover:bg-white/5",
  glow: "bg-accent-primary text-white hover:bg-accent-glow btn-glow btn-ripple",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97]",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
```

### Task 2.2: Enhanced Card Component

**Files:**
- Modify: `src/components/ui/Card.tsx`

```tsx
import { cn } from "@/lib/utils";

interface CardProps {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
  glass?: boolean;
}

export function Card({ className, children, hover = true, glass = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6 transition-all duration-200",
        glass && "glass",
        !glass && "bg-bg-surface border border-border-dim",
        hover && "hover:border-accent-primary/30 hover:shadow-[0_0_24px_rgba(124,58,237,0.06)] hover:-translate-y-0.5",
        className
      )}
    >
      {children}
    </div>
  );
}
```

### Task 2.3: Enhanced Section Component

**Files:**
- Modify: `src/components/ui/Section.tsx`

```tsx
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  className?: string;
  dark?: boolean;
  aurora?: boolean;
  children: React.ReactNode;
}

export function Section({ id, className, dark, aurora, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-32 relative",
        dark && "bg-bg-surface",
        aurora && "bg-aurora",
        !dark && !aurora && "bg-bg-base",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-[1]">
        {children}
      </div>
    </section>
  );
}
```

### Task 2.4: Enhanced Header Component

**Files:**
- Modify: `src/components/layout/Header.tsx`

Complete rewrite with glassmorphic floating nav:

```tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { INDUSTRIES, SITE_NAME, CALENDLY_URL } from "@/lib/constants";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass mt-2 mx-4 lg:mx-auto lg:max-w-5xl rounded-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-text-primary">
          <span className="text-accent-secondary">Automation</span>
          <span className="text-accent-primary">AI</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          <div
            className="relative"
            onMouseEnter={() => setIndustriesOpen(true)}
            onMouseLeave={() => setIndustriesOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              Industries <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {industriesOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 glass rounded-xl p-2 shadow-xl">
                {INDUSTRIES.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="block rounded-lg px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
                  >
                    {ind.name} Automation
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/services/bots" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-all hover:underline underline-offset-4 decoration-accent-primary/50">Bots</Link>
          <Link href="/use-cases" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-all hover:underline underline-offset-4 decoration-accent-primary/50">Use Cases</Link>
          <Link href="/pricing" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-all hover:underline underline-offset-4 decoration-accent-primary/50">Pricing</Link>
          <Link href="/blog" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-all hover:underline underline-offset-4 decoration-accent-primary/50">Blog</Link>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="glow" size="sm">Book a Demo</Button>
          </a>
        </nav>

        <button className="lg:hidden p-2 text-text-secondary hover:text-text-primary" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden glass border-t border-border-dim">
          <div className="px-4 py-4 space-y-3">
            <Link href="/industries" className="block text-sm text-text-secondary py-2" onClick={() => setIsOpen(false)}>Industries</Link>
            <Link href="/services/bots" className="block text-sm text-text-secondary py-2" onClick={() => setIsOpen(false)}>Bots</Link>
            <Link href="/use-cases" className="block text-sm text-text-secondary py-2" onClick={() => setIsOpen(false)}>Use Cases</Link>
            <Link href="/pricing" className="block text-sm text-text-secondary py-2" onClick={() => setIsOpen(false)}>Pricing</Link>
            <Link href="/blog" className="block text-sm text-text-secondary py-2" onClick={() => setIsOpen(false)}>Blog</Link>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <Button variant="glow" size="sm" className="w-full mt-2">Book a Demo</Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
```

### Task 2.5: Enhanced Footer Component

**Files:**
- Modify: `src/components/layout/Footer.tsx`

Replace with dark theme:
```tsx
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE_NAME, INDUSTRIES, EMAIL, PHONE_NUMBER } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-bg-base border-t border-border-dim relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent opacity-50" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-text-primary font-bold text-lg mb-4">
              <span className="text-accent-secondary">Automation</span>
              <span className="text-accent-primary">AI</span>
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Enterprise-grade AI automation bots for every industry.
            </p>
          </div>
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Industries</h4>
            <ul className="space-y-2 text-sm">
              {INDUSTRIES.slice(0, 6).map((ind) => (
                <li key={ind.slug}>
                  <Link href={`/industries/${ind.slug}`} className="text-text-secondary hover:text-text-primary transition-colors">
                    {ind.name} Automation
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/bots" className="text-text-secondary hover:text-text-primary transition-colors">All Bots</Link></li>
              <li><Link href="/pricing" className="text-text-secondary hover:text-text-primary transition-colors">Pricing</Link></li>
              <li><Link href="/case-studies" className="text-text-secondary hover:text-text-primary transition-colors">Case Studies</Link></li>
              <li><Link href="/blog" className="text-text-secondary hover:text-text-primary transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-text-secondary hover:text-text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><a href={`mailto:${EMAIL}`} className="text-text-secondary hover:text-text-primary transition-colors">{EMAIL}</a></li>
              <li><a href={`tel:${PHONE_NUMBER}`} className="text-text-secondary hover:text-text-primary transition-colors">{PHONE_NUMBER}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border-dim text-xs text-center flex items-center justify-between">
          <p className="text-text-secondary">&copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1 text-text-secondary hover:text-accent-secondary transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" /> Top
          </button>
        </div>
      </div>
    </footer>
  );
}
```

---

## Phase 3: Homepage Rewrite

### Task 3.1: Update Homepage Page

**Files:**
- Modify: `src/app/page.tsx`

Full rewrite — hero with particles aurora background, typewriter, CTAs, bento industry grid, stats, journey, CTA:

Note: Because this page is large, the key changes are:
- Wrap hero in `AuroraBackground`
- Replace stats section with CountUp cards
- Replace flat industry grid with bento grid using TiltCard
- Add Marquee section for social proof
- Add typewriter subtitle
- Use gradient text for headline
- Glassmorphism throughout
- Section component with `dark` or `aurora` props

---

## Phase 4: Page Template Updates

### Task 4.1: Update Industry Pages

**Files:**
- Modify: `src/app/industries/[slug]/page.tsx`

- Dark backgrounds
- Use AuroraBackground for hero
- Update problems/opportunities with glassmorphism cards
- Use TiltCard on bot cards
- Update dark CTA section

### Task 4.2: Update Bot Detail Pages

**Files:**
- Modify: `src/app/services/bots/[slug]/page.tsx`

- Dark theme sections
- Glassmorphism for features and steps
- Update pricing display
- Update integrations display
- Gradient headings

### Task 4.3: Update Pricing Page

**Files:**
- Modify: `src/app/pricing/page.tsx`

- Glassmorphism pricing cards
- "Most Popular" with glow + elevated
- Gradient borders on highlighted plan

### Task 4.4: Update Remaining Pages

**Files:**
- Modify: `src/app/contact/page.tsx`, `src/app/blog/page.tsx`, `src/app/[...slug]/page.tsx`, `not-found.tsx`, etc.

- Apply dark theme across all pages
- Update Breadcrumbs with dark styling

---

## Phase 5: Build & Verify

### Task 5.1: Build

```powershell
cd "$env:USERPROFILE\Documents\ai-automation-site\automation-ai"
npm run build
```

Fix any TS errors or build warnings.

### Task 5.2: Verify Pages

```powershell
cd "$env:USERPROFILE\Documents\ai-automation-site\automation-ai"
node test_pages.py
```

### Task 5.3: Final Polish

- Verify prefers-reduced-motion disables all animations
- Verify keyboard navigation works
- Verify all interactive elements have focus-visible rings
