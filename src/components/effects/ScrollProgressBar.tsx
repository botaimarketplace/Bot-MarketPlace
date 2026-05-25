"use client";

import { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPercent(docHeight > 0 ? scrollTop / docHeight : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      style={{
        position: "fixed", top: 0, left: 0, right: 0, height: 2,
        zIndex: 9998, background: "linear-gradient(90deg, #7C3AED, #06B6D4)",
        transformOrigin: "left",
        transform: `scaleX(${scrollPercent})`,
        transition: "transform 0.1s linear",
      }}
      aria-hidden="true"
    />
  );
}
