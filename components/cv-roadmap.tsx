"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { PageSection } from "@/lib/pages";
import { filmPaths } from "@/lib/film";
import type { Locale } from "@/lib/site";

export function CvRoadmap({ sections, locale }: { sections: PageSection[]; locale: Locale }) {
  const ref = useRef<HTMLOListElement>(null);
  const sourceLabel = { fa: "منبع", en: "Source", tr: "Kaynak" }[locale];
  const links = {
    "exhibitions-recognition": [`/${locale}/exhibitions-recognition/`, { fa: "مشاهدهٔ نمایشگاه‌ها", en: "Explore exhibitions", tr: "Sergileri keşfedin" }[locale]],
    "latent-film": [filmPaths[locale], { fa: "معرفی فیلم مکنون", en: "About Latent (for her)", tr: "Latent (for her) hakkında" }[locale]],
    about: [`/${locale}/about/`, { fa: "زندگی‌نامهٔ پریسا نامی", en: "Parisa Nami’s biography", tr: "Parisa Nami’nin biyografisi" }[locale]],
  };

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const steps = [...root.querySelectorAll<HTMLElement>(".cv-step")];
    let frame = 0;
    const render = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const focus = window.innerHeight * .65;
      root.style.setProperty("--road-progress", String(Math.max(0, Math.min(1, (focus - rect.top) / rect.height))));
      for (const step of steps) {
        step.toggleAttribute("data-reached", step.getBoundingClientRect().top + 38 <= focus);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.setAttribute("data-visible", "true");
        else entry.target.removeAttribute("data-visible");
      }
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    root.setAttribute("data-motion-ready", "true");
    steps.forEach(step => observer.observe(step));
    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      observer.disconnect(); resize.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <section className="cv-roadmap" aria-label={{ fa: "مسیر حرفه‌ای", en: "Professional journey", tr: "Mesleki yolculuk" }[locale]}>
    <ol ref={ref} className="cv-road" role="list">
      {sections.map((section, index) => <li className="cv-step" key={section.title.en}>
        <span className="cv-node" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <article className="cv-card">
          <span className="cv-stage" aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}</span>
          <h2>{section.title[locale]}</h2>
          <p>{section.body[locale]}</p>
          {section.source && <a className="cv-source" href={section.source.url}><span>{sourceLabel}</span><span dir="ltr">{section.source.label}</span></a>}
          {section.href && <Link className="cv-source" href={links[section.href][0]}>{links[section.href][1]}</Link>}
        </article>
      </li>)}
    </ol>
  </section>;
}
