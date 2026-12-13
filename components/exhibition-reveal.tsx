"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ExhibitionReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cards = root.querySelectorAll<HTMLElement>(".reference-event");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        // Finish the reveal in real time, independent of how fast the user scrolls.
        if (entry.isIntersecting) entry.target.setAttribute("data-visible", "true");
        else if (entry.intersectionRatio === 0) entry.target.removeAttribute("data-visible");
      }
    }, { threshold: [0, .15] });
    root.setAttribute("data-reveal-ready", "true");
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className="reference-exhibition-columns">{children}</div>;
}
