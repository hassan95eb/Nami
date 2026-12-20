import { birds } from "./birds";
import { faces } from "./faces";
import { tree } from "./tree";
import { languageAlternates, localeUrl, openGraphLocales, socialImage, type Locale } from "../site";
import type { Metadata } from "next";

export const journal = {
  fa: { blog: "وبلاگ", name: "وبلاگ پریسا نامی", home: "خانه", intro: "یادداشت‌هایی درباره مجسمه‌های پریسا نامی، از بافت چوب و درخشش برنز تا نقش هنر در فضای شهری.", read: "خواندن مقاله", time: "دقیقه مطالعه", more: "مقاله‌های دیگر", toc: "در این مقاله", sources: "منابع و تصاویر", related: "دیدن آثار مرتبط", date: "تاریخ نگارش" },
  en: { blog: "Blog", name: "Parisa Nami Blog", home: "Home", intro: "Essays on Parisa Nami’s sculpture, from the grain of wood and the gleam of bronze to the place of art in the city.", read: "Read article", time: "min read", more: "More articles", toc: "In this article", sources: "Sources and images", related: "Explore related works", date: "Written on" },
  tr: { blog: "Blog", name: "Parisa Nami’nin Blogu", home: "Ana sayfa", intro: "Ahşabın dokusundan bronzun ışıltısına, kentte sanatın yerine kadar Parisa Nami’nin eserlerine yakından bakan yazılar.", read: "Yazıyı oku", time: "dk okuma", more: "Diğer yazılar", toc: "Bu yazıda", sources: "Kaynaklar ve görseller", related: "İlgili eserler", date: "Yazım tarihi" },
};

const entries = [
  { written: "2026-12-15", published: "2026-12-15", slug: "birds-of-dream", versions: birds, cover: "dream", details: ["catalogue/naz"], related: "portfolio/birds-of-dream/", sources: [["portfolio",6],["art",35],["art",47],["art",51]] },
  { written: "2026-12-15", published: "2026-12-15", slug: "endless-face", versions: faces, cover: "scream", details: ["catalogue/broken"], related: "portfolio/characters/", sources: [["portfolio",8],["art",10],["art",12],["art",15]] },
  { written: "2026-12-15", published: "2026-12-15", slug: "tree-of-life", versions: tree, cover: "tree", details: ["journal/977","journal/982"], related: "portfolio/urban-design/#tree-of-life", sources: [["portfolio",11],["portfolio",13]] },
] as const;

// Add a publication date only after the first public release of each story.
// A later editorial change gets its own date. Build times are not content dates.
type EditorialDates = { published?: string; modified?: string };
export type Entry = typeof entries[number] & EditorialDates;
export const stories: Entry[] = [...entries].sort((a, b) => b.written.localeCompare(a.written));

export const blogPath = (article?: Entry) => article ? `/blog/${article.slug}/` : "/blog/";
export const coverPath = (article: Entry) => `/images/journal/${article.cover}.jpg`;

export function meta(locale: Locale, article?: Entry): Metadata {
  const t = journal[locale];
  const story = article?.versions[locale];
  const title = story ? story.title + " | " + t.name : t.name;
  const description = story?.summary ?? t.intro;
  const path = blogPath(article);
  const url = localeUrl(locale, path);
  const image = socialImage(article?.slug ?? "blog", title);
  return {
    title, description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: { type: article ? "article" : "website", publishedTime: article?.published, modifiedTime: article?.modified, siteName: t.name, title, description, url, locale: openGraphLocales[locale], images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
