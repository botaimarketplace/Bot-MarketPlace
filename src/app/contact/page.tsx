import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactForm } from "@/components/ui/ContactForm";
import { CALENDLY_URL, EMAIL, PHONE_NUMBER } from "@/lib/constants";
import { Calendar, Mail, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | AI Automation Bots",
  description: "Get in touch with our team. Book a free consultation or send us a message.",
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <Section>
        <Container>
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">Let's Automate Your Business</h1>
              <p className="mt-4 text-lg text-text-secondary">Tell us about your needs and we'll find the perfect automation solution.</p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-accent-primary/10 p-3"><Calendar className="h-5 w-5 text-accent-primary" /></div>
                  <div>
                    <h3 className="font-semibold text-text-primary">Book a Call</h3>
                    <p className="text-sm text-text-secondary mt-1">Schedule a free consultation with our AI experts.</p>
                    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="text-sm text-accent-primary font-medium hover:underline mt-1 inline-block">Choose a time →</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-accent-primary/10 p-3"><Mail className="h-5 w-5 text-accent-primary" /></div>
                  <div>
                    <h3 className="font-semibold text-text-primary">Email Us</h3>
                    <p className="text-sm text-text-secondary mt-1">We reply within 24 hours.</p>
                    <a href={`mailto:${EMAIL}`} className="text-sm text-accent-primary font-medium hover:underline mt-1 inline-block">{EMAIL}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-accent-primary/10 p-3"><Phone className="h-5 w-5 text-accent-primary" /></div>
                  <div>
                    <h3 className="font-semibold text-text-primary">Call Us</h3>
                    <p className="text-sm text-text-secondary mt-1">Mon-Fri, 9AM-6PM EST.</p>
                    <a href={`tel:${PHONE_NUMBER}`} className="text-sm text-accent-primary font-medium hover:underline mt-1 inline-block">{PHONE_NUMBER}</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border-dim bg-bg-elevated p-8 shadow-sm">
              <h2 className="text-xl font-bold font-display text-text-primary mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
