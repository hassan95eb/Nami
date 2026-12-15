import { HomeFooter } from "@/components/home-sections";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";
import "./journal.css";

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <div className="journal bg-paper text-ink dark:bg-night dark:text-white">{children}<HomeFooter locale={locale} /></div>;
}
