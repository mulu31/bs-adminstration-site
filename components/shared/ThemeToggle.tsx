"use client";

import { useLayoutEffect } from "react";
import { LuMoon, LuSun } from "react-icons/lu";
import { useTranslations } from "@/components/shared/TranslationContext";

interface ThemeToggleProps {
  className?: string;
}

function applyTheme(theme: "light" | "dark") {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { t } = useTranslations();

  // Re-apply after React's dev-mode remount resets <html> attributes.
  // In production the inline head script already did this before paint.
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      const dark = stored
        ? stored === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(dark ? "dark" : "light");
    } catch {
      /* localStorage can be unavailable */
    }
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={`site-theme-toggle ${className}`}
      aria-label={t.a11y.toggleTheme}
      title={t.a11y.toggleTheme}
      type="button"
    >
      <LuMoon className="site-theme-toggle__light-icon" aria-hidden="true" />
      <LuSun className="site-theme-toggle__dark-icon" aria-hidden="true" />
    </button>
  );
}
