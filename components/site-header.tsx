import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";
import { FullScreenMenu } from "./full-screen-menu";
import { content } from "@/lib/content";
import { languageNames, locales, type Locale } from "@/lib/site";

export function SiteHeader({ locale, overlay = false, path = "/" }: { locale: Locale; overlay?: boolean; path?: string | Record<Locale, string> }) {
  const t = content[locale];
  return (
    <header className={`${overlay ? "absolute text-white" : "relative border-b border-black/10 bg-paper text-ink dark:border-white/10 dark:bg-night dark:text-white"} inset-x-0 top-0 z-40`}>
      <div className={`mx-auto flex h-28 w-[min(94%,1600px)] items-center justify-between gap-2 sm:gap-6 ${overlay ? "border-b border-white/25" : ""}`}>
        <Link href={`/${locale}/`} className="flex shrink-0 flex-col items-center leading-none" aria-label={t.artist}>
          <Image
            src="/parisa-nami-logo.png"
            alt=""
            width={50}
            height={50}
            priority
            className={`size-12 object-contain ${overlay ? "" : "invert dark:invert-0"}`}
          />
          <span className="mt-2 block text-[.64rem] font-medium tracking-[.22em]">{t.artistLatin}</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-4">
          <nav aria-label={locale === "fa" ? "انتخاب زبان" : locale === "tr" ? "Dil seçimi" : "Language selection"} className="flex items-center" dir="ltr">
            {locales.map((language) => {
              const label = <><span className="sm:hidden">{language.toUpperCase()}</span><span className="hidden sm:inline">{languageNames[language]}</span></>;
              const className = `inline-flex min-h-11 items-center justify-center px-1.5 text-xs transition sm:px-2 ${language === locale ? "font-bold underline underline-offset-4" : "opacity-70 hover:opacity-100"}`;
              return language === locale ? (
                <span key={language} lang={language} aria-current="true" aria-label={languageNames[language]} className={className}>{label}</span>
              ) : (
                <Link key={language} href={typeof path === "string" ? `/${language}${path}` : path[language]} hrefLang={language} lang={language} aria-label={languageNames[language]} title={languageNames[language]} className={className}>{label}</Link>
              );
            })}
          </nav>
          <ThemeToggle label={t.theme} />
          <FullScreenMenu locale={locale} />
        </div>
      </div>
    </header>
  );
}
