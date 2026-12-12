import type { Locale } from "./site";

type LocalizedText = Record<Locale, string>;
export type PageSection = { title: LocalizedText; body: LocalizedText; href?: string; source?: { label: string; url: string } };
export type PageContent = { eyebrow: string; turkishEyebrow: string; title: LocalizedText; intro: LocalizedText; sections: PageSection[]; image?: string };

export const pages: Record<string, PageContent> = {
  portfolio: {
    eyebrow: "Portfolio", turkishEyebrow: "Portfolyo", title: { fa: "آثار و پروژه‌ها", en: "Works & Projects", tr: "Eserler ve Projeler" },
    intro: { fa: "آرشیو اصلی آثار هنرمند، سازمان‌دهی‌شده بر اساس مجموعه، مدیوم و پروژه‌های اجرایی.", en: "The primary archive of the artist’s work, organised by collection, medium and realised projects.", tr: "Sanatçının eserlerini koleksiyonlara, sanat dallarına ve gerçekleştirilmiş projelere göre bir araya getiren ana arşiv." },
    sections: [
      { title: { fa: "مجسمه‌سازی", en: "Sculpture", tr: "Heykel" }, body: { fa: "Birds of Dream، Flow و Characters", en: "Birds of Dream, Flow and Characters", tr: "Birds of Dream, Flow ve Characters" }, href: "portfolio/birds-of-dream" },
      { title: { fa: "چیدمان", en: "Installation", tr: "Enstalasyon" }, body: { fa: "آثار چیدمان و پروژه‌های فضامحور", en: "Installation and spatial practices", tr: "Enstalasyonlar ve mekâna özgü çalışmalar" }, href: "portfolio/installation" },
      { title: { fa: "نقاشی", en: "Painting", tr: "Resim" }, body: { fa: "آرشیو آثار نقاشی", en: "Archive of painting works", tr: "Resim eserleri arşivi" }, href: "portfolio/painting" },
      { title: { fa: "هنر عمومی", en: "Public Art", tr: "Kamusal Sanat" }, body: { fa: "مجسمه‌های شهری، نقش‌برجسته‌ها و پروژه‌های محیطی", en: "Urban sculpture, relief works and environmental projects", tr: "Kent heykelleri, rölyefler ve çevresel sanat projeleri" }, href: "portfolio/public-art" },
      { title: { fa: "آرشیو پروژه‌ها", en: "Projects Archive", tr: "Proje Arşivi" }, body: { fa: "پروژه‌های اجرایی گذشته با اطلاعات فنی و مستندات", en: "Past realised projects with technical information and documentation", tr: "Gerçekleştirilmiş projeler, teknik bilgiler ve belgeler" }, href: "portfolio/projects-archive" },
    ], image: "/artworks/study-03.svg",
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
    eyebrow: "Sculptor & Painter", turkishEyebrow: "Heykeltıraş ve Ressam",
    title: { fa: "پریسا نامی", en: "Parisa Nami", tr: "Parisa Nami" },
    intro: { fa: "مجسمه‌ساز و نقاش ایرانی. در آثار او، چوبی که باد و باران به آن شکل داده‌اند، با درخشش برنز همراه می‌شود.", en: "Iranian sculptor and painter. In her work, wood shaped by wind and rain meets the soft gleam of bronze.", tr: "İranlı heykeltıraş ve ressam. Eserlerinde rüzgâr ve yağmurun biçim verdiği ahşap, bronzun yumuşak ışıltısıyla buluşur." },
    sections: [
      { title: { fa: "از نقاشی تا مجسمه", en: "From painting to sculpture", tr: "Resimden heykele" }, body: { fa: "پریسا نامی، متولد ۱۹۸۸ در اردبیل، از کودکی به نقاشی علاقه داشت. در مجسمه‌سازی، توجه او به فرم‌هایی معطوف شد که بیرون از آتلیه شکل می‌گیرند: شاخه‌های جداافتاده و تکه‌چوب‌هایی که فصل‌ها به‌مرور تغییرشان داده‌اند.", en: "Born in Ardabil in 1988, Parisa Nami became interested in painting as a child. In sculpture, she turned her attention to forms shaped outside the studio: fallen branches and fragments of wood transformed by the seasons.", tr: "1988’de Erdebil’de doğan Parisa Nami, çocuk yaşta resme ilgi duydu. Heykel çalışmalarında atölye dışında biçimlenen formlara yöneldi: yere düşen dallara ve mevsimlerin dönüştürdüğü ahşap parçalarına." } },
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

const portfolioChildren: Record<string, { title: string; turkishTitle?: string; description: LocalizedText; image: string }> = {
  "birds-of-dream": { title: "Birds of Dream", description: { fa: "صفحه اختصاصی مجموعه مجسمه‌سازی Birds of Dream.", en: "The dedicated archive for the Birds of Dream sculpture collection.", tr: "Birds of Dream heykel koleksiyonunun arşivi." }, image: "/artworks/study-01.svg" },
  flow: { title: "Flow", description: { fa: "صفحه اختصاصی مجموعه مجسمه‌سازی Flow.", en: "The dedicated archive for the Flow sculpture collection.", tr: "Flow heykel koleksiyonunun arşivi." }, image: "/artworks/study-04.svg" },
  characters: { title: "Characters", description: { fa: "صفحه اختصاصی مجموعه مجسمه‌سازی Characters.", en: "The dedicated archive for the Characters sculpture collection.", tr: "Characters heykel koleksiyonunun arşivi." }, image: "/artworks/study-06.svg" },
  installation: { title: "Installation", turkishTitle: "Enstalasyon", description: { fa: "آرشیو آثار چیدمان و پروژه‌های فضامحور.", en: "An archive of installation and spatial works.", tr: "Enstalasyonlar ve mekâna özgü eserlerin arşivi." }, image: "/artworks/study-02.svg" },
  painting: { title: "Painting", turkishTitle: "Resim", description: { fa: "آرشیو آثار نقاشی هنرمند.", en: "An archive of the artist’s painting practice.", tr: "Sanatçının resim çalışmalarının arşivi." }, image: "/artworks/study-03.svg" },
  "public-art": { title: "Public Art", turkishTitle: "Kamusal Sanat", description: { fa: "مجسمه‌های شهری، نقش‌برجسته‌های عمومی و پروژه‌های محیطی.", en: "Urban sculpture, public relief works and environmental projects.", tr: "Kent heykelleri, kamusal rölyefler ve çevresel sanat projeleri." }, image: "/artworks/study-05.svg" },
  "projects-archive": { title: "Projects Archive", turkishTitle: "Proje Arşivi", description: { fa: "آرشیو پروژه‌های اجرایی با جایگاه اطلاعات سال، مکان، مفهوم، متریال، ابعاد و مستندات اجرا.", en: "Realised projects with space for year, location, concept, materials, dimensions and process documentation.", tr: "Gerçekleştirilmiş projelerin yılı, konumu, kavramı, malzemeleri, boyutları ve uygulama belgeleri için ayrılan arşiv." }, image: "/artworks/study-05.svg" },
};

export function getPage(path: string): PageContent | undefined {
  if (pages[path]) return pages[path];
  const child = path.startsWith("portfolio/") ? portfolioChildren[path.slice("portfolio/".length)] : undefined;
  if (!child) return undefined;
  return {
    eyebrow: "Portfolio / Archive", turkishEyebrow: "Portfolyo / Arşiv", title: { fa: child.title, en: child.title, tr: child.turkishTitle ?? child.title }, intro: child.description, image: child.image,
    sections: [
      { title: { fa: "درباره مجموعه", en: "About the Collection", tr: "Koleksiyon Hakkında" }, body: { fa: "متن مفهومی و بیانیه مجموعه پس از دریافت محتوای تأییدشده افزوده می‌شود.", en: "The conceptual text and collection statement will be added once approved content is supplied.", tr: "Kavramsal metin ve koleksiyon bildirisi, onaylanan içerik hazır olduğunda eklenecek." } },
      { title: { fa: "اطلاعات آثار", en: "Artwork Details", tr: "Eser Bilgileri" }, body: { fa: "عنوان، سال، متریال، تکنیک، ابعاد و تصاویر هر اثر در ساختار آماده‌شده ثبت خواهد شد.", en: "Title, year, materials, technique, dimensions and multiple images will be recorded for every work.", tr: "Her eser için başlık, yıl, malzeme, teknik, boyutlar ve birden fazla görsel kaydedilecek." } },
    ],
  };
}
