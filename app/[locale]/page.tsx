import { ScrollGallery } from "@/components/scroll-gallery";
import Link from "next/link";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { SiteHeader } from "@/components/site-header";
import { content, navItems } from "@/lib/content";
import { isLocale, localeUrl, locales, type Locale } from "@/lib/site";

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params;
  const locale: Locale = isLocale(value) ? value : "fa";
  const t = content[locale];
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: t.artist, url: localeUrl(locale, "/"), mainEntityOfPage: localeUrl(locale, "/") };

  return (
    <main className="min-h-screen bg-paper text-ink dark:bg-night dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="relative">
        <SiteHeader locale={locale} overlay />
        <HeroSlideshow locale={locale} />
      </div>

      <ScrollGallery locale={locale} />

      <section className="border-y border-black/10 bg-white py-24 dark:border-white/10 dark:bg-white/[.03] md:py-32">
        <div className="mx-auto grid w-[min(92%,1200px)] gap-12 md:grid-cols-[.65fr_1.35fr]">
          <p className="section-label">{t.home.archiveLabel}</p>
          <div><h2 className="display-title text-5xl font-light leading-[1.05] sm:text-7xl">{t.home.archiveTitle}</h2><p className="mt-8 max-w-2xl text-lg leading-9 text-black/55 dark:text-white/55">{t.home.archiveBody}</p><Link href={`/${locale}/portfolio/`} className="mt-9 inline-block border-b border-current pb-1 text-sm uppercase tracking-[.16em]">{locale === "tr" ? navItems[1].label.tr : "Portfolio"}</Link></div>
        </div>
      </section>

      <footer className="border-t border-black/10 py-8 text-sm text-black/45 dark:border-white/10 dark:text-white/45"><div className="mx-auto flex w-[min(92%,1440px)] flex-col justify-between gap-3 sm:flex-row"><p>© {new Date().getFullYear()} {t.artist}</p><p>{t.footer}</p></div></footer>
    </main>
  );
}
