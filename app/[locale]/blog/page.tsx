import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { BlogSchema, StoryLink } from "@/components/journal";
import { isLocale } from "@/lib/site";
import { journal, stories, meta } from "@/lib/journal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (isLocale(locale)) return meta(locale);
}

export default async function Blog({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = journal[locale];
  return (
    <>
      <SiteHeader locale={locale} path="/blog/" />
      <main className="journal-inner">
        <BlogSchema locale={locale} />
        <header className="journal-title"><h1>{t.name}</h1><p>{t.intro}</p></header>
        <StoryLink locale={locale} entry={stories[0]} lead />
        <div className="journal-pair">
          {stories.slice(1).map(entry => <StoryLink key={entry.slug} entry={entry} locale={locale} />)}
        </div>
      </main>
    </>
  );
}
