import type { MetadataRoute } from "next";
import { languageAlternates, localeUrl, locales } from "@/lib/site";
import { sitePaths } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePaths.flatMap((path) => {
    const suffix = path ? `/${path}/` : "/";
    return locales.map((locale) => ({
      url: localeUrl(locale, suffix), lastModified: new Date(), changeFrequency: "monthly" as const,
      priority: path ? 0.7 : 1,
      alternates: { languages: languageAlternates(suffix) },
    }));
  });
}
