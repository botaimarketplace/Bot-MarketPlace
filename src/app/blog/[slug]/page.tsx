import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

const blogContent: Record<string, { title: string; content: string; category: string; date: string }> = {
  "ai-automation-roi-by-industry": {
    title: "AI Automation ROI by Industry: 2025 Data",
    category: "ROI Case Studies",
    date: "2025-12-15",
    content: "Enterprises across every industry are seeing transformative ROI from AI automation. This post breaks down the data from 500+ deployments...",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogContent[slug];
  if (!post) return {};
  return { title: post.title, description: `Read about ${post.title}` };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogContent[slug];
  if (!post) notFound();

  return (
    <>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
      <Section>
        <Container className="max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-accent-primary mb-8">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <span className="text-xs font-semibold text-accent-primary uppercase tracking-wider">{post.category}</span>
          <h1 className="mt-2 text-3xl md:text-4xl font-bold font-display text-text-primary">{post.title}</h1>
          <p className="mt-4 text-sm text-text-secondary/60">{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
          <div className="mt-8 prose-bot">
            <p>{post.content}</p>
          </div>
        </Container>
      </Section>
    </>
  );
}
