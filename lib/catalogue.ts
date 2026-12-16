import type { Locale } from "./site";

export const portfolioPdf = "/documents/parisa-nami-portfolio.pdf";
export const artPdf = "/documents/parisa-nami-art.pdf";

export type CatalogueWork = {
  id: string;
  image: string;
  title: string;
  details: string;
};

// Parisa Nami – ART, printed pages 9–14, 18–24, 34, 46 and 79.
export function collections(locale: Locale) {
  const bronze = { fa: "چوب آب‌آورده و برنز", en: "Driftwood and bronze", tr: "Dalgaların sürüklediği ahşap ve bronz" }[locale];
  const ceramic = { fa: "چوب آب‌آورده و سرامیک", en: "Driftwood and ceramic", tr: "Dalgaların sürüklediği ahşap ve seramik" }[locale];
  const cm = locale === "fa" ? "سانتی‌متر" : "cm";
  function work(id: string, title: string, faTitle: string, size: string, year = 2023, material = bronze): CatalogueWork {
    const dimensions = size.split(" ").map(n => Number(n).toLocaleString(locale)).join(" × ");
    return { id, image: `/images/catalogue/${id}.webp`, title: locale === "fa" ? faTitle : title,
      details: `${year.toLocaleString(locale, { useGrouping: false })} · ${material} · \u2066${dimensions}\u2069 ${cm}` };
  }
  return [
    {
      name: { fa: "چهره بی‌پایان", en: "Endless Face", tr: "Sonsuz Yüz" }[locale],
      description: {
        fa: "حفره‌ای در چوب با لبه‌ای از برنز به دهانی باز شبیه می‌شود. چهره‌های این مجموعه از همین شیارها و حفره‌های طبیعی چوب پدید می‌آیند.",
        en: "A hollow in the wood, edged in bronze, becomes an open mouth. Faces emerge from the contours of each piece of wood.",
        tr: "Ahşaptaki bir oyuk, bronz bir kenarla açık bir ağza dönüşür. Yüzler, her parçanın doğal hatlarından doğar.",
      }[locale],
      works: [
        work("scream", "The Scream", "فریاد", "50 20 10"),
        work("broken", "Broken", "شکسته", "55 35 10"),
        work("majesty", "The Quiet Majesty", "شکوه خاموش", "57 17 12"),
      ],
    },
    {
      name: { fa: "جریان", en: "Flowing", tr: "Akış" }[locale],
      description: {
        fa: "نامی با دست، شیارها و گره‌های چوب را دنبال می‌کند. مسیر همین خطوط به او نشان می‌دهد برنز کجا به چوب بپیوندد.",
        en: "Nami follows the grain and knots of the wood by touch. Those lines guide her choice of where the bronze meets the wood.",
        tr: "Nami ahşabın damarlarını ve budaklarını parmaklarıyla izler. Bronzun ahşapla nerede buluşacağını bu çizgiler belirler.",
      }[locale],
      works: [
        work("feminine-1", "Feminine 1", "زنانگی ۱", "53 16 12"),
        work("feminine-2", "Feminine 2", "زنانگی ۲", "55 20 12"),
        work("flow", "UnKnown", "ناشناخته", "55 25 10"),
      ],
    },
    {
      name: { fa: "پرندگان خیال", en: "Birds of Dream", tr: "Hayal Kuşları" }[locale],
      description: {
        fa: "در روایت نامی، شاخه‌ها به شوق پرواز از درخت جدا می‌شوند و بر زمین می‌افتند. سال‌ها بعد، در پیکر پرنده‌ای دوباره به پرواز نزدیک می‌شوند.",
        en: "In Nami’s telling, branches break away from trees in a longing to fly and fall to the ground. Years later, they take the shape of birds.",
        tr: "Nami’nin anlatısında dallar uçma arzusuyla ağaçtan kopup yere düşer. Yıllar sonra birer kuş biçimine bürünürler.",
      }[locale],
      works: [
        work("naz", "Naz", "ناز", "42 18 9"),
        work("phoenix", "Phoenix", "ققنوس", "60 17 10", 2022),
        work("bird", "Fragments of Birds of Dream", "پاره‌هایی از پرندگان خیال", "60 10 10", 2022, ceramic),
      ],
    },
  ];
}
