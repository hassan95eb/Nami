import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/lib/content";
import { filmLanguages, filmPaths } from "@/lib/film";
import { openGraphLocales, socialImage, type Locale } from "@/lib/site";
import { SiteHeader } from "./site-header";
import { PageTrail } from "./page-trail";
import "./film.css";

const imdb = "https://www.imdb.com/title/tt30747531/";
const film = {
  fa: {
    title: "مکنون", other: "Latent (for her)", format: "فیلم کوتاه", year: "۲۰۲۳",
    details: "ایران  ·  فارسی  ·  ۲۵ دقیقه",
    description: "پریسا نامی در تولید فیلم کوتاه «مکنون» به کارگردانی کامران حسین‌زاده به‌عنوان سرمایه‌گذار همکاری کرد.",
    synopsis: "در «مکنون»، مرواریدی در دل صدف استعاره‌ای از زندگی زنان در میان محدودیت‌های اجتماعی است. فیلم در قالب یک داستان عاشقانه می‌پرسد چه کسی مرزهای انتخاب یک زن را تعیین می‌کند.",
    director: "کارگردان", writer: "نویسنده", investor: "سرمایه‌گذار",
    directorName: "کامران حسین‌زاده", writerName: "احمد کیا",
    reference: "مشخصات فیلم در IMDb", cv: "رزومهٔ پریسا نامی",
  },
  en: {
    title: "Latent (for her)", other: "مکنون", format: "Short film", year: "2023",
    details: "Iran  ·  Persian  ·  25 min",
    description: "Parisa Nami was an investor in Latent (for her), a short film directed by Kamran Hosseinzadeh.",
    synopsis: "A pearl enclosed in a shell is the film’s central metaphor for the constraints placed on women. Through a love story, Latent asks who gets to set the limits of a woman’s choices.",
    director: "Director", writer: "Screenwriter", investor: "Investor",
    directorName: "Kamran Hosseinzadeh", writerName: "Ahmad Kia",
    reference: "Film details on IMDb", cv: "Parisa Nami’s CV",
  },
  tr: {
    title: "Latent (for her)", other: "مکنون", format: "Kısa film", year: "2023",
    details: "İran  ·  Farsça  ·  25 dk.",
    description: "Parisa Nami, Kamran Hosseinzadeh’in yönettiği Latent (for her) adlı kısa filme yatırımcı olarak katkıda bulundu.",
    synopsis: "Film, kadınların yaşamını kuşatan kısıtlamaları bir istiridye kabuğunun içindeki inci imgesiyle anlatıyor. Bir aşk hikâyesi üzerinden, bir kadının seçimlerinin sınırlarını kimin belirlediğini soruyor.",
    director: "Yönetmen", writer: "Senarist", investor: "Yatırımcı",
    directorName: "Kamran Hosseinzadeh", writerName: "Ahmad Kia",
    reference: "IMDb’de film bilgileri", cv: "Parisa Nami’nin özgeçmişi",
  },
};

export function filmMetadata(locale: Locale): Metadata {
  const t = film[locale];
  const title = `${t.title} · ${t.format} (${t.year}) | ${content[locale].artist}`;
  const images = [socialImage("latent-film", title)];
  const url = filmLanguages[locale];
  return {
    title, description: t.description,
    robots: { index: true, follow: true },
    alternates: { canonical: url, languages: filmLanguages },
    openGraph: { title, url, images, type: "video.movie", locale: openGraphLocales[locale], description: t.description },
    twitter: { card: "summary_large_image", images, title, description: t.description },
  };
}

export function FilmPage({ locale }: { locale: Locale }) {
  const t = film[locale];
  const movie = {
    "@context": "https://schema.org", "@type": "Movie",
    name: t.title, alternateName: t.other, description: t.synopsis, sameAs: imdb,
    url: filmLanguages[locale], image: socialImage("latent-film", t.title).url, dateCreated: "2023", inLanguage: "fa", duration: "PT25M",
    director: { "@type": "Person", name: t.directorName },
    author: { "@type": "Person", name: t.writerName },
  };
  return (
    <main className="min-h-screen bg-paper text-ink dark:bg-night dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(movie).replace(/</g, "\\u003c") }} />
      <SiteHeader locale={locale} path={filmPaths} />
      <article className="film">
        <header className="film-cover">
          <svg viewBox="0 0 500 400" aria-hidden="true">
            <defs>
              <radialGradient id="nacre" cx=".33" cy=".27" r=".8">
                <stop stopColor="#fffef3"/><stop offset=".32" stopColor="#efe1bb"/>
                <stop offset=".77" stopColor="#97703d"/><stop offset=".93" stopColor="#503824"/>
                <stop offset="1" stopColor="#d9b27b"/>
              </radialGradient>
            </defs>
            <g fill="none" stroke="#eace95" strokeWidth=".8">
              {Array.from({ length: 32 }, (_, i) => (
                <ellipse key={i} cx="250" cy="200" rx={116 + i * 4} ry={66 + i * 2}
                  transform={`rotate(${-54 + i * 1.6} 250 200)`} opacity={.7 - i * .016}/>
              ))}
            </g>
            <circle cx="250" cy="200" r="48" fill="url(#nacre)"/>
          </svg>
          <div>
            <p>{t.format}　/　{t.year}</p>
            <h1>{t.title}</h1>
            <p lang={locale === "fa" ? "en" : "fa"}><bdi>{t.other}</bdi></p>
            <p>{t.details}</p>
          </div>
        </header>
        <div className="film-notes">
          <div><p>{t.description}</p><p>{t.synopsis}</p></div>
          <dl>
            <div><dt>{t.director}</dt><dd>{t.directorName}</dd></div>
            <div><dt>{t.writer}</dt><dd>{t.writerName}</dd></div>
            <div><dt>{t.investor}</dt><dd>{content[locale].artist}</dd></div>
          </dl>
        </div>
        <footer>
          <Link className="reference-button" href={`/${locale}/cv/`}>{t.cv}</Link>
          <a className="home-text-link" href={imdb}>{t.reference}</a>
        </footer>
        <PageTrail locale={locale} title={t.title} url={filmLanguages[locale]} />
      </article>
    </main>
  );
}
