import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BotCard } from "@/components/ui/BotCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FEATURED_BOTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "AI Bots & Automation Solutions | Browse Our Marketplace",
  description: "Browse our marketplace of 50+ pre-built AI automation bots. Product scraping, fraud detection, inventory prediction, and more.",
};

export default function BotsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "Bots" }]} />
      <Section>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">
            AI Bots & Automation Solutions
          </h1>
          <p className="mt-4 text-lg text-text-secondary max-w-3xl mx-auto">
            Deploy production-ready AI bots in days. Each solution is built for scale, security, and seamless integration with your existing stack.
          </p>
        </div>
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_BOTS.map((bot) => (
              <BotCard key={bot.slug} {...bot} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
