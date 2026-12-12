import type { Locale } from "@/lib/site";

type Entry = {
  title: string;
  date: string;
  summary: [string, string, string];
  sources: [string, string][];
};

const press: Entry[] = [
  { title: "Grand Art · Şubat 2023 Sergi Ajandası", date: "2023-01-31", summary: ["چیسم داناجی مجموعهٔ پرنده‌ها و ترکیب چوب و برنز را در نمایشگاه گرند هایت استانبول معرفی می‌کند.", "Çisem Danacı describes Nami’s wood and bronze bird sculptures at Grand Hyatt Istanbul.", "Çisem Danacı, Grand Hyatt İstanbul’da sergilenen ahşap ve bronz kuş heykellerini anlatıyor."], sources: [["ALEM", "https://www.alem.com.tr/sergiler/subat-2023-sergi-ajandasi-1080753"]] },
  { title: "Kırılma Noktası: Hikayenin Sonunu Sen Yaz", date: "2023-09-05", summary: ["در گفت‌وگوی کوبرا بیچاک، کیوریتور به نمایش مجسمه‌های نامی در فضای پذیرش ماندارین اورینتال بدروم اشاره می‌کند.", "In Kübra Bıçak’s interview, the curator recalls displaying Nami’s sculptures in the reception area of Mandarin Oriental, Bodrum.", "Kübra Bıçak’ın söyleşisinde küratör, Nami’nin heykellerinin Mandarin Oriental, Bodrum’un resepsiyon alanında sergilendiğini anlatıyor."], sources: [["ALEM", "https://www.alem.com.tr/amp/yasam/denizhan-ozer-ve-nazli-kecili-ile-kirilma-noktasi-sergisi-hakkinda-1082036"], ["Bodrum Habercim", "https://bodrumhabercim.com/hikayenin-sonunu-sen-yaz-sergisi/"]] },
  { title: "Dişil Gücün Özü · ZibaArt", date: "2025 · 02/03", summary: ["گزارش تصویری نمایشگاه روز جهانی زن در استانبول، شمارهٔ ۲، صفحات ۲۵ و ۲۶.", "Illustrated coverage of the International Women’s Day exhibition in Istanbul, issue 2, pages 25–26.", "İstanbul’daki Dünya Kadınlar Günü sergisinden fotoğraflar, sayı 2, sayfa 25–26."], sources: [["Döngü", "https://fliphtml5.com/gfeiun/qjup/Say%C4%B12_%C5%9Eubat_(12)_Mart_2025/"]] },
  { title: "Açık 21 Alan · Camhane", date: "2026-06-24", summary: ["نامی یکی از ۲۱ هنرمند نمایشگاه افتتاحیهٔ گالری در بی‌اوغلوی استانبول بود.", "Nami was among 21 artists in the gallery’s opening exhibition in Beyoğlu, Istanbul.", "Nami, galerinin Beyoğlu’ndaki açılış sergisinde yer alan 21 sanatçıdan biriydi."], sources: [["Klas Haber", "https://klashaber.com/news/camhane-art-gallery-acik-21-alan-sergisiyle-acildi"], ["Türkiye Today", "https://www.turkiyetoday.com/culture/camhane-art-gallery-opens-new-beyoglu-space-with-acik-21-alan-exhibition-3222648"]] },
  { title: "Rastlaşmalar Vol. 2", date: "2026-06-04", summary: ["دو رسانه حضور نامی در نمایشگاه گروهی 42 Maslak ArtPlatform را پوشش دادند.", "Two publications listed Nami among the artists exhibiting at 42 Maslak ArtPlatform.", "İki yayın, Nami’yi 42 Maslak ArtPlatform’daki karma serginin sanatçıları arasında gösterdi."], sources: [["Kadın Prime", "https://kadinprime.com.tr/rastlasmalar-vol-2-42-maslak-artplatformda/"], ["Basın Medya", "https://basinmedya.com/2026/06/04/rastlasmalar-vol-2-sanatta-haz-donusum-ve-karsilasmalar-42-maslakta/"]] },
  { title: "Selam · Van Müzesi", date: "2024-06", summary: ["رسانه‌های محلی از حضور نامی در نمایشگاه چهارهنرمندی «سلام» در موزهٔ وان خبر دادند.", "Local outlets covered the four-artist exhibition Selam at Van Museum, including Nami.", "Yerel basın, Nami’nin de katıldığı Van Müzesi’ndeki dört sanatçılı Selam sergisini duyurdu."], sources: [["Şehrivan Gazetesi", "https://www.sehrivangazetesi.com/9-gun-surecek-olan-van-kultur-yolu-festivalinin-programi-belli-oldu"], ["Van Gölü TV", "https://vangolutv.com.tr/haber/van-kultur-yolu-festivali-29-haziranda-basliyor-181716"], ["Memleketim Van", "https://memleketimvan.com/haber-7322-haber-hazir-misin-van.html"]] },
  { title: "Arnica Art Land", date: "2023", summary: ["گزارش دومین کارگاه هنر معاصر، نامی را در میان شرکت‌کنندگان معرفی می‌کند.", "Coverage of the second contemporary art workshop names Nami among its participants.", "İkinci çağdaş sanat çalıştayı haberi, Nami’yi katılımcılar arasında gösteriyor."], sources: [["Kültür Postası", "https://kulturpostasi.com/haber/arnica-art-land-cagdas-sanat-calistayi-2-kez-sanatcilari-bulusturdu/"], ["Arnica · Hamdım, Piştim, Yandım", "https://arnicaartland.com/sanatci/parisa-nami/"]] },
  { title: "Lenzart Space", date: "", summary: ["اگزیبو در معرفی گالری، پریسا نامی را مدیر هنری معرفی می‌کند. گالری در ۱۵ اکتبر ۲۰۲۶ افتتاح شد.", "Exhibo identifies Nami as art director of the gallery, which opened on 15 October 2026.", "Exhibo, 15 Ekim 2026’da açılan galerinin sanat direktörü olarak Nami’yi tanıtıyor."], sources: [["Exhibo", "https://exhibo.art/galleries/istanbul/lenzart-space-istanbul"], ["Lenzart Space", "https://lenzartspace.com/en/about"]] },
];

