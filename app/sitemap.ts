import type { MetadataRoute } from "next";
import { languageAlternates, localeUrl, locales, siteUrl } from "@/lib/site";
import { artworks, sitePaths } from "@/lib/content";
import { collections } from "@/lib/catalogue";
import { stories } from "@/lib/journal";
import { filmLanguages } from "@/lib/film";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...sitePaths, "blog", ...stories.map(story => "blog/" + story.slug)].flatMap((path) => {
    const entry = stories.find(story => path === "blog/" + story.slug);
    const suffix = path ? `/${path}/` : "/";
    return locales.map((locale) => ({
      url: localeUrl(locale, suffix),
      lastModified: entry?.modified ?? entry?.published,
      images: path === "portfolio"
        ? [...collections(locale).flatMap(series => series.works), ...artworks].map(art => siteUrl + art.image)
        : undefined,
      alternates: { languages: languageAlternates(suffix) },
    }));
  });
  return [...pages, ...locales.map(locale => ({
    url: filmLanguages[locale],
    alternates: { languages: filmLanguages },
  }))];
}
