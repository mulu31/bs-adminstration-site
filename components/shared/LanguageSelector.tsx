"use client";

import { useEffect, useRef, useState } from "react";
import { LuChevronDown, LuLanguages } from "react-icons/lu";
import { Locale, locales, localeNames } from "@/lib/locale";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "@/components/shared/TranslationContext";

interface LanguageSelectorProps {
  locale: Locale;
  variant?: "header" | "mobile";
  onChange?: () => void;
}

export function LanguageSelector({
  locale,
  variant = "header",
  onChange,
}: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useTranslations();

  const knownPaths = ["", "/about", "/administration", "/development", "/discover", "/invest"];

  const handleLanguageChange = (newLocale: Locale) => {
    const currentPath =
      pathname
        .replace(new RegExp(`^/${locale}(?=/|$)`), "")
        .replace(/\/$/, "") || "";
    const targetPath = knownPaths.includes(currentPath) ? currentPath : "";
    router.push(`/${newLocale}${targetPath}`);
    setOpen(false);
    onChange?.();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        open &&
        event.target instanceof Node &&
        !selectorRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div
      className={`lang-selector lang-selector--${variant}`}
      ref={selectorRef}
    >
      <button
        className="lang-selector-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`language-menu-${variant}`}
        aria-label={`${t.a11y.languageSelector}: ${localeNames[locale]}`}
        type="button"
      >
        <LuLanguages className="lang-selector-btn__icon" aria-hidden="true" />
        <span className="lang-selector-btn__label">{localeNames[locale]}</span>
        <LuChevronDown className="lang-selector-btn__caret" aria-hidden="true" />
      </button>
      {open && (
        <div
          id={`language-menu-${variant}`}
          className={`lang-selector-dropdown open ${
            variant === "mobile" ? "lang-selector-dropdown--up" : ""
          }`}
          role="group"
          aria-label={t.a11y.languageSelector}
        >
          {locales.map((loc) => (
            <button
              key={loc}
              className="lang-selector-option"
              aria-current={loc === locale ? "true" : undefined}
              onClick={() => handleLanguageChange(loc)}
              type="button"
            >
              {t.language[loc]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
