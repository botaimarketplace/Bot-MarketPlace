import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

const useCaseContent: Record<string, { title: string; content: string }> = {
  "dynamic-pricing-ecommerce": { title: "Dynamic Pricing for E-Commerce", content: "Learn how e-commerce retailers use AI bots to monitor competitor pricing and automatically adjust their prices for maximum profitability." },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const uc = useCaseContent[slug];
  if (!uc) return {};
  return { title: uc.title, description: `AI automation use case: ${uc.title}` };
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const uc = useCaseContent[slug];
  if (!uc) notFound();

  return (
    <>
      <Breadcrumbs items={[{ label: "Use Cases", href: "/use-cases" }, { label: uc.title }]} />
      <Section>
        <Container className="max-w-3xl">
          <Link href="/use-cases" className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-accent-primary mb-8">
            <ArrowLeft className="h-4 w-4" /> Back to Use Cases
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold font-display text-text-primary">{uc.title}</h1>
          <div className="mt-8 prose-bot"><p>{uc.content}</p></div>
        </Container>
      </Section>
    </>
  );
}
