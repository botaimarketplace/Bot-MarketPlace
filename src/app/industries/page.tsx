import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { INDUSTRIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "AI Automation by Industry",
  description: "Find AI automation solutions tailored to your industry. E-commerce, finance, healthcare, education, and more.",
};

export default function IndustriesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Industries" }]} />
      <Section>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">
            AI Automation by Industry
          </h1>
          <p className="mt-4 text-lg text-text-secondary max-w-3xl mx-auto">
            Every industry faces unique challenges. Our AI bots are built to solve them.
            Browse by industry to find the perfect automation solution for your business.
          </p>
        </div>
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind) => (
              <IndustryCard
                key={ind.slug}
                slug={ind.slug}
                name={ind.name}
                description={`AI-powered automation solutions for ${ind.name.toLowerCase()} businesses.`}
                botCount={3}
              />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
