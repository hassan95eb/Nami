import Link from "next/link";
import { localeUrl, type Locale } from "@/lib/site";

export function PageTrail({ locale, title, url }: { locale: Locale; title: string; url: string }) {
  const home = { fa: "خانه", en: "Home", tr: "Ana sayfa" }[locale];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: home, item: localeUrl(locale, "/") },
      { "@type": "ListItem", position: 2, name: title, item: url },
    ],
  };
  return (
    <nav aria-label={{ fa: "مسیر صفحه", en: "Breadcrumb", tr: "Sayfa yolu" }[locale]}
      className="flex flex-wrap items-center gap-3 py-8 text-sm">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Link href={`/${locale}/`} className="underline underline-offset-4">{home}</Link>
      <span aria-hidden="true" className="opacity-60">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  );
}
