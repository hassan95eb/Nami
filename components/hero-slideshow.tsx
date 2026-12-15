"use client";

import Image from "next/image";
import { DepthSection } from "@/components/depth-section";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, EffectFade, A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import { content, labels } from "@/lib/content";
import type { Locale } from "@/lib/site";

const slides = [
  {
    image: "/images/hero/artist-at-work.gif",
    poster: "/images/hero/artist-at-work.jpg",
    title: { fa: "پریسا نامی", en: "PARISA NAMI", tr: "PARISA NAMI" },
    eyebrow: { fa: "هنرمند و مجسمه‌ساز", en: "ARTIST & SCULPTOR", tr: "SANATÇI & HEYKELTIRAŞ" },
    body: { fa: "در آتلیهٔ پریسا نامی؛ جایی که خیال، شکل می‌گیرد و به اثری تازه تبدیل می‌شود.", en: "Inside Parisa Nami’s studio, where imagination takes shape and becomes a new work.", tr: "Parisa Nami’nin atölyesinde, hayal gücünün biçim alıp yeni bir esere dönüştüğü yerde." },
    alt: { fa: "نمای متحرک پریسا نامی هنگام کار در آتلیه", en: "Animated portrait of Parisa Nami working in her studio", tr: "Parisa Nami’nin atölyesinde çalışırken hareketli portresi" },
    href: "about/",
    cta: { fa: "آشنایی با هنرمند", en: "Meet the artist", tr: "Sanatçıyı tanıyın" },
  },
  {
    image: "/images/hero/hands-in-creation.gif",
    poster: "/images/hero/hands-in-creation.jpg",
    title: { fa: "لحظهٔ خلق", en: "IN THE MAKING", tr: "YARATIM ANI" },
    eyebrow: { fa: "از دست‌ها تا فرم", en: "FROM HANDS TO FORM", tr: "ELLERDEN BİÇİME" },
    body: { fa: "هر جزئیات، حاصل یک لمس و یک انتخاب است؛ تماشای شکل‌گیری اثر از نزدیک.", en: "Every detail begins with a touch and a choice. A closer look at a work taking shape.", tr: "Her ayrıntı bir dokunuş ve bir seçimle başlar. Biçim alan bir esere yakından bakış." },
    alt: { fa: "نمای متحرک دست‌های پریسا نامی هنگام کار روی مجسمه", en: "Animated detail of Parisa Nami’s hands working on a sculpture", tr: "Parisa Nami’nin bir heykel üzerinde çalışan ellerinin hareketli detayı" },
    href: "portfolio/",
    cta: { fa: "کشف آثار", en: "Explore the works", tr: "Eserleri keşfet" },
  },
  {
    image: "/images/hero/sculpture-details.gif",
    poster: "/images/hero/sculpture-details.jpg",
    title: { fa: "جانِ اثر", en: "A CLOSER LOOK", tr: "YAKINDAN BAKIŞ" },
    eyebrow: { fa: "در دل جزئیات", en: "THE ART OF DETAIL", tr: "AYRINTININ SANATI" },
    body: { fa: "بافت، نور و فرم در کنار هم؛ روایتی نزدیک از جهان مجسمه‌های پریسا نامی.", en: "Texture, light and form come together. An intimate view of Parisa Nami’s sculptural world.", tr: "Doku, ışık ve biçim bir arada. Parisa Nami’nin heykel dünyasına samimi bir bakış." },
    alt: { fa: "نمای متحرک جزئیات مجسمه با حضور پریسا نامی در پس‌زمینه", en: "Animated sculpture detail with Parisa Nami in the background", tr: "Arka planda Parisa Nami ile hareketli heykel detayı" },
    href: "portfolio/",
    cta: { fa: "مشاهدهٔ مجسمه‌ها", en: "View sculptures", tr: "Heykelleri görün" },
  },
];

