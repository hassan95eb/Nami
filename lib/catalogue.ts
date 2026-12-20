import type { Locale } from "./site";

export const portfolioPdf = "/documents/parisa-nami-portfolio.pdf";
export const artPdf = "/documents/parisa-nami-art.pdf";

export const portfolioNames = { fa: "آثار", en: "Portfolio", tr: "Portfolyo" };
export const catalogueNames = { fa: "کاتالوگ‌ها", en: "Catalogues", tr: "Kataloglar" };
export const collectionNames = {
  "birds-of-dream": { fa: "پرندگان خیال", en: "Birds of Dream", tr: "Hayal Kuşları" },
  characters: { fa: "کاراکترها", en: "Characters", tr: "Karakterler" },
  flowing: { fa: "روانه", en: "Flowing", tr: "Akış" },
  genesis: { fa: "زایش", en: "Genesis", tr: "Doğuş" },
  "traces-of-time": { fa: "رد زمان", en: "Traces of Time", tr: "Zamanın İzleri" },
  "urban-design": { fa: "آثار شهری", en: "Urban Design", tr: "Kentsel Tasarım" },
};

type Slug = keyof typeof collectionNames;
type Work = { id: string; image: string; title: string; year?: string; details: string; views?: string[]; story?: string };
type Group = { name?: string; works: Work[] };
export type Collection = { slug: Slug; name: string; cover?: string; description?: string; groups: Group[] };

const photo = (id: string) => `/images/catalogue/${id}.webp`;

