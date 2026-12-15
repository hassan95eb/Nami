export const locales = ["fa", "en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const languageNames = { fa: "فارسی", en: "English", tr: "Türkçe" } satisfies Record<Locale, string>;
export const openGraphLocales = { fa: "fa_IR", en: "en_US", tr: "tr_TR" } satisfies Record<Locale, string>;

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const siteUrl = "https://www.parisanami.com";
export const shareImage = siteUrl + "/images/hero/parisa-nami-sculptures.jpg";

export function localeUrl(locale: Locale, path = "") {
  return `${siteUrl}/${locale}${path}`;
}

export function languageAlternates(path: string) {
  return { ...Object.fromEntries(locales.map((locale) => [locale, localeUrl(locale, path)])), "x-default": localeUrl("en", path) };
}
