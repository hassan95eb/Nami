import type { Locale } from "./site";

export type Artwork = {
  id: string;
  image: string;
  title: Record<Locale, string>;
  category: Record<Locale, string>;
  medium: Record<Locale, string>;
  dimensions: string;
  featured?: boolean;
};

export type Collection = {
  slug: "birds-of-dream" | "flow" | "characters";
  title: string;
  image: string;
  description: Record<Locale, string>;
};

export const navItems = [
  { slug: "", label: { fa: "خانه", en: "Home", tr: "Ana Sayfa" } },
  { slug: "portfolio", label: { fa: "آثار", en: "Portfolio", tr: "Portfolyo" } },
  { slug: "exhibitions-recognition", label: { fa: "نمایشگاه‌ها و دستاوردها", en: "Exhibitions & Recognition", tr: "Sergiler ve Başarılar" } },
  { slug: "cv", label: { fa: "رزومه", en: "CV", tr: "Özgeçmiş" } },
  { slug: "press", label: { fa: "مطبوعات", en: "Press", tr: "Basın" } },
  { slug: "about", label: { fa: "درباره", en: "About", tr: "Hakkında" } },
  { slug: "contact", label: { fa: "ارتباط", en: "Contact", tr: "İletişim" } },
] as const;

export const sitePaths = [
  "", "portfolio", "portfolio/birds-of-dream", "portfolio/flow", "portfolio/characters",
  "portfolio/installation", "portfolio/painting", "portfolio/public-art", "portfolio/projects-archive",
  "exhibitions-recognition", "cv", "press", "about", "contact",
] as const;

export const collections: Collection[] = [
  { slug: "birds-of-dream", title: "Birds of Dream", image: "/artworks/study-01.svg", description: { fa: "مجموعه‌ای از مجسمه‌ها؛ تصاویر و متن نهایی هنرمند در این صفحه جایگزین می‌شود.", en: "A sculpture collection. Final artwork images and the artist’s statement will be added here.", tr: "Bir heykel koleksiyonu. Eserlerin görselleri ve sanatçının açıklaması burada yayımlanacak." } },
  { slug: "flow", title: "Flow", image: "/artworks/study-04.svg", description: { fa: "صفحه اختصاصی مجموعه Flow برای نمایش آثار، جزئیات و روایت مجموعه.", en: "A dedicated space for the works, details and narrative of the Flow collection.", tr: "Flow koleksiyonunun eserlerine, ayrıntılarına ve anlatısına ayrılan bölüm." } },
  { slug: "characters", title: "Characters", image: "/artworks/study-06.svg", description: { fa: "آرشیو تصویری مجموعه Characters با قابلیت توسعه برای آثار آینده.", en: "A visual archive for Characters, designed to grow with future works.", tr: "Yeni eserlerle genişleyecek Characters görsel arşivi." } },
];

