import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  { slug: "ecommerce-40p-cost-reduction", title: "How a Mid-Size Retailer Cut Operations Costs by 40%", industry: "E-Commerce", result: "40% cost reduction" },
  { slug: "fintech-fraud-98p-detection", title: "Fintech Startup Achieves 98% Fraud Detection Rate", industry: "Finance", result: "98% detection rate" },
];

export const metadata: Metadata = {
  title: "Case Studies | AI Automation Results",
  description: "See how businesses achieve measurable results with AI automation bots. Real case studies with real ROI data.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Case Studies" }]} />
      <Section>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">Case Studies</h1>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">Real results from real businesses using AI automation.</p>
        </div>
        <Container>
          <div className="grid md:grid-cols-2 gap-6">
            {caseStudies.map((cs) => (
              <Link key={cs.slug} href={`/case-studies/${cs.slug}`}>
                <Card className="h-full group">
                  <span className="text-xs font-semibold text-accent-primary uppercase tracking-wider">{cs.industry}</span>
                  <h2 className="mt-2 text-xl font-bold font-display text-text-primary group-hover:text-accent-primary transition-colors">{cs.title}</h2>
                  <p className="mt-2 text-sm text-success font-semibold">{cs.result}</p>
                  <div className="mt-4 flex items-center gap-1 text-sm text-accent-primary font-medium">
                    Read case study <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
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
