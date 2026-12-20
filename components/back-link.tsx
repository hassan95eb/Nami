"use client";

import Link from "next/link";
import type { Locale } from "@/lib/site";

type BrowserNavigation = {
  currentEntry: { index: number } | null;
  entries(): { url: string | null }[];
};

// Skip in-page anchors. Only traverse history when the destination is known.
function previousPage() {
  const { navigation } = window as Window & { navigation?: BrowserNavigation };
  if (!navigation?.currentEntry) return 0;
  const current = navigation.currentEntry.index;
  const entries = navigation.entries();
  for (let i = current - 1; i >= 0; i--) {
    const url = entries[i]?.url;
    if (!url) break;
    const previous = new URL(url);
    if (previous.origin !== location.origin) break;
    if (previous.pathname !== location.pathname) return i - current;
  }
  return 0;
}

export function BackLink({ locale, path }: { locale: Locale; path: string }) {
  const label = { fa: "بازگشت", en: "Back", tr: "Geri" }[locale];
  const parent = path.startsWith("/portfolio/") && path !== "/portfolio/" ? "portfolio/"
    : path.startsWith("/blog/") && path !== "/blog/" ? "blog/"
    : path.startsWith("/reader/") ? "catalogues/" : "";

  return (
    <Link href={`/${locale}/${parent}`} replace aria-label={label} title={label}
      className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 text-sm hover:underline underline-offset-4"
      onNavigate={event => {
        const offset = previousPage();
        if (offset) {
          event.preventDefault();
          window.history.go(offset);
        }
      }}>
      <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
        <path d="M20 12H4m7-7-7 7 7 7" />
      </svg>
      <span className={path.startsWith("/reader/") ? "" : "hidden sm:inline"}>{label}</span>
    </Link>
  );
}
