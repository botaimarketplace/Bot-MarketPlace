import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const useCases = [
  { slug: "dynamic-pricing-ecommerce", title: "Dynamic Pricing for E-Commerce", description: "Automate competitor price tracking and dynamic pricing adjustments in real-time." },
  { slug: "automated-customer-support", title: "Automated Customer Support Triage", description: "AI-powered ticket routing, response generation, and escalation management." },
  { slug: "fraud-prevention-fintech", title: "Fraud Prevention for Fintech", description: "Real-time transaction monitoring with ML-based anomaly detection." },
];

export const metadata: Metadata = {
  title: "AI Automation Use Cases | Real-World Applications",
  description: "Explore real-world AI automation use cases across industries. See how businesses are cutting costs and scaling operations.",
};

export default function UseCasesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Use Cases" }]} />
      <Section>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">AI Automation Use Cases</h1>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">Real-world applications of AI automation across industries.</p>
        </div>
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((uc) => (
              <Link key={uc.slug} href={`/use-cases/${uc.slug}`}>
                <Card className="h-full group">
                  <h2 className="text-lg font-bold font-display text-text-primary group-hover:text-accent-primary transition-colors">{uc.title}</h2>
                  <p className="mt-2 text-sm text-text-secondary">{uc.description}</p>
                  <div className="mt-4 flex items-center gap-1 text-sm text-accent-primary font-medium">
                    Read more <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
