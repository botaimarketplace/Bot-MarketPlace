import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle, ArrowRight, Shield } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductSchema } from "@/components/schema/ProductSchema";
import { SoftwareApplicationSchema } from "@/components/schema/SoftwareApplicationSchema";
import { FAQSchema } from "@/components/schema/FAQSchema";
import { FEATURED_BOTS, CALENDLY_URL, SITE_URL } from "@/lib/constants";

const botContent: Record<string, {
  subtitle: string;
  description: string;
  problems: string[];
  howItWorks: { step: string; description: string }[];
  features: { title: string; description: string }[];
  useCases: { industry: string; useCase: string }[];
  integrations: string[];
  compliance: string[];
  pricing: string;
  faqs: { question: string; answer: string }[];
}> = {
  "product-scraping-bot": {
    subtitle: "Automated Price & Data Extraction for E-Commerce & Retail",
    description: "Our Product Scraping Bot continuously monitors competitor pricing, product details, reviews, and stock levels across multiple e-commerce platforms. It delivers structured, actionable data directly to your analytics pipeline — no coding required.",
    problems: [
      "Manually tracking competitor prices across dozens of sites",
      "Missing profitable pricing opportunities due to lag time",
      "Inconsistent product data causing catalog errors",
      "Hours wasted on copy-paste data extraction",
    ],
    howItWorks: [
      { step: "Configure Targets", description: "Specify competitor URLs, product categories, or SKUs to monitor. Set scraping frequency from real-time to daily." },
      { step: "Data Extraction", description: "The bot extracts pricing, descriptions, images, reviews, stock status, and more using intelligent parsing." },
      { step: "Data Processing", description: "Extracted data is cleaned, normalized, and enriched with AI-powered deduplication." },
      { step: "Deliver Insights", description: "Receive structured data via API, webhook, CSV, or dashboard integration with your BI tools." },
    ],
    features: [
      { title: "Real-Time Monitoring", description: "Track competitor changes as they happen with sub-minute refresh rates." },
      { title: "AI-Powered Parsing", description: "Intelligent data extraction that adapts to site structure changes automatically." },
      { title: "Multi-Platform Support", description: "Works with Shopify, Amazon, WooCommerce, Magento, and custom sites." },
      { title: "Structured Output", description: "JSON, CSV, or direct database integration. Compatible with all major BI tools." },
      { title: "Scalable Architecture", description: "Handle millions of SKUs across thousands of competitor URLs." },
      { title: "Proxy Rotation", description: "Built-in residential proxy network to avoid rate limiting and IP blocks." },
    ],
    useCases: [
      { industry: "E-Commerce", useCase: "Dynamic pricing optimization based on competitor movement" },
      { industry: "Retail", useCase: "Catalog enrichment with competitor product data" },
      { industry: "Manufacturing", useCase: "Raw material price monitoring across suppliers" },
      { industry: "Travel", useCase: "Competitor fare and availability tracking" },
    ],
    integrations: ["Shopify", "WooCommerce", "Magento", "BigCommerce", "Salesforce", "HubSpot", "Google Sheets", "Custom API"],
    compliance: ["GDPR compliant data handling", "Rate limiting to respect robots.txt", "No storage of PII", "Data encryption at rest and in transit"],
    pricing: "Starting at $499/month — includes 10K SKU scans per day. Enterprise plans with unlimited scanning available.",
    faqs: [
      { question: "Is web scraping legal?", answer: "Yes, when done responsibly. Our bot respects robots.txt, implements rate limiting, and only extracts publicly available data. We recommend consulting legal counsel for your specific use case." },
      { question: "How accurate is the data extraction?", answer: "Our AI parser achieves 99.2% accuracy on structured data (prices, titles, SKUs) and 95%+ on unstructured data (descriptions, reviews)." },
      { question: "Can you handle CAPTCHAs?", answer: "Yes. Our bot includes advanced CAPTCHA solving capabilities and rotating residential proxies to ensure uninterrupted data collection." },
      { question: "What happens when a website changes its layout?", answer: "Our AI-powered parser automatically adapts to layout changes. If an adaptation fails, our team is notified and typically resolves it within 4 hours." },
    ],
  },
  "fraud-detection-bot": {
    subtitle: "Real-Time Transaction Monitoring & Fraud Prevention",
    description: "Deploy AI-powered fraud detection that analyzes thousands of transactions per second. Our bot learns your legitimate traffic patterns and flags anomalies in real-time — reducing false positives by 60% compared to rule-based systems.",
    problems: [
      "High false positive rates blocking legitimate customers",
      "Manual review processes that don't scale",
      "Sophisticated fraud patterns evading simple rules",
      "Chargeback costs eating into profit margins",
    ],
    howItWorks: [
      { step: "Data Ingestion", description: "Connect your transaction stream via API, database, or event stream. The bot processes structured and unstructured data." },
      { step: "Pattern Analysis", description: "ML models analyze behavioral patterns, device fingerprints, velocity checks, and historical data." },
      { step: "Risk Scoring", description: "Each transaction receives a real-time risk score (0-100) with explainable AI reasoning." },
      { step: "Action & Review", description: "Automatically approve, flag, or block transactions based on customizable thresholds." },
    ],
    features: [
      { title: "Real-Time Scoring", description: "Sub-100ms decision latency for every transaction." },
      { title: "Adaptive ML Models", description: "Self-learning models that adapt to new fraud patterns without manual retraining." },
      { title: "Behavioral Analytics", description: "User behavior profiling across sessions, devices, and payment methods." },
      { title: "Explainable AI", description: "Every decision includes human-readable reasoning for compliance and review." },
      { title: "Case Management", description: "Built-in dashboard for manual review of flagged transactions." },
      { title: "Regulatory Reporting", description: "Automated SAR and compliance report generation." },
    ],
    useCases: [
      { industry: "Finance", useCase: "Real-time payment fraud detection and prevention" },
      { industry: "E-Commerce", useCase: "Account takeover and friendly fraud detection" },
      { industry: "Insurance", useCase: "Claims fraud pattern identification" },
      { industry: "Fintech", useCase: "New account fraud and synthetic identity detection" },
    ],
    integrations: ["Stripe", "PayPal", "Square", "Adyen", "Shopify Payments", "Custom API", "SQL Databases", "Kafka"],
    compliance: ["SOC 2 Type II certified", "GDPR compliant", "PCI DSS Level 1", "Explainable AI for regulatory audit"],
    pricing: "Starting at $999/month — includes 100K transaction evaluations. Pay-as-you-grow pricing available.",
    faqs: [
      { question: "How long does it take to train the model?", answer: "Initial model training takes 2-3 weeks with your historical data. The model continues improving in production through automated retraining." },
      { question: "What's your false positive rate?", answer: "Our systems achieve a 0.5% false positive rate while maintaining 99%+ fraud detection accuracy — a 60% improvement over traditional rule-based systems." },
    ],
  },
};

