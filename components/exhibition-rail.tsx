"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/site";

const labels = {
  fa: ["نمایشگاه قبلی", "نمایشگاه بعدی"],
  en: ["Previous exhibition", "Next exhibition"],
  tr: ["Önceki sergi", "Sonraki sergi"],
};

export function ExhibitionRail({ locale, children }: { locale: Locale; children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = Children.count(children);
  const digits = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });

  function move(index: number) {
    const track = rail.current!;
    const item = track.children[index];
    if (!item) return;
    const edge = locale === "fa" ? "right" : "left";
    track.scrollBy({ left: item.getBoundingClientRect()[edge] - track.getBoundingClientRect()[edge] });
  }

  function measure() {
    const track = rail.current!;
    if (track.scrollWidth <= track.clientWidth) return;
    const edge = locale === "fa" ? "right" : "left";
    const x = track.getBoundingClientRect()[edge];
    const distances = Array.from(track.children, item => Math.abs(item.getBoundingClientRect()[edge] - x));
    setActive(distances.indexOf(Math.min(...distances)));
  }

  return (
    <>
      <div className="show-rail" ref={rail} id="selected-exhibitions" onScroll={measure}>
        {children}
      </div>
      <div className="show-navigation">
        <button type="button" aria-label={labels[locale][0]} aria-controls="selected-exhibitions"
          disabled={active === 0} onClick={() => move(active - 1)}>
          <Arrow />
        </button>
        <span aria-live="polite" aria-atomic="true" dir="ltr">
          {digits.format(active + 1)} <span>/</span> {digits.format(total)}
        </span>
        <button type="button" aria-label={labels[locale][1]} aria-controls="selected-exhibitions"
          disabled={active === total - 1} onClick={() => move(active + 1)}>
          <Arrow />
        </button>
      </div>
    </>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 12h19m-7-7 7 7-7 7" />
    </svg>
  );
}
