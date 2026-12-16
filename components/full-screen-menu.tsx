"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnalyticsChoice } from "./analytics";
import { SocialIcon } from "./social-icon";
import { socialLinks } from "@/lib/social";
import { content, navHref, navItems } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function FullScreenMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const t = content[locale];


  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onEscape = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onEscape);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onEscape); };
  }, [open]);

  const links = navItems.map((item) => ({
    href: navHref(locale, item.slug),
    label: item.label[locale],
  }));

  const overlay = open ? createPortal(
    <div className="fixed inset-0 z-[9999] flex h-[100dvh] w-screen overflow-y-auto bg-[#242422] text-white" role="dialog" aria-modal="true" aria-label={t.menu.open}>
      <button type="button" autoFocus onClick={() => setOpen(false)} aria-label={t.menu.close} className="absolute right-5 top-5 z-10 grid size-13 place-items-center rounded-full border border-white/50 text-3xl font-extralight leading-none transition hover:bg-white hover:text-black md:right-8 md:top-8">×</button>

      <div className="m-auto flex min-h-full w-full flex-col items-center justify-center px-4 pt-20 pb-8 text-center md:py-16">
        <nav className="flex flex-col items-center gap-3 md:gap-[clamp(0.5rem,1.5dvh,1rem)]" aria-label={t.menu.open}>
          {links.map((link) => <Link key={link.href} onClick={() => setOpen(false)} className="text-lg font-light uppercase tracking-[.14em] transition hover:text-white/45 md:text-2xl" href={link.href}>{link.label}</Link>)}
        </nav>
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <AnalyticsChoice locale={locale} />}

        <div className="mt-7 h-px w-20 bg-white/20" />
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {socialLinks.map(({ kind, label, href }) => (
            <a key={kind} href={href} dir="ltr" target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-4 text-sm text-white/90 transition-colors hover:border-[#dbbe83] hover:text-[#dbbe83] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dbbe83]">
              <SocialIcon kind={kind} />
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  ) : null;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-label={t.menu.open} className="group grid size-11 place-items-center rounded-full border border-current/25 transition hover:bg-current hover:text-[var(--menu-hover,#fff)]">
        <span className="flex w-5 flex-col gap-1.5" aria-hidden="true"><i className="h-px w-full bg-current" /><i className="h-px w-full bg-current" /><i className="h-px w-full bg-current" /></span>
      </button>

      {overlay}
    </>
  );
}
