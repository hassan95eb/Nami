import { notFound } from "next/navigation";
import { editions, labels } from "@/lib/editions";
import { isLocale } from "@/lib/site";
import { BookReader } from "@/components/book-reader";

type Props = { params: Promise<{ locale: string; book: string }> };

export function generateStaticParams() {
  return editions.map(({ id }) => ({ book: id }));
}

async function getBook({ params }: Props) {
  const { locale, book } = await params;
  const edition = editions.find(item => item.id === book);
  if (!edition || !isLocale(locale)) notFound();
  return { locale, edition, title: labels[locale][edition.id] };
}

export async function generateMetadata(props: Props) {
  const { title } = await getBook(props);
  return {
    title: title + " | Parisa Nami",
    robots: { index: false, follow: true },
    alternates: null,
    openGraph: null,
    twitter: null,
    description: null,
  };
}

export default async function ReaderPage(props: Props) {
  const { locale, edition } = await getBook(props);
  return <BookReader locale={locale} edition={edition} />;
}
