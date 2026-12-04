"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { MobileMenuButton } from "@/components/shared/MobileMenuButton";
import { MobileMenu } from "@/components/shared/MobileMenu";
import { LanguageSelector } from "@/components/shared/LanguageSelector";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Logo } from "@/components/layout/Logo";
import { useTranslations } from "@/components/shared/TranslationContext";

interface HeaderProps {
  pathname: string;
}

export function Header({ pathname }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, locale } = useTranslations();
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  const navItems = [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/administration`, label: t.nav.administration },
    { href: `/${locale}/development`, label: t.nav.development },
    { href: `/${locale}/discover`, label: t.nav.discover },
    { href: `/${locale}/invest`, label: t.nav.invest },
  ];

  return (
    <header className="site-header">
      <nav className="site-header__inner" aria-label={t.a11y.mainNavigation}>
        <Logo
          href="/"
          label="Bishoftu"
          subtitle={t.meta.siteName}
          tone="light"
          size="sm"
        />

        <ul className="site-nav">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`site-nav__link ${
                  pathname === item.href ? "is-active" : ""
                }`}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="site-header__actions">
          <LanguageSelector locale={locale} variant="header" />
          <ThemeToggle className="site-header__theme" />
          <Link className="site-header__cta" href={`/${locale}/discover`}>
            <span>{t.nav.discover}</span>
          </Link>
          <MobileMenuButton
            onClick={() => setMobileMenuOpen(true)}
            isOpen={mobileMenuOpen}
            ariaLabel={mobileMenuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
          />
        </div>
      </nav>
      <MobileMenu
        locale={locale}
        isOpen={mobileMenuOpen}
        onClose={closeMobileMenu}
      />
    </header>
  );
}
