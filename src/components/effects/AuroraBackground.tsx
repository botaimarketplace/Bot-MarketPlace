import { type ReactNode } from "react";

export function AuroraBackground({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-aurora ${className}`}>
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
