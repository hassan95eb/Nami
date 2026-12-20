import type { Locale } from "./site";
import { portfolioPdf, portfolioNames, catalogueNames, collectionNames } from "./catalogue";

type LocalizedText = Record<Locale, string>;
export type PageSection = { id?: string; title: LocalizedText; body: LocalizedText; href?: "latent-film" | "about" | "exhibitions-recognition"; source?: { label: string; url: string } };
export type PageContent = { eyebrow: string; turkishEyebrow: string; title: LocalizedText; intro: LocalizedText; sections: PageSection[]; image?: string };

export const pages: Record<string, PageContent> = {
  catalogues: {
    eyebrow: "Catalogues", turkishEyebrow: "Kataloglar", title: catalogueNames,
    intro: { fa: "مطالعه و دریافت کاتالوگ‌های پریسا نامی", en: "Read and download Parisa Nami’s catalogues.", tr: "Parisa Nami’nin kataloglarını okuyun ve indirin." },
    sections: [],
  },
  portfolio: {
    eyebrow: "Sculptures", turkishEyebrow: "Heykeller", title: portfolioNames,
    intro: { fa: "مجسمه‌های پریسا نامی و نماهای نزدیک از فرم و بافت آن‌ها.", en: "Photographs of Parisa Nami’s sculptures, their forms and textures.", tr: "Parisa Nami’nin heykellerinin, biçimlerinin ve dokularının fotoğrafları." },
    sections: [],
  },
  "exhibitions-recognition": {
    eyebrow: "Exhibitions & Recognition", turkishEyebrow: "Sergiler ve Başarılar", title: { fa: "نمایشگاه‌ها و دستاوردها", en: "Exhibitions & Recognition", tr: "Sergiler ve Başarılar" },
    intro: { fa: "بخشی مستقل برای مرور حضور نمایشگاهی، رویدادهای بین‌المللی و اعتبار حرفه‌ای هنرمند.", en: "A dedicated record of exhibitions, international art events and professional recognition.", tr: "Sanatçının sergilerine, uluslararası sanat etkinliklerine ve mesleki başarılarına ayrılan bölüm." },
    sections: [
      { title: { fa: "نمایشگاه‌های منتخب", en: "Selected Exhibitions", tr: "Seçili Sergiler" }, body: { fa: "نمایشگاه‌های انفرادی، گروهی و رویدادهای منتخب داخلی و بین‌المللی.", en: "Selected solo, group, national and international exhibitions.", tr: "Yurt içinden ve yurt dışından seçili kişisel ve karma sergiler." } },
      { title: { fa: "بینال‌ها و رویدادهای هنری", en: "Biennales & Art Events", tr: "Bienaller ve Sanat Etkinlikleri" }, body: { fa: "بینال‌ها، آرت‌فرها و برنامه‌های هنری بین‌المللی.", en: "Biennales, art fairs and international art programmes.", tr: "Bienaller, sanat fuarları ve uluslararası sanat programları." } },
      { title: { fa: "جوایز و افتخارات", en: "Awards & Recognition", tr: "Ödüller ve Başarılar" }, body: { fa: "جوایز، انتخاب‌ها و دستاوردهای حرفه‌ای مستند.", en: "Documented awards, selections and professional achievements.", tr: "Belgelenmiş ödüller, seçkiler ve mesleki başarılar." } },
    ], image: "/artworks/study-05.svg",
  },
  cv: {
    eyebrow: "Curriculum Vitae", turkishEyebrow: "Özgeçmiş", title: { fa: "رزومه حرفه‌ای", en: "Curriculum Vitae", tr: "Özgeçmiş" },
    intro: { fa: "نمایی منظم از تحصیلات، تجربه حرفه‌ای، نمایشگاه‌ها، پروژه‌ها و فعالیت‌های پژوهشی.", en: "A structured overview of education, professional practice, exhibitions, projects and research.", tr: "Eğitim, mesleki deneyim, sergiler, projeler ve araştırma çalışmalarına genel bakış." },
    sections: [
      {
        title: { fa: "تحصیلات", en: "Education", tr: "Eğitim" },
        body: {
          fa: "نامی در سال ۱۳۹۰ کارشناسی صنایع دستی را از دانشگاه مازندران گرفت و در رشته پژوهش هنر در دانشگاه هنر اسلامی تبریز به تحصیل ادامه داد. پس از دریافت کارشناسی ارشد، در سال ۲۰۲۲ دوره دکتری را در دانشگاه آنادولو در ترکیه آغاز کرد.",
          en: "Nami earned a BA in Handicrafts at the University of Mazandaran in 2011–12 and an MA in Art Research at Tabriz Islamic Art University. In 2022 she began her doctoral studies at Anadolu University in Türkiye.",
          tr: "Nami, 2011–12’de Mazenderan Üniversitesi El Sanatları Bölümünden mezun oldu. Tebriz İslam Sanat Üniversitesi’nde Sanat Araştırmaları alanında yüksek lisansını tamamladı. 2022’de Anadolu Üniversitesi’nde doktora eğitimine başladı.",
        },
        source: { label: "Parisa Nami · Portfolio (PDF)", url: portfolioPdf + "#page=2" },
      },
      {
        title: { fa: "فعالیت حرفه‌ای", en: "Professional Practice", tr: "Mesleki Deneyim" },
        body: { fa: "نامی مجسمه‌سازی را در ۱۳۸۴ آغاز کرد. پس از تحصیلات ارشد به اردبیل بازگشت و آموزشگاه هنر فنی‌وحرفه‌ای راه‌اندازی کرد. تدریس دانشگاهی، آموزش در آتلیه و مشاوره هنری برای پروژه‌های زیباسازی شهری بخشی از سابقه اوست.", en: "Nami began sculpting in 2005–06. After her graduate studies, she returned to Ardabil and founded a vocational art institute. Her practice includes university teaching, studio instruction and arts consultancy for urban beautification projects.", tr: "Nami 2005–06’da heykel yapmaya başladı. Yüksek lisans öğreniminin ardından Erdebil’e dönerek bir mesleki sanat eğitimi kurumu kurdu. Üniversite ve atölye eğitimi verdi, kentsel güzelleştirme projelerinde sanat danışmanlığı yaptı." },
        href: "about",
      },
      {
        title: { fa: "نمایشگاه‌های منتخب", en: "Selected Exhibitions", tr: "Seçili Sergiler" },
        body: { fa: "۲۰۲۲: آرت‌کانتکت استانبول، پارس آرت. ۲۰۲۴: نمایشگاه گروهی «سلام»، موزه وان. ۲۰۲۵: آرت‌کانتکت استانبول، گالری زیبا. ۲۰۲۶: نمایشگاه گروهی «Şahmaranla Kesişen Yollar»، موزه سرامیک چاناک‌قلعه.", en: "2022: ArtContact Istanbul, Pars Arte. 2024: Selam, Van Museum. 2025: ArtContact Istanbul, Ziba Art Gallery. 2026: Şahmaranla Kesişen Yollar, Çanakkale Ceramic Museum.", tr: "2022: ArtContact İstanbul, Pars Arte. 2024: Selam, Van Müzesi. 2025: ArtContact İstanbul, Ziba Art Gallery. 2026: Şahmaranla Kesişen Yollar, Çanakkale Seramik Müzesi." },
        href: "exhibitions-recognition",
      },
      {
        title: { fa: "هنر در فضای شهری", en: "Public art", tr: "Kamusal sanat" },
        body: {
          fa: "در اردبیل، نامی دیوارنگاره موزاییکی «باغمیشه» را در سال ۲۰۱۵ در ابعاد ۳۰۰ مترمربع و نقش‌برجسته «پیرعبدالملک» را در سال ۲۰۱۶ در ابعاد ۲۷۰ مترمربع اجرا کرد. در سال ۲۰۱۸ «چهار فصل زندگی» را برای ورودی دانشگاه سما ساخت.",
          en: "In Ardabil, Nami created the 300 m² Baghmishe mosaic mural in 2015 and the 270 m² Pir Abdolmalek wall relief in 2016. In 2018 she made Four Seasons of Life for the entrance to Sama University.",
          tr: "Nami, Erdebil’de 2015’te 300 m² büyüklüğündeki Baghmishe duvar mozaiğini, 2016’da ise 270 m² büyüklüğündeki Pir Abdolmalek duvar rölyefini yaptı. 2018’de Sama Üniversitesi’nin girişi için Hayatın Dört Mevsimi adlı eseri hazırladı.",
        },
        source: { label: "Parisa Nami · Portfolio (PDF)", url: portfolioPdf + "#page=11" },
      },
      {
        title: { fa: "همکاری سینمایی", en: "Film Collaboration", tr: "Sinema İş Birliği" },
        body: { fa: "۲۰۲۳: سرمایه‌گذار فیلم «مکنون» (Latent) به کارگردانی کامران حسین‌زاده.", en: "2023: Investor in Latent, directed by Kamran Hosseinzadeh.", tr: "2023: Kamran Hosseinzadeh’in yönettiği Latent filminin yatırımcısı." },
        href: "latent-film",
      },
    ],
  },
  press: {
    eyebrow: "Press", turkishEyebrow: "Basın", title: { fa: "مطبوعات و رسانه", en: "Press & Media", tr: "Basın ve Medya" },
    intro: { fa: "آرشیو مصاحبه‌ها، نقدها، مطالب کیوریتورها و پوشش رسانه‌ای فعالیت‌های هنرمند.", en: "An archive of interviews, criticism, curatorial writing and media coverage.", tr: "Söyleşiler, eleştiriler, küratör yazıları ve medya haberleri arşivi." },
    sections: [
      { title: { fa: "مصاحبه‌ها", en: "Interviews", tr: "Söyleşiler" }, body: { fa: "گفت‌وگوهای منتشرشده با هنرمند", en: "Published conversations with the artist", tr: "Sanatçıyla yapılan yayımlanmış söyleşiler" } },
      { title: { fa: "مقالات و نقدها", en: "Articles & Criticism", tr: "Yazılar ve Eleştiriler" }, body: { fa: "مقالات، نقدهای هنری و متن‌های کیوریتورها", en: "Essays, reviews and curatorial texts", tr: "Makaleler, değerlendirmeler ve küratör yazıları" } },
      { title: { fa: "اخبار و پوشش رسانه‌ای", en: "News & Media Coverage", tr: "Haberler ve Medya" }, body: { fa: "معرفی نمایشگاه‌ها و مطالب رسانه‌ای", en: "Exhibition features and media reports", tr: "Sergi tanıtımları ve medya haberleri" } },
    ], image: "/artworks/study-02.svg",
  },
  about: {
    eyebrow: "Sculptor", turkishEyebrow: "Heykeltıraş",
    title: { fa: "پریسا نامی", en: "Parisa Nami", tr: "Parisa Nami" },
    intro: { fa: "مجسمه‌ساز ایرانی. در آثار او، چوبی که باد و باران به آن شکل داده‌اند، با درخشش برنز همراه می‌شود.", en: "Iranian sculptor. In her work, wood shaped by wind and rain meets the soft gleam of bronze.", tr: "İranlı heykeltıraş. Eserlerinde rüzgâr ve yağmurun biçim verdiği ahşap, bronzun yumuşak ışıltısıyla buluşur." },
    sections: [
      {
        id: "painting",
        title: { fa: "از نقاشی تا مجسمه‌سازی", en: "From painting to sculpture", tr: "Resimden heykele" },
        body: {
          fa: "علاقه پریسا نامی به نقاشی از دوران دبستان آغاز شد. او در سال ۱۳۸۴ به مجسمه‌سازی روی آورد و بعدها، هم‌زمان با اجرای دیوارنگاره‌ها و نقش‌برجسته‌های شهری در اردبیل، نقاشی و ساخت مجسمه را در آتلیه خود ادامه داد. بیشتر این آثار شخصی تا سال‌ها به نمایش عمومی درنیامدند. از سال ۲۰۲۰ نمایش آثار سه‌بعدی بخش پررنگ‌تری از فعالیت او شد.",
          en: "Parisa Nami began painting in primary school and took up sculpture in 2005–06. While creating murals and reliefs in Ardabil, she continued painting and making sculptures in her studio. For years she rarely showed these personal works. In 2020 she began exhibiting her three-dimensional work more widely.",
          tr: "Parisa Nami’nin resme ilgisi ilkokulda başladı. 2005–06 yıllarında heykele yöneldi. Erdebil’de duvar resimleri ve kabartmalar yaparken kendi atölyesinde resim ve heykel üretmeyi sürdürdü. Yıllarca bu kişisel çalışmalarını nadiren sergiledi. 2020’den itibaren üç boyutlu eserlerini daha sık izleyiciyle buluşturmaya başladı.",
        },
      },
      { title: { fa: "مسیر مجسمه‌سازی", en: "A sculptural practice", tr: "Heykel pratiği" }, body: { fa: "پریسا نامی در سال ۱۹۸۸ در اردبیل به دنیا آمد. او برای ساخت مجسمه به سراغ فرم‌هایی می‌رود که بیرون از آتلیه شکل می‌گیرند، از جمله شاخه‌های جداافتاده و تکه‌چوب‌هایی که فصل‌ها به‌مرور تغییرشان داده‌اند.", en: "Born in Ardabil in 1988, Parisa Nami draws on forms shaped outside the studio, including fallen branches and fragments of wood transformed by the seasons.", tr: "1988’de Erdebil’de doğan Parisa Nami, heykel çalışmalarında atölye dışında biçimlenen formlara yöneldi: yere düşen dallara ve mevsimlerin dönüştürdüğü ahşap parçalarına." } },
      { id: "wood-and-bronze", title: { fa: "چوبِ پیدا‌شده، برنزِ درخشان", en: "Found wood, gleaming bronze", tr: "Buluntu ahşap, ışıldayan bronz" }, body: { fa: "نامی در متن «افزوده‌ای بر انحناهای مکشوف» از تکه‌چوب‌هایی می‌گوید که هرکدام از پیش فرمی یگانه دارند. برنز را به چوب می‌افزاید تا درخشش فلز در کنار بافت فرسوده آن قرار بگیرد. در برخی آثار، همین پیوند به منقار یا سر یک پرنده بدل می‌شود و شکل چوب هنوز به چشم می‌آید.", en: "In An Addition to Discovered Curvatures, Nami describes finding pieces of wood that already have a distinct form. She adds bronze, setting its gleam against their weathered surfaces. In some sculptures, the bronze becomes a beak or a bird’s head, and the original shape of the wood remains visible.", tr: "Nami, Keşfedilen Eğrilere Bir Eklenti metninde, kendine özgü biçimlere sahip ahşap parçalarını nasıl bulduğunu anlatır. Bronzun ışıltısını ahşabın aşınmış dokusuyla buluşturur. Bazı heykellerde bronz bir gagaya ya da kuş başına dönüşürken ahşabın ilk biçimi görünür kalır." } },
    ],
  },
  contact: {
    eyebrow: "Contact", turkishEyebrow: "İletişim", title: { fa: "ارتباط و همکاری", en: "Contact & Collaboration", tr: "İletişim ve İş Birliği" },
    intro: { fa: "برای نمایش آثار، همکاری در پروژه‌های هنر شهری یا گفت‌وگوی رسانه‌ای با پریسا نامی از طریق واتس‌اپ یا اینستاگرام در تماس باشید.", en: "Contact Parisa Nami on WhatsApp or Instagram about exhibiting her sculptures, public art commissions or press interviews.", tr: "Heykel sergileri, kamusal sanat projeleri veya röportajlar için Parisa Nami’ye WhatsApp ya da Instagram üzerinden ulaşabilirsiniz." },
    sections: [],
  },
};

export const collectionPaths = Object.entries(collectionNames).map(([slug, title]) => {
  const path = "portfolio/" + slug;
  pages[path] = { ...pages.portfolio, title, intro: {
    fa: title.fa + "، آثار پریسا نامی", en: title.en + " by Parisa Nami", tr: "Parisa Nami · " + title.tr,
  } };
  return path;
});

export function getPage(path: string): PageContent | undefined {
  return Object.hasOwn(pages, path) ? pages[path] : undefined;
}
