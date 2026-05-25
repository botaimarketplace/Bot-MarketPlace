import { jsonLd } from "@/lib/schema-utils";

interface ProductSchemaProps {
  name: string;
  description: string;
  url: string;
  image?: string;
  brand?: string;
}

export function ProductSchema({ name, description, url, image, brand = "Automation AI" }: ProductSchemaProps) {
  const schema = jsonLd({
    "@type": "Product",
    name,
    description,
    url,
    image: image || undefined,
    brand: { "@type": "Brand", name: brand },
    offers: {
      "@type": "Offer",
      price: "Custom",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  });

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
  );
}
