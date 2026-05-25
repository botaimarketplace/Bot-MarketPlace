import Link from "next/link";
import { ArrowRight, Bot, TrendingUp, Shield, Zap, Rocket, BarChart3, Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { BotCard } from "@/components/ui/BotCard";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { TypewriterText } from "@/components/effects/TypewriterText";
import { Marquee } from "@/components/effects/Marquee";
import { CountUp } from "@/components/effects/CountUp";
import { TiltCard } from "@/components/effects/TiltCard";
import { INDUSTRIES, FEATURED_BOTS, CALENDLY_URL } from "@/lib/constants";

const brands = [
  "TechCorp", "DataFlow", "CloudNine", "NexGen", "QuantumAI",
  "ApexDigital", "StratoSoft", "Meridian", "PulseTech", "VertexLabs",
  "OmniCore", "FusionX",
];

const steps = [
  {
    icon: Search,
    title: "Discover",
    description: "Browse our marketplace of 50+ pre-built AI bots tailored for your industry.",
  },
  {
    icon: Rocket,
    title: "Deploy",
    description: "Deploy in minutes with one-click integration. No coding required.",
  },
  {
    icon: BarChart3,
    title: "Scale",
    description: "Your bots learn and improve. Scale across departments with enterprise-grade reliability.",
  },
];

const benefits = [
  { icon: Bot, title: "Pre-Built AI Bots", description: "Ready-to-deploy automation bots for every business function." },
  { icon: TrendingUp, title: "Proven ROI", description: "Average 40% cost reduction and 3x productivity gain." },
  { icon: Shield, title: "Enterprise Grade", description: "SOC 2 compliant, GDPR ready, built for scale." },
  { icon: Zap, title: "Secure & Compliant", description: "Enterprise security with end-to-end encryption." },
];

const faqs = [
  { q: "How quickly can I deploy an AI bot?", a: "Most bots deploy within 24-48 hours. Our team handles the setup." },
  { q: "Do I need technical skills to use these bots?", a: "No. All bots come with intuitive dashboards and one-click configuration." },
  { q: "What support do you offer?", a: "All plans include email support. Higher tiers include priority chat and dedicated account management." },
  { q: "Can I customize bots for my specific needs?", a: "Yes. All bots are configurable and we offer custom development for enterprise clients." },
];

export default function HomePage() {
  return (
    <>
      <Section aurora className="pt-24 md:pt-36 pb-20 md:pb-28">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-primary/30 bg-accent-primary/5 text-sm text-accent-secondary font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary animate-pulse" />
              ✦ 50+ Pre-Built AI Bots
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="font-display text-gradient text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight">
              AI Automation Bots<br />
              for Every Industry
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="mt-6 text-lg md:text-xl text-text-secondary h-8">
              <TypewriterText
                phrases={[
                  "Deploy in days, not months.",
                  "Enterprise-grade automation.",
                  "Built for your industry.",
                ]}
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="glow" size="lg">Book a Free Consultation</Button>
              </a>
              <Link href="/services/bots">
                <Button variant="outline" size="lg">Explore Bots</Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </Section>

      <Section dark>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { end: 50, suffix: "+", label: "AI Bots", gradient: "from-accent-secondary to-accent-primary" },
            { end: 12, suffix: "", label: "Industries", gradient: "from-success to-emerald-300" },
            { end: 99.9, suffix: "%", label: "Uptime", gradient: "from-accent-secondary to-cyan-400" },
            { end: 10, suffix: "K+", label: "Deployments", gradient: "from-amber-400 to-orange-300" },
          ].map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 100}>
              <Card glass className="text-center py-8">
                <CountUp
                  end={stat.end}
                  suffix={stat.suffix}
                  className={`text-4xl md:text-5xl font-bold bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent`}
                />
                <p className="mt-2 text-sm text-text-secondary">{stat.label}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary">
            Trusted by industry leaders
          </h2>
        </div>
        <div className="space-y-6">
          <Marquee items={brands} direction="left" />
          <Marquee items={brands} direction="right" />
        </div>
      </Section>

      <Section dark>
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gradient">
            Automation Solutions by Industry
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            Find the perfect AI bots for your industry. Each solution is tailored to your specific workflows and compliance needs.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.slice(0, 6).map((ind, i) => (
            <ScrollReveal key={ind.slug} delay={i * 100}>
              <IndustryCard
                slug={ind.slug}
                name={ind.name}
                description={`AI-powered automation solutions for ${ind.name.toLowerCase()} businesses.`}
                botCount={3}
              />
            </ScrollReveal>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/industries">
            <Button variant="outline" size="lg">View All Industries</Button>
          </Link>
        </div>
      </Section>

      <Section aurora>
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gradient">
            How Automation AI Works
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <ScrollReveal key={step.title} delay={i * 150}>
              <TiltCard>
                <Card glass className="text-center h-full">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent-primary/10 text-accent-secondary mb-5">
                    <step.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary mb-3">{step.title}</h3>
                  <p className="text-text-secondary">{step.description}</p>
                </Card>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section dark>
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gradient">
            Featured AI Bots
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            Deploy production-ready automation in hours, not weeks.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_BOTS.map((bot, i) => (
            <ScrollReveal key={bot.slug} delay={i * 100}>
              <BotCard {...bot} />
            </ScrollReveal>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/services/bots">
            <Button variant="outline" size="lg">View All Bots</Button>
          </Link>
        </div>
      </Section>

      <Section>
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gradient">
            Why Choose Automation AI?
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, i) => (
            <ScrollReveal key={benefit.title} delay={i * 100}>
              <Card glass className="text-center h-full">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent-primary/10 text-accent-secondary mb-5">
                  <benefit.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{benefit.title}</h3>
                <p className="text-sm text-text-secondary">{benefit.description}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section dark>
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gradient">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <details key={faq.q} className="group glass rounded-2xl overflow-hidden">
              <summary className="flex items-center justify-between p-5 cursor-pointer text-text-primary font-semibold list-none">
                {faq.q}
                <ChevronDown className="h-5 w-5 text-text-secondary transition-transform duration-200 group-open:rotate-180 flex-shrink-0" />
              </summary>
              <div className="px-5 pb-5 pt-0 text-text-secondary text-sm leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </Section>

      <Section aurora className="text-center">
        <ScrollReveal>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gradient">
            Ready to Automate Your Business?
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            Talk to our AI consultants and find the perfect automation solution for your industry.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <Button variant="glow" size="lg">Book a Free Consultation</Button>
            </a>
            <Link href="/contact">
              <Button variant="outline" size="lg">Contact Us</Button>
            </Link>
          </div>
        </ScrollReveal>
      </Section>
    </>
  );
}
