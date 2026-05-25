"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl glass p-8 text-center border-success/20">
        <h3 className="text-lg font-bold text-success">Thank You!</h3>
        <p className="mt-2 text-success/80">We'll get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-bg-base">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-1">Full Name</label>
          <input id="name" type="text" required className="w-full rounded-lg border border-border-dim px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-accent-primary" placeholder="John Smith" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1">Email</label>
          <input id="email" type="email" required className="w-full rounded-lg border border-border-dim px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-accent-primary" placeholder="john@company.com" />
        </div>
      </div>
      <div>
        <label htmlFor="company" className="block text-sm font-medium text-text-primary mb-1">Company</label>
        <input id="company" type="text" className="w-full rounded-lg border border-border-dim px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-accent-primary" placeholder="Your Company Inc." />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-1">Message</label>
        <textarea id="message" rows={4} required className="w-full rounded-lg border border-border-dim px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-accent-primary" placeholder="Tell us about your automation needs..." />
      </div>
      <Button variant="primary" size="lg" className="w-full">
        <Send className="h-4 w-4 mr-2" /> Send Message
      </Button>
    </form>
  );
}
