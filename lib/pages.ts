import type { Locale } from "./site";

type LocalizedText = Record<Locale, string>;
export type PageSection = { title: LocalizedText; body: LocalizedText; href?: string; source?: { label: string; url: string } };
export type PageContent = { eyebrow: string; turkishEyebrow: string; title: LocalizedText; intro: LocalizedText; sections: PageSection[]; image?: string };

export const pages: Record<string, PageContent> = {
  portfolio: {
    eyebrow: "Sculptures", turkishEyebrow: "Heykeller", title: { fa: "مجسمه‌ها", en: "Sculptures", tr: "Heykeller" },
    intro: { fa: "تصاویری از مجسمه‌های پریسا نامی و جزئیات فرم و بافت آن‌ها.", en: "Photographs of Parisa Nami’s sculptures, their forms and textures.", tr: "Parisa Nami’nin heykellerinin, biçimlerinin ve dokularının fotoğrafları." },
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
        body: { fa: "۱۳۹۰: کارشناسی صنایع دستی، دانشکدهٔ هنرهای زیبای دانشگاه مازندران. سپس ادامهٔ تحصیل در مقطع کارشناسی ارشد در دانشگاه هنر تبریز.", en: "2011–12: Bachelor’s degree in Handicrafts, Faculty of Fine Arts, University of Mazandaran. Nami then pursued graduate studies at Tabriz Islamic Art University.", tr: "2011–12: Mazenderan Üniversitesi Güzel Sanatlar Fakültesi, El Sanatları lisansı. Ardından Tebriz İslam Sanat Üniversitesi’nde yüksek lisans öğrenimi." },
        source: { label: "Parisa Nami · Biography", url: "https://parisanami.com/biography" },
      },
      {
        title: { fa: "فعالیت حرفه‌ای", en: "Professional Practice", tr: "Mesleki Deneyim" },
        body: { fa: "نامی مجسمه‌سازی را در ۱۳۸۴ آغاز کرد. پس از تحصیلات ارشد به اردبیل بازگشت و مؤسسهٔ آموزش هنر فنی‌وحرفه‌ای تأسیس کرد. تدریس دانشگاهی، آموزش در آتلیه و مشاورهٔ هنری برای پروژه‌های زیباسازی شهری بخشی از سابقهٔ اوست.", en: "Nami began sculpting in 2005–06. After her graduate studies, she returned to Ardabil and founded a vocational art institute. Her practice includes university teaching, studio instruction and arts consultancy for urban beautification projects.", tr: "Nami 2005–06’da heykel yapmaya başladı. Yüksek lisans öğreniminin ardından Erdebil’e dönerek bir mesleki sanat eğitimi kurumu kurdu. Üniversite ve atölye eğitimi verdi, kentsel güzelleştirme projelerinde sanat danışmanlığı yaptı." },
        source: { label: "Parisa Nami · Biography", url: "https://parisanami.com/parisa-nami-biography" },
      },
      {
        title: { fa: "نمایشگاه‌های منتخب", en: "Selected Exhibitions", tr: "Seçili Sergiler" },
        body: { fa: "۲۰۲۲: آرت‌کانتکت استانبول، پارس آرت. ۲۰۲۴: نمایشگاه گروهی «سلام»، موزهٔ وان. ۲۰۲۵: آرت‌کانتکت استانبول، گالری زیبا. ۲۰۲۶: نمایشگاه گروهی «Şahmaranla Kesişen Yollar»، موزهٔ سرامیک چاناک‌قلعه.", en: "2022: ArtContact Istanbul, Pars Arte. 2024: Selam, Van Museum. 2025: ArtContact Istanbul, Ziba Art Gallery. 2026: Şahmaranla Kesişen Yollar, Çanakkale Ceramic Museum.", tr: "2022: ArtContact İstanbul, Pars Arte. 2024: Selam, Van Müzesi. 2025: ArtContact İstanbul, Ziba Art Gallery. 2026: Şahmaranla Kesişen Yollar, Çanakkale Seramik Müzesi." },
        href: "exhibitions-recognition",
      },
      {
        title: { fa: "همکاری سینمایی", en: "Film Collaboration", tr: "Sinema İş Birliği" },
        body: { fa: "۲۰۲۳: سرمایه‌گذار فیلم «مکنون» (Latent) به کارگردانی کامران حسین‌زاده.", en: "2023: Investor in Latent, directed by Kamran Hosseinzadeh.", tr: "2023: Kamran Hosseinzadeh’in yönettiği Latent filminin yatırımcısı." },
        source: { label: "Parisa Nami · Latent", url: "https://parisanami.com/latent-film" },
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
      { title: { fa: "مسیر مجسمه‌سازی", en: "A sculptural practice", tr: "Heykel pratiği" }, body: { fa: "پریسا نامی، متولد ۱۹۸۸ در اردبیل، در مجسمه‌سازی، توجه او به فرم‌هایی معطوف شد که بیرون از آتلیه شکل می‌گیرند: شاخه‌های جداافتاده و تکه‌چوب‌هایی که فصل‌ها به‌مرور تغییرشان داده‌اند.", en: "Born in Ardabil in 1988, Parisa Nami turned her attention in sculpture to forms shaped outside the studio: fallen branches and fragments of wood transformed by the seasons.", tr: "1988’de Erdebil’de doğan Parisa Nami, heykel çalışmalarında atölye dışında biçimlenen formlara yöneldi: yere düşen dallara ve mevsimlerin dönüştürdüğü ahşap parçalarına." } },
      { title: { fa: "چوبِ پیدا‌شده، برنزِ درخشان", en: "Found wood, gleaming bronze", tr: "Buluntu ahşap, ışıldayan bronz" }, body: { fa: "نامی در متن «افزوده‌ای بر انحناهای مکشوف» از تکه‌چوب‌هایی می‌گوید که هرکدام از پیش فرمی یگانه دارند. برنز را به چوب می‌افزاید تا درخشش فلز در کنار بافت فرسودهٔ آن قرار بگیرد. در برخی آثار، همین پیوند به منقار یا سر یک پرنده بدل می‌شود و شکل چوب هنوز به چشم می‌آید.", en: "In An Addition to Discovered Curvatures, Nami describes finding pieces of wood that already have a distinct form. She adds bronze, setting its gleam against their weathered surfaces. In some sculptures, the bronze becomes a beak or a bird’s head, and the original shape of the wood remains visible.", tr: "Nami, Keşfedilen Eğrilere Bir Eklenti metninde, kendine özgü biçimlere sahip ahşap parçalarını nasıl bulduğunu anlatır. Bronzun ışıltısını ahşabın aşınmış dokusuyla buluşturur. Bazı heykellerde bronz bir gagaya ya da kuş başına dönüşürken ahşabın ilk biçimi görünür kalır." } },
    ],
  },
  contact: {
    eyebrow: "Contact", turkishEyebrow: "İletişim", title: { fa: "ارتباط و همکاری", en: "Contact & Collaboration", tr: "İletişim ve İş Birliği" },
    intro: { fa: "برای نمایشگاه‌ها، پروژه‌های هنری، همکاری‌های حرفه‌ای و درخواست‌های رسانه‌ای.", en: "For exhibitions, artistic projects, professional collaborations and press enquiries.", tr: "Sergiler, sanat projeleri, mesleki iş birlikleri ve basın talepleri için iletişim." },
    sections: [
      { title: { fa: "ایمیل", en: "Email", tr: "E-posta" }, body: { fa: "نشانی ایمیل حرفه‌ای پس از دریافت اطلاعات نهایی افزوده می‌شود.", en: "Professional email address will be added with the final contact details.", tr: "Profesyonel e-posta adresi, iletişim bilgileri kesinleştiğinde eklenecek." } },
      { title: { fa: "شبکه‌های حرفه‌ای", en: "Professional Networks", tr: "Profesyonel Ağlar" }, body: { fa: "Instagram · LinkedIn", en: "Instagram · LinkedIn", tr: "Instagram · LinkedIn" } },
    ],
  },
};

export function getPage(path: string): PageContent | undefined {
  return Object.hasOwn(pages, path) ? pages[path] : undefined;
}