const exhibitions: Entry[] = [
  { title: "Şahmaranla Kesişen Yollar", date: "2026-09-11 — 2026-11-27", summary: ["نمایشگاه گروهی در موزهٔ سرامیک چاناک‌قلعه.", "Group exhibition at Çanakkale Ceramic Museum.", "Çanakkale Seramik Müzesi’nde karma sergi."], sources: [["Çanakkale Belediyesi", "https://www.canakkale.bel.tr/tr/sayfa/1140-haberler/11927-ekim-ayi-kultur-sanat-etkinlikleri"]] },
  { title: "ArtContact İstanbul · Ziba Art Gallery", date: "2025", summary: ["نام پریسا نامی در کاتالوگ دورهٔ پنجم و در فهرست گالری زیبا ثبت شده است.", "Nami is listed under Ziba Art Gallery in the fifth edition’s catalogue.", "Nami, beşinci fuar kataloğunda Ziba Art Gallery listesinde yer alır."], sources: [["ArtContact 2025", "https://fliphtml5.com/qamhx/mfee/artcontact_2025/"]] },
  { title: "Selam · Van Müzesi", date: "2024-06-29 — 2024-07-07", summary: ["نمایشگاه گروهی در موزهٔ وان، بخشی از جشنوارهٔ مسیر فرهنگی ترکیه.", "Group exhibition at Van Museum during the Türkiye Culture Route Festival.", "Türkiye Kültür Yolu Festivali kapsamında Van Müzesi’nde karma sergi."], sources: [["Tabularasa", "https://www.tabularasaart.com/tr/sergi-detay/selam"]] },
  { title: "ArtContact İstanbul · Pars Arte", date: "2022", summary: ["نام هنرمند در کاتالوگ دورهٔ دوم، در فهرست پارس آرت، آمده است.", "The second edition’s catalogue lists Nami under Pars Arte.", "İkinci fuar kataloğunda Nami, Pars Arte listesinde yer alır."], sources: [["ArtContact 2022", "https://fliphtml5.com/zjylq/hgpb/Artcontact_2022_Fuar_Katalo%C4%9Fu/"]] },
];

export function MediaArchive({ locale, kind }: { locale: Locale; kind: "press" | "exhibitions" }) {
  const languageIndex = { fa: 0, en: 1, tr: 2 }[locale];
  const entries = kind === "press" ? press : exhibitions;

  return (
    <div className="mx-auto grid w-[min(92%,1200px)] gap-px border-y border-current/15 bg-current/15 sm:grid-cols-2">
      {entries.map((entry) => (
        <article key={entry.title} className="flex flex-col gap-4 bg-paper p-6 dark:bg-night md:p-9">
          {entry.date && <p dir="ltr" className="text-sm tabular-nums opacity-70">{entry.date}</p>}
          <h2 dir="ltr" className="text-xl font-medium md:text-2xl">{entry.title}</h2>
          <p className="mb-2 leading-8 opacity-80">{entry.summary[languageIndex]}</p>
          <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-3">
            {entry.sources.map(([name, url]) => (
              <li key={url}><a href={url} className="text-sm underline underline-offset-4" dir="ltr">{name} <span aria-hidden="true">↗</span></a></li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
