import type { Locale } from "./site";

export type Artwork = {
  id: string;
  image: string;
  alt?: Record<Locale, string>;
  title?: string;
  details?: string;
};

export const navItems = [
  { slug: "", label: { fa: "خانه", en: "Home", tr: "Ana Sayfa" } },
  { slug: "portfolio", label: { fa: "آثار", en: "Portfolio", tr: "Portfolyo" } },
  { slug: "catalogues", label: { fa: "کاتالوگ‌ها", en: "Catalogues", tr: "Kataloglar" } },
  { slug: "exhibitions-recognition", label: { fa: "نمایشگاه‌ها و دستاوردها", en: "Exhibitions & Recognition", tr: "Sergiler ve Başarılar" } },
  { slug: "cv", label: { fa: "رزومه", en: "CV", tr: "Özgeçmiş" } },
  { slug: "blog", label: { fa: "وبلاگ", en: "Blog", tr: "Blog" } },
  { slug: "press", label: { fa: "مطبوعات", en: "Press", tr: "Basın" } },
  { slug: "about", label: { fa: "درباره", en: "About", tr: "Hakkında" } },
  { slug: "contact", label: { fa: "ارتباط", en: "Contact", tr: "İletişim" } },
] as const;

export function navHref(locale: Locale, slug: typeof navItems[number]["slug"]) {
  if (slug === "catalogues") return `/${locale}/portfolio/#catalogues`;
  return slug ? `/${locale}/${slug}/` : `/${locale}/`;
}

export const sitePaths = [
  "", "portfolio", "exhibitions-recognition", "cv", "press", "about", "contact",
] as const;

// Describe what is visible in each photograph without inventing artwork titles.
const photoDescriptions = [
  {
    fa: "فرم چوبی شبیه سر جانور با چشمی طلایی روی پایهٔ سفید",
    en: "An animal-like head in weathered wood with a golden eye on a white plinth",
    tr: "Beyaz kaide üzerinde altın renkli gözlü, hayvan başını andıran ahşap form",
  },
  {
    fa: "مجسمهٔ چوبی باریک و خمیده با نوکی طلایی روی پایهٔ کرم‌رنگ",
    en: "Slender curved wooden sculpture with a gold-coloured tip on a cream plinth",
    tr: "Krem rengi kaide üzerinde altın renkli uçlu, ince ve kıvrımlı ahşap heykel",
  },
  {
    fa: "پرنده‌ای با تنهٔ چوبی کشیده و منقار برنزی روی پایهٔ مشکی",
    en: "Bird with an elongated wooden body and bronze beak on a black plinth",
    tr: "Siyah kaide üzerinde uzun ahşap gövdeli, bronz gagalı kuş",
  },
  {
    fa: "مجسمهٔ پرنده با سری براق و برنزی و بدنه‌ای از چوب رگه‌دار در نور گالری",
    en: "Gallery light reflected in the bronze head of a bird with a grained wooden body",
    tr: "Galeride, damarlı ahşap gövdeli kuşun bronz başından yansıyan ışık",
  },
  {
    fa: "نمای نزدیک چشم طلایی میان ترک‌های عمیق چوب در مجسمهٔ سر جانور",
    en: "Close-up of a golden eye set among deep cracks in a carved animal head",
    tr: "Hayvan başını andıran ahşaptaki derin çatlaklar arasında altın renkli göz detayı",
  },
  {
    fa: "جزئیات اتصال برنز شیاردار به بافت تیرهٔ چوب در سر پرنده",
    en: "Detail of ridged bronze meeting dark wood on the head of a bird",
    tr: "Kuşun başında oluklu bronz ile koyu ahşabın birleştiği noktanın detayı",
  },
];

export const artworks: Artwork[] = photoDescriptions.map((alt, index) => ({
  alt,
  id: String(index + 1).padStart(2, "0"),
  image: `/images/selected-works/sculpture-${String(index + 1).padStart(2, "0")}.jpg`,
}));

