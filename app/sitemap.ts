import type { MetadataRoute } from "next";
import { languageAlternates, localeUrl, locales, siteUrl } from "@/lib/site";
import { sitePaths } from "@/lib/content";
import { collectionPaths } from "@/lib/pages";
import { portfolioImages } from "@/lib/catalogue";
import { stories } from "@/lib/journal";
import { filmLanguages } from "@/lib/film";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...sitePaths, ...collectionPaths, "blog", ...stories.map(story => "blog/" + story.slug)].flatMap((path) => {
    const entry = stories.find(story => path === "blog/" + story.slug);
    const suffix = path ? `/${path}/` : "/";
    return locales.map((locale) => ({
      url: localeUrl(locale, suffix),
      lastModified: entry?.modified ?? entry?.published,
      images: portfolioImages(path, locale)?.map(image => siteUrl + image),
      alternates: { languages: languageAlternates(suffix) },
    }));
  });
  return [...pages, ...locales.map(locale => ({
    url: filmLanguages[locale],
    alternates: { languages: filmLanguages },
  }))];
}
