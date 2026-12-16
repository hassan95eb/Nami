"use client";

import Image from "@/components/photo";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { artworks } from "@/lib/content";
import type { Locale } from "@/lib/site";

const copy = {
  fa: { label: "نگاهی نزدیک‌تر", title: "فرم، بافت، خیال", body: "شش قاب از جهان مجسمه‌های پریسا نامی", all: "مشاهده همه آثار", image: "تصویر", details: "نمای نزدیک اثر" },
  en: { label: "A closer look", title: "Form. Texture. Imagination.", body: "Six frames from the sculptural world of Parisa Nami", all: "View all works", image: "Image", details: "Artwork detail" },
  tr: { label: "Yakından bakış", title: "Biçim. Doku. Hayal.", body: "Parisa Nami’nin heykel dünyasından altı kare", all: "Tüm eserleri görün", image: "Görsel", details: "Eser detayı" },
};

export function ScrollGallery({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const t = copy[locale];

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".scroll-gallery-card"));
    const flat = matchMedia("(prefers-reduced-motion: reduce), (max-height: 540px)");
    let frame = 0;
    let distance = 0;
    let last = -1;
    let active = false;

    function render() {
      frame = 0;
      if (!section || !track || flat.matches || !distance) return;
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distance));
      if (progress === last) return;
      last = progress;
      const step = progress * (cards.length - 1);
      // Ease through each frame without making the track lag behind the finger.
      const fraction = step % 1;
      const focus = step - .075 * Math.sin(2 * Math.PI * fraction);
      const position = focus * distance / (cards.length - 1);
      track.style.transform = `translate3d(${-position}px,0,0)`;
      section.style.setProperty("--gallery-progress", String(progress));
      setSelected(Math.round(step));
      cards.forEach((card, index) => {
        const offset = index - focus;
        const depth = Math.min(1, Math.abs(offset));
        const tilt = Math.max(-1.5, Math.min(1.5, offset));
        card.style.transform = `perspective(1050px) translate3d(0,${depth * 12}px,${-depth * 105}px) rotateY(${-tilt * 22}deg)`;
        card.style.opacity = String(1 - depth * .32);
        card.style.setProperty("--card-depth", String(depth));
        card.style.zIndex = String(Math.round((2 - depth) * 10));
      });
    }
    const schedule = () => {
      if (active && !frame) frame = requestAnimationFrame(render);
    };
    const measure = () => {
      last = -1;
      distance = flat.matches ? 0 : cards[cards.length - 1].offsetLeft - cards[0].offsetLeft;
      section.style.setProperty("--gallery-distance", `${distance}px`);
      if (flat.matches) {
        track.style.removeProperty("transform");
        cards.forEach(card => card.removeAttribute("style"));
      }
      schedule();
    };
    const visibility = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      schedule();
    }, { rootMargin: "250px" });
    const observer = new ResizeObserver(measure);
    visibility.observe(section);
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener("scroll", schedule, { passive: true });
    flat.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      visibility.disconnect();
      flat.removeEventListener("change", measure);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  function choose(index: number) {
    const section = sectionRef.current;
    const sticky = viewportRef.current?.parentElement;
    if (!section || !sticky) return;
    const travel = section.offsetHeight - sticky.offsetHeight;
    const start = window.scrollY + section.getBoundingClientRect().top;
    window.scrollTo({ top: start + travel * index / (artworks.length - 1), behavior: "smooth" });
  }

  return (
    <section ref={sectionRef} className="scroll-gallery" style={{ "--gallery-steps": artworks.length - 1 } as CSSProperties} aria-labelledby="selected-works-title">
      <div className="scroll-gallery-sticky">
        <div className="scroll-gallery-heading mx-auto w-[min(88%,1280px)]">
          <div>
            <p className="section-label">{t.label}</p>
            <h2 id="selected-works-title" className="mt-3 text-3xl font-light sm:text-5xl">{t.title}</h2>
          </div>
          <p className="text-sm leading-7 opacity-60">{t.body}</p>
        </div>
        <div ref={viewportRef} className="scroll-gallery-viewport" dir="ltr">
          <div ref={trackRef} className="scroll-gallery-track">
            {artworks.map(art => (
              <figure key={art.id} className="scroll-gallery-card">
                <div className="scroll-gallery-image">
                  <Image src={art.image} alt={art.alt?.[locale] ?? t.details} fill sizes="(max-width: 767px) 65vw, 400px" className="object-contain" />
                </div>
              </figure>
            ))}
          </div>
        </div>
        <div className="scroll-gallery-footer mx-auto w-[min(88%,1280px)]">
          <Link href={`/${locale}/portfolio/`} className="home-text-link">{t.all}</Link>
          <div className="gallery-index" dir="ltr">
            {artworks.map((art, i) => (
              <button key={art.id} type="button" onClick={() => choose(i)}
                aria-label={`${t.image} ${i + 1}`} title={art.alt?.[locale]} aria-current={selected === i ? "true" : undefined}>
                {String(i + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>
        <div className="scroll-gallery-progress" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
