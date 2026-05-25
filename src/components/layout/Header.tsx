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
          ? "mt-2 mx-4 lg:mx-auto lg:max-w-5xl rounded-2xl bg-gradient-to-br from-bg-elevated to-bg-base border border-border-dim shadow-lg shadow-accent-primary/5"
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
              <div className="absolute top-full left-0 mt-2 w-64 bg-gradient-to-br from-bg-elevated to-bg-base border border-border-dim rounded-xl p-2 shadow-xl">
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
        <div className="lg:hidden bg-gradient-to-b from-bg-elevated to-bg-base border-t border-border-dim">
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
