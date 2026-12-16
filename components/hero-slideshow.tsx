"use client";

import Image from "@/components/photo";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { EffectFade, A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import { content, labels } from "@/lib/content";
import type { Locale } from "@/lib/site";

const slides = [
  {
    image: "/media/v1/artist-at-work",
    poster: "/images/hero/artist-at-work.jpg",
    title: { fa: "پریسا نامی", en: "PARISA NAMI", tr: "PARISA NAMI" },
    eyebrow: { fa: "هنرمند و مجسمه‌ساز", en: "ARTIST & SCULPTOR", tr: "SANATÇI & HEYKELTIRAŞ" },
    body: { fa: "در آتلیه پریسا نامی؛ جایی که خیال، شکل می‌گیرد و به اثری تازه تبدیل می‌شود.", en: "Inside Parisa Nami’s studio, where imagination takes shape and becomes a new work.", tr: "Parisa Nami’nin atölyesinde, hayal gücünün biçim alıp yeni bir esere dönüştüğü yerde." },
    alt: { fa: "نمای متحرک پریسا نامی هنگام کار در آتلیه", en: "Animated portrait of Parisa Nami working in her studio", tr: "Parisa Nami’nin atölyesinde çalışırken hareketli portresi" },
    href: "about/",
    cta: { fa: "آشنایی با هنرمند", en: "Meet the artist", tr: "Sanatçıyı tanıyın" },
  },
  {
    image: "/media/v1/hands-in-creation",
    poster: "/images/hero/hands-in-creation.jpg",
    title: { fa: "لحظه خلق", en: "IN THE MAKING", tr: "YARATIM ANI" },
    eyebrow: { fa: "از دست‌ها تا فرم", en: "FROM HANDS TO FORM", tr: "ELLERDEN BİÇİME" },
    body: { fa: "هر ریزه‌کاری حاصل یک لمس و یک انتخاب است؛ تماشای شکل‌گیری اثر از نزدیک.", en: "Every detail begins with a touch and a choice. A closer look at a work taking shape.", tr: "Her ayrıntı bir dokunuş ve bir seçimle başlar. Biçim alan bir esere yakından bakış." },
    alt: { fa: "نمای متحرک دست‌های پریسا نامی هنگام کار روی مجسمه", en: "Animated detail of Parisa Nami’s hands working on a sculpture", tr: "Parisa Nami’nin bir heykel üzerinde çalışan ellerinin hareketli detayı" },
    href: "portfolio/",
    cta: { fa: "کشف آثار", en: "Explore the works", tr: "Eserleri keşfet" },
  },
  {
    image: "/media/v1/sculpture-details",
    poster: "/images/hero/sculpture-details.jpg",
    title: { fa: "جانِ اثر", en: "A CLOSER LOOK", tr: "YAKINDAN BAKIŞ" },
    eyebrow: { fa: "نگاه از نزدیک", en: "THE ART OF DETAIL", tr: "AYRINTININ SANATI" },
    body: { fa: "بافت، نور و فرم در کنار هم؛ روایتی نزدیک از جهان مجسمه‌های پریسا نامی.", en: "Texture, light and form come together. An intimate view of Parisa Nami’s sculptural world.", tr: "Doku, ışık ve biçim bir arada. Parisa Nami’nin heykel dünyasına samimi bir bakış." },
    alt: { fa: "نمای نزدیک و متحرک مجسمه با حضور پریسا نامی در پس‌زمینه", en: "Animated sculpture detail with Parisa Nami in the background", tr: "Arka planda Parisa Nami ile hareketli heykel detayı" },
    href: "portfolio/",
    cta: { fa: "مشاهده مجسمه‌ها", en: "View sculptures", tr: "Heykelleri görün" },
  },
];

export function HeroSlideshow({ locale }: { locale: Locale }) {
  const stage = useRef<HTMLElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const isPersian = locale === "fa";
  const current = slides[active];
  const nextLabel = { fa: "اسلاید بعدی", en: "Next slide", tr: "Sonraki slayt" }[locale];

  function connectSwiper(swiper: SwiperInstance) {
    swiperRef.current = swiper;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPlaying(!reduced);
    const intro = document.querySelector<HTMLDialogElement>("#home-intro[open]");
    if (reduced) {
      swiper.params.speed = 0;
      intro?.dispatchEvent(new Event("motion-ready"));
    }
    const poster = swiper.el.querySelector("img");
    const posterReady = () => intro?.dispatchEvent(new Event("poster-ready"));
    poster?.decode().then(posterReady, posterReady);
    if (!intro) return setVisible(true);
    swiper.keyboard.disable();
    intro.addEventListener("close", () => {
      if (swiper.destroyed) return;
      swiper.keyboard.enable();
      setVisible(true);
    }, { once: true });
  }

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    const sync = () => setInView(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= .15;
      sync();
    }, { threshold: [0, .15] });
    const updateMotion = () => {
      if (motion.matches) setPlaying(false);
      if (swiperRef.current) swiperRef.current.params.speed = motion.matches ? 0 : 1000;
    };
    observer.observe(root);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", updateMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!playing || (visible && !inView)) return;
    const video = videos.current[active];
    const next = videos.current[(active + 1) % slides.length];
    if (!video || !next) return;
    const abort = new AbortController();
    const { signal } = abort;
    const prepare = (clip: HTMLVideoElement) => new Promise<void>((resolve) => {
      if (clip.readyState >= 4 || clip.error) return resolve();
      const done = () => { clearTimeout(timer); resolve(); };
      const timer = window.setTimeout(done, 10000);
      signal.addEventListener("abort", done, { once: true });
      clip.addEventListener("canplaythrough", done, { signal });
      clip.addEventListener("error", done, { signal });
      if (!clip.src) {
        const ext = clip.canPlayType('video/webm; codecs="vp9"') ? "webm" : "mp4";
        clip.src = clip.dataset.base + "." + ext;
      }
    });
    let timer: number | undefined;
    async function run(clip: HTMLVideoElement, upcoming: HTMLVideoElement) {
      await prepare(clip);
      if (signal.aborted) return;
      if (!visible) {
        document.querySelector("#home-intro")?.dispatchEvent(new Event("motion-ready"));
        return;
      }
      if (clip.ended) clip.currentTime = 0;
      void clip.play().catch(() => { /* Keep the poster if autoplay is blocked. */ });
      // Leave the last frame in place briefly so the caption can be read.
      const dwell = new Promise<void>(resolve => { timer = window.setTimeout(resolve, 4500); });
      await Promise.all([dwell, prepare(upcoming)]);
      if (!signal.aborted) swiperRef.current?.slideNext();
    }
    void run(video, next);
    return () => {
      abort.abort();
      clearTimeout(timer);
      video.pause();
    };
  }, [active, playing, visible, inView]);

  return (
    <section ref={stage} id="hero" className="hero-stage relative isolate overflow-hidden text-white" aria-label={content[locale].home.heroTitle} aria-roledescription="carousel">
      <div className="hero-layout mx-auto w-[min(88%,1600px)]" dir="ltr">
        <div key={active} className="hero-copy hero-copy-enter relative z-10" dir={isPersian ? "rtl" : "ltr"}>
          <p className="text-xs font-medium uppercase tracking-[.2em] text-white/65">{current.eyebrow[locale]}</p>
          <h1 className={`mt-7 font-light ${isPersian ? "text-[clamp(2.8rem,5.6vw,5.5rem)] leading-[1.4]" : "text-[clamp(3rem,6.2vw,6.3rem)] leading-[1.05] tracking-[-.05em]"}`}>{current.title[locale]}</h1>
          <p className="mt-7 max-w-[25rem] text-sm leading-8 text-white/70 sm:text-base">{current.body[locale]}</p>
          <div className="mt-8 sm:mt-10">
            <Link href={`/${locale}/${current.href}`} className="hero-cta" onFocus={() => setPlaying(false)}>
              <span className="hero-cta-label">{current.cta[locale]}</span>
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-shade" aria-hidden="true" />
          <Swiper
            dir="ltr"
            className="hero-swiper h-full w-full"
            modules={[EffectFade, A11y, Keyboard]}
            keyboard={{ enabled: true, onlyInViewport: true, pageUpDown: false }}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={1000}
            loop
            onSwiper={connectSwiper}
            onRealIndexChange={swiper => {
              const target = videos.current[swiper.realIndex];
              if (target) target.currentTime = 0;
              setActive(swiper.realIndex);
            }}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={slide.image}>
                <Image src={slide.poster} alt={slide.alt[locale]} fill preload={index === 0}
                  sizes="100vw" className="hero-motion-image object-cover" />
                <video ref={el => { videos.current[index] = el; }}
                  data-base={slide.image} preload="auto" muted playsInline aria-hidden="true"
                  className="hero-motion-image absolute inset-0 size-full object-cover opacity-0"
                  onPlaying={e => e.currentTarget.classList.remove("opacity-0")}
                  onError={e => e.currentTarget.classList.add("opacity-0")} />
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
          <button type="button" onClick={() => setPlaying(value => !value)} aria-label={playing ? labels[locale].pause : labels[locale].play} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/25 text-xs transition hover:bg-white/10">
            <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
