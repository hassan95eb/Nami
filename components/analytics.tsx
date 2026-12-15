"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { siteUrl, type Locale } from "@/lib/site";

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const consentKey = "parisa-nami:analytics:" + id;
const enabled = !!id && /^G-[A-Z0-9]+$/.test(id);

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("analytics-consent", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("analytics-consent", update);
  };
}

function consent() {
  try {
    return enabled && location.origin === siteUrl && localStorage.getItem(consentKey) === "yes";
  } catch { return false; }
}

function useConsent() {
  return useSyncExternalStore(subscribe, consent, () => false);
}

export function AnalyticsChoice({ locale }: { locale: Locale }) {
  const allowed = useConsent();
  const onSite = useSyncExternalStore(subscribe, () => location.origin === siteUrl, () => false);
  if (!enabled || !onSite) return null;
  return (
    <label className="mt-8 flex max-w-md items-center gap-3 text-sm leading-6">
      <input type="checkbox" checked={allowed} onChange={event => {
        try { localStorage.setItem(consentKey, event.target.checked ? "yes" : "no"); }
        catch { return; }
        window.dispatchEvent(new Event("analytics-consent"));
      }} />
      {{ fa: "اجازه می‌دهم Google Analytics بازدید صفحات، دانلودها و کلیک‌های ارتباطی را ثبت کند.",
        en: "Allow Google Analytics to measure page visits, downloads and contact clicks.",
        tr: "Google Analytics’in sayfa ziyaretlerini, indirmeleri ve iletişim tıklamalarını ölçmesine izin veriyorum." }[locale]}
    </label>
  );
}

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function Analytics() {
  const allowed = useConsent();
  const path = usePathname();
  useEffect(() => {
    if (!enabled || !allowed) return;
    const client = window as AnalyticsWindow;
    Reflect.set(client, `ga-disable-${id}`, false);
    if (!client.gtag) {
      client.dataLayer ??= [];
      // Google's queue expects the arguments object.
      // eslint-disable-next-line prefer-rest-params
      client.gtag = function () { client.dataLayer!.push(arguments); };
      client.gtag("js", new Date());
      client.gtag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    }
    client.gtag("event", "page_view", { page_location: siteUrl + path });
    function click(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || !consent()) return;
      // Emit event names only. Never serialize the contact form or link parameters.
      if (link.hasAttribute("download")) client.gtag?.("event", "catalogue_download");
      else if (link.origin === siteUrl && link.pathname.includes("/reader/")) client.gtag?.("event", "catalogue_open");
      else if (link.protocol === "mailto:" || ["wa.me", "www.instagram.com"].includes(link.hostname)) {
        client.gtag?.("event", "contact_click");
      }
    }
    document.addEventListener("click", click);
    return () => {
      Reflect.set(client, `ga-disable-${id}`, true);
      document.removeEventListener("click", click);
    };
  }, [allowed, path]);
  if (!allowed) return null;
  return <Script id="ga4" src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />;
}
