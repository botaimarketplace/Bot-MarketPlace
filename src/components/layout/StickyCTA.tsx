"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { CALENDLY_URL } from "@/lib/constants";

export function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-border-dim py-3 px-4 shadow-lg">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-text-primary hidden sm:block">
          Ready to automate your business?
        </p>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="flex-1 sm:flex-initial">
            <Button variant="primary" size="sm" className="w-full sm:w-auto">
              Talk to an AI Consultant
            </Button>
          </a>
          <a href="/contact" className="flex-1 sm:flex-initial">
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              Contact Us
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
