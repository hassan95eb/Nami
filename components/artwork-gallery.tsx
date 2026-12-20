"use client";

import Link from "next/link";
import Image from "@/components/photo";
import { useEffect, useRef, useState } from "react";
import { content, type Artwork } from "@/lib/content";
import type { Locale } from "@/lib/site";

function GalleryArrow({ label, previous, disabled, onClick }: {
  label: string;
  previous?: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" className="artwork-viewer-arrow" aria-label={label} title={label}
      aria-disabled={disabled} onClick={disabled ? undefined : onClick}>
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={previous ? "M20 12H4m7-7-7 7 7 7" : "M4 12h16m-7-7 7 7-7 7"} />
      </svg>
    </button>
  );
}

export function ArtworkGallery({ locale, artworks }: { locale: Locale; artworks: Artwork[] }) {
  const t = content[locale].gallery;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = selectedIndex !== null;
  const pictures = artworks.flatMap(art => [art, ...(art.views ?? []).map(image => ({ ...art, image }))]);
  const selected = open ? pictures[selectedIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function move(direction: number) {
    setSelectedIndex((index) => index === null ? null : Math.max(0, Math.min(pictures.length - 1, index + direction)));
  }

  return (
    <>
      <div className="artwork-grid">
        {artworks.map((art, index) => (
          <figure id={art.story ? art.id : undefined} key={art.id} className="scroll-mt-8">
          <button type="button" className={art.title ? "artwork-thumbnail catalogue-photo group" : "artwork-thumbnail group"} onClick={() => setSelectedIndex(pictures.indexOf(art))} aria-label={`${t.open} ${art.alt?.[locale] ?? art.title ?? index + 1}`} aria-haspopup="dialog">
            <Image src={art.image} alt={art.alt?.[locale] ?? art.title ?? `${t.image} ${index + 1}`} width={400} height={600} sizes="(max-width: 559px) 92vw, (max-width: 1023px) 44vw, 350px" className="h-auto w-full" />
            {art.views?.length && <span aria-hidden="true" className="absolute start-3 bottom-3 bg-black/75 px-2 py-1 text-xs text-white">
              {(art.views.length + 1).toLocaleString(locale)} {{ fa: "نما", en: "views", tr: "görsel" }[locale]}
            </span>}
            <span className="artwork-enlarge" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" /></svg>
            </span>
          </button>
          {art.title && <figcaption className="mx-auto mt-4 max-w-[400px]">
            <bdi className="text-base font-medium">{art.title}</bdi>
            {art.year && <span className="ms-2 text-sm opacity-75">{art.year}</span>}
            <p className="mt-1 text-sm leading-7 opacity-75">{art.details}</p>
            {art.story && <Link className="mt-2 inline-block py-2 text-sm underline underline-offset-4" href={`/${locale}/blog/${art.story}/`}>
              {{ fa: "داستان درخت زندگی", en: "The story behind the work", tr: "Eserin öyküsü" }[locale]}
            </Link>}
          </figcaption>}
          </figure>
        ))}
      </div>

      <dialog ref={dialogRef} className="artwork-viewer" aria-label={t.viewer} onCancel={(event) => { event.preventDefault(); setSelectedIndex(null); }} onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          move((event.key === "ArrowRight" ? 1 : -1) * (locale === "fa" ? -1 : 1));
        }
      }}>
        <div className="artwork-viewer-layout">
          <div className="artwork-viewer-toolbar">
            <span dir="ltr" aria-live="polite" aria-atomic="true" className="text-sm tabular-nums text-white/65">{(open ? selectedIndex + 1 : 0).toLocaleString(locale)} / {pictures.length.toLocaleString(locale)}</span>
            <button type="button" autoFocus className="artwork-viewer-button" onClick={() => setSelectedIndex(null)}>{t.close}<span aria-hidden="true">×</span></button>
          </div>
          <div className="artwork-viewer-stage" onClick={(event) => { if (event.target === event.currentTarget) setSelectedIndex(null); }}>
            <GalleryArrow label={t.previous} previous disabled={selectedIndex === 0} onClick={() => move(-1)} />
            {selected && <Image src={selected.image} alt={selected.alt?.[locale] ?? selected.title ?? `${t.image} ${selectedIndex! + 1}`} width={400} height={600} sizes="100vw" className="artwork-viewer-image" preload />}
            <GalleryArrow label={t.next} disabled={selectedIndex === pictures.length - 1} onClick={() => move(1)} />
          </div>
          {selected?.title && <p aria-live="polite" className="text-center text-sm text-white"><bdi>{selected.title}</bdi> {selected.year} · {selected.details}</p>}
        </div>
      </dialog>
    </>
  );
}
