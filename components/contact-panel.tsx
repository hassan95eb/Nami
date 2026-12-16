"use client";

import Image from "@/components/photo";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/lib/site";
import { socialLinks, whatsapp } from "@/lib/social";
import { SocialIcon } from "./social-icon";
import "./contact-panel.css";

const copy = {
  fa: {
    channels: "راه‌های ارتباط", title: "پیام شما", name: "نام و نام خانوادگی", email: "ایمیل",
    nameHint: "نام کامل شما", subject: "موضوع پیام", custom: "موضوع دلخواه", message: "متن پیام",
    topics: ["پرسش درباره اثر", "نمایشگاه", "همکاری", "سایر"],
    prompts: ["نام یا لینک اثر را همراه پرسش خود بنویسید…", "نام گالری، شهر و تاریخ پیشنهادی را بنویسید…", "کمی از پروژه و نوع همکاری مورد نظرتان بگویید…", "پیام خود را برای پریسا نامی بنویسید…"],
    submit: "ادامه در واتس‌اپ", hint: "پیش از ارسال، می‌توانید پیام را در واتس‌اپ مرور و ویرایش کنید.",
    required: "این قسمت را پر کنید.", invalid: "نشانی ایمیل را بررسی کنید.",
    art: "مجسمه ناز، پرنده‌ای از چوب و برنز",
  },
  en: {
    channels: "Get in touch", title: "Your message", name: "Full name", email: "Email",
    nameHint: "Your full name", subject: "Subject", custom: "Custom subject", message: "Message",
    topics: ["Artwork inquiry", "Exhibition", "Collaboration", "Other"],
    prompts: ["Include the title or link to the work with your question…", "Include the venue, city and proposed dates…", "Tell Parisa about your project and how you’d like to work together…", "Write your message to Parisa Nami…"],
    submit: "Continue in WhatsApp", hint: "You can review and edit your message in WhatsApp before sending.",
    required: "Please fill in this field.", invalid: "Check your email address.",
    art: "Naz, a bird sculpture in driftwood and bronze",
  },
  tr: {
    channels: "İletişim kanalları", title: "Mesajınız", name: "Ad ve soyad", email: "E-posta",
    nameHint: "Adınız ve soyadınız", subject: "Konu", custom: "Diğer konu", message: "Mesaj",
    topics: ["Eser hakkında", "Sergi", "İş birliği", "Diğer"],
    prompts: ["Sorunuzla birlikte eserin adını veya bağlantısını paylaşın…", "Mekânı, şehri ve önerdiğiniz tarihleri belirtin…", "Projenizden ve düşündüğünüz iş birliğinden bahsedin…", "Parisa Nami’ye mesajınızı yazın…"],
    submit: "WhatsApp’ta devam et", hint: "Göndermeden önce mesajınızı WhatsApp’ta inceleyip düzenleyebilirsiniz.",
    required: "Lütfen bu alanı doldurun.", invalid: "E-posta adresinizi kontrol edin.",
    art: "Naz, kıyıya vurmuş ahşap ve bronzdan bir kuş heykeli",
  },
};

function FieldIcon({ kind }: { kind: "name" | "email" }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      {kind === "name" ? <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-8.6 16-8.6 16 0" /></> :
        <><rect x="2" y="4.5" width="20" height="15" rx="3" /><path d="m3 6 9 7 9-7" /></>}
    </svg>
  );
}

function PaperPlane() {
  return (
    <svg className="letter-plane" aria-hidden="true" viewBox="0 0 190 64" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path className="letter-trail" d="M2 46C42 67 105 31 81 18S42 81 144 29" strokeDasharray="3 6" />
      <path d="m147 24 39-19-12 39-12-13-6 5 1-9zM157 27l29-22-24 26m-6 5 1-9" />
    </svg>
  );
}

const limit = 1500;

