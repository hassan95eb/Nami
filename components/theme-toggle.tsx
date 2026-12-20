"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

export function ThemeToggle({ label }: { label: string }) {
  const pathname = usePathname();

  // Locale navigation updates <html>; restore the saved theme before paint.
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      const dark = saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.classList.toggle("dark", dark);
    } catch {
      // Keep the current theme when browser storage is unavailable.
    }
  }, [pathname]);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // The toggle still works when browser storage is unavailable.
    }
  }

  return <button type="button" onClick={toggleTheme} aria-label={label} title={label} className="theme-toggle grid size-11 shrink-0 place-items-center cursor-pointer transition-opacity hover:opacity-75">
    <svg className="theme-moon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.7 8.7 0 1 0 10.7 10.7Z" /><path d="M16.5 3v4M14.5 5h4" /></svg>
    <svg className="theme-sun" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
  </button>;
}
