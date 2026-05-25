import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

const blogPosts = [
  { slug: "ai-automation-roi-by-industry", title: "AI Automation ROI by Industry: 2025 Data", category: "ROI Case Studies", excerpt: "See how different industries achieve ROI with AI automation. Real data from 500+ deployments.", date: "2025-12-15" },
  { slug: "how-product-scraping-bots-work", title: "How Product Scraping Bots Work: Technical Deep Dive", category: "AI Bots Explained", excerpt: "Understand the architecture behind modern product scraping bots and how they handle millions of SKUs.", date: "2025-12-01" },
  { slug: "hipaa-compliant-ai-healthcare", title: "HIPAA-Compliant AI: A Guide for Healthcare", category: "Compliance & Security", excerpt: "Everything you need to know about deploying HIPAA-compliant AI automation in healthcare.", date: "2025-11-20" },
  { slug: "ai-vs-human-workflows-2025", title: "AI vs Human Workflows: Where Automation Wins", category: "AI vs Human Workflows", excerpt: "A data-driven comparison of AI vs human performance across common business workflows.", date: "2025-11-10" },
  { slug: "ecommerce-automation-guide", title: "The Complete Guide to E-Commerce Automation", category: "Automation by Industry", excerpt: "From inventory to customer service - automate every aspect of your e-commerce operations.", date: "2025-11-01" },
];

export const metadata: Metadata = {
  title: "AI Automation Blog | Insights & Guides",
  description: "Expert insights on AI automation, bots, industry trends, ROI case studies, and compliance best practices.",
};

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Blog" }]} />
      <Section>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">AI Automation Blog</h1>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">Expert insights, guides, and case studies on AI automation.</p>
        </div>
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="h-full">
                  <span className="text-xs font-semibold text-accent-primary uppercase tracking-wider">{post.category}</span>
                  <h2 className="mt-2 text-lg font-bold font-display text-text-primary group-hover:text-accent-primary transition-colors">{post.title}</h2>
                  <p className="mt-2 text-sm text-text-secondary line-clamp-2">{post.excerpt}</p>
                  <p className="mt-4 text-xs text-text-secondary/60">{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
