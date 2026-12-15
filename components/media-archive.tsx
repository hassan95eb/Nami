import type { Locale } from "@/lib/site";
import { press, exhibitions } from "@/lib/media";

export function MediaArchive({ locale, kind }: { locale: Locale; kind: "press" | "exhibitions" }) {
  const languageIndex = { fa: 0, en: 1, tr: 2 }[locale];
  const entries = kind === "press" ? press : exhibitions;

  return (
    <div className="mx-auto grid w-[min(92%,1200px)] gap-px border-y border-current/15 bg-current/15 sm:grid-cols-2">
      {entries.map((entry) => (
        <article id={entry.id} key={entry.title} className="flex flex-col gap-4 bg-paper p-6 target:outline-2 target:-outline-offset-2 target:outline-[#bba471] dark:bg-night md:p-9">
          {entry.date && <p dir="ltr" className="text-sm tabular-nums opacity-70">{entry.date}</p>}
          <h2 dir="ltr" className="text-xl font-medium md:text-2xl">{entry.title}</h2>
          <p className="mb-2 leading-8 opacity-80">{entry.summary[languageIndex]}</p>
          <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-3">
            {entry.sources.map(([name, url]) => (
              <li key={url}><a href={url} className="text-sm underline underline-offset-4" dir="ltr">{name} </a></li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
