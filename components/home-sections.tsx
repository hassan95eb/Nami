import Image from "@/components/photo";
import Link from "next/link";
import { SocialIcon } from "@/components/social-icon";
import { instagram, socialLinks } from "@/lib/social";
import { pages } from "@/lib/pages";
import { exhibitions } from "@/lib/media";
import { ArtworkGallery } from "./artwork-gallery";
import "./home-exhibitions.css";
import { artworks, content, navHref, navItems } from "@/lib/content";
import type { Locale } from "@/lib/site";

const copy = {
  fa: { intro: "آشنایی با هنرمند", name: "پریسا نامی", role: "مجسمه‌ساز", about: "درباره هنرمند", cv: "رزومه حرفه‌ای", portrait: "پریسا نامی", showsTitle: "نمایشگاه‌های منتخب", allShows: "همه نمایشگاه‌ها", source: "منبع", contact: "ارتباط و همکاری", contactTitle: "گفت‌وگو، آغاز یک همکاری", contactBody: "برای نمایشگاه‌ها، پروژه‌های هنری، همکاری‌های حرفه‌ای و درخواست‌های رسانه‌ای با پریسا نامی در ارتباط باشید.", contactCta: "ارتباط با هنرمند", follow: "شبکه‌های اجتماعی", image: "تصویری از مجسمه‌های پریسا نامی", navigation: "دسترسی سریع" },
  en: { intro: "Meet the artist", name: "Parisa Nami", role: "Sculptor", about: "About the artist", cv: "Curriculum vitae", portrait: "Parisa Nami", showsTitle: "Selected exhibitions", allShows: "All exhibitions", source: "Source", contact: "Contact & collaboration", contactTitle: "A conversation. A collaboration.", contactBody: "Get in touch with Parisa Nami for exhibitions, artistic projects, professional collaborations and press enquiries.", contactCta: "Contact the artist", follow: "Social channels", image: "A photograph of Parisa Nami’s sculptures", navigation: "Explore" },
  tr: { intro: "Sanatçıyı tanıyın", name: "Parisa Nami", role: "Heykeltıraş", about: "Sanatçı hakkında", cv: "Özgeçmiş", portrait: "Parisa Nami", showsTitle: "Seçili sergiler", allShows: "Tüm sergiler", source: "Kaynak", contact: "İletişim ve iş birliği", contactTitle: "Bir sohbet. Bir iş birliği.", contactBody: "Sergiler, sanat projeleri, mesleki iş birlikleri ve basın talepleri için Parisa Nami ile iletişime geçin.", contactCta: "Sanatçıyla iletişime geçin", follow: "Sosyal kanallar", image: "Parisa Nami’nin heykellerinden bir fotoğraf", navigation: "Keşfedin" },
};

export function HomeIntroduction({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section id="artist" className="reference-scene reference-artist" aria-labelledby="artist-story-title">
      <div className="reference-panel">
        <div className="reference-artist-layout">
          <figure className="reference-portrait reference-image"><Image src="/images/about/portrait.jpg" alt={t.portrait} width={2376} height={1772} sizes="(max-width: 767px) 84vw, 43vw" /></figure>
          <div className="reference-biography reference-text" dir={locale === "fa" ? "rtl" : "ltr"}>
            <header className="reference-heading">
              <p className="section-label">{t.intro}</p>
              <h2 id="artist-story-title">{t.name}</h2>
            </header>
            <p className="reference-lead">{pages.about.intro[locale]}</p>
            <p>{pages.about.sections.find(section => section.id === "wood-and-bronze")?.body[locale]}</p>
            <div className="reference-actions"><Link className="reference-button" href={`/${locale}/about/`}>{t.about}</Link><Link className="home-text-link" href={`/${locale}/cv/`}>{t.cv}</Link></div>
          </div>
        </div>
      </div>
    </section>
  );
}

const galleryCopy = {
  fa: { label: "نگاهی نزدیک‌تر", title: "فرم، بافت، خیال", body: "شش قاب از جهان مجسمه‌های پریسا نامی", all: "مشاهده همه آثار" },
  en: { label: "A closer look", title: "Form. Texture. Imagination.", body: "Six frames from the sculptural world of Parisa Nami", all: "View all works" },
  tr: { label: "Yakından bakış", title: "Biçim. Doku. Hayal.", body: "Parisa Nami’nin heykel dünyasından altı kare", all: "Tüm eserleri görün" },
};

