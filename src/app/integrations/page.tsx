import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

const integrations = [
  { name: "Shopify", category: "E-Commerce", description: "Sync products, orders, and customer data seamlessly." },
  { name: "WooCommerce", category: "E-Commerce", description: "Full integration with WordPress-based stores." },
  { name: "Salesforce", category: "CRM", description: "Bi-directional data sync with Salesforce objects." },
  { name: "HubSpot", category: "CRM", description: "Automate marketing and sales workflows." },
  { name: "Stripe", category: "Payments", description: "Real-time payment data processing and fraud detection." },
  { name: "Slack", category: "Communication", description: "Get bot alerts and reports directly in Slack." },
  { name: "Google Sheets", category: "Productivity", description: "Export bot data directly to spreadsheets." },
  { name: "Custom API", category: "Developer", description: "REST API access for custom integrations." },
];

export const metadata: Metadata = {
  title: "Integrations | Connect AI Bots to Your Stack",
  description: "Our AI bots integrate with Shopify, WooCommerce, Salesforce, Stripe, and more. Connect your stack in minutes.",
};

export default function IntegrationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Integrations" }]} />
      <Section>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-text-primary">Integrations</h1>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">Connect our AI bots to your existing tools and platforms in minutes.</p>
        </div>
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration) => (
              <div key={integration.name} className="rounded-xl border border-border-dim p-6 hover:shadow-lg transition-shadow">
                <span className="text-xs font-semibold text-accent-primary uppercase tracking-wider">{integration.category}</span>
                <h3 className="mt-2 text-lg font-bold text-text-primary">{integration.name}</h3>
                <p className="mt-1 text-sm text-text-secondary">{integration.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
