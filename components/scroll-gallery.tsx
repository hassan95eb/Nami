"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/site";

const copy = {
  fa: { label: "نگاهی نزدیک‌تر", title: "فرم، بافت، خیال", body: "شش قاب از جهان مجسمه‌های پریسا نامی", hint: "برای کشف آثار، اسکرول کنید", all: "مشاهدهٔ همهٔ آثار", previous: "تصویر قبلی", next: "تصویر بعدی", image: "تصویر", details: "جزئیات اثر", descriptions: ["مجسمهٔ اسب دریایی روی پایهٔ روشن", "مجسمهٔ کشیدهٔ پرنده با جزئیات طلایی", "مجسمهٔ پرنده روی پایهٔ مرمر مشکی", "نمای نزدیک پرنده با سر طلایی", "جزئیات سر و بافت مجسمهٔ اسب دریایی", "جزئیات سر طلایی مجسمهٔ پرنده"] },
  en: { label: "A closer look", title: "Form. Texture. Imagination.", body: "Six frames from the sculptural world of Parisa Nami", hint: "Scroll to explore the works", all: "View all works", previous: "Previous image", next: "Next image", image: "Image", details: "Artwork detail", descriptions: ["Seahorse sculpture on a light pedestal", "Elongated bird sculpture with golden details", "Bird sculpture on a black marble pedestal", "Close view of a bird with a golden head", "Head and texture detail of the seahorse sculpture", "Golden head detail of a bird sculpture"] },
  tr: { label: "Yakından bakış", title: "Biçim. Doku. Hayal.", body: "Parisa Nami’nin heykel dünyasından altı kare", hint: "Eserleri keşfetmek için kaydırın", all: "Tüm eserleri görün", previous: "Önceki görsel", next: "Sonraki görsel", image: "Görsel", details: "Eser detayı", descriptions: ["Açık renk kaide üzerinde denizatı heykeli", "Altın detaylı uzun kuş heykeli", "Siyah mermer kaide üzerinde kuş heykeli", "Altın başlı kuşun yakın görünümü", "Denizatı heykelinin baş ve doku detayı", "Kuş heykelinin altın baş detayı"] },
};

export function ScrollGallery({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const distanceRef = useRef(0);
  const [active, setActive] = useState(0);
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
          `perspective(850px) translate3d(0, ${depth * 32}px, ${45 - depth * 235}px) rotateY(${-offset * 25}deg) rotateX(${depth * 5}deg) rotateZ(${offset * 1.5}deg) scale(${1 - depth * .1})`;
        card.style.opacity = String(1 - depth * .35);
        card.style.setProperty("--card-depth", String(depth));
        card.style.setProperty("--card-shadow-x", `${-offset * 16}px`);
        card.style.zIndex = String(Math.round((2 - depth) * 10));
        if (images[index]) images[index]!.style.transform = motion.matches ? "none" : `scale(${1 - depth * .04})`;
      });
      setActive(Math.round(focus));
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
  }, [t.descriptions.length]);

  function goTo(index: number) {
    const section = sectionRef.current;
    if (!section) return;
    const target = Math.min(t.descriptions.length - 1, Math.max(0, index));
    window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top + distanceRef.current * target / (t.descriptions.length - 1),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section ref={sectionRef} className="scroll-gallery" aria-labelledby="selected-works-title">
      <div className="scroll-gallery-sticky">
        <span key={active} className="gallery-ghost-number" aria-hidden="true">{String(active + 1).padStart(2, "0")}</span>
        <div className="scroll-gallery-heading mx-auto w-[min(88%,1600px)]">
          <div>
            <p className="section-label">{t.label}</p>
            <h2 id="selected-works-title" className="mt-3 text-3xl font-light sm:text-5xl">{t.title}</h2>
          </div>
          <p className="text-sm leading-7 opacity-60">{t.body}</p>
        </div>
        <div ref={viewportRef} className="scroll-gallery-viewport" dir="ltr">
          <div ref={trackRef} className="scroll-gallery-track">
            {t.descriptions.map((description, index) => (
              <figure key={index} className="scroll-gallery-card">
                <div className="scroll-gallery-image">
                  <Image src={`/images/selected-works/sculpture-${String(index + 1).padStart(2, "0")}.jpg`} alt={description} fill sizes="(max-width: 767px) 65vw, 400px" className="object-contain" />
                </div>

              </figure>
            ))}
          </div>
        </div>
        <div className="scroll-gallery-footer mx-auto w-[min(88%,1600px)]">
          <div className="flex items-center gap-3" dir="ltr" role="group" aria-label={t.hint}>
            <button type="button" className="gallery-arrow" aria-label={t.previous} disabled={active === 0} onClick={() => goTo(active - 1)}>←</button>
            <span className="min-w-12 text-center text-xs tabular-nums"><span key={active} className="gallery-counter">{String(active + 1).padStart(2, "0")}</span> / 06</span>
            <button type="button" className="gallery-arrow" aria-label={t.next} disabled={active === 5} onClick={() => goTo(active + 1)}>→</button>
          </div>
          <Link href={`/${locale}/portfolio/`} className="border-b border-current/30 pb-1 text-xs transition hover:opacity-60">{t.all}</Link>
        </div>
        <div className="scroll-gallery-progress" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
