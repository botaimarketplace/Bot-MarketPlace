import { jsonLd } from "@/lib/schema-utils";

interface SoftwareApplicationSchemaProps {
  name: string;
  description: string;
  url: string;
  applicationCategory: string;
  operatingSystem: string;
  offers?: {
    price: string;
    priceCurrency: string;
  };
}

export function SoftwareApplicationSchema({
  name,
  description,
  url,
  applicationCategory,
  operatingSystem,
  offers,
}: SoftwareApplicationSchemaProps) {
  const schema = jsonLd({
    "@type": "SoftwareApplication",
    name,
    description,
    url,
    applicationCategory,
    operatingSystem,
    offers: offers
      ? {
          "@type": "Offer",
          price: offers.price,
          priceCurrency: offers.priceCurrency,
          availability: "https://schema.org/InStock",
        }
      : undefined,
  });

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
  );
}
