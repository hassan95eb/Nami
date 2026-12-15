import { HomeIntro } from "@/components/home-intro";
import { ScrollGallery } from "@/components/scroll-gallery";
import { HomeIntroduction, HomeExhibitions, HomeContact, HomeFooter } from "@/components/home-sections";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { SiteHeader } from "@/components/site-header";
import { content } from "@/lib/content";
import { isLocale, localeUrl, locales, siteUrl, type Locale } from "@/lib/site";

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params;
  const locale: Locale = isLocale(value) ? value : "fa";
  const t = content[locale];
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: t.artist,
    "@id": siteUrl + "/#artist",
    image: siteUrl + "/images/about/portrait.jpg",
    description: t.description,
    jobTitle: { fa: "مجسمه‌ساز و نقاش", en: "Sculptor and painter", tr: "Heykeltıraş ve ressam" }[locale],
    url: localeUrl(locale, "/"), mainEntityOfPage: localeUrl(locale, "/") };

  return (
    <main className="min-h-screen bg-paper text-ink dark:bg-night dark:text-white">
      <HomeIntro />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="relative">
        <SiteHeader locale={locale} overlay />
        <HeroSlideshow locale={locale} />
      </div>

      <HomeIntroduction locale={locale} />
      <ScrollGallery locale={locale} />
      <HomeExhibitions locale={locale} />
      <HomeContact locale={locale} />
      <HomeFooter locale={locale} />
    </main>
  );
}
