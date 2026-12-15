import Image from "next/image";
import Link from "next/link";
import { blogPath, coverPath, journal, stories, type Entry } from "@/lib/journal";
import { localeUrl, siteUrl, type Locale } from "@/lib/site";

export function StoryInfo({ entry, locale }: { entry: Entry; locale: Locale }) {
  const t = journal[locale];
  const story = entry.versions[locale];
  const words = story.sections.flat().join(" ").split(/\s+/).length;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Asia/Tehran" });
  const displayDate = entry.published ?? entry.written;
  const publishedLabel = { fa: "انتشار", en: "Published", tr: "Yayımlandı" }[locale];
  return (
    <div className="story-info">
      <span>{story.topic}</span>
      <time dateTime={displayDate}><span className="sr-only">{entry.published ? publishedLabel : t.date} </span>{date.format(new Date(displayDate))}</time>
      {entry.modified && <time dateTime={entry.modified}>{{ fa: "ویرایش", en: "Updated", tr: "Güncelleme" }[locale]} {date.format(new Date(entry.modified))}</time>}
      <span>{Math.ceil(words / 180).toLocaleString(locale)} {t.time}</span>
    </div>
  );
}

export function StoryLink({ entry, locale, lead = false }: { entry: Entry; locale: Locale; lead?: boolean }) {
  const story = entry.versions[locale];
  return (
    <Link href={`/${locale}${blogPath(entry)}`} aria-label={journal[locale].read + " — " + story.title} className={lead ? "story-link lead-story" : "story-link"}>
      <div className={`story-frame frame-${entry.cover}`}>
        <Image src={`/images/catalogue/${entry.cover}.webp`} alt={story.coverAlt} fill preload={lead} />
      </div>
      <div className="story-copy">
        <StoryInfo entry={entry} locale={locale} />
        <h2>{story.title}</h2>
        <p>{story.summary}</p>
        <span className="story-read">{journal[locale].read}</span>
      </div>
    </Link>
  );
}

export function BlogSchema({ locale, entry }: { locale: Locale; entry?: Entry }) {
  const t = journal[locale];
  const url = localeUrl(locale, blogPath(entry));
  const blog = localeUrl(locale, blogPath());
  const author = { "@type": "Organization", name: t.name, url: blog };
  const crumbs = [[t.home, localeUrl(locale, "/")], [t.blog, blog]];
  if (entry) crumbs.push([entry.versions[locale].title, url]);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i+1, name, item })) },
      entry ? {
        "@type": "BlogPosting", headline: entry.versions[locale].title, description: entry.versions[locale].summary,
        articleSection: entry.versions[locale].topic, image: siteUrl + coverPath(entry), author, publisher: author,
        inLanguage: locale, dateCreated: entry.written, datePublished: entry.published, dateModified: entry.modified, mainEntityOfPage: url, url, isPartOf: { "@type": "Blog", url: blog, name: t.name },
        about: { "@type": "Person", "@id": siteUrl + "/#artist", name: "Parisa Nami" },
        citation: entry.sources.map(([id, page]) => localeUrl(locale, `/reader/${id}/#page=${page}`)),
      } : {
        "@type": "Blog", name: t.name, url, description: t.intro, inLanguage: locale,
        blogPost: stories.map(s => ({ "@type": "BlogPosting", headline: s.versions[locale].title, url: localeUrl(locale, blogPath(s)) })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
