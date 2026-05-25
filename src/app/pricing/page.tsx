import type { Metadata } from "next";
import { CheckCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CALENDLY_URL } from "@/lib/constants";

const plans = [
  {
    name: "Starter",
    price: "$499",
    description: "For small teams getting started with AI automation.",
    features: ["1 bot deployment", "10K API calls/month", "Email support", "Basic analytics"],
  },
  {
    name: "Growth",
    price: "$1,499",
    description: "For growing businesses needing multiple automations.",
    features: ["5 bot deployments", "100K API calls/month", "Priority email & chat support", "Advanced analytics & reporting", "Custom integrations"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations requiring full-scale automation.",
    features: ["Unlimited bot deployments", "Unlimited API calls", "Dedicated account manager", "SLA guarantee", "Custom ML model training", "On-premise deployment option"],
  },
];

export const metadata: Metadata = {
  title: "Pricing | AI Automation Bots",
  description: "Transparent pricing for AI automation bots. Starter, Growth, and Enterprise plans. Scale as you grow.",
};

export default function PricingPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Pricing" }]} />
      <Section>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">Simple, Transparent Pricing</h1>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">Scale your automation as you grow. No hidden fees, no long-term contracts.</p>
        </div>
        <Container>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div key={plan.name} className={`rounded-2xl border-2 p-8 ${plan.popular ? "border-accent-primary bg-accent-primary/5 shadow-[0_0_40px_rgba(124,58,237,0.15)] relative" : "border-border-dim bg-bg-elevated"}`}>
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-primary text-white text-xs font-bold px-4 py-1 rounded-full">Most Popular</span>
                )}
                <h2 className="text-xl font-bold text-text-primary">{plan.name}</h2>
                <p className="mt-1 text-3xl font-bold text-text-primary">{plan.price}<span className="text-base font-normal text-text-secondary">{plan.name !== "Enterprise" ? "/mo" : ""}</span></p>
                <p className="mt-2 text-sm text-text-secondary">{plan.description}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-text-primary">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                    <Button variant={plan.popular ? "glow" : "outline"} className="w-full">
                      {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
