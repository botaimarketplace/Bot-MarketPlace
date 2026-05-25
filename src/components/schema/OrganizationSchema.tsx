import { jsonLd } from "@/lib/schema-utils";

export function OrganizationSchema() {
  const schema = jsonLd({
    "@type": "Organization",
    name: "Automation AI",
    url: "https://automation-ai.com",
    logo: "https://automation-ai.com/images/logo.svg",
    description: "Enterprise-grade AI automation bots for every industry.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-800-555-AUTO",
      contactType: "sales",
      email: "hello@automation-ai.com",
    },
    sameAs: [
      "https://twitter.com/automationai",
      "https://linkedin.com/company/automation-ai",
    ],
  });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: schema }}
    />
  );
}