export const artworks: Artwork[] = [
  { id: "01", image: "/artworks/study-01.svg", title: { fa: "جایگاه اثر ۰۱", en: "Artwork 01", tr: "Örnek Eser 01" }, category: { fa: "مجسمه", en: "Sculpture", tr: "Heykel" }, medium: { fa: "متریال و تکنیک پس از دریافت اطلاعات هنرمند", en: "Material and technique to be supplied by the artist", tr: "Malzeme ve teknik bilgileri sanatçı tarafından sağlanacak" }, dimensions: "—", featured: true },
  { id: "02", image: "/artworks/study-02.svg", title: { fa: "جایگاه اثر ۰۲", en: "Artwork 02", tr: "Örnek Eser 02" }, category: { fa: "چیدمان", en: "Installation", tr: "Enstalasyon" }, medium: { fa: "اطلاعات اثر در انتظار محتوای نهایی", en: "Artwork details awaiting final content", tr: "Eser bilgileri kesinleştiğinde eklenecek" }, dimensions: "—" },
  { id: "03", image: "/artworks/study-03.svg", title: { fa: "جایگاه اثر ۰۳", en: "Artwork 03", tr: "Örnek Eser 03" }, category: { fa: "نقاشی", en: "Painting", tr: "Resim" }, medium: { fa: "اطلاعات اثر در انتظار محتوای نهایی", en: "Artwork details awaiting final content", tr: "Eser bilgileri kesinleştiğinde eklenecek" }, dimensions: "—" },
  { id: "04", image: "/artworks/study-04.svg", title: { fa: "جایگاه اثر ۰۴", en: "Artwork 04", tr: "Örnek Eser 04" }, category: { fa: "مجسمه", en: "Sculpture", tr: "Heykel" }, medium: { fa: "متریال و تکنیک پس از دریافت اطلاعات هنرمند", en: "Material and technique to be supplied by the artist", tr: "Malzeme ve teknik bilgileri sanatçı tarafından sağlanacak" }, dimensions: "—", featured: true },
  { id: "05", image: "/artworks/study-05.svg", title: { fa: "جایگاه اثر ۰۵", en: "Artwork 05", tr: "Örnek Eser 05" }, category: { fa: "هنر عمومی", en: "Public Art", tr: "Kamusal Sanat" }, medium: { fa: "اطلاعات اثر در انتظار محتوای نهایی", en: "Artwork details awaiting final content", tr: "Eser bilgileri kesinleştiğinde eklenecek" }, dimensions: "—" },
  { id: "06", image: "/artworks/study-06.svg", title: { fa: "جایگاه اثر ۰۶", en: "Artwork 06", tr: "Örnek Eser 06" }, category: { fa: "مجسمه", en: "Sculpture", tr: "Heykel" }, medium: { fa: "متریال و تکنیک پس از دریافت اطلاعات هنرمند", en: "Material and technique to be supplied by the artist", tr: "Malzeme ve teknik bilgileri sanatçı tarafından sağlanacak" }, dimensions: "—" },
];