function getBotData(slug: string) {
  const bot = FEATURED_BOTS.find((b) => b.slug === slug);
  if (!bot) return null;
  const content = botContent[slug] || {
    subtitle: `AI-Powered ${bot.name} for Business Automation`,
    description: `${bot.name} is an advanced AI automation solution designed to streamline operations, reduce manual effort, and deliver measurable ROI. Deploy in days with our enterprise-grade infrastructure.`,
    problems: [
      "Manual processes consuming valuable team hours",
      "Inconsistent output quality without automation",
      "Scaling operations without proportional cost increase",
      "Data silos preventing cross-functional efficiency",
    ],
    howItWorks: [
      { step: "Connect Your Data", description: "Integrate with your existing tools and data sources via API, webhook, or direct database connection." },
      { step: "Configure Automation", description: "Set parameters, thresholds, and workflows tailored to your business logic and requirements." },
      { step: "AI Processing", description: "The bot processes data in real-time using machine learning models optimized for your use case." },
      { step: "Deliver Results", description: "Receive actionable insights, automated actions, and reports through your preferred channels." },
    ],
    features: [
      { title: "Enterprise Security", description: "SOC 2 compliant with end-to-end encryption for all data in transit and at rest." },
      { title: "Real-Time Processing", description: "Sub-second response times for critical business workflows and decisions." },
      { title: "Seamless Integration", description: "Connect with 100+ tools and platforms through our unified API." },
      { title: "Scalable Architecture", description: "Handles millions of operations per day with auto-scaling infrastructure." },
      { title: "Customizable Logic", description: "Tailor the bot's behavior to your specific business rules and workflows." },
      { title: "Analytics Dashboard", description: "Real-time monitoring, reporting, and insights into bot performance." },
    ],
    useCases: [
      { industry: "Enterprise", useCase: "Streamline cross-departmental workflows" },
      { industry: "Mid-Market", useCase: "Automate repetitive tasks and reduce costs" },
      { industry: "SMB", useCase: "Scale operations without hiring overhead" },
      { industry: "Startup", useCase: "Move fast with automated infrastructure" },
    ],
    integrations: ["REST API", "Webhooks", "Slack", "Email", "Google Workspace", "Microsoft 365", "Zapier", "Custom"],
    compliance: ["SOC 2 Type II certified", "GDPR compliant", "Enterprise-grade encryption", "99.9% uptime SLA"],
    pricing: "Starting at $499/month. Custom enterprise pricing available for high-volume deployments.",
    faqs: [
      { question: "How quickly can I deploy this bot?", answer: "Most bots deploy within 24-48 hours. Our team handles the setup and integration with your existing systems." },
      { question: "Can I customize the bot's behavior?", answer: "Yes. All our bots come with configurable parameters that you can adjust to match your specific business logic." },
      { question: "What support is included?", answer: "All plans include email support. Growth and Enterprise plans include priority chat and dedicated account management." },
    ],
  };
  return { ...bot, ...content };
}