export function ContactPanel({ locale, title, intro }: { locale: Locale; title: string; intro: string }) {
  const t = copy[locale];
  const [topic, setTopic] = useState(0);
  const [length, setLength] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const custom = topic === t.topics.length - 1;
  const digits = new Intl.NumberFormat(locale, { useGrouping: false });

  function validate(field: HTMLInputElement | HTMLTextAreaElement) {
    const error = !field.value.trim() ? t.required : field.validity.typeMismatch ? t.invalid : "";
    setErrors(current => ({ ...current, [field.name]: error }));
    return !error;
  }

  function fieldProps(name: string) {
    return {
      name, required: true,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? name + "-error" : undefined,
      onChange: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (errors[name]) validate(e.currentTarget);
        if (name === "message") setLength(e.currentTarget.value.length);
      },
    };
  }

  function errorFor(name: string) {
    return errors[name] && <span className="letter-error" role="alert" id={name + "-error"}>{errors[name]}</span>;
  }

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]");
    const invalid = Array.from(fields).filter(field => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const message = [
      `${t.name}: ${value("name")}`,
      `${t.email}: ${value("email")}`,
      `${t.subject}: ${value(custom ? "subject" : "topic")}`,
      "",
      value("message"),
    ].join("\n");
    const destination = new URL(whatsapp.href);
    destination.searchParams.set("text", message);
    window.location.assign(destination);
  }

  return (
    <section className="letter">
      <div className="letter-art">
        <div className="letter-print">
          <Image src="/images/catalogue/naz.webp" alt={t.art} fill preload sizes="(min-width: 940px) 44vw, 100vw" className="letter-sculpture" />
        </div>
        <div className="letter-info">
          <h1>{title}</h1>
          <p>{intro}</p>
          <address aria-label={t.channels}>
            <a className="letter-mail" href="mailto:Nami.parisa@gmail.com" dir="ltr">
              <FieldIcon kind="email" />Nami.parisa@gmail.com
            </a>
            {socialLinks.map(({ kind, label, href }) => (
              <a key={kind} href={href} dir="ltr"><SocialIcon kind={kind} />{label}</a>
            ))}
          </address>
        </div>
      </div>
      <form method="post" onSubmit={prepareMessage} noValidate aria-labelledby="letter-title" aria-describedby="contact-delivery">
        <div className="letter-heading">
          <h2 id="letter-title">{t.title}</h2>
          <PaperPlane />
        </div>
        <div className="letter-person">
          <div>
            <label htmlFor="letter-name">{t.name}</label>
            <span className="letter-control">
              <FieldIcon kind="name" />
              <input id="letter-name" {...fieldProps("name")} autoComplete="name" placeholder={t.nameHint} maxLength={100} />
            </span>
            {errorFor("name")}
          </div>
          <div>
            <label htmlFor="letter-email">{t.email}</label>
            <span className="letter-control">
              <FieldIcon kind="email" />
              <input id="letter-email" {...fieldProps("email")} type="email" autoComplete="email" dir="ltr" maxLength={254} placeholder="name@example.com" />
            </span>
            {errorFor("email")}
          </div>
        </div>
        <fieldset>
          <legend>{t.subject}</legend>
          <div className="letter-topics">
            {t.topics.map((label, i) => (
              <label key={label}>
                <input type="radio" name="topic" className="sr-only" checked={topic === i} onChange={() => setTopic(i)} value={label} />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <div hidden={!custom} className="letter-custom">
            <label htmlFor="letter-subject" className="sr-only">{t.custom}</label>
            <input id="letter-subject" {...fieldProps("subject")} required={custom} disabled={!custom} placeholder={t.custom} maxLength={150} />
            {errorFor("subject")}
          </div>
        </fieldset>
        <div>
          <label htmlFor="letter-message" className="letter-message">
            {t.message}
            <bdi dir="ltr" aria-hidden="true">{digits.format(length)} / {digits.format(limit)}</bdi>
          </label>
          <textarea id="letter-message" {...fieldProps("message")} rows={4} maxLength={limit} placeholder={t.prompts[topic]} />
          {errorFor("message")}
        </div>
        <div className="letter-delivery">
          <button type="submit"><SocialIcon kind="whatsapp" />{t.submit}</button>
          <p id="contact-delivery">{t.hint}</p>
        </div>
      </form>
    </section>
  );
}