export function HeroSlideshow({ locale }: { locale: Locale }) {
  const waitingForHero = useRef(false);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [active, setActive] = useState(0);
  const [outgoing, setOutgoing] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const isPersian = locale === "fa";
  const current = slides[active % slides.length];
  const nextLabel = { fa: "اسلاید بعدی", en: "Next slide", tr: "Sonraki slayt" }[locale];

  function connectSwiper(swiper: SwiperInstance) {
    swiperRef.current = swiper;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduceMotion);
    const intro = document.querySelector<HTMLDialogElement>("#home-intro[open]");
    if (intro && !reduceMotion) {
      swiper.autoplay.stop();
      swiper.keyboard.disable();
      intro.addEventListener("close", () => {
        if (swiper.destroyed) return;
        swiper.keyboard.enable();
        setReducedMotion(false);
        waitingForHero.current = true;
        swiper.once("slideChange", resumeAfterHero);
        setPlaying(true);
      }, { once: true });
    }
    if (reduceMotion) {
      swiper.params.speed = 0;
      swiper.autoplay.stop();
    }
    setPlaying(swiper.autoplay.running);
  }

  function resumeAfterHero() {
    const swiper = swiperRef.current;
    if (!waitingForHero.current || !swiper || swiper.destroyed) return;
    waitingForHero.current = false;
    swiper.autoplay.start();
  }

  function toggleAutoplay() {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;
    if (waitingForHero.current) {
      waitingForHero.current = false;
      setPlaying(false);
      return;
    }
    if (swiper.autoplay.running) swiper.autoplay.stop();
    else {
      setReducedMotion(false);
      swiper.autoplay.start();
    }
    setPlaying(swiper.autoplay.running);
  }

  return (
    <DepthSection id="hero" className="hero-stage relative isolate overflow-hidden text-white" label={content[locale].home.heroTitle} roleDescription="carousel">

      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-layout mx-auto w-[min(88%,1600px)]" dir="ltr">
        <div key={active} className="hero-copy hero-copy-enter relative z-10" dir={isPersian ? "rtl" : "ltr"}>
          <p className="text-xs font-medium uppercase tracking-[.2em] text-white/65">{current.eyebrow[locale]}</p>
          <h1 className={`mt-7 font-light ${isPersian ? "text-[clamp(2.8rem,5.6vw,5.5rem)] leading-[1.4]" : "text-[clamp(3rem,6.2vw,6.3rem)] leading-[1.05] tracking-[-.05em]"}`}>{current.title[locale]}</h1>
          <p className="mt-7 max-w-[25rem] text-sm leading-8 text-white/70 sm:text-base">{current.body[locale]}</p>
          <div className="mt-8 sm:mt-10">
            <Link href={`/${locale}/${current.href}`} className="hero-cta">
              <span className="hero-cta-label">{current.cta[locale]}</span>

            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <Swiper
            dir="ltr"
            className="hero-swiper h-full w-full"
            modules={[Autoplay, EffectFade, A11y, Keyboard]}
            keyboard={{ enabled: true, onlyInViewport: true }}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={1000}
            loop
            autoplay={{ delay: 3200, waitForTransition: false, disableOnInteraction: false }}
            onSwiper={connectSwiper}
            onRealIndexChange={(swiper) => {
              setOutgoing(active);
              setActive(swiper.realIndex % slides.length);
            }}
            onSlideChangeTransitionEnd={() => setOutgoing(null)}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={slide.image}>
                <Image
                  onLoad={index === 0 && playing && !reducedMotion ? resumeAfterHero : undefined}
                  onError={index === 0 && playing && !reducedMotion ? resumeAfterHero : undefined}
                  style={{ background: `center / cover url(${slide.poster})` }}
                  src={(active === index || outgoing === index) && playing && !reducedMotion ? `${slide.image}?v=single-play` : slide.poster}
                  alt={slide.alt[locale]}
                  fill
                  unoptimized
                  preload={index === 0}
                  sizes="100vw"
                  className="hero-motion-image object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hero-controls relative z-10 flex items-center gap-4" role="group" aria-label={labels[locale].slides}>
          <span className="text-xs tabular-nums text-white/80">{String(active + 1).padStart(2, "0")}</span>
          <div className="flex flex-1 items-center gap-2">
            {slides.map((slide, index) => (
              <button key={slide.image} type="button" onClick={() => swiperRef.current?.slideToLoop(index)} aria-label={slide.eyebrow[locale]} aria-pressed={active === index} className="group flex h-11 flex-1 items-center">
                <span aria-hidden="true" className={`h-[3px] w-full transition-colors duration-500 ${active === index ? "bg-white" : "bg-white/25 group-hover:bg-white/60"}`} />
              </button>
            ))}
          </div>
          <span className="text-xs tabular-nums text-white/50">{String(slides.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => swiperRef.current?.slideNext()} aria-label={nextLabel} title={nextLabel} className="hero-slide-next grid size-11 shrink-0 place-items-center rounded-full border border-white/30 transition hover:border-white hover:bg-white hover:text-[#0b1628]">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" onClick={toggleAutoplay} aria-label={playing ? labels[locale].pause : labels[locale].play} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/25 text-xs transition hover:bg-white/10">
            <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
          </button>
        </div>
      </div>
    </DepthSection>
  );
}
