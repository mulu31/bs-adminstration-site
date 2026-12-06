"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LuArrowRight,
  LuMail,
  LuMapPin,
  LuPhone,
  LuSend,
} from "react-icons/lu";
import { FaFacebookF, FaTelegramPlane, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { footerCredit } from "@/data/site/footer";
import type { Locale } from "@/lib/locale";
import type { Translations } from "@/lib/translations";
import { Logo } from "@/components/layout/Logo";
import { useToast } from "@/components/ui/ToastProvider";

interface FooterProps {
  locale: Locale;
  t: Translations;
}

export function Footer({ locale, t }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  const navLinks = [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/administration`, label: t.nav.administration },
    { href: `/${locale}/development`, label: t.nav.development },
    { href: `/${locale}/discover`, label: t.nav.discover },
    { href: `/${locale}/invest`, label: t.nav.invest },
  ];

  const socialLinks = [
    { href: "#tiktok", label: "TikTok", icon: FaTiktok },
    { href: "#facebook", label: "Facebook", icon: FaFacebookF },
    { href: "#telegram", label: "Telegram", icon: FaTelegramPlane },
    { href: "#x", label: "X", icon: FaXTwitter },
  ];

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      showToast(t.ui.subscribeInvalid, "error");
      return;
    }

    showToast(t.ui.subscribeSuccess, "success");
    setEmail("");
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__contact">
          <h2>{t.footer.contactInfo}</h2>
          <p className="site-footer__contact-lead">{t.hero.description}</p>
          <address>
            <a href={`tel:${t.footer.phone.replace(/\s/g, "")}`}>
              <LuPhone aria-hidden="true" />
              <span>{t.footer.phone}</span>
            </a>
            <a href={`mailto:${t.footer.email}`}>
              <LuMail aria-hidden="true" />
              <span>{t.footer.email}</span>
            </a>
            <span>
              <LuMapPin aria-hidden="true" />
              <span>{t.footer.address}</span>
            </span>
          </address>
        </div>

        <div className="site-footer__brand-block">
          <Logo
            href="/"
            label="Bishoftu"
            subtitle={t.meta.siteName}
            tone="light"
            size="md"
            className="site-footer__brand"
          />
          <p className="site-footer__description">{t.meta.defaultDescription}</p>

          <nav className="site-footer__social" aria-label={t.footer.followUs}>
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                className="site-footer__social-btn"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        <nav className="site-footer__links" aria-label={t.footer.quickLinks}>
          <h2>{t.footer.quickLinks}</h2>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  <span>{link.label}</span>
                  <LuArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__subscribe">
          <h2>{t.ui.subscribeTitle}</h2>
          <p>{t.ui.subscribeDescription}</p>
          <form
            className="site-footer__subscribe-form"
            onSubmit={handleSubscribe}
            noValidate
          >
            <label htmlFor="footer-subscribe-email" className="sr-only">
              {t.ui.subscribePlaceholder}
            </label>
            <div className="site-footer__subscribe-input">
              <LuMail aria-hidden="true" />
              <input
                id="footer-subscribe-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t.ui.subscribePlaceholder}
                autoComplete="email"
                required
              />
            </div>
            <button
              type="submit"
              className="site-footer__subscribe-btn"
              aria-label={t.ui.subscribeButton}
              title={t.ui.subscribeButton}
            >
              <LuSend aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>
          © {currentYear} {t.meta.siteName}
        </p>
        <p>
          {t.footer.creditPrefix}{" "}
          <a href={footerCredit.href} target="_blank" rel="noopener noreferrer">
            {footerCredit.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
