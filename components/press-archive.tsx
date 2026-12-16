import Link from "next/link";
import Image from "@/components/photo";
import { press } from "@/lib/media";
import type { Locale } from "@/lib/site";
import { PressYears } from "./press-years";
import "./press-archive.css";

const labels = {
  fa: {
    artist: "پریسا نامی", portrait: "پریسا نامی در کنار آثارش در گالری", blog: "وبلاگ پریسا نامی",
    news: "خبر نمایشگاه", interview: "گفت‌وگو", photo: "گزارش تصویری", review: "معرفی آثار",
    workshop: "کارگاه", profile: "معرفی گالری", sources: "منابع",
  },
  en: {
    artist: "Parisa Nami", portrait: "Parisa Nami with her works in a gallery", blog: "Parisa Nami’s blog",
    news: "Exhibition news", interview: "Interview", photo: "Photo essay", review: "Art feature",
    workshop: "Workshop", profile: "Gallery profile", sources: "Sources",
  },
  tr: {
    artist: "Parisa Nami", portrait: "Parisa Nami galeride eserleriyle", blog: "Parisa Nami’nin blogu",
    news: "Sergi haberi", interview: "Söyleşi", photo: "Foto haber", review: "Eser tanıtımı",
    workshop: "Çalıştay", profile: "Galeri tanıtımı", sources: "Kaynaklar",
  },
};

function PressDate({ date, locale }: { date: string; locale: Locale }) {
  const formatted = new Intl.DateTimeFormat(locale, {
    calendar: "gregory", timeZone: "UTC", year: "numeric",
    month: date.length > 4 ? "long" : undefined, day: date.length > 7 ? "numeric" : undefined,
  }).format(new Date(date));
  return <time dateTime={date}>{formatted}</time>;
}

function SourceIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19" />
    </svg>
  );
}

export function PressArchive({ locale, title, intro }: { locale: Locale; title: string; intro: string }) {
  const t = labels[locale];
  const index = { fa: 0, en: 1, tr: 2 }[locale];
  return (
    <div className="press-room">
      <header className="press-cover">
        <div className="press-caption">
          <p className="press-artist">{t.artist}</p>
          <h1>{title}</h1>
          <p className="press-intro">{intro}</p>
        </div>
        <div className="press-portrait">
          <Image src="/images/about/gallery.jpg" width={1920} height={1194} alt={t.portrait}
            sizes="(min-width: 950px) 35vw, (min-width: 650px) 42vw, 92vw" preload />
        </div>
        <Link href={`/${locale}/blog/`} className="press-blog">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />
          </svg>
          {t.blog}
        </Link>
      </header>
      <PressYears locale={locale} years={press.map(item => item.eventYear ?? item.date.slice(0, 4))}>
        {press.map(entry => (
          <article className="press-story" key={entry.title}>
            <div className="press-meta">
              <span>{t[entry.category]}</span>
              {entry.issuePeriod ? <span>{entry.issuePeriod[locale]}</span> :
                <PressDate date={entry.eventYear ?? entry.date} locale={locale} />}
            </div>
            <h2>
              <a href={entry.sources[0][1]} title={entry.title}>
                {locale === "tr" ? entry.title : entry.headline[locale]}
              </a>
            </h2>
            <p>{entry.summary[index]}</p>
            <ul aria-label={t.sources}>
              {entry.sources.map(([name, url]) => (
                <li key={url}><a href={url} dir="ltr"><SourceIcon />{name}</a></li>
              ))}
            </ul>
          </article>
        ))}
      </PressYears>
    </div>
  );
}
