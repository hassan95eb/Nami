"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { editions, labels } from "@/lib/editions";
import { content, navHref } from "@/lib/content";
import { ReadingIcon } from "./reading-icon";
import type { Locale } from "@/lib/site";
import "./book-reader.css";

const text = {
  fa: { back: "کاتالوگ‌ها", zoom: "بزرگ‌نمایی", fit: "اندازهٔ اصلی", jump: "رفتن به صفحه" },
  en: { back: "Catalogues", zoom: "Zoom in", fit: "Fit page", jump: "Go to page" },
  tr: { back: "Kataloglar", zoom: "Yakınlaştır", fit: "Sayfaya sığdır", jump: "Sayfaya git" },
};

type Edition = typeof editions[number];

export function BookReader({ locale, edition }: { locale: Locale; edition: Edition }) {
  const { id, pages, href } = edition;
  const t = { ...labels[locale], ...text[locale] };
  const pdfLabel = { fa: "باز کردن PDF اصلی در تب جدید", en: "Open original PDF in a new tab", tr: "Orijinal PDF’yi yeni sekmede aç" }[locale];
  const { previous, next } = content[locale].gallery;
  const [page, setPage] = useState(1);
  const [wide, setWide] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [from, setFrom] = useState<number | null>(null);
  const start = useRef({ x: 0, y: 0 });
  const spread = wide && id === "art" && !zoom;
  // Even-numbered pages sit to the left of the binding. Covers stand alone.
  const left = spread ? page - page % 2 : page;
  const right = spread ? left + 1 : page;
  const forward = from !== null && from < left;

  useEffect(() => {
    const media = matchMedia("(min-width: 780px) and (min-aspect-ratio: 11/10)");
    const resize = () => { setWide(media.matches); setFrom(null); };
    const sync = () => {
      const n = Number(new URLSearchParams(location.hash.slice(1)).get("page"));
      setPage(Number.isInteger(n) ? Math.max(1, Math.min(pages, n)) : 1);
      setFrom(null);
    };
    resize();
    sync();
    media.addEventListener("change", resize);
    window.addEventListener("hashchange", sync);
    return () => {
      media.removeEventListener("change", resize);
      window.removeEventListener("hashchange", sync);
    };
  }, [pages]);

  const go = useCallback((n: number, animate = false) => {
    if (n < 1 || n > pages || n === page) return;
    setFrom(animate && !zoom && !matchMedia("(prefers-reduced-motion: reduce)").matches ? left : null);
    setPage(n);
    history.replaceState(history.state, "", "#page=" + n);
  }, [left, page, pages, zoom]);

  const turn = useCallback((by: number) => {
    go(by > 0 ? right + 1 : left - 1, true);
  }, [go, left, right]);

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (event.target instanceof HTMLInputElement || event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.key === "ArrowRight") turn(1);
      if (event.key === "ArrowLeft") turn(-1);
      if (event.key === "Escape") setZoom(false);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [turn]);

  function sheet(n: number, side: string) {
    if (n < 1 || n > pages) return null;
    return <div className={"reader-sheet " + side}>
      <Image src={`/images/reader/${id}/${n}.webp`} alt={t.page + " " + n}
        width={id === "art" ? 1320 : 2400} height={id === "art" ? 1709 : 1350}
        loading="eager" draggable={false} />
    </div>;
  }

  return (
    <main className="reader">
      <header>
        <a href={navHref(locale, "catalogues")}><ReadingIcon name="book" />{t.back}</a>
        <h1>{t[id]}</h1>
        <a href={href} download><ReadingIcon name="download" />{t.download}</a>
      </header>
      <div className={zoom ? "reader-window enlarged" : "reader-window"} key={zoom ? page : "normal"}
        onTouchStart={e => { start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={e => {
          const dx = e.changedTouches[0].clientX - start.current.x;
          const dy = e.changedTouches[0].clientY - start.current.y;
          if (!zoom && Math.abs(dx) > Math.max(50, Math.abs(dy))) turn(dx < 0 ? 1 : -1);
        }}>
        <div dir="ltr" className={`reader-book ${id} ${spread ? "spread" : ""}`}
          data-cover={spread && !left ? "front" : spread && right > pages ? "back" : ""}>
          {sheet(left, "left")}
          {spread && sheet(right, "right")}
          {from !== null && <div key={left} aria-hidden="true" className={forward ? "turn forward" : "turn backward"}
            onAnimationEnd={e => { if (e.target === e.currentTarget) setFrom(null); }}>
            {spread && sheet(forward ? from : from + 1, forward ? "left fixed-leaf" : "right fixed-leaf")}
            <div className="moving-leaf">
              {sheet(from + (spread && forward ? 1 : 0), "front-face")}
              {spread && sheet(forward ? left : right, "back-face")}
            </div>
          </div>}
          {!zoom && <>
            {left > 1 && <button className="page-edge prev" aria-label={previous} onClick={() => turn(-1)} />}
            {right < pages && <button className="page-edge next" aria-label={next} onClick={() => turn(1)} />}
          </>}
        </div>
      </div>
      <footer dir="ltr" data-dev={process.env.NODE_ENV === "development" || undefined}>
        <button disabled={left <= 1} aria-label={previous} title={previous} onClick={() => turn(-1)}><ReadingIcon name="previous" /></button>
        <output>{Math.max(1,left)}{spread && left > 0 && right <= pages ? " – " + right : ""} / {pages}</output>
        <button disabled={right >= pages} aria-label={next} title={next} onClick={() => turn(1)}><ReadingIcon name="next" /></button>
        <input type="range" aria-label={t.jump} min={1} max={pages} value={page} onChange={e => go(Number(e.target.value))} />
        <button aria-label={zoom ? t.fit : t.zoom} title={zoom ? t.fit : t.zoom}
          onClick={() => { setFrom(null); setZoom(!zoom); }}><ReadingIcon name={zoom ? "fit" : "zoom"} /></button>
        <a className="reader-pdf" href={href + "#page=" + page} target="_blank" rel="noopener"
          aria-label={pdfLabel} title={pdfLabel}><ReadingIcon name="document" />PDF</a>
      </footer>
    </main>
  );
}