export function HomeGallery({ locale }: { locale: Locale }) {
  const t = galleryCopy[locale];
  return (
    <section id="works" aria-labelledby="selected-works-title" className="home-gallery mx-auto w-[min(88%,1080px)] py-12 md:py-20">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-sm opacity-75">{t.label}</p>
          <h2 id="selected-works-title" className="my-3 text-3xl font-medium md:text-4xl">{t.title}</h2>
          <p className="leading-7 opacity-80">{t.body}</p>
        </div>
        <Link className="home-text-link" href={navHref(locale, "portfolio")}>{t.all}</Link>
      </header>
      <ArtworkGallery locale={locale} artworks={artworks} />
    </section>
  );
}

function exhibitionDate(value: string, locale: Locale) {
  const [start, end] = value.split(" — ");
  const format = new Intl.DateTimeFormat(locale, {
    calendar: "gregory", timeZone: "UTC", year: "numeric",
    month: end ? "long" : undefined, day: end ? "numeric" : undefined,
  });
  return end ? format.formatRange(new Date(start), new Date(end)) : format.format(new Date(start));
}

export function HomeExhibitions({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const languageIndex = { fa: 0, en: 1, tr: 2 }[locale];
  return (
    <section id="exhibitions" className="show-wall" aria-labelledby="exhibitions-story-title">
      <div className="home-section-inner">
        <header className="show-heading">
          <h2 id="exhibitions-story-title">{t.showsTitle}</h2>
          <Link className="show-archive" href={`/${locale}/exhibitions-recognition/`}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
            </svg>
            {t.allShows}
          </Link>
        </header>
        <div className="show-rail">
          {exhibitions.flatMap(entry => {
            if (!entry.print) return [];
            const { city, faCity, faTitle, image } = entry.print;
            const [source, href] = entry.sources[0];
            const heading = locale === "fa" ? faTitle : entry.title.split(" · ")[0];
            return (
              <article className="show-entry" key={image}>
                <div className="show-print">
                  <Image src={`/images/exhibitions/${image}.svg`} width={720} height={480} alt="" unoptimized />
                  <span>{locale === "fa" ? faCity : city}</span>
                </div>
                <div className="show-info">
                  <p className="show-date">{exhibitionDate(entry.date, locale)}</p>
                  <h3 title={entry.title}>{heading}</h3>
                  <p className="show-summary">{entry.summary[languageIndex]}</p>
                  <a className="show-source" href={href} aria-label={`${t.source} — ${source}`}>
                    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.65" aria-hidden="true">
                      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19" />
                    </svg>
                    <span dir="ltr">{source}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomeContact({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section id="collaboration" className="home-contact">
      <div className="home-section-inner contact-layout">
        <div className="contact-copy"><p className="section-label">{t.contact}</p><h2 className="home-section-title">{t.contactTitle}</h2><p className="home-section-body">{t.contactBody}</p><Link className="home-contact-cta" href={`/${locale}/contact/`}>{t.contactCta}</Link><div className="contact-socials" aria-label={t.follow}>{socialLinks.map(({ kind, label, href }) => <a key={kind} dir="ltr" href={href}><SocialIcon kind={kind} />{label}</a>)}</div></div>
        <div className="contact-sculpture-scene"><div className="contact-photo"><Image src="/images/selected-works/sculpture-06.jpg" alt={artworks[5].alt?.[locale] ?? t.image} width={400} height={600} sizes="(max-width: 767px) 70vw, 350px" className="h-full w-full object-cover" /></div></div>
      </div>
    </section>
  );
}

export function HomeFooter({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <footer id="site-footer" className="home-footer"><div className="home-section-inner"><div className="home-footer-top"><Link className="footer-logo" href={`/${locale}/`} aria-label={t.name}><Image src="/parisa-nami-logo.png" alt="" width={72} height={72} className="invert dark:invert-0" /></Link><nav aria-label={t.navigation} className="footer-navigation">{navItems.filter((item) => item.slug).map((item) => <Link key={item.slug} href={navHref(locale, item.slug)}>{item.label[locale]}</Link>)}</nav></div><div className="home-footer-bottom"><p>© {new Date().getFullYear()} {content[locale].artist}</p><p>{content[locale].footer}</p><a href={instagram.href} dir="ltr"><SocialIcon kind={instagram.kind} />{instagram.label}</a></div></div></footer>;
}
