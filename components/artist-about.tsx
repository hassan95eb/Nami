import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/lib/content";
import { getPage } from "@/lib/pages";
import type { Locale } from "@/lib/site";

const text = {
  fa: { role: "مجسمه‌ساز و نقاش", portrait: "پریسا نامی کنار یکی از مجسمه‌هایش", archive: "هنرمند در نمایشگاه", photos: ["پریسا نامی در فضای گالری", "هنرمند پشت میز نمایش آثار", "پریسا نامی کنار مجسمه‌های چوب و برنز", "عکس گروهی در فضای نمایشگاه"], works: "مشاهدهٔ آثار" },
  en: { role: "Sculptor & painter", portrait: "Parisa Nami beside one of her sculptures", archive: "The artist in exhibitions", photos: ["Parisa Nami in a gallery", "The artist behind a display of her sculptures", "Parisa Nami beside wood and bronze sculptures", "Group photograph in an exhibition space"], works: "Explore the works" },
  tr: { role: "Heykeltıraş ve ressam", portrait: "Parisa Nami, heykellerinden birinin yanında", archive: "Sergilerde sanatçı", photos: ["Parisa Nami galeride", "Sanatçı sergilenen heykellerinin arkasında", "Parisa Nami ahşap ve bronz heykellerinin yanında", "Sergi alanında grup fotoğrafı"], works: "Eserleri keşfedin" },
};

const photos = [
  { file: "gallery", width: 1920, height: 1194, style: "md:col-span-8" },
  { file: "exhibition", width: 400, height: 600, style: "md:col-span-4 md:mt-16" },
  { file: "sculptures", width: 400, height: 600, style: "md:col-span-4" },
  { file: "event", width: 2048, height: 2048, style: "md:col-span-8 md:mt-16" },
];

export function ArtistAbout({ locale, page }: { locale: Locale; page: NonNullable<ReturnType<typeof getPage>> }) {
  const t = text[locale];

  return (
    <article>
      <header className="grid bg-[#101721] text-white lg:grid-cols-[.8fr_1.2fr]">
        <div className="flex flex-col justify-center px-[8%] py-14 lg:py-24">
          <p className="text-sm text-[#e2c888]">{t.role}</p>
          <h1 className="mt-5 text-[clamp(3rem,7vw,7.5rem)] font-light leading-tight">{page.title[locale]}</h1>
          <p className="mt-6 max-w-md text-base leading-8 text-white/85">{page.intro[locale]}</p>
          <Link href={`/${locale}/portfolio/`} className="mt-8 w-fit border-b border-[#e2c888] pb-2 text-sm hover:text-[#e2c888]">{t.works} <span aria-hidden="true">↗</span></Link>
        </div>
        <Image src="/images/about/portrait.jpg" alt={t.portrait} width={2376} height={1772} preload sizes="(min-width: 1024px) 60vw, 100vw" className="h-full w-full object-cover" />
      </header>

      <div className="mx-auto w-[min(88%,1200px)] py-16 md:py-28">
        {page.sections.map((section) => (
          <section key={section.title.en} className="grid gap-5 border-t border-current/20 py-8 md:grid-cols-[1fr_1.5fr] md:gap-16 md:py-12">
            <h2 className="text-3xl font-light md:text-5xl">{section.title[locale]}</h2>
            <p className="max-w-2xl text-base leading-9 opacity-80 md:text-lg">{section.body[locale]}</p>
          </section>
        ))}
      </div>

      <section className="bg-[#efede8] py-16 dark:bg-[#181d25] md:py-24">
        <div className="mx-auto w-[min(88%,1200px)]">
          <h2 className="mb-10 text-3xl font-light md:text-5xl">{t.archive}</h2>
          <div className="grid items-start gap-5 md:grid-cols-12 md:gap-8">
            {photos.map((photo, index) => (
              <Image key={photo.file} src={`/images/about/${photo.file}.jpg`} alt={t.photos[index]} width={photo.width} height={photo.height} sizes="(min-width: 768px) 60vw, 88vw" className={`h-auto w-full ${photo.style}`} />
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-6 border-t border-current/20 pt-6">
            {navItems.filter((item) => item.slug === "exhibitions-recognition" || item.slug === "contact").map((item) => (
              <Link key={item.slug} href={`/${locale}/${item.slug}/`} className="border-b border-current/40 pb-1 hover:border-current">{item.label[locale]} <span aria-hidden="true">↗</span></Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
