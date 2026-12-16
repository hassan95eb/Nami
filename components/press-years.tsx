"use client";

import { Children, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/site";

const copy = {
  fa: { filter: "نمایش بر اساس سال", all: "همه", count: "مطلب" },
  en: { filter: "Filter by year", all: "All", count: "articles" },
  tr: { filter: "Yıla göre filtrele", all: "Tümü", count: "yazı" },
};

export function PressYears({ locale, years, children }: { locale: Locale; years: string[]; children: ReactNode }) {
  const [year, setYear] = useState("");
  const t = copy[locale];
  const number = new Intl.NumberFormat(locale, { useGrouping: false });
  const entries = Children.toArray(children).filter((_, i) => !year || years[i] === year);

  return (
    <div className="press-feed">
      <div className="press-tools">
        <div role="group" aria-label={t.filter}>
          {["", ...new Set(years)].map(value => (
            <button type="button" key={value} aria-pressed={year === value} onClick={() => setYear(value)}>
              {value ? number.format(Number(value)) : t.all}
            </button>
          ))}
        </div>
        <span role="status" aria-atomic="true">
          {number.format(entries.length)} {locale === "en" && entries.length === 1 ? "article" : t.count}
        </span>
      </div>
      <div key={year} className="press-list">{entries}</div>
    </div>
  );
}
