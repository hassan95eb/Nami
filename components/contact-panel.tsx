"use client";

import Image from "@/components/photo";
import type { FormEvent } from "react";
import type { Locale } from "@/lib/site";

const whatsapp = "https://wa.me/905357495759";
const instagram = "https://www.instagram.com/parisa.nami/";

const copy = {
  fa: { channels: "راه‌های ارتباط", title: "پیام شما", name: "نام و نام خانوادگی", email: "ایمیل", subject: "موضوع", message: "متن پیام", submit: "ادامه در واتس‌اپ", hint: "پیام با اطلاعات فرم در واتس‌اپ آماده می‌شود و می‌توانید پیش از ارسال آن را مرور کنید." },
  en: { channels: "Get in touch", title: "Your message", name: "Full name", email: "Email", subject: "Subject", message: "Message", submit: "Continue in WhatsApp", hint: "WhatsApp opens with your draft so you can review it before sending." },
  tr: { channels: "İletişim kanalları", title: "Mesajınız", name: "Ad ve soyad", email: "E-posta", subject: "Konu", message: "Mesaj", submit: "WhatsApp’ta devam et", hint: "WhatsApp, göndermeden önce inceleyebileceğiniz mesaj taslağını açar." },
};

const inputClass = "mt-2 block w-full border-b border-current/30 bg-transparent px-1 py-3 outline-offset-2 focus:border-current";

export function ContactPanel({ locale, title, intro }: { locale: Locale; title: string; intro: string }) {
  const t = copy[locale];

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `${t.name}: ${data.get("name")}`,
      `${t.email}: ${data.get("email")}`,
      `${t.subject}: ${data.get("subject")}`,
      "",
      String(data.get("message")),
    ].join("\n");
    const destination = new URL(whatsapp);
    destination.searchParams.set("text", message);
    window.location.assign(destination);
  }

  return (
    <section className="mx-auto grid w-[min(92%,1300px)] overflow-hidden rounded-sm my-8 lg:my-14 lg:grid-cols-[.9fr_1.1fr]">
      <div className="relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden bg-[#101721] p-6 text-white sm:p-10 lg:min-h-[680px]">
        <Image src="/images/selected-works/sculpture-06.jpg" alt="" aria-hidden="true" fill sizes="(max-width: 1023px) 92vw, 45vw" className="-z-20 object-cover object-[center_30%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#090f19] via-[#090f19]/85 to-transparent" aria-hidden="true" />
        <h1 className="max-w-xl text-[clamp(2rem,4.5vw,4.5rem)] font-light leading-tight">{title}</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-white/85">{intro}</p>
        <p className="mt-3 max-w-md text-sm leading-7 text-white/85">
          {{
            fa: "برای هماهنگی نمایشگاه، نام گالری، شهر و تاریخ پیشنهادی را بنویسید. اگر دربارهٔ اثر مشخصی پرسش دارید، نام اثر یا لینک آن را بفرستید.",
            en: "For exhibitions, please include the venue, city and proposed dates. For questions about a particular work, send its title or a link to the piece.",
            tr: "Sergi taleplerinizde mekânı, şehri ve önerdiğiniz tarihleri belirtin. Belirli bir eser hakkında bilgi almak için eserin adını veya bağlantısını paylaşın.",
          }[locale]}
        </p>
        <ul aria-label={t.channels} className="mt-7 flex flex-wrap gap-3">
          {[[ "Instagram", instagram ], [ "WhatsApp", whatsapp ]].map(([label, href]) => (
            <li key={label}>
              <a href={href} dir="ltr" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 bg-black/25 px-4 text-sm transition hover:bg-white hover:text-[#101721]">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {label === "Instagram" ? <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></> : <><path d="M20 11.5a8 8 0 0 1-12 7l-4 1 1-4a8 8 0 1 1 15-4Z" /><path d="M9 8c0 3 2 5 5 6l1-1" /></>}
                </svg>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a dir="ltr" className="mt-5 w-fit underline underline-offset-4" href="mailto:Nami.parisa@gmail.com">Nami.parisa@gmail.com</a>
      </div>
      <form method="post" onSubmit={prepareMessage} aria-describedby="contact-delivery" className="flex flex-col justify-center border border-current/10 bg-[#f0ede7] p-6 dark:bg-[#181d25] sm:p-10 lg:p-14">
        <h2 className="mb-8 text-3xl font-light sm:text-4xl">{t.title}</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <label>{t.name}<input className={inputClass} name="name" autoComplete="name" required maxLength={100} /></label>
          <label>{t.email}<input className={inputClass} name="email" type="email" autoComplete="email" dir="ltr" required maxLength={254} /></label>
          <label className="sm:col-span-2">{t.subject}<input className={inputClass} name="subject" required maxLength={150} /></label>
          <label className="sm:col-span-2">{t.message}<textarea className={inputClass} name="message" rows={5} required maxLength={1500} /></label>
        </div>
        <p id="contact-delivery" className="mt-5 text-sm leading-7 opacity-75">{t.hint}</p>
        <button type="submit" className="mt-5 self-start rounded-full bg-[#13243e] px-6 py-3 text-white hover:bg-[#243f60] dark:bg-white dark:text-[#13243e]">{t.submit}</button>
      </form>
    </section>
  );
}
