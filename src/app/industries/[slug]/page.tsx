import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { BotCard } from "@/components/ui/BotCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FAQSchema } from "@/components/schema/FAQSchema";
import { INDUSTRIES, FEATURED_BOTS, CALENDLY_URL } from "@/lib/constants";

const industryContent: Record<string, {
  description: string;
  problems: string[];
  opportunities: string[];
  faqs: { question: string; answer: string }[];
}> = {
  "ecommerce-automation": {
    description: "Transform your e-commerce operations with AI-powered automation. From product scraping to inventory prediction, our bots handle the heavy lifting so you can focus on growth.",
    problems: [
      "Manual product data entry across multiple platforms",
      "Inventory stockouts and overstock issues",
      "Fraudulent transactions slipping through",
      "Slow customer service response times",
    ],
    opportunities: [
      "Automate competitor price monitoring in real-time",
      "Predict demand with 95%+ accuracy using ML",
      "Process refunds and returns automatically",
      "Personalize product recommendations at scale",
    ],
    faqs: [
      { question: "How quickly can I deploy an e-commerce automation bot?", answer: "Most bots can be deployed within 24-48 hours. Our team handles integration with your existing platforms including Shopify, WooCommerce, and Magento." },
      { question: "Will automation replace my customer service team?", answer: "No. Automation handles repetitive queries and tasks, freeing your team to focus on complex customer needs that require human empathy and judgment." },
    ],
  },
  "finance-automation": {
    description: "Automate financial workflows with AI-powered bots for trading, fraud detection, compliance monitoring, and reporting.",
    problems: [
      "Manual transaction monitoring is error-prone",
      "Regulatory compliance consumes massive resources",
      "Delayed fraud detection leads to losses",
      "Report generation takes hours of manual work",
    ],
    opportunities: [
      "Real-time transaction screening and flagging",
      "Automated regulatory report generation",
      "AI-powered risk assessment and scoring",
      "Algorithmic trading with ML models",
    ],
    faqs: [
      { question: "Are your bots compliant with financial regulations?", answer: "Yes. All our financial bots are built with compliance-first architecture, supporting SOC 2, GDPR, and regional financial regulations." },
      { question: "Can I customize trading bot strategies?", answer: "Absolutely. Our AI trading bots come with customizable parameters and can be trained on your historical data for optimal performance." },
    ],
  },
  "healthcare-automation": {
    description: "Transform healthcare delivery with AI bots for patient triage, appointment scheduling, medical records management, and more.",
    problems: [
      "Patient intake processes are slow and manual",
      "Appointment no-shows cost revenue",
      "Medical records management is labor-intensive",
      "Triage bottlenecks delay care",
    ],
    opportunities: [
      "AI-powered patient intake and symptom assessment",
      "Automated appointment reminders and scheduling",
      "HIPAA-compliant medical transcription",
      "Intelligent patient follow-up workflows",
    ],
    faqs: [
      { question: "Are healthcare bots HIPAA compliant?", answer: "Yes. All healthcare automation solutions are built with HIPAA compliance as a core requirement, including encrypted data handling and access controls." },
      { question: "How accurate is the medical triage bot?", answer: "Our medical triage bot achieves 94% accuracy in symptom assessment and follows established clinical guidelines." },
    ],
  },
};

function getIndustryData(slug: string) {
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) return null;
  const content = industryContent[slug] || {
    description: `AI-powered automation solutions for ${industry.name.toLowerCase()} businesses.`,
    problems: ["Manual processes slowing down operations", "High operational costs", "Data silos across systems", "Compliance and security risks"],
    opportunities: ["End-to-end workflow automation", "Real-time data processing and analytics", "Scalable infrastructure", "Cost reduction of 40%+"],
    faqs: [
      { question: `What AI automation solutions are available for ${industry.name.toLowerCase()}?`, answer: `We offer a range of pre-built and customizable AI bots for ${industry.name.toLowerCase()}, including process automation, data analysis, and customer-facing solutions.` },
      { question: "How long does implementation take?", answer: "Most bots can be deployed within 48 hours. Enterprise implementations with custom integrations typically take 1-2 weeks." },
    ],
  };
  return { ...industry, ...content };
}

export function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getIndustryData(slug);
  if (!data) return {};
  return {
    title: `${data.name} Automation | AI Bots for ${data.name}`,
    description: `Automate your ${data.name.toLowerCase()} business with AI bots. ${data.description.slice(0, 120)}`,
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getIndustryData(slug);
  if (!data) notFound();

  const industryBots = FEATURED_BOTS.filter((b) => b.industry === slug);

  return (
    <>
      <Breadcrumbs items={[{ label: "Industries", href: "/industries" }, { label: `${data.name} Automation` }]} />
      <FAQSchema questions={data.faqs} />

      <Section className="pt-8">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">
            {data.name} Automation
          </h1>
          <p className="mt-4 text-lg text-text-secondary max-w-3xl">
            {data.description}
          </p>
          <div className="mt-8">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="lg">Automate Your {data.name} Business</Button>
            </a>
          </div>
        </div>
      </Section>

      <Section className="bg-bg-surface">
        <Container>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold font-display text-text-primary mb-6">Business Problems We Solve</h2>
              <ul className="space-y-4">
                {data.problems.map((problem, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-danger/10 flex items-center justify-center text-danger text-sm font-bold">!</span>
                    <span className="text-text-primary">{problem}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold font-display text-text-primary mb-6">AI Automation Opportunities</h2>
              <ul className="space-y-4">
                {data.opportunities.map((opp, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="flex-shrink-0 h-6 w-6 text-success" />
                    <span className="text-text-primary">{opp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <h2 className="text-3xl font-bold font-display text-text-primary mb-8 text-center">AI Bots for {data.name}</h2>
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industryBots.map((bot) => (
              <BotCard key={bot.slug} {...bot} />
            ))}
          </div>
          {industryBots.length === 0 && (
            <p className="text-center text-text-secondary">Bots for this industry coming soon. Contact us for custom solutions.</p>
          )}
        </Container>
      </Section>

      <Section dark className="text-center">
        <h2 className="text-3xl font-bold text-white">
          Ready to Transform Your {data.name} Business?
        </h2>
        <p className="mt-4 text-lg text-neutral-300 max-w-2xl mx-auto">
          Get a customized automation plan for your industry.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="lg" className="bg-accent-primary text-white hover:bg-accent-primary/90">
              Book a Free Consultation
            </Button>
          </a>
          <Link href={`/services/bots?industry=${slug}`}>
            <Button variant="outline" size="lg" className="border-border-dim text-text-primary hover:bg-white/5">
              View All Bots <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
