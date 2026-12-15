import Script from "next/script";
import { Analytics } from "@/components/analytics";
import type { Metadata } from "next";
import { verification } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = { title: "Parisa Nami", verification, robots: { index: false, follow: true } };
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d)}catch(e){}})()`;

export default function GatewayLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><Script id="theme-initializer" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body>{children}{process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <Analytics />}</body></html>;
}
