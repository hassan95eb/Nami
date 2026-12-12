import Image from "next/image";
import Link from "next/link";
import { DepthSection } from "@/components/depth-section";
import { pages } from "@/lib/pages";
import { exhibitions } from "@/lib/media";
import { content, navItems } from "@/lib/content";
import type { Locale } from "@/lib/site";

const copy = {
  fa: { intro: "آشنایی با هنرمند", name: "پریسا نامی", role: "مجسمه‌ساز", about: "دربارهٔ هنرمند", cv: "رزومهٔ حرفه‌ای", portrait: "پریسا نامی", shows: "حضور در نمایشگاه‌ها", showsTitle: "از آتلیه تا نمایشگاه", allShows: "همهٔ نمایشگاه‌ها", source: "منبع", contact: "ارتباط و همکاری", contactTitle: "گفت‌وگو، آغاز یک همکاری", contactBody: "برای نمایشگاه‌ها، پروژه‌های هنری، همکاری‌های حرفه‌ای و درخواست‌های رسانه‌ای با پریسا نامی در ارتباط باشید.", contactCta: "ارتباط با هنرمند", follow: "شبکه‌های اجتماعی", image: "تصویری از مجسمه‌های پریسا نامی", navigation: "دسترسی سریع" },
  en: { intro: "Meet the artist", name: "Parisa Nami", role: "Sculptor", about: "About the artist", cv: "Curriculum vitae", portrait: "Parisa Nami", shows: "Selected exhibitions", showsTitle: "From studio to exhibition", allShows: "All exhibitions", source: "Source", contact: "Contact & collaboration", contactTitle: "A conversation. A collaboration.", contactBody: "Get in touch with Parisa Nami for exhibitions, artistic projects, professional collaborations and press enquiries.", contactCta: "Contact the artist", follow: "Social channels", image: "A photograph of Parisa Nami’s sculptures", navigation: "Explore" },
  tr: { intro: "Sanatçıyı tanıyın", name: "Parisa Nami", role: "Heykeltıraş", about: "Sanatçı hakkında", cv: "Özgeçmiş", portrait: "Parisa Nami", shows: "Seçili sergiler", showsTitle: "Atölyeden sergiye", allShows: "Tüm sergiler", source: "Kaynak", contact: "İletişim ve iş birliği", contactTitle: "Bir sohbet. Bir iş birliği.", contactBody: "Sergiler, sanat projeleri, mesleki iş birlikleri ve basın talepleri için Parisa Nami ile iletişime geçin.", contactCta: "Sanatçıyla iletişime geçin", follow: "Sosyal kanallar", image: "Parisa Nami’nin heykellerinden bir fotoğraf", navigation: "Keşfedin" },
};

export function HomeIntroduction({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section id="artist" className="reference-scene reference-artist" aria-labelledby="artist-story-title">
      <div className="reference-panel">
        <header className="reference-heading">
          <p className="section-label">{t.intro}</p>
          <h2 id="artist-story-title">{t.name}</h2>
        </header>
        <div className="reference-artist-layout">
          <figure className="reference-portrait reference-image"><Image src="/images/about/portrait.jpg" alt={t.portrait} width={2376} height={1772} sizes="(max-width: 767px) 84vw, 43vw" /></figure>
          <div className="reference-biography reference-text" dir={locale === "fa" ? "rtl" : "ltr"}>
            <p className="reference-lead">{pages.about.intro[locale]}</p>
            <p>{pages.about.sections[1].body[locale]}</p>
            <div className="reference-actions"><Link className="reference-button" href={`/${locale}/about/`}>{t.about}<span aria-hidden="true">↗</span></Link><Link className="home-text-link" href={`/${locale}/cv/`}>{t.cv}</Link></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeExhibitions({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const languageIndex = { fa: 0, en: 1, tr: 2 }[locale];
  return (
    <section id="exhibitions" className="reference-scene reference-exhibitions" aria-labelledby="exhibitions-story-title">
      <div className="reference-panel">
        <header className="reference-heading"><p className="section-label">{t.shows}</p><h2 id="exhibitions-story-title">{t.showsTitle}</h2></header>
        <figure className="reference-art-row" aria-label={t.image}>
          {[2, 4, 6].map((number) => <div className="reference-art-object" key={number}><Image src={`/images/selected-works/sculpture-0${number}.jpg`} alt={t.image} width={400} height={600} sizes="(max-width: 767px) 25vw, 16vw" /></div>)}
          <figcaption>{locale === "fa" ? "گزیده‌ای از آرشیو آثار هنرمند" : locale === "tr" ? "Sanatçının eser arşivinden bir seçki" : "A selection from the artist’s archive of works"}</figcaption>
        </figure>
        <div className="reference-exhibition-columns">
          {exhibitions.slice(0, 3).map((entry) => {
            const [title, venue] = entry.title.split(" · ");
            return (
                <article key={entry.title} className="reference-event">
                  <p className="reference-event-date" dir="ltr">{entry.date}</p>
                  <h3 dir="ltr">{title}</h3>
                  {venue && <p className="exhibition-venue" dir="ltr">{venue}</p>}
                  <p className="reference-event-summary">{entry.summary[languageIndex]}</p>
                  <a href={entry.sources[0][1]} className="home-text-link exhibition-source" aria-label={`${t.source}: ${entry.sources[0][0]}`}><span dir="ltr">{entry.sources[0][0]}</span><span aria-hidden="true">↗</span></a>
                </article>
            );
          })}
        </div>
        <Link className="reference-button reference-all-shows" href={`/${locale}/exhibitions-recognition/`}>{t.allShows}<span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}

export function HomeContact({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <DepthSection id="collaboration" className="home-contact">
      <div className="home-section-inner contact-layout">
        <div className="contact-copy"><p className="section-label">{t.contact}</p><h2 className="home-section-title">{t.contactTitle}</h2><p className="home-section-body">{t.contactBody}</p><Link className="home-contact-cta" href={`/${locale}/contact/`}>{t.contactCta}<span aria-hidden="true">↗</span></Link><div className="contact-socials" aria-label={t.follow}><a href="https://www.instagram.com/parisa.nami/">Instagram ↗</a><a href="https://wa.me/905357495759">WhatsApp ↗</a></div></div>
        <div className="contact-sculpture-scene" data-depth><div className="contact-orbit orbit-one" aria-hidden="true" /><div className="contact-orbit orbit-two" aria-hidden="true" /><div className="contact-photo"><Image src="/images/selected-works/sculpture-06.jpg" alt={t.image} width={400} height={600} sizes="(max-width: 767px) 70vw, 350px" className="h-full w-full object-cover" /></div><div className="contact-plinth" aria-hidden="true" /></div>
      </div>
    </DepthSection>
  );
}

export function HomeFooter({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <DepthSection as="footer" id="site-footer" className="home-footer"><div className="home-section-inner"><div className="home-footer-top"><Link className="footer-signature" href={`/${locale}/`}>PARISA NAMI</Link><nav aria-label={t.navigation} className="footer-navigation">{navItems.filter((item) => item.slug).map((item) => <Link key={item.slug} href={`/${locale}/${item.slug}/`}>{item.label[locale]}</Link>)}</nav></div><div className="home-footer-bottom"><p>© {new Date().getFullYear()} {content[locale].artist}</p><p>{content[locale].footer}</p><a href="https://www.instagram.com/parisa.nami/">Instagram ↗</a></div></div></DepthSection>;
}
