import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { BotCard } from "@/components/ui/BotCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { getAllProgrammaticPages, type ProgrammaticPage } from "@/lib/programmatic-seo";
import { FEATURED_BOTS, CALENDLY_URL } from "@/lib/constants";

const pages = getAllProgrammaticPages();

export function generateStaticParams() {
  return pages.map((page) => ({
    slug: [page.path],
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = slug.join("-");
  const page = pages.find((p) => p.path === path);
  if (!page) return {};
  return { title: page.title, description: page.description };
}

export default async function CatchAllPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const path = slug.join("-");
  const page: ProgrammaticPage | undefined = pages.find((p) => p.path === path);
  if (!page) notFound();

  const relatedBots = page.industry !== "custom"
    ? FEATURED_BOTS.filter((b) => b.industry.startsWith(page.industry))
    : FEATURED_BOTS;

  return (
    <>
      <Breadcrumbs items={[{ label: page.h1 }]} />
      <Section className="pt-8">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">{page.h1}</h1>
          <p className="mt-6 text-lg text-text-secondary leading-relaxed max-w-3xl">{page.content}</p>
          <div className="mt-8">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="lg">Find Your Solution</Button>
            </a>
          </div>
        </div>
      </Section>

      <Section className="bg-bg-surface">
        <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">Recommended Bots</h2>
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedBots.map((bot) => (
              <BotCard key={bot.slug} {...bot} />
            ))}
          </div>
        </Container>
      </Section>

      <Section dark className="text-center">
        <h2 className="text-3xl font-bold text-white">Ready to Get Started?</h2>
        <p className="mt-4 text-lg text-neutral-300 max-w-2xl mx-auto">Talk to our team and find the perfect automation solution.</p>
        <div className="mt-8">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="glow" size="lg">
              Book a Free Consultation
            </Button>
          </a>
        </div>
      </Section>
    </>
  );
}
