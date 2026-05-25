import Link from "next/link";
import { ArrowRight, Bot } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { TiltCard } from "@/components/effects/TiltCard";

interface BotCardProps {
  slug: string;
  name: string;
  description: string;
  industry: string;
}

export function BotCard({ slug, name, description, industry }: BotCardProps) {
  return (
    <Link href={`/services/bots/${slug}`}>
      <TiltCard>
        <Card className="h-full group">
          <div className="flex items-center gap-3 mb-3">
            <div className="rounded-xl bg-accent-primary/10 p-2.5">
              <Bot className="h-5 w-5 text-accent-secondary" />
            </div>
            <h3 className="font-semibold text-text-primary group-hover:text-accent-secondary transition-colors">
              {name}
            </h3>
          </div>
          <p className="text-sm text-text-secondary line-clamp-2">{description}</p>
          <div className="mt-4 flex items-center gap-1 text-sm text-accent-primary font-medium">
            Learn more <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Card>
      </TiltCard>
    </Link>
  );
}
