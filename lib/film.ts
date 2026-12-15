import { siteUrl, type Locale } from "./site";

// The English edition keeps the indexed address from the previous site.
export const filmPaths = {
  en: "/latent-film/",
  fa: "/fa/latent-film/",
  tr: "/tr/latent-film/",
} satisfies Record<Locale, string>;

export const filmLanguages = {
  en: siteUrl + filmPaths.en,
  fa: siteUrl + filmPaths.fa,
  tr: siteUrl + filmPaths.tr,
  "x-default": siteUrl + filmPaths.en,
};
