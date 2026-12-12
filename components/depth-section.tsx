"use client";

import { useEffect, useRef, type ReactNode } from "react";

type DepthSectionProps = {
  children: ReactNode;
  className?: string;
  id: string;
  as?: "section" | "footer";
  label?: string;
  roleDescription?: string;
};

// Measure untransformed scene anchors so the animation cannot feed back into its own geometry.
export function DepthSection({ children, className = "", id, as: Tag = "section", label, roleDescription }: DepthSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const anchors = [element, ...element.querySelectorAll<HTMLElement>("[data-depth]")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
    const render = () => {
      frame = 0;
      const viewport = window.innerHeight;
      for (const anchor of anchors) {
        const rect = anchor.getBoundingClientRect();
        const phase = reduced.matches ? 0 : clamp((viewport * .55 - rect.top - rect.height / 2) / (viewport * .55 + rect.height / 2), -1, 1);
        anchor.style.setProperty("--depth-angle", `${phase * 32}deg`);
        anchor.style.setProperty("--depth-fold", `${Math.max(0, -phase) * 68}deg`);
        anchor.style.setProperty("--depth-exit", `${Math.max(0, phase) * 20}deg`);
        anchor.style.setProperty("--depth-slide", `${-phase * 75}px`);
        anchor.style.setProperty("--depth-z", `${reduced.matches ? 0 : (1 - Math.abs(phase)) * 65}px`);
        anchor.style.setProperty("--depth-spread", `${Math.abs(phase) * 58}px`);
        anchor.style.setProperty("--depth-orbit", `${phase * 135}deg`);
      }
      element.style.setProperty("--pointer-x", `${reduced.matches ? 0 : pointerX * 5}deg`);
      element.style.setProperty("--pointer-y", `${reduced.matches ? 0 : pointerY * -4}deg`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const move = (event: PointerEvent) => {
      if (!fine.matches) return;
      const rect = element.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - .5;
      pointerY = (event.clientY - rect.top) / rect.height - .5;
      schedule();
    };
    const reset = () => { pointerX = 0; pointerY = 0; schedule(); };
    const observer = new ResizeObserver(schedule);
    anchors.forEach((anchor) => observer.observe(anchor));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    element.addEventListener("pointermove", move, { passive: true });
    element.addEventListener("pointerleave", reset);
    reduced.addEventListener("change", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return <Tag ref={ref} id={id} aria-label={label} aria-roledescription={roleDescription} className={`depth-section ${className}`}>{children}</Tag>;
}
