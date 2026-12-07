"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FaArrowLeft, FaHouse } from "react-icons/fa6";
import type { Locale } from "@/lib/locale";
import { useTranslations } from "@/components/shared/TranslationContext";

export default function NotFoundPage() {
  const params = useParams();
  const locale = (params?.locale as Locale) || "en";
  const { t } = useTranslations();

  const homeHref = `/${locale}`;
  const quickLinks = [
    { href: `${homeHref}/about`, label: t.nav.about },
    { href: `${homeHref}/administration`, label: t.nav.administration },
    { href: `${homeHref}/development`, label: t.nav.development },
    { href: `${homeHref}/discover`, label: t.nav.discover },
  ];

  return (
    <div className="page-404">
      <div className="page-404-content">
        <div className="page-404-code" aria-hidden="true">
          <span className="digit-4">4</span>
          <span className="digit-0">0</span>
          <span className="digit-4">4</span>
        </div>

        <h1 className="page-404-title">{t.ui.notFoundTitle}</h1>
        <p className="page-404-description">{t.ui.notFoundDescription}</p>

        <div className="page-404-actions">
          <Link href={homeHref} className="btn btn-primary">
            <FaHouse aria-hidden="true" />
            <span>{t.ui.backToHome}</span>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn btn-outline"
            aria-label={t.ui.goBack}
            type="button"
          >
            <FaArrowLeft aria-hidden="true" />
            <span>{t.ui.goBack}</span>
          </button>
        </div>

        <nav className="mt-12 p-6 bg-surface rounded-lg border border-border" aria-label={t.ui.quickNavigation}>
          <h2 className="font-semibold text-text mb-3">{t.ui.quickNavigation}</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="btn btn-ghost w-full justify-start">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
