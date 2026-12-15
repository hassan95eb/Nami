import Image from "next/image";
import Link from "next/link";
import { blogPath, journal, stories } from "@/lib/journal";
import type { Locale } from "@/lib/site";
import { StoryInfo } from "./journal";
import { ReadingIcon } from "./reading-icon";
import "./latest-stories.css";

const copy = {
  fa: { title: "آخرین مقالات وبلاگ", all: "همهٔ مقاله‌ها" },
  en: { title: "Latest articles", all: "All articles" },
  tr: { title: "Son blog yazıları", all: "Tüm yazılar" },
};

export function LatestStories({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const read = journal[locale].read;
  return (
    <section className="latest" id="latest-articles" aria-labelledby="latest-title">
      <div className="home-section-inner">
        <header className="latest-header">
          <h2 id="latest-title">{t.title}</h2>
          <Link href={`/${locale}/blog/`} className="latest-all">
            <ReadingIcon name="book" />{t.all}
          </Link>
        </header>
        <div className="latest-grid">
          {stories.slice(0, 3).map(entry => {
            const story = entry.versions[locale];
            return (
              <article key={entry.slug}>
                <Link href={`/${locale}${blogPath(entry)}`} aria-label={read + " — " + story.title}>
                  <div className={`latest-image latest-${entry.cover}`}>
                    <Image src={`/images/catalogue/${entry.cover}.webp`} alt={story.coverAlt} fill />
                  </div>
                  <div className="latest-text">
                    <StoryInfo entry={entry} locale={locale} />
                    <h3>{story.title}</h3>
                    <span className="latest-read">{read}</span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
