import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { BlogSchema, StoryInfo, StoryLink } from "@/components/journal";
import { blogPath, coverPath, journal, stories, meta } from "@/lib/journal";
import { labels } from "@/lib/editions";
import { isLocale } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

async function getStory({ params }: Props) {
  const { locale, slug } = await params;
  const entry = stories.find(e => e.slug === slug);
  if (!entry || !isLocale(locale)) notFound();
  return { locale, entry };
}

export async function generateMetadata(props: Props) {
  const { locale, entry } = await getStory(props);
  return meta(locale, entry);
}

export default async function StoryPage(props: Props) {
  const { locale, entry } = await getStory(props);
  const t = journal[locale];
  const story = entry.versions[locale];
  const books = labels[locale];
  return (
    <>
      <SiteHeader locale={locale} path={blogPath(entry)} />
      <main className="journal-inner">
        <BlogSchema locale={locale} entry={entry} />
        <nav className="journal-crumbs" aria-label={t.blog}>
          <Link href={`/${locale}/`}>{t.home}</Link><span>/</span>
          <Link href={`/${locale}/blog/`}>{t.blog}</Link><span>/</span>
          <span aria-current="page">{story.topic}</span>
        </nav>
        <article>
          <header className="story-open">
            <div>
              <StoryInfo entry={entry} locale={locale} />
              <h1>{story.title}</h1>
              <p>{story.summary}</p>
              <Link href={`/${locale}/blog/`} rel="author">{t.name}</Link>
            </div>
            <figure>
              <div className={`story-frame frame-${entry.cover}`}>
                <Image src={coverPath(entry)} alt={story.coverAlt} fill preload />
              </div>
              <figcaption>{story.caption}</figcaption>
            </figure>
          </header>
          <div className="story-body">
            <nav aria-label={t.toc}>
              <strong>{t.toc}</strong>
              {story.sections.map(([title], i) => <a key={title} href={`#part-${i+1}`}>{title}</a>)}
              <a href="#sources">{t.sources}</a>
            </nav>
            <div>
              {story.sections.map(([title, first, second], i) => (
                <Fragment key={title}>
                  <section id={`part-${i+1}`}>
                    <h2>{title}</h2>
                    <p>{first}</p><p>{second}</p>
                  </section>
                  {i === (entry.cover === "tree" ? 0 : 1) && (
                    <figure>
                      <div className="story-details">
                        {entry.details.map((image, index) => (
                          <Image key={image} src={`/images/${image}.webp`} alt={index === 0 ? story.detailAlt : story.secondAlt ?? ""} width={600} height={800} />
                        ))}
                      </div>
                      <figcaption>{story.detailCaption}</figcaption>
                    </figure>
                  )}
                </Fragment>
              ))}
              <section id="sources">
                <h2>{t.sources}</h2>
                <ul>{entry.sources.map(([id, page]) => (
                  <li key={id + page}><a href={`/${locale}/reader/${id}/#page=${page}`}>{books[id]} · {books.page} {page.toLocaleString(locale)}</a></li>
                ))}</ul>
                <Link className="story-read" href={`/${locale}/${entry.related}`}>{t.related}</Link>
              </section>
            </div>
          </div>
        </article>
        <section className="journal-more">
          <h2>{t.more}</h2>
          <div className="journal-pair">
            {stories.filter(other => other !== entry).map(other => <StoryLink key={other.slug} locale={locale} entry={other} />)}
          </div>
        </section>
      </main>
    </>
  );
}