export const content = {
  tr: {
    artist: "Parisa Nami", artistLatin: "PARISA NAMI",
    siteTitle: "Parisa Nami | Sanatçı ve Heykeltıraş",
    description: "Parisa Nami’nin resmî sitesi. Eserler, koleksiyonlar, projeler, sergiler ve mesleki çalışmaların arşivi.",
    menu: { open: "Menü", close: "Menüyü kapat", instagram: "Instagram" },
    home: {
      heroLabel: "Seçili Eserler", heroTitle: "Seçili Eserler", heroCta: "Koleksiyonu incele",
      collectionsLabel: "Heykel Koleksiyonları", collectionsTitle: "Öne Çıkan Koleksiyonlar",
      collectionsBody: "Heykel sanatında üç farklı yaklaşım. Her koleksiyonun sayfasında görseller, eser bilgileri ve sanatçının anlatısı yer alır.",
      archiveLabel: "Sanat Arşivi", archiveTitle: "Bir görsel galeriden fazlası",
      archiveBody: "Eserleri, kamusal sanat projelerini, sergileri ve sanatçının mesleki çalışmalarını bir araya getiren bir arşiv.",
    },
    gallery: { eyebrow: "Seçili Eserler", title: "Görsel Arşiv", body: "Örnek görseller, eserlerin yüksek çözünürlüklü fotoğrafları hazır olduğunda değiştirilecek.", all: "Tümü", preview: "Örnek görsel", open: "Eseri incele", close: "Kapat", medium: "Malzeme ve teknik", dimensions: "Boyutlar" },
    theme: "Temayı değiştir", footer: "Eserlerin tüm hakları sanatçıya aittir.",
    pending: "Bu bölüm, sanatçının onayladığı bilgiler hazır olduğunda güncellenecek.",
  },
  fa: {
    artist: "پریسا نامی", artistLatin: "PARISA NAMI",
    siteTitle: "پریسا نامی | هنرمند و مجسمه‌ساز",
    description: "وب‌سایت رسمی پریسا نامی؛ آرشیو آثار، مجموعه‌ها، پروژه‌ها، نمایشگاه‌ها و سوابق حرفه‌ای.",
    menu: { open: "منو", close: "بستن منو", instagram: "Instagram" },
    home: {
      heroLabel: "Selected Works", heroTitle: "آثار منتخب", heroCta: "مشاهده مجموعه",
      collectionsLabel: "Sculpture Collections", collectionsTitle: "مجموعه‌های منتخب",
      collectionsBody: "سه مسیر مستقل در مجسمه‌سازی؛ هر مجموعه دارای صفحه‌ای اختصاصی برای تصاویر، اطلاعات آثار و روایت هنرمند است.",
      archiveLabel: "Professional Archive", archiveTitle: "فراتر از یک گالری تصویر",
      archiveBody: "این وب‌سایت آرشیوی توسعه‌پذیر از آثار، پروژه‌های اجرایی، نمایشگاه‌ها، دستاوردها و مسیر حرفه‌ای هنرمند است.",
    },
    gallery: { eyebrow: "منتخب آثار", title: "آرشیو تصویری", body: "تصاویر فعلی جایگاه ساختاری هستند و با دریافت فایل‌های اصلی آثار جایگزین می‌شوند.", all: "همه", preview: "تصویر موقت", open: "مشاهده اثر", close: "بستن", medium: "متریال و تکنیک", dimensions: "ابعاد" },
    theme: "تغییر پوسته", language: "English", footer: "تمامی حقوق آثار متعلق به هنرمند است.",
    pending: "محتوای مستند این بخش پس از دریافت اطلاعات نهایی هنرمند تکمیل می‌شود.",
  },
  en: {
    artist: "Parisa Nami", artistLatin: "PARISA NAMI",
    siteTitle: "Parisa Nami | Artist & Sculptor",
    description: "The official website of Parisa Nami — an evolving archive of works, collections, projects, exhibitions and professional practice.",
    menu: { open: "Menu", close: "Close menu", instagram: "Instagram" },
    home: {
      heroLabel: "Selected Works", heroTitle: "Selected Works", heroCta: "View collection",
      collectionsLabel: "Sculpture Collections", collectionsTitle: "Featured Collections",
      collectionsBody: "Three distinct paths through sculpture. Each collection has a dedicated home for images, artwork details and the artist’s narrative.",
      archiveLabel: "Professional Archive", archiveTitle: "More than an image gallery",
      archiveBody: "An extensible archive of artworks, public projects, exhibitions, recognition and the artist’s evolving professional practice.",
    },
    gallery: { eyebrow: "Selected Works", title: "Visual Archive", body: "Current images are structural placeholders and will be replaced by the artist’s final high-resolution files.", all: "All", preview: "Placeholder", open: "View work", close: "Close", medium: "Material & technique", dimensions: "Dimensions" },
    theme: "Change theme", language: "فارسی", footer: "All artwork rights belong to the artist.",
    pending: "Documented content will be completed when the artist’s final information is supplied.",
  },
} as const;

export const labels = {
  fa: { back: "بازگشت", pdfPending: "در انتظار فایل نهایی", filter: "فیلتر آثار", slides: "کنترل اسلایدر", pause: "توقف پخش خودکار", play: "شروع پخش خودکار" },
  en: { back: "Back", pdfPending: "Awaiting final file", filter: "Filter works", slides: "Slideshow controls", pause: "Pause autoplay", play: "Play slideshow" },
  tr: { back: "Geri dön", pdfPending: "PDF dosyası bekleniyor", filter: "Eserleri filtrele", slides: "Slayt kontrolleri", pause: "Otomatik oynatmayı duraklat", play: "Otomatik oynatmayı başlat" },
} satisfies Record<Locale, Record<string, string>>;
