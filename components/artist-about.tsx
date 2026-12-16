import Image from "@/components/photo";
import Link from "next/link";
import { navItems } from "@/lib/content";
import { getPage } from "@/lib/pages";
import type { Locale } from "@/lib/site";

import { ExhibitionAlbum, StudioStory } from "./artist-about-motion";
import "./artist-about.css";

const text = {
  fa: { role: "زندگی‌نامه هنرمند", portrait: "پریسا نامی کنار یکی از مجسمه‌هایش", archive: "هنرمند در نمایشگاه", photos: ["پریسا نامی در فضای گالری", "هنرمند پشت میز نمایش آثار", "پریسا نامی کنار مجسمه‌های چوب و برنز", "عکس گروهی در فضای نمایشگاه"], works: "مشاهده آثار" },
  en: { role: "Artist biography", portrait: "Parisa Nami beside one of her sculptures", archive: "The artist in exhibitions", photos: ["Parisa Nami in a gallery", "The artist behind a display of her sculptures", "Parisa Nami beside wood and bronze sculptures", "Group photograph in an exhibition space"], works: "Explore the works" },
  tr: { role: "Sanatçının biyografisi", portrait: "Parisa Nami, heykellerinden birinin yanında", archive: "Sergilerde sanatçı", photos: ["Parisa Nami galeride", "Sanatçı sergilenen heykellerinin arkasında", "Parisa Nami ahşap ve bronz heykellerinin yanında", "Sergi alanında grup fotoğrafı"], works: "Eserleri keşfedin" },
};

function Grain() {
  return (
    <svg className="bio-grain" viewBox="0 0 600 760" aria-hidden="true" fill="none" stroke="currentColor">
      {Array.from({ length: 22 }, (_, i) => (
        <path key={i} d="M620 0C292 66 571 382 243 475S-28 745 132 858"
          transform={`translate(${i * 10} ${i * 6}) rotate(${-i * .6} 243 475)`} />
      ))}
    </svg>
  );
}

export function ArtistAbout({ locale, page }: { locale: Locale; page: NonNullable<ReturnType<typeof getPage>> }) {
  const t = text[locale];
  const number = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });
  const links = [
    { path: "reader/portfolio/#page=2", label: { fa: "پورتفولیوی هنرمند، صفحه ۲", en: "Artist portfolio, page 2", tr: "Sanatçı portfolyosu, sayfa 2" } },
    { path: "cv/", label: { fa: "رزومه هنرمند", en: "Artist CV", tr: "Sanatçı özgeçmişi" } },
    { path: "portfolio/#series-2", label: { fa: "مجموعه پرندگان خیال", en: "Birds of Dream series", tr: "Hayal Kuşları serisi" } },
  ];

  return (
    <article className="bio">
      <header className="bio-hero">
        <div className="bio-portrait">
          <Image src="/images/about/portrait.jpg" alt={t.portrait} width={2376} height={1772} preload sizes="(min-width: 850px) 68vw, 100vw" />
        </div>
        <Grain />
        <div className="bio-intro">
          <p className="bio-kicker">{t.role}</p>
          <h1>{page.title[locale]}</h1>
          <p className="bio-body">{page.intro[locale]}</p>
          <div className="bio-actions">
            <a href="#painting" className="bio-scroll">
              <span><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 3v17m-7-7 7 7 7-7" /></svg></span>
              {{ fa: "روایت زندگی", en: "Her story", tr: "Yaşam öyküsü" }[locale]}
            </a>
            <Link href={`/${locale}/portfolio/`} className="bio-link">{t.works}</Link>
          </div>
        </div>
      </header>

      <StudioStory locale={locale}>
        {page.sections.map((section, i) => (
          <section className="bio-chapter" id={section.id} key={section.title.en}>
            <span className="bio-kicker" aria-hidden="true">{number.format(i + 1)}</span>
            <h2>{section.title[locale]}</h2>
            <p className="bio-body">{section.body[locale]}</p>
            <Link className="bio-link" href={`/${locale}/${links[i].path}`}>{links[i].label[locale]}</Link>
          </section>
        ))}
      </StudioStory>

      <section className="bio-tree">
        <Grain />
        <div className="bio-wrap bio-pair">
          <div className="bio-art">
            <Image src="/images/catalogue/tree.webp" width={569} height={518} alt={{ fa: "نقش‌برجسته سرامیکی درخت زندگی با شاخه‌های پیچان و گل‌های طلایی", en: "Tree of Life, a ceramic relief with curling branches and golden flowers", tr: "Kıvrımlı dalları ve altın renkli çiçekleriyle Hayat Ağacı seramik rölyefi" }[locale]} />
          </div>
          <div>
            <p className="bio-kicker">{{ fa: "اردبیل، ۲۰۱۸", en: "Ardabil, 2018", tr: "Erdebil, 2018" }[locale]}</p>
            <h2>{{ fa: "درخت زندگی", en: "Tree of Life", tr: "Hayat Ağacı" }[locale]}</h2>
            <p className="bio-size">{{ fa: "نقش‌برجسته سرامیکی", en: "Ceramic relief", tr: "Seramik rölyef" }[locale]} · <bdi>{{ fa: "۲۷۰ × ۲۷۰ سانتی‌متر", en: "270 × 270 cm", tr: "270 × 270 cm" }[locale]}</bdi></p>
            <p className="bio-body">{{
              fa: "درخت بارها در آثار نامی ظاهر شده است. او برای ساختمان بنیاد شمیم مهر که از کودکان مبتلا به سرطان حمایت می‌کند، این نقش‌برجسته سرامیکی را ساخت. شاخه‌های درهم‌تنیده درخت، برای او نشانه امید و آغاز دوباره‌اند. همین طرح بعدها روی مدال یادبود نیکوکاران بنیاد نشست.",
              en: "Trees recur throughout Nami’s work. She made this ceramic relief for the Shamim Mehr Foundation, which supports children with cancer. For Nami, the intertwining branches express hope and renewal. The design later appeared on a medal honouring the foundation’s donors.",
              tr: "Ağaç, Nami’nin eserlerinde sıkça karşımıza çıkar. Sanatçı bu seramik rölyefi kanser hastası çocuklara destek veren Şemim Mehr Vakfı için yaptı. İç içe geçen dallar onun için umudu ve yeniden başlamayı simgeler. Bu tasarım daha sonra vakfın bağışçılarına verilen anı madalyasında da kullanıldı.",
            }[locale]}</p>
            <Link className="bio-link" href={`/${locale}/blog/tree-of-life/`}>{{ fa: "داستان درخت زندگی", en: "The story behind the work", tr: "Eserin öyküsü" }[locale]}</Link>
          </div>
        </div>
      </section>

      <section className="bio-wrap bio-album">
        <h2>{t.archive}</h2>
        <ExhibitionAlbum locale={locale} captions={t.photos} />
        <div className="bio-links">
          {navItems.filter(item => item.slug === "exhibitions-recognition" || item.slug === "contact").map(item => (
            <Link key={item.slug} href={`/${locale}/${item.slug}/`} className="bio-link">{item.label[locale]}</Link>
          ))}
        </div>
      </section>
    </article>
  );
}
