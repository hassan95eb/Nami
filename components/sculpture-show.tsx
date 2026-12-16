"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { content } from "@/lib/content";
import type { Locale } from "@/lib/site";
import "./sculpture-show.css";

const slides = [
  { image: "dream", collection: 2 },
  { image: "majesty", collection: 0 },
  { image: "current", collection: 1 },
];

export function SculptureShow({ locale, title, names }: { locale: Locale; title: string; names: string[] }) {
  const [active, setActive] = useState(0);
  const start = useRef(0);
  const { previous, next } = content[locale].gallery;
  const copy = {
    fa: { line: "چوب، برنز و ردّ زمان", explore: "تماشای مجموعه", pdf: "کاتالوگ‌ها", collection: "از مجموعه" },
    en: { line: "Wood, bronze and traces of time", explore: "Explore series", pdf: "Catalogues", collection: "From the series" },
    tr: { line: "Ahşap, bronz ve zamanın izleri", explore: "Seriyi keşfet", pdf: "Kataloglar", collection: "Seri" },
  }[locale];
  const current = slides[active].collection;
  function move(by: number) {
    setActive(index => (index + by + slides.length) % slides.length);
  }
  return (
    <header className="showcase" onTouchStart={e => { start.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        const dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 65) move(dx < 0 ? 1 : -1);
      }}>
      {slides.map(({ image, collection }, i) => (
        <Image key={image} src={`/images/catalogue/${image}.webp`} alt={names[collection]}
          aria-hidden={i !== active} width={1200} height={1600} priority={i === 0}
          className={`show-photo show-${image}`} data-shown={i === active} />
      ))}
      <svg className="grain-lines" viewBox="0 0 300 700" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth=".8">
        {Array.from({length: 22}, (_, i) => (
          <path key={i} transform={`translate(${i * 7} 0)`} d={`M240 -20 C 290 180 ${25+i*4} 175 112 360 S 240 550 50 740`} />
        ))}
      </svg>
      <div className="show-copy">
        <span className="show-kicker">{locale === "fa" ? content.fa.artist : "PARISA NAMI"}</span>
        <h1>{title}</h1>
        <p>{copy.line}</p>
        <div className="show-actions">
          <a href={`#series-${current}`}><span aria-hidden="true">↓</span>{copy.explore}</a>
          <a href="#catalogues">{copy.pdf}</a>
        </div>
      </div>
      <div className="show-controls" dir="ltr">
        <button onClick={() => move(-1)} aria-label={previous}>←</button>
        <button onClick={() => move(1)} aria-label={next}>→</button>
        <span>{(active + 1).toLocaleString(locale, { minimumIntegerDigits: 2 })}</span>
        <div className="show-track"><i style={{ transform: `translateX(${active*100}%)` }} /></div>
        <span>{slides.length.toLocaleString(locale, { minimumIntegerDigits: 2 })}</span>
      </div>
      <a className="show-credit" href={`#series-${current}`} aria-live="polite">
        <small>{copy.collection}</small> {names[current]}
      </a>
    </header>
  );
}