export const content = {
  tr: {
    artist: "Parisa Nami", artistLatin: "PARISA NAMI",
    siteTitle: "Parisa Nami | Sanatçı ve Heykeltıraş",
    description: "Parisa Nami’nin resmî sitesi. Heykeller, sergiler ve mesleki çalışmaların arşivi.",
    menu: { open: "Menü", close: "Menüyü kapat", instagram: "Instagram" },
    home: {
      heroLabel: "Seçili Eserler", heroTitle: "Seçili Eserler", heroCta: "Koleksiyonu incele",
      archiveLabel: "Sanat Arşivi", archiveTitle: "Bir görsel galeriden fazlası",
      archiveBody: "Parisa Nami’nin heykellerini, sergilerini ve mesleki çalışmalarını keşfedin.",
    },
    gallery: { eyebrow: "Seçili Eserler", title: "Görsel Arşiv", body: "Heykellerin ve ayrıntılarının fotoğrafları.", all: "Tümü", open: "Görseli büyüt", image: "Heykel fotoğrafı", viewer: "Fotoğraf galerisi", previous: "Önceki", next: "Sonraki", close: "Kapat", medium: "Malzeme ve teknik", dimensions: "Boyutlar" },
    theme: "Temayı değiştir", footer: "Eserlerin tüm hakları sanatçıya aittir.",
    pending: "Bu bölüm, sanatçının onayladığı bilgiler hazır olduğunda güncellenecek.",
  },
  fa: {
    artist: "پریسا نامی", artistLatin: "PARISA NAMI",
    siteTitle: "پریسا نامی | هنرمند و مجسمه‌ساز",
    description: "وب‌سایت رسمی پریسا نامی؛ مجسمه‌ها، نمایشگاه‌ها و سوابق حرفه‌ای.",
    menu: { open: "منو", close: "بستن منو", instagram: "Instagram" },
    home: {
      heroLabel: "Selected Works", heroTitle: "آثار منتخب", heroCta: "مشاهده مجموعه",
      archiveLabel: "Professional Archive", archiveTitle: "فراتر از یک گالری تصویر",
      archiveBody: "مجسمه‌ها، حضور در نمایشگاه‌ها و مسیر حرفه‌ای پریسا نامی را مرور کنید.",
    },
    gallery: { eyebrow: "منتخب آثار", title: "آرشیو تصویری", body: "تصاویری از مجسمه‌ها و جزئیات آن‌ها.", all: "همه", open: "بزرگ‌نمایی تصویر", image: "عکس مجسمه", viewer: "نمایش تصاویر", previous: "قبلی", next: "بعدی", close: "بستن", medium: "متریال و تکنیک", dimensions: "ابعاد" },
    theme: "تغییر پوسته", language: "English", footer: "تمامی حقوق آثار متعلق به هنرمند است.",
    pending: "محتوای مستند این بخش پس از دریافت اطلاعات نهایی هنرمند تکمیل می‌شود.",
  },
  en: {
    artist: "Parisa Nami", artistLatin: "PARISA NAMI",
    siteTitle: "Parisa Nami | Artist & Sculptor",
    description: "The official website of Parisa Nami — an evolving archive of sculptures, exhibitions and professional practice.",
    menu: { open: "Menu", close: "Close menu", instagram: "Instagram" },
    home: {
      heroLabel: "Selected Works", heroTitle: "Selected Works", heroCta: "View collection",
      archiveLabel: "Professional Archive", archiveTitle: "More than an image gallery",
      archiveBody: "Explore Parisa Nami’s sculptures, exhibitions and professional practice.",
    },
    gallery: { eyebrow: "Selected Works", title: "Visual Archive", body: "Photographs of the sculptures and their details.", all: "All", open: "Enlarge image", image: "Sculpture photograph", viewer: "Photo gallery", previous: "Previous", next: "Next", close: "Close", medium: "Material & technique", dimensions: "Dimensions" },
    theme: "Change theme", language: "فارسی", footer: "All artwork rights belong to the artist.",
    pending: "Documented content will be completed when the artist’s final information is supplied.",
  },
} as const;

export const labels = {
  fa: { back: "بازگشت", pdfPending: "در انتظار فایل نهایی", filter: "فیلتر آثار", slides: "کنترل اسلایدر", pause: "توقف پخش خودکار", play: "شروع پخش خودکار" },
  en: { back: "Back", pdfPending: "Awaiting final file", filter: "Filter works", slides: "Slideshow controls", pause: "Pause autoplay", play: "Play slideshow" },
  tr: { back: "Geri dön", pdfPending: "PDF dosyası bekleniyor", filter: "Eserleri filtrele", slides: "Slayt kontrolleri", pause: "Otomatik oynatmayı duraklat", play: "Otomatik oynatmayı başlat" },
} satisfies Record<Locale, Record<string, string>>;
