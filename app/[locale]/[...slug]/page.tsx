import { CvRoadmap } from "@/components/cv-roadmap";
import { FilmPage, filmMetadata } from "@/components/film-page";
import { Publications } from "@/components/publications";
import { SculptureShow } from "@/components/sculpture-show";
import { collections } from "@/lib/catalogue";
import { MediaArchive } from "@/components/media-archive";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtistAbout } from "@/components/artist-about";
import { ContactPanel } from "@/components/contact-panel";
import { ArtworkGallery } from "@/components/artwork-gallery";
import { SiteHeader } from "@/components/site-header";
import { artworks, content, sitePaths } from "@/lib/content";
import { PageTrail } from "@/components/page-trail";
import { getPage } from "@/lib/pages";
import { isLocale, languageAlternates, localeUrl, locales, openGraphLocales, socialImage, siteUrl, type Locale } from "@/lib/site";

type Params = { locale: string; slug: string[] };
const biography = { fa: "زندگی‌نامه", en: "Biography", tr: "Biyografi" };

export function generateStaticParams() {
  return locales.flatMap((locale) => [
    ...sitePaths.filter(Boolean).map((path) => ({ locale, slug: path.split("/") })),
    ...(locale === "en" ? [] : [{ locale, slug: ["latent-film"] }]),
  ]);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale: value, slug } = await params;
  const locale: Locale = isLocale(value) ? value : "fa";
  const path = slug.join("/");
  if (path === "latent-film") return filmMetadata(locale);
  const page = getPage(path);
  if (!page) return {};
  const heading = path === "about" ? biography[locale] : page.title[locale];
  const title = `${heading} | ${content[locale].artist}`;
  const description = page.intro[locale];
  const image = socialImage(path, title);
  return {
    title, description,
    alternates: { canonical: localeUrl(locale, `/${path}/`), languages: languageAlternates(`/${path}/`) },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    openGraph: { images: [image], type: "website", siteName: content[locale].artist, title, description, locale: openGraphLocales[locale], url: localeUrl(locale, `/${path}/`) },
  };
}

export default async function InteriorPage({ params }: { params: Promise<Params> }) {
  const { locale: value, slug } = await params;
  const locale: Locale = isLocale(value) ? value : "fa";
  const path = slug.join("/");
  if (path === "latent-film" && locale !== "en") return <FilmPage locale={locale} />;
  const page = getPage(path);
  if (!page) notFound();
  const t = content[locale];
  const mediaKind = path === "press" ? "press" : path === "exhibitions-recognition" ? "exhibitions" : null;
  const isPortfolio = path === "portfolio";
  const series = isPortfolio ? collections(locale) : [];
  const url = localeUrl(locale, `/${path}/`);
  const heading = path === "about" ? biography[locale] : page.title[locale];
  const artist = { "@id": siteUrl + "/#artist", "@type": "Person", name: t.artist, url: localeUrl(locale, "/") };
  const type = isPortfolio ? "ImageGallery" : path === "about" ? "ProfilePage"
    : path === "contact" ? "ContactPage" : mediaKind ? "CollectionPage" : "WebPage";
  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    name: heading, description: page.intro[locale], inLanguage: locale, url,
    about: artist,
    mainEntity: path === "about" ? { ...artist, image: siteUrl + "/images/about/portrait.jpg" } : undefined,
    image: isPortfolio
      ? [...series.flatMap(group => group.works), ...artworks].map(art => siteUrl + art.image)
      : undefined,
  };

  return (
    <main className="min-h-screen bg-paper text-ink dark:bg-night dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <SiteHeader locale={locale} overlay={isPortfolio} path={`/${path}/`} />
      {isPortfolio && <SculptureShow locale={locale} title={page.title[locale]} names={series.map(s => s.name)} />}
      {!isPortfolio && path !== "contact" && path !== "about" && <header className="mx-auto w-[min(92%,1440px)] pb-20 pt-20 md:pb-28 md:pt-28">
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
        <>
          <div className="sculpture-room">
            {series.map(({ name, description, works }, index) => (
              <section id={`series-${index}`} key={name} className="series-room">
                <div className="series-note">
                  <span lang="en">0{index+1} &nbsp; / &nbsp; {["Endless Face","Flowing","Birds of Dream"][index]}</span>
                  <h2>{name}</h2>
                  <p>{description}</p>
                </div>
                <ArtworkGallery locale={locale} artworks={works} />
              </section>
            ))}
            <h2 className="my-10 text-3xl">{{ fa: "نماهای دیگر و جزئیات", en: "Further views and details", tr: "Diğer açılar ve detaylar" }[locale]}</h2>
            <ArtworkGallery locale={locale} artworks={artworks} />
          </div>
          <div id="catalogues" className="py-14"><Publications locale={locale} /></div>
        </>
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

      {path === "press" && (
        <div className="mx-auto w-[min(92%,1200px)] pt-10">
          <Link className="inline-block border-b border-current/50 py-2 text-lg" href={`/${locale}/blog/`}>
            {{ fa: "خواندن مقاله‌های وبلاگ پریسا نامی", en: "Read the Parisa Nami blog", tr: "Parisa Nami’nin blog yazılarını okuyun" }[locale]}
          </Link>
        </div>
      )}
      {path === "cv" && <Publications locale={locale} />}
      <div className="mx-auto w-[min(92%,1200px)] pb-8"><PageTrail locale={locale} title={heading} url={url} /></div>
      <footer className="border-t border-black/10 py-8 text-sm text-black/45 dark:border-white/10 dark:text-white/45"><div className="mx-auto flex w-[min(92%,1440px)] flex-col justify-between gap-3 sm:flex-row"><p>© {new Date().getFullYear()} {t.artist}</p><p>{t.footer}</p></div></footer>
    </main>
  );
}
