"use client";

import Image from "@/components/photo";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { artworks } from "@/lib/content";
import type { Locale } from "@/lib/site";

const copy = {
  fa: { label: "نگاهی نزدیک‌تر", title: "فرم، بافت، خیال", body: "شش قاب از جهان مجسمه‌های پریسا نامی", all: "مشاهدهٔ همهٔ آثار", image: "تصویر", details: "جزئیات اثر" },
  en: { label: "A closer look", title: "Form. Texture. Imagination.", body: "Six frames from the sculptural world of Parisa Nami", all: "View all works", image: "Image", details: "Artwork detail" },
  tr: { label: "Yakından bakış", title: "Biçim. Doku. Hayal.", body: "Parisa Nami’nin heykel dünyasından altı kare", all: "Tüm eserleri görün", image: "Görsel", details: "Eser detayı" },
};

export function ScrollGallery({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const distanceRef = useRef(0);
  const t = copy[locale];

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".scroll-gallery-card"));
    const images = cards.map((card) => card.querySelector("img"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let target = 0;
    let position: number | null = null;
    let lastTime = 0;
    const render = (time: number) => {
      frame = 0;
      const delta = lastTime ? Math.min(50, time - lastTime) : 16.67;
      lastTime = time;
      const current = position ?? target;
      position = motion.matches ? target : current + (target - current) * (1 - Math.exp(-delta / 85));
      if (Math.abs(target - position) < .0001) position = target;
      track.style.transform = `translate3d(${-position * distanceRef.current}px, 0, 0)`;
      section.style.setProperty("--gallery-progress", String(position));
      const focus = position * (cards.length - 1);
      cards.forEach((card, index) => {
        const offset = Math.max(-2, Math.min(2, index - focus));
        const depth = Math.min(1, Math.abs(offset));
        card.style.transform = motion.matches ? "none" :
          `perspective(950px) translate3d(0, ${depth * 45}px, ${85 - depth * 330}px) rotateY(${-offset * 38}deg) rotateX(${depth * 11}deg) rotateZ(${offset * 3}deg) scale(${1 - depth * .12})`;
        card.style.opacity = String(1 - depth * .4);
        card.style.setProperty("--card-depth", String(depth));
        card.style.setProperty("--card-shadow-x", `${-offset * 16}px`);
        card.style.zIndex = String(Math.round((2 - depth) * 10));
        if (images[index]) images[index]!.style.transform = motion.matches ? "none" : `scale(${1 - depth * .04})`;
      });
      if (position !== target) frame = requestAnimationFrame(render);
      else lastTime = 0;
    };
    const onScroll = () => {
      target = distanceRef.current ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distanceRef.current)) : 0;
      if (!frame) frame = requestAnimationFrame(render);
    };
    const measure = () => {
      distanceRef.current = cards.length > 1 ? cards[cards.length - 1].offsetLeft - cards[0].offsetLeft : 0;
      section.style.setProperty("--gallery-distance", `${distanceRef.current}px`);
      onScroll();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener("scroll", onScroll, { passive: true });
    motion.addEventListener("change", onScroll);
    measure();
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onScroll);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="scroll-gallery" style={{ "--gallery-steps": artworks.length - 1 } as CSSProperties} aria-labelledby="selected-works-title">
      <div className="scroll-gallery-sticky">
        <div className="scroll-gallery-heading mx-auto w-[min(88%,1600px)]">
          <div>
            <p className="section-label">{t.label}</p>
            <h2 id="selected-works-title" className="mt-3 text-3xl font-light sm:text-5xl">{t.title}</h2>
          </div>
          <p className="text-sm leading-7 opacity-60">{t.body}</p>
        </div>
        <div ref={viewportRef} className="scroll-gallery-viewport" dir="ltr">
          <div ref={trackRef} className="scroll-gallery-track">
            {artworks.map((art, index) => (
              <figure key={art.id} className="scroll-gallery-card">
                <div className="scroll-gallery-image">
                  <Image src={art.image} alt={`${t.image} ${index + 1}`} fill sizes="(max-width: 767px) 65vw, 400px" className="object-contain" />
                </div>

              </figure>
            ))}
          </div>
        </div>
        <div className="scroll-gallery-footer mx-auto w-[min(88%,1600px)]">
          <Link href={`/${locale}/portfolio/`} className="border-b border-current/30 pb-1 text-xs transition hover:opacity-60">{t.all}</Link>
        </div>
        <div className="scroll-gallery-progress" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
