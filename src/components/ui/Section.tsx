import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  className?: string;
  dark?: boolean;
  aurora?: boolean;
  children: React.ReactNode;
}

export function Section({ id, className, dark, aurora, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-32 relative",
        dark && "bg-bg-surface",
        aurora && "bg-aurora",
        !dark && !aurora && "bg-bg-base",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-[1]">
        {children}
      </div>
    </section>
  );
}
