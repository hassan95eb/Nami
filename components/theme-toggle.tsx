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

  return <button type="button" onClick={toggleTheme} aria-label={label} title={label} className="grid size-11 shrink-0 place-items-center rounded-full border border-current/25 text-lg transition hover:border-accent hover:text-accent"><span className="dark:hidden" aria-hidden="true">☾</span><span className="hidden dark:inline" aria-hidden="true">☀</span></button>;
}
