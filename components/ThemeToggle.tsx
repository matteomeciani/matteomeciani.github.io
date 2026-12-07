"use client";

import { useEffect, useState } from "react";
import { THEME_COLORS, THEME_KEY } from "@/lib/theme";

function setThemeColor(dark: boolean) {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", dark ? THEME_COLORS.dark : THEME_COLORS.light);
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = document.documentElement.dataset.theme === "dark";
    setThemeColor(saved);
    setDark(saved);
  }, []);

  function toggle() {
    const next = !dark;
    const root = document.documentElement;
    const apply = () => {
      if (next) root.dataset.theme = "dark";
      else delete root.dataset.theme;
    };
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {}
    setThemeColor(next);
    setDark(next);
  }

  return (
    <button type="button" className="theme-toggle" aria-pressed={dark} onClick={toggle}>
      <span className="visually-hidden">Dark mode</span>
      <svg className="icon-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
      </svg>
      <svg className="icon-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}
