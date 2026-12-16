"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "@/components/photo";
import type { Locale } from "@/lib/site";

const clips = ["artist-at-work", "hands-in-creation", "sculpture-details"];
const controls = {
  fa: { play: "پخش ویدیو", pause: "توقف ویدیو", next: "عکس بعدی", prev: "عکس قبلی" },
  en: { play: "Play video", pause: "Pause video", next: "Next photo", prev: "Previous photo" },
  tr: { play: "Videoyu oynat", pause: "Videoyu duraklat", next: "Sonraki fotoğraf", prev: "Önceki fotoğraf" },
};

function StudioClip({ file, active, locale }: { file: string; active: boolean; locale: Locale }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const paused = useRef(false);

  useEffect(() => {
    const video = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!visible || !active || document.hidden || paused.current || reduced.matches) video.pause();
      else void video.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      video.pause();
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [active]);

  function toggle() {
    const video = ref.current!;
    paused.current = !video.paused;
    if (paused.current) video.pause();
    else void video.play().catch(() => {});
  }

  return (
    <div className="bio-clip" inert={!active}>
      <video ref={ref} muted playsInline loop preload="none" aria-hidden="true"
        poster={`/media/v1/${file}-960.webp`} src={`/media/v1/${file}.mp4`}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" onClick={toggle} aria-label={playing ? controls[locale].pause : controls[locale].play}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M4 2h3v14H4zM11 2h3v14h-3z" : "M4 2v14l12-7z"} />
        </svg>
      </button>
    </div>
  );
}

export function StudioStory({ locale, children }: { locale: Locale; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const wide = matchMedia("(min-width: 850px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
    const chapters = Array.from(root.current!.querySelectorAll(".bio-chapter"));
    let frame = 0;
    function measure() {
      frame = 0;
      const next = chapters.findIndex(chapter => chapter.getBoundingClientRect().bottom > window.innerHeight / 2);
      setCurrent(next < 0 ? chapters.length - 1 : next);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    function stop() {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
    function layout() {
      stop();
      if (!wide.matches) return setCurrent(null);
      measure();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    }
    layout();
    wide.addEventListener("change", layout);
    return () => {
      stop();
      wide.removeEventListener("change", layout);
    };
  }, []);

  return (
    <div className="bio-wrap bio-story" ref={root}>
      {Children.map(children, (chapter, i) => (
        <div className="bio-part">
          {chapter}
          <StudioClip locale={locale} file={clips[i]} active={current === null || current === i} />
        </div>
      ))}
    </div>
  );
}

const photos = [
  { file: "gallery", width: 1920, height: 1194 },
  { file: "exhibition", width: 400, height: 600 },
  { file: "sculptures", width: 400, height: 600 },
  { file: "event", width: 2048, height: 2048 },
];

export function ExhibitionAlbum({ locale, captions }: { locale: Locale; captions: string[] }) {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const t = controls[locale];
  const step = (delta: number) => setIndex(i => (i + delta + photos.length) % photos.length);
  const forward = locale === "fa" ? -1 : 1;
  const number = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });

  return (
    <div className="bio-reel" onKeyDown={e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        step(e.key === "ArrowRight" ? forward : -forward);
      }
    }}>
      <div className="bio-display"
        onTouchStart={({ touches }) => {
          start.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!start.current) return;
          const dx = changedTouches[0].clientX - start.current.x;
          const dy = changedTouches[0].clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) step(dx < 0 ? forward : -forward);
        }}>
        {photos.map(({file, width, height}, i) => (
          <Image key={file} src={`/images/about/${file}.jpg`} alt={captions[i]} width={width} height={height}
            style={{ background: "none" }} sizes="(min-width: 850px) 57vw, 90vw" aria-hidden={index !== i} />
        ))}
      </div>
      <div className="bio-picker">
        <p aria-live="polite" aria-atomic="true">
          <span className="bio-kicker"><bdi dir="ltr">{number.format(index + 1)} / {number.format(photos.length)}</bdi></span>
          {captions[index]}
        </p>
        <div className="bio-thumbs">
          {photos.map(({file, width, height}, i) => (
            <button key={file} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
              <Image src={`/images/about/${file}.jpg`} alt={captions[i]} width={width} height={height} sizes="100px" />
            </button>
          ))}
        </div>
        <div className="bio-buttons">
          {[-1, 1].map(delta => (
            <button key={delta} type="button" aria-label={delta < 0 ? t.prev : t.next} onClick={() => step(delta)}>
              <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M2 12h19m-7-7 7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
