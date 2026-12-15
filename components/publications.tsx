"use client";

import Image from "next/image";
import { useState } from "react";
import { editions, labels } from "@/lib/editions";
import { ReadingIcon } from "./reading-icon";
import type { Locale } from "@/lib/site";
import "./publications.css";

function Edition({ edition, locale }: { edition: typeof editions[number]; locale: Locale }) {
  const { id, href, pages, size, samples } = edition;
  const [index, setIndex] = useState(0);
  const t = labels[locale];
  const title = t[id];
  const reader = `/${locale}/reader/${id}/`;
  const portrait = id === "art";
  function move(by: number) {
    setIndex(i => (i + by + samples.length) % samples.length);
  }

  return (
    <section className={`edition edition-${id}`} aria-label={title}>
      <div className="edition-stage" dir="ltr">
        <button type="button" aria-label={t.prev + " · " + title} onClick={() => move(-1)}>
          <ReadingIcon name="previous" />
        </button>
        <a className="edition-book" href={reader + "#page=" + samples[index]} target="_blank" rel="noopener">
          {samples.map((page, i) => (
            <Image key={page} aria-hidden={i !== index} data-current={i === index}
              src={`/images/editions/${id}-${page}.webp`} alt={title + " · " + t.page + " " + page}
              width={portrait ? 742 : 960} height={portrait ? 960 : 540} />
          ))}
        </a>
        <button type="button" aria-label={t.next + " · " + title} onClick={() => move(1)}>
          <ReadingIcon name="next" />
        </button>
        <div className="edition-progress" aria-hidden="true">
          {samples.map((page, i) => <i key={page} data-current={i === index} />)}
        </div>
        <span className="sr-only" aria-live="polite">{t.page} {samples[index]}</span>
      </div>
      <div className="edition-info">
        <div>
          <h2>{title}</h2>
          <p>{pages} {t.pages} <bdi>PDF · {size}</bdi></p>
          {id === "portfolio" && (
            <a download href="/documents/parisa-nami-portfolio-web.pdf" className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">
              {{ fa: "دانلود نسخهٔ کم‌حجم", en: "Smaller download", tr: "Küçük dosyayı indir" }[locale]} <bdi>13.5 MB</bdi>
            </a>
          )}
        </div>
        <div className="edition-actions">
          <a href={reader} target="_blank" rel="noopener" aria-label={t.open + " " + title}>
            <ReadingIcon name="book" />{t.open}
          </a>
          <a download href={href} aria-label={t.download + " " + title} title={t.download}>
            <ReadingIcon name="download" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Publications({ locale }: { locale: Locale }) {
  return (
    <div className="editions">
      {editions.map(edition => <Edition key={edition.id} edition={edition} locale={locale} />)}
    </div>
  );
}
