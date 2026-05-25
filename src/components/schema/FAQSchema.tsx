import { jsonLd } from "@/lib/schema-utils";

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQSchema({ questions }: { questions: FAQItem[] }) {
  const schema = jsonLd({
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  });

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
  );
}
