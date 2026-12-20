import Link from "next/link";
import Image from "next/image";
import { collections, portfolioNames, type Collection } from "@/lib/catalogue";
import type { Locale } from "@/lib/site";
import { ArtworkGallery } from "./artwork-gallery";

const pending = { fa: "تصاویر این مجموعه هنوز منتشر نشده‌اند.", en: "Images from this series are not yet published.", tr: "Bu serinin görselleri henüz yayımlanmadı." };
const statement = { fa: "دربارهٔ مجموعه‌ها در کاتالوگ", en: "Artist’s statement in the catalogue", tr: "Katalogdaki sanatçı metni" };

export function CollectionIndex({ locale }: { locale: Locale }) {
  return (
    <section className="mx-auto w-[min(90%,1120px)] py-10 md:py-14">
      <h1 className="mb-8 text-2xl md:text-3xl">{portfolioNames[locale]}</h1>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-8 md:gap-y-12">
        {collections(locale).map(({ slug, cover, name }) => (
          <li key={slug}>
            <Link href={`/${locale}/portfolio/${slug}/`} className="block underline-offset-4 hover:underline">
              <div className="relative grid aspect-[5/4] place-items-center bg-neutral-100 dark:bg-neutral-900">
                {cover ? <Image src={cover} alt="" fill sizes="(max-width:767px) 44vw, 350px" className="object-cover" style={{ objectPosition: slug === "characters" ? "50% 80%" : slug === "birds-of-dream" ? "50% 25%" : "center" }} />
                  : <span className="px-2 text-center font-serif text-[clamp(1.2rem,3vw,2.4rem)]">{name}</span>}
              </div>
              {cover && <span className="mt-3 block text-base md:text-lg">{name}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CollectionPage({ locale, collection }: { locale: Locale; collection: Collection }) {
  const { name, groups, description } = collection;
  return (
    <article className="mx-auto min-h-[65vh] w-[min(90%,1080px)] py-10 md:py-16">
      <Link href={`/${locale}/portfolio/`} className="inline-block py-2 text-sm underline underline-offset-4">{portfolioNames[locale]}</Link>
      <h1 className="mt-4 text-3xl md:text-4xl">{name}</h1>
      {description && <p className="mt-4 max-w-3xl leading-8 opacity-80">{description}</p>}
      {groups.length === 0 && (
        <div className="mt-10 border-t border-current/20 pt-8 leading-8">
          <p>{pending[locale]}</p>
          <a className="mt-4 inline-block underline underline-offset-4" href={`/${locale}/reader/art/#page=${{ fa: 6, en: 5, tr: 7 }[locale]}`}>{statement[locale]}</a>
        </div>
      )}
      {groups.map(group => (
        <section key={group.name ?? name} className="mt-10">
          {group.name && <h2 className="mb-5 border-t border-current/20 pt-6 text-xl">{group.name}</h2>}
          <ArtworkGallery locale={locale} artworks={group.works} />
        </section>
      ))}
    </article>
  );
}
