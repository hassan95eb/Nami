"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import { collections, content, labels } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function HeroSlideshow({ locale }: { locale: Locale }) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const isPersian = locale === "fa";
  const t = content[locale].home;
  const current = collections[active];

  function connectSwiper(swiper: SwiperInstance) {
    swiperRef.current = swiper;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      swiper.params.speed = 0;
      swiper.autoplay.stop();
    }
    setPlaying(swiper.autoplay.running);
  }

  function toggleAutoplay() {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;
    if (swiper.autoplay.running) swiper.autoplay.stop();
    else swiper.autoplay.start();
    setPlaying(swiper.autoplay.running);
  }

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#222] text-white" aria-label={t.heroTitle}>
      <div className="absolute inset-0" aria-hidden="true">
        <Swiper
          dir={isPersian ? "rtl" : "ltr"}
          className="h-full w-full"
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1000}
          loop
          autoplay={{ delay: 6500, disableOnInteraction: false }}
          onSwiper={connectSwiper}
          onRealIndexChange={(swiper) => setActive(swiper.realIndex)}
        >
          {collections.map((collection, index) => (
            <SwiperSlide key={collection.slug}>
              <Image src={collection.image} alt="" fill preload={index === 0} sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-black/35" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto flex w-[min(94%,1600px)] flex-col items-start gap-4 pb-8 md:flex-row md:items-end md:justify-between md:pb-12">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[.24em] text-white/65">{t.heroLabel}</p>
          <h1 className="display-title text-[clamp(3rem,8vw,8.5rem)] font-light leading-[.95] tracking-[-.055em]">{current.title}</h1>
          <Link className="pointer-events-auto mt-7 inline-block border-b border-white/60 pb-1 text-sm uppercase tracking-[.16em] transition hover:border-white/20 hover:text-white/60" href={`/${locale}/portfolio/${current.slug}/`}>{t.heroCta}</Link>
        </div>
        <div className="pointer-events-auto flex items-center gap-2" role="group" aria-label={labels[locale].slides}>
          {collections.map((collection, index) => (
            <button key={collection.slug} type="button" onClick={() => swiperRef.current?.slideToLoop(index)} aria-label={collection.title} aria-pressed={active === index} className={`grid h-11 min-w-8 place-items-center transition-[width] ${active === index ? "w-14" : "w-8"}`}>
              <span aria-hidden="true" className={`h-0.5 w-full ${active === index ? "bg-white" : "bg-white/50"}`} />
            </button>
          ))}
          <button type="button" onClick={toggleAutoplay} aria-label={playing ? labels[locale].pause : labels[locale].play} className="grid size-11 place-items-center rounded-full border border-white/50">
            <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
