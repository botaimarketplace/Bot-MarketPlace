import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { TiltCard } from "@/components/effects/TiltCard";

interface IndustryCardProps {
  slug: string;
  name: string;
  description: string;
  botCount: number;
  color?: string;
}

const dotColors: Record<string, string> = {
  "ecommerce-automation": "bg-accent-secondary",
  "finance-automation": "bg-success",
  "healthcare-automation": "bg-amber-400",
  "real-estate-automation": "bg-accent-glow",
  "manufacturing-automation": "bg-cyan-400",
  "legal-automation": "bg-accent-primary",
  "marketing-automation": "bg-pink-400",
  "hr-automation": "bg-orange-400",
  "logistics-automation": "bg-accent-secondary",
  "education-automation": "bg-green-400",
  "energy-automation": "bg-amber-500",
  "travel-automation": "bg-accent-glow",
};

export function IndustryCard({ slug, name, description, botCount }: IndustryCardProps) {
  const dotColor = dotColors[slug] || "bg-accent-primary";

  return (
    <Link href={`/industries/${slug}`}>
      <TiltCard>
        <Card className="h-full group">
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-3 h-3 rounded-full ${dotColor} shadow-[0_0_8px] shadow-current`} />
            <h3 className="text-lg font-bold text-text-primary group-hover:text-accent-secondary transition-colors">
              {name} Automation
            </h3>
          </div>
          <p className="mt-2 text-sm text-text-secondary line-clamp-2">{description}</p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-text-secondary/60">{botCount} bots available</span>
            <ArrowRight className="h-4 w-4 text-accent-primary group-hover:translate-x-1 transition-transform" />
          </div>
        </Card>
      </TiltCard>
    </Link>
  );
}
