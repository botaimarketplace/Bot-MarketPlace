import { cn } from "@/lib/utils";

interface CardProps {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
  glass?: boolean;
}

export function Card({ className, children, hover = true, glass = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6 transition-all duration-200",
        glass && "glass",
        !glass && "bg-bg-surface border border-border-dim",
        hover && "hover:border-accent-primary/30 hover:shadow-[0_0_24px_rgba(124,58,237,0.06)] hover:-translate-y-0.5",
        className
      )}
    >
      {children}
    </div>
  );
}
