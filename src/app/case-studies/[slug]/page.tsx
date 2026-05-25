import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

const csContent: Record<string, { title: string; content: string }> = {
  "ecommerce-40p-cost-reduction": { title: "How a Mid-Size Retailer Cut Operations Costs by 40%", content: "A mid-size e-commerce retailer deployed our Product Scraping Bot and Inventory Prediction Bot, resulting in a 40% reduction in operational costs within the first quarter." },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = csContent[slug];
  if (!cs) return {};
  return { title: cs.title, description: `Case study: ${cs.title}` };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = csContent[slug];
  if (!cs) notFound();

  return (
    <>
      <Breadcrumbs items={[{ label: "Case Studies", href: "/case-studies" }, { label: cs.title }]} />
      <Section>
        <Container className="max-w-3xl">
          <Link href="/case-studies" className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-accent-primary mb-8">
            <ArrowLeft className="h-4 w-4" /> Back to Case Studies
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold font-display text-text-primary">{cs.title}</h1>
          <div className="mt-8 prose-bot"><p>{cs.content}</p></div>
        </Container>
      </Section>
    </>
  );
}
