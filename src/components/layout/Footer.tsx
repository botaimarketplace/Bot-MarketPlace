"use client";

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
