import { CvRoadmap } from "@/components/cv-roadmap";
import { MediaArchive } from "@/components/media-archive";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtistAbout } from "@/components/artist-about";
import { ContactPanel } from "@/components/contact-panel";
import { ArtworkGallery } from "@/components/artwork-gallery";
import { SiteHeader } from "@/components/site-header";
import { artworks, content, labels, sitePaths } from "@/lib/content";
import { getPage } from "@/lib/pages";
import { isLocale, languageAlternates, localeUrl, locales, openGraphLocales, shareImage, siteUrl, type Locale } from "@/lib/site";

type Params = { locale: string; slug: string[] };

export function generateStaticParams() {
  return locales.flatMap((locale) => sitePaths.filter(Boolean).map((path) => ({ locale, slug: path.split("/") })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale: value, slug } = await params;
  const locale: Locale = isLocale(value) ? value : "fa";
  const path = slug.join("/");
  const page = getPage(path);
  if (!page) return {};
  const heading = path === "about" ? { fa: "زندگی‌نامه", en: "Biography", tr: "Biyografi" }[locale] : page.title[locale];
  const title = `${heading} | ${content[locale].artist}`;
  const description = page.intro[locale];
  return {
    title, description,
    alternates: { canonical: localeUrl(locale, `/${path}/`), languages: languageAlternates(`/${path}/`) },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
    openGraph: { images: [shareImage], type: "website", siteName: content[locale].artist, title, description, locale: openGraphLocales[locale], url: localeUrl(locale, `/${path}/`) },
  };
}

export default async function InteriorPage({ params }: { params: Promise<Params> }) {
  const { locale: value, slug } = await params;
  const locale: Locale = isLocale(value) ? value : "fa";
  const path = slug.join("/");
  const page = getPage(path);
  if (!page) notFound();
  const t = content[locale];
  const mediaKind = path === "press" ? "press" : path === "exhibitions-recognition" ? "exhibitions" : null;
  const isPortfolio = path === "portfolio";

  return (
    <main className="min-h-screen bg-paper text-ink dark:bg-night dark:text-white">
      {isPortfolio && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        name: page.title[locale],
        inLanguage: locale,
        url: localeUrl(locale, "/portfolio/"),
        about: { "@id": siteUrl + "/#artist", "@type": "Person", name: t.artist },
        image: artworks.map(({ image }) => siteUrl + image),
      }).replace(/</g, "\\u003c") }} />}
      <SiteHeader locale={locale} path={`/${path}/`} />
      {path !== "contact" && path !== "about" && <header className={isPortfolio ? "portfolio-heading" : "mx-auto w-[min(92%,1440px)] pb-20 pt-20 md:pb-28 md:pt-28"}>
        <p className="section-label">{locale === "tr" ? page.turkishEyebrow : page.eyebrow}</p>
        <div className="mt-7 grid gap-8 lg:grid-cols-[1.35fr_.65fr] lg:items-end">
          <h1 className="display-title max-w-5xl text-[clamp(3.5rem,8vw,8rem)] font-light leading-[.9] tracking-[-.045em]">{page.title[locale]}</h1>
          <p className="max-w-xl text-lg leading-9 text-black/55 dark:text-white/55">{page.intro[locale]}</p>
        </div>
      </header>}

      {page.image && !mediaKind && (
        <div className="relative mx-auto aspect-[16/8] w-[min(96%,1700px)] overflow-hidden bg-black/5 md:aspect-[16/7]">
          <Image src={page.image} alt={page.title[locale]} fill priority sizes="96vw" className="object-cover" />
        </div>
      )}

      {mediaKind ? <MediaArchive locale={locale} kind={mediaKind} /> : path === "about" ? <ArtistAbout locale={locale} page={page} /> : path === "contact" ? <ContactPanel locale={locale} title={page.title[locale]} intro={page.intro[locale]} /> : isPortfolio ? (
        <section className="mx-auto w-[min(92%,1440px)] pb-20 md:pb-28">
          <ArtworkGallery locale={locale} artworks={artworks} />
        </section>
      ) : path === "cv" ? <CvRoadmap sections={page.sections} locale={locale} /> : (
      <section className="mx-auto w-[min(92%,1200px)] py-20 md:py-28">
        <div className="divide-y divide-black/15 border-y border-black/15 dark:divide-white/15 dark:border-white/15">
          {page.sections.map((section, index) => {
            const row = <div className="grid gap-5 py-8 transition md:grid-cols-[70px_.8fr_1.2fr] md:items-start md:py-10"><span className="text-sm text-black/35 dark:text-white/35">0{index + 1}</span><h2 className="text-2xl font-light md:text-3xl">{section.title[locale]}</h2><div><p className="max-w-xl leading-8 text-black/70 dark:text-white/75">{section.body[locale]}</p>{section.source && <a className="mt-3 inline-block text-sm underline underline-offset-4" href={section.source.url} dir="ltr">{section.source.label} </a>}</div></div>;
            return section.href ? <Link key={section.title.en} href={`/${locale}/${section.href}/`} className="group block hover:opacity-55">{row}</Link> : <div key={section.title.en}>{row}</div>;
          })}
        </div>

      </section>
      )}

      <div className="mx-auto w-[min(92%,1200px)] pb-20 pt-8"><Link href={`/${locale}/`} className="inline-block border-b border-current pb-1 text-sm uppercase tracking-[.14em]">{labels[locale].back}</Link></div>
      <footer className="border-t border-black/10 py-8 text-sm text-black/45 dark:border-white/10 dark:text-white/45"><div className="mx-auto flex w-[min(92%,1440px)] flex-col justify-between gap-3 sm:flex-row"><p>© {new Date().getFullYear()} {t.artist}</p><p>{t.footer}</p></div></footer>
    </main>
  );
}
