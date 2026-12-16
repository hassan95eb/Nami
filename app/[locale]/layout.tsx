import Script from "next/script";
import { Analytics } from "@/components/analytics";
import type { Metadata } from "next";
import "../globals.css";
import { content } from "@/lib/content";
import { isLocale, languageAlternates, localeUrl, locales, openGraphLocales, siteUrl, socialImage, verification, type Locale } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: value } = await params;
  const locale: Locale = isLocale(value) ? value : "fa";
  const t = content[locale];
  const hero = socialImage("home", t.siteTitle);
  return {
    verification,
    metadataBase: new URL(siteUrl), title: t.siteTitle, description: t.description,
    alternates: { canonical: localeUrl(locale, "/"), languages: languageAlternates("/") },
    openGraph: { images: [hero], type: "website", locale: openGraphLocales[locale], url: localeUrl(locale, "/"), title: t.siteTitle, description: t.description, siteName: t.artist },
    twitter: { images: [hero], card: "summary_large_image", title: t.siteTitle, description: t.description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d)}catch(e){}})()`;

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "fa";
  return <html lang={validLocale} dir={validLocale === "fa" ? "rtl" : "ltr"} suppressHydrationWarning><head><link rel="preload" href="/fonts/estedad/Estedad-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />{validLocale === "fa" && <link rel="preload" href="/fonts/markazi/MarkaziText-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />}<Script id="theme-initializer" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body>{children}{process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <Analytics />}</body></html>;
}
