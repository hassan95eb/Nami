import type { Locale } from "@/lib/site";
import { exhibitions } from "@/lib/media";
import Photo from "./photo";

const photos = [
  { file: "gallery", width: 1920, height: 1194, alt: {
    fa: "پریسا نامی در فضای گالری", en: "Parisa Nami in a gallery", tr: "Parisa Nami galeride",
  } },
  { file: "exhibition", width: 400, height: 600, alt: {
    fa: "پریسا نامی پشت مجسمه‌هایش", en: "Parisa Nami behind a display of her sculptures", tr: "Parisa Nami sergilenen heykellerinin arkasında",
  } },
  { file: "sculptures", width: 400, height: 600, alt: {
    fa: "هنرمند کنار مجسمه‌های چوب و برنز", en: "The artist beside wood and bronze sculptures", tr: "Sanatçı ahşap ve bronz heykellerinin yanında",
  } },
];

export function MediaArchive({ locale, title }: { locale: Locale; title: string }) {
  const languageIndex = { fa: 0, en: 1, tr: 2 }[locale];
  const format = new Intl.DateTimeFormat(locale, {
    calendar: "gregory", timeZone: "UTC", day: "numeric", month: "short", year: "numeric",
  });

  return (
    <section className="mx-auto w-[min(90%,1200px)] py-10 md:py-14">
      <h1 className="mb-7 text-3xl font-normal leading-snug md:text-4xl">{title}</h1>
      <div className="mb-10 grid grid-cols-2 gap-3 md:mb-14 md:grid-cols-[2.4fr_1fr_1fr] md:gap-5">
        {photos.map(({ file, width, height, alt }, index) => (
          <Photo key={file} src={`/images/about/${file}.jpg`} alt={alt[locale]} width={width} height={height}
            sizes={index === 0 ? "(max-width: 767px) 90vw, 630px" : "(max-width: 767px) 44vw, 265px"}
            loading="eager" className={`h-full w-full object-cover ${index === 0 ? "col-span-2 md:col-span-1" : ""}`} />
        ))}
      </div>
      {exhibitions.map(entry => {
        const [start, end] = entry.date.split(" — ");
        const date = end ? format.formatRange(new Date(start), new Date(end))
          : Number(start).toLocaleString(locale, { useGrouping: false });

        return (
          <article id={entry.id} key={entry.title} className="grid items-baseline gap-3 border-t border-current/20 py-7 last:border-b target:outline-2 target:outline-offset-4 md:grid-cols-[1fr_3fr_1fr] md:gap-6">
            <p className="text-sm tabular-nums opacity-75"><bdi>{date}</bdi></p>
            <div>
              <h2 className="text-xl font-normal"><bdi>{entry.title}</bdi></h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 opacity-75">{entry.summary[languageIndex]}</p>
            </div>
            <ul className="text-sm md:text-end">
              {entry.sources.map(([name, url]) => (
                <li key={url}><a href={url} className="inline-block py-2 underline underline-offset-4" dir="ltr">{name} ↗</a></li>
              ))}
            </ul>
          </article>
        );
      })}
    </section>
  );
}
