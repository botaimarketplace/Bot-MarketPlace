"use client";

interface MarqueeProps {
  items: string[];
  direction?: "left" | "right";
  className?: string;
}

export function Marquee({ items, direction = "left", className = "" }: MarqueeProps) {
  const animName = direction === "left" ? "marquee-left" : "marquee-right";

  return (
    <div
      className={`overflow-hidden ${className}`}
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
      }}
    >
      <div
        className="flex gap-8"
        style={{
          width: "fit-content",
          animation: `${animName} 30s linear infinite`,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.animationPlayState = "paused")}
        onMouseLeave={(e) => (e.currentTarget.style.animationPlayState = "running")}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-text-secondary text-sm font-medium whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
