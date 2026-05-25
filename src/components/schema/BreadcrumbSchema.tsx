import { jsonLd } from "@/lib/schema-utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  const schema = jsonLd({
    "@type": "BreadcrumbList",
    itemListElement: items
      .filter((i) => i.href)
      .map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        item: item.href ? `https://automation-ai.com${item.href}` : undefined,
      })),
  });

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
  );
}
