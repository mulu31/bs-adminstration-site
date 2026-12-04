"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import {
  LuArrowUpRight,
  LuBriefcase,
  LuCompass,
  LuHouse,
  LuInfo,
  LuLandmark,
  LuTrendingUp,
  LuX,
} from "react-icons/lu";
import type { Locale } from "@/lib/locale";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/layout/Logo";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "./ThemeToggle";
import { useTranslations } from "./TranslationContext";

interface MobileMenuProps {
  locale: Locale;
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ locale, isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLElement>(null);
  const { t } = useTranslations();

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement;
    const panel = panelRef.current;
    const closeButton = panel?.querySelector<HTMLButtonElement>("[data-menu-close]");
    closeButton?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Trailing slashes are enabled, so normalize before comparing.
  const currentPath = pathname.replace(/\/$/, "") || "/";

  const navItems = [
    { href: `/${locale}`, label: t.nav.home, icon: LuHouse },
    { href: `/${locale}/about`, label: t.nav.about, icon: LuInfo },
    { href: `/${locale}/administration`, label: t.nav.administration, icon: LuLandmark },
    { href: `/${locale}/development`, label: t.nav.development, icon: LuTrendingUp },
    { href: `/${locale}/discover`, label: t.nav.discover, icon: LuCompass },
    { href: `/${locale}/invest`, label: t.nav.invest, icon: LuBriefcase },
  ];

  return createPortal(
    <>
      <button
        className="mobile-menu-backdrop"
        onClick={onClose}
        aria-hidden="true"
        tabIndex={-1}
        type="button"
      />
      <aside
        id="mobile-menu"
        ref={panelRef}
        className="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t.a11y.mainNavigation}
      >
        <div className="mobile-drawer__header">
          <Logo
            href="/"
            label="Bishoftu"
            subtitle={t.meta.siteName}
            tone="light"
            size="sm"
            onClick={onClose}
          />
          <button
            className="mobile-drawer__close"
            onClick={onClose}
            aria-label={t.a11y.closeMenu}
            data-menu-close
            type="button"
          >
            <LuX aria-hidden="true" />
          </button>
        </div>
        <nav className="mobile-drawer__nav" aria-label={t.a11y.mainNavigation}>
          <ul>
            {navItems.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onClose}
                  className={`mobile-drawer__link ${
                    currentPath === href ? "is-active" : ""
                  }`}
                  aria-current={currentPath === href ? "page" : undefined}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-drawer__footer">
          <Link
            className="mobile-drawer__cta"
            href={`/${locale}/discover`}
            onClick={onClose}
          >
            {t.nav.discover}
            <LuArrowUpRight aria-hidden="true" />
          </Link>
          <div className="mobile-drawer__preferences">
            <LanguageSelector
              locale={locale}
              variant="mobile"
              onChange={onClose}
            />
            <ThemeToggle />
          </div>
        </div>
      </aside>
    </>,
    document.body,
  );
}
