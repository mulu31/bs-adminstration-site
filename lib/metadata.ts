import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "./locale";
import type { Translations } from "./translations";

const siteUrl = "https://bishoftu.gov.et";

const ogLocales: Record<Locale, string> = {
  en: "en_US",
  am: "am_ET",
  om: "om_ET",
  es: "es_ES",
  fr: "fr_FR",
  zh: "zh_CN",
  ar: "ar_ET",
};

interface PageMetadataOptions {
  locale: Locale;
  /** Path after the locale, e.g. "about". Empty string for the homepage. */
  path: string;
  title: string;
  description: string;
  t: Translations;
}

/**
 * Builds consistent per-page metadata: localized title/description,
 * canonical URL, hreflang alternates (including x-default), Open Graph
 * and Twitter cards.
 */
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  t,
}: PageMetadataOptions): Metadata {
  const suffix = path ? `/${path}` : "";
  const canonical = `/${locale}${suffix}`;

  const languages = {
    ...Object.fromEntries(locales.map((loc) => [loc, `/${loc}${suffix}`])),
    "x-default": `/${defaultLocale}${suffix}`,
  };

  const socialTitle = path ? `${title} | ${t.meta.siteName}` : t.meta.siteName;
  const alternateOgLocales = locales
    .filter((loc) => loc !== locale)
    .map((loc) => ogLocales[loc]);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: [
      "Bishoftu",
      "Debre Zeit",
      "Bishoftu City Administration",
      "Oromia",
      "Ethiopia",
      "Crater Lakes",
      "Lake Hora Arsedi",
      "Irreechaa",
      "Invest in Bishoftu",
      "Bishoftu Tourism",
      title,
    ],
    category: "Government & City Administration",
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      locale: ogLocales[locale],
      alternateLocale: alternateOgLocales,
      url: canonical,
      siteName: t.meta.siteName,
      title: socialTitle,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: t.meta.siteName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