export function generateStaticParams() {
  return FEATURED_BOTS.map((bot) => ({ slug: bot.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getBotData(slug);
  if (!data) return {};
  return {
    title: `${data.name} | ${data.subtitle}`,
    description: data.description.slice(0, 155),
    openGraph: {
      title: `${data.name} | Automation AI`,
      description: data.description.slice(0, 155),
    },
  };
}

export default async function BotPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getBotData(slug);
  if (!data) notFound();

  const industrySlug = data.industry;

  return (
    <>
      <ProductSchema
        name={data.name}
        description={data.description}
        url={`${SITE_URL}/services/bots/${slug}`}
      />
      <SoftwareApplicationSchema
        name={data.name}
        description={data.description}
        url={`${SITE_URL}/services/bots/${slug}`}
        applicationCategory="BusinessApplication"
        operatingSystem="Cloud"
      />
      <FAQSchema questions={data.faqs} />

      <Breadcrumbs items={[
        { label: "Services", href: "/services" },
        { label: "Bots", href: "/services/bots" },
        { label: data.name },
      ]} />

      <Section className="pt-8">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">
            {data.name}
          </h1>
          <p className="mt-3 text-xl text-accent-primary font-medium">{data.subtitle}</p>
          <p className="mt-6 text-lg text-text-secondary leading-relaxed">{data.description}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="lg">Deploy This Bot</Button>
            </a>
            <Link href={`/industries/${industrySlug}`}>
              <Button variant="outline" size="lg">View Industry Solutions</Button>
            </Link>
          </div>
        </div>
      </Section>

      <Section className="bg-bg-surface">
        <Container>
          <h2 className="text-2xl font-bold font-display text-text-primary mb-6">Business Problems It Solves</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {data.problems.map((problem, i) => (
                <div key={i} className="flex items-start gap-3 glass p-4">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-danger/10 flex items-center justify-center text-danger text-sm font-bold">!</span>
                  <span className="text-text-primary">{problem}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="text-2xl font-bold font-display text-text-primary mb-8">How the Bot Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {data.howItWorks.map((step, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent-primary/10 text-accent-primary text-lg font-bold mb-4">{i + 1}</div>
                <h3 className="font-semibold text-text-primary mb-2">{step.step}</h3>
                <p className="text-sm text-text-secondary">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-bg-surface">
        <Container>
          <h2 className="text-2xl font-bold font-display text-text-primary mb-8">Features</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.features.map((feature, i) => (
              <div key={i} className="glass p-6">
                <h3 className="font-semibold text-text-primary mb-2">{feature.title}</h3>
                <p className="text-sm text-text-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="text-2xl font-bold font-display text-text-primary mb-8">Use Cases by Industry</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {data.useCases.map((uc, i) => (
              <div key={i} className="flex items-start gap-3 glass p-4">
                <CheckCircle className="flex-shrink-0 h-5 w-5 text-success mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-accent-secondary uppercase tracking-wider">{uc.industry}</span>
                  <p className="text-text-primary mt-1">{uc.useCase}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-bg-surface">
        <Container>
          <h2 className="text-2xl font-bold font-display text-text-primary mb-8">Integrations</h2>
          <div className="flex flex-wrap gap-3">
            {data.integrations.map((integration, i) => (
              <span key={i} className="inline-flex items-center px-4 py-2 rounded-full glass text-sm text-text-primary font-medium">
                {integration}
              </span>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="text-2xl font-bold font-display text-text-primary mb-6">Compliance & Security</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {data.compliance.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <Shield className="flex-shrink-0 h-5 w-5 text-success mt-0.5" />
                <span className="text-text-primary">{item}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-bg-surface">
        <Container>
          <h2 className="text-2xl font-bold font-display text-text-primary mb-4">Pricing Model</h2>
          <p className="text-lg text-text-primary">{data.pricing}</p>
          <div className="mt-6">
            <Link href="/pricing">
              <Button variant="outline">View Full Pricing <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="text-2xl font-bold font-display text-text-primary mb-8">Frequently Asked Questions</h2>
          <div className="max-w-3xl space-y-4">
            {data.faqs.map((faq, i) => (
              <details key={i} className="group glass p-4">
                <summary className="flex items-center justify-between cursor-pointer font-medium text-text-primary">
                  {faq.question}
                  <span className="ml-2 text-accent-primary group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-3 text-text-secondary text-sm leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <Section dark className="text-center">
        <h2 className="text-3xl font-bold text-white">
          Ready to Deploy {data.name}?
        </h2>
        <p className="mt-4 text-lg text-neutral-300 max-w-2xl mx-auto">
          Get a personalized demo and see how this bot fits your workflow.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                    <Button variant="primary" size="lg" className="bg-accent-primary text-white hover:bg-accent-primary/90">
                      Book a Demo
                    </Button>
          </a>
          <Link href="/contact">
                    <Button variant="outline" size="lg" className="border-border-dim text-text-primary hover:bg-white/5">
                      Talk to Sales
                    </Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