export function collections(locale: Locale): Collection[] {
  const local = (fa: string, en: string, tr: string) => ({ fa, en, tr })[locale];
  const number = (n: number) => n.toLocaleString(locale, { useGrouping: false });
  const series = (i: number) => local(`سری ${number(i)}`, `Series ${i}`, `${i}. Seri`);
  const views = (...ids: number[]) => ids.map(id => photo(`art-${id}`));
  const bronze = { fa: "چوب آب‌آورده و برنز", en: "Driftwood and bronze", tr: "Dalgaların sürüklediği ahşap ve bronz" }[locale];
  const ceramic = { fa: "چوب آب‌آورده و سرامیک", en: "Driftwood and ceramic", tr: "Dalgaların sürüklediği ahşap ve seramik" }[locale];
  const cm = locale === "fa" ? "سانتی‌متر" : "cm";
  function work(id: string, title: string, faTitle: string, size: string, year = 2023, material = bronze): Work {
    const dimensions = size.split(" ").map(n => Number(n).toLocaleString(locale)).join("\u00a0×\u00a0");
    return { id, image: photo(id), title: locale === "fa" ? faTitle : title,
      year: year.toLocaleString(locale, { useGrouping: false }),
      details: `${material} · \u2066${dimensions}\u2069\u00a0${cm}` };
  }

  // Numbers refer to embedded images in the 88-page ART catalogue.
  function fragment(id: number, size: string, year = 2023) {
    return work(`art-${id}`, "Fragments of Birds of Dream", "پاره‌هایی از پرندگان خیال", size, year);
  }
  function urban(id: string, title: string, details: string, year?: number): Work {
    return { id, title, image: photo(id), details, year: year ? number(year) : undefined, views: [photo(id + "-detail")] };
  }
  const ardabil = local("اردبیل", "Ardabil", "Erdebil");
  const area = (m: number) => number(m) + local(" متر مربع", " m²", " m²");
  function collection(slug: Slug, groups: Group[] = [], cover?: string, description?: string): Collection {
    return { slug, name: collectionNames[slug][locale], groups, cover: cover && photo(cover), description };
  }
  return [
    collection("birds-of-dream", [
      { name: series(1), works: [
        { ...work("phoenix", "Phoenix", "ققنوس", "60 17 10", 2022), views: views(89) },
        work("art-104", "Kartal", "کارتال", "55 20 15"),
        work("art-109", "Filiz", "فیلیز", "25 15 10"),
        fragment(54, "55 20 10"), fragment(60, "45 13 10"),
        { ...fragment(76, "42 15 9"), views: views(71) },
        { ...fragment(80, "55 20 12"), views: views(81) },
        fragment(92, "50 10 10", 2022),
        { ...fragment(99, "35 10 12", 2022), views: views(98) },
        fragment(101, "45 29 10"),
        { ...fragment(108, "40 20 15"), views: views(107) },
        fragment(113, "50 20 10", 2022),
      ] },
      { name: series(2), works: [
        { ...work("naz", "Naz", "ناز", "42 18 9"), views: views(67) },
        fragment(83, "55 17 10"),
        { ...fragment(97, "35 29 9"), views: views(94) },
        { ...fragment(117, "60 10 10", 2022), views: views(116) },
        fragment(119, "60 10 10", 2022),
        work("bird", "Fragments of Birds of Dream", "پاره‌هایی از پرندگان خیال", "60 10 10", 2022, ceramic),
        { ...work("art-127", "Fragments of Birds of Dream", "پاره‌هایی از پرندگان خیال", "60 10 10", 2022, ceramic), views: views(124) },
        fragment(129, "60 10 10", 2024),
      ] },
    ], "naz", {
        fa: "در روایت نامی، شاخه‌ها به شوق پرواز از درخت جدا می‌شوند و بر زمین می‌افتند. سال‌ها بعد، در پیکر پرنده‌ای دوباره به پرواز نزدیک می‌شوند.",
        en: "In Nami’s telling, branches break away from trees in a longing to fly and fall to the ground. Years later, they take the shape of birds.",
        tr: "Nami’nin anlatısında dallar uçma arzusuyla ağaçtan kopup yere düşer. Yıllar sonra birer kuş biçimine bürünürler.",
      }[locale]),
    collection("characters", [{ works: [
      { ...work("scream", "The Scream", "فریاد", "50 20 10"), views: views(8) },
      { ...work("broken", "Broken", "شکسته", "55 35 10"), views: views(17, 18, 24) },
      { ...work("majesty", "The Quiet Majesty", "شکوه خاموش", "57 17 12"), views: views(29) },
    ] }], "scream", {
        fa: "حفره‌ای در چوب با لبه‌ای از برنز به دهانی باز شبیه می‌شود. چهره‌های این مجموعه از همین شیارها و حفره‌های طبیعی چوب پدید می‌آیند.",
        en: "A hollow in the wood, edged in bronze, becomes an open mouth. Faces emerge from the contours of each piece of wood.",
        tr: "Ahşaptaki bir oyuk, bronz bir kenarla açık bir ağza dönüşür. Yüzler, her parçanın doğal hatlarından doğar.",
      }[locale]),
    collection("flowing", [{ works: [
      { ...work("feminine-1", "Feminine 1", "زنانگی ۱", "53 16 12"), views: views(32) },
      { ...work("feminine-2", "Feminine 2", "زنانگی ۲", "55 20 12"), views: views(39) },
      { ...work("flow", "Unknown", "ناشناخته", "55 25 10"), views: views(42) },
      work("art-48", "Unknown", "ناشناخته", "55 15 10"),
    ] }], "feminine-1", {
        fa: "نامی با دست، شیارها و گره‌های چوب را دنبال می‌کند. مسیر همین خطوط به او نشان می‌دهد برنز کجا به چوب بپیوندد.",
        en: "Nami follows the grain and knots of the wood by touch. Those lines guide her choice of where the bronze meets the wood.",
        tr: "Nami ahşabın damarlarını ve budaklarını parmaklarıyla izler. Bronzun ahşapla nerede buluşacağını bu çizgiler belirler.",
      }[locale]),
    collection("genesis"),
    collection("traces-of-time"),
    // Portfolio PDF, pages 11–13. Paradise River lists both 2019 and 2017.
    collection("urban-design", [{ works: [
      urban("baghmishe", local("باغمیشه", "Baghmishe", "Bağmişe"), [ardabil, local("موزاییک دیواری", "Mosaic mural", "Duvar mozaiği"), area(300)].join(" · "), 2015),
      urban("pir", local("پیر عبدالملک", "Pir Abdolmalek", "Pir Abdülmelik"), [ardabil, local("نقش‌برجسته دیواری", "Wall relief", "Duvar rölyefi"), area(270)].join(" · "), 2016),
      urban("sama", local("چهار فصل زندگی", "Four Seasons of Life", "Yaşamın Dört Mevsimi"), local("ورودی دانشگاه سما", "Sama University entrance", "Sama Üniversitesi girişi") + " · " + area(100), 2018),
      urban("river", local("رود بهشت", "Paradise River", "Cennet Nehri"), local("سرعین", "Sarein", "Sareyn") + " · " + area(200)),
      urban("arches", local("طاق‌های معماری", "Architectural Arches", "Mimari Kemerler"), ardabil, 2017),
      { id: "tree-of-life", title: local("درخت زندگی", "Tree of Life", "Hayat Ağacı"), image: photo("tree"), year: number(2018),
        details: [ardabil, local("بنیاد شمیم مهر", "Shamim Mehr Foundation", "Şemim Mehr Vakfı"), local("نقش‌برجسته سرامیکی", "Ceramic relief", "Seramik rölyef"), local("۲۷۰ × ۲۷۰ سانتی‌متر", "270 × 270 cm", "270 × 270 cm")].join(" · "),
        story: "tree-of-life" },
    ] }], "arches"),
  ];
}

export function portfolioImages(path: string, locale: Locale) {
  if (path === "portfolio") return collections(locale).flatMap(c => c.cover ? [c.cover] : []);
  if (!path.startsWith("portfolio/")) return;
  return collections(locale).find(c => path === "portfolio/" + c.slug)?.groups
    .flatMap(group => group.works.flatMap(work => [work.image, ...work.views ?? []]));
}
