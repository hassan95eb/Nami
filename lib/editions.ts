import { artPdf, portfolioPdf } from "./catalogue";

export const editions = [
  { id: "art", href: artPdf, pages: 88, size: "12.4 MB", samples: [9, 16, 37, 81] },
  { id: "portfolio", href: portfolioPdf, pages: 14, size: "86.7 MB", samples: [1, 4, 6, 13] },
] as const;

export const labels = {
  fa: { art: "کاتالوگ آثار", portfolio: "پورتفولیوی هنرمند", pages: "صفحه", open: "مشاهده", download: "دانلود", next: "نمای بعدی", prev: "نمای قبلی", page: "صفحهٔ" },
  en: { art: "Artwork catalogue", portfolio: "Artist portfolio", pages: "pages", open: "View", download: "Download", next: "Next preview", prev: "Previous preview", page: "Page" },
  tr: { art: "Eser kataloğu", portfolio: "Sanatçı portfolyosu", pages: "sayfa", open: "Görüntüle", download: "İndir", next: "Sonraki ön izleme", prev: "Önceki ön izleme", page: "Sayfa" },
};
