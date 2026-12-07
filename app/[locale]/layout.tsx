import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Inter,
  Noto_Sans_Ethiopic,
  Noto_Serif_Ethiopic,
} from "next/font/google";
import { redirect } from "next/navigation";
import "../globals.css";
import {
  locales,
  isValidLocale,
  defaultLocale,
  getDirection,
  type Locale,
} from "@/lib/locale";
import { getTranslations } from "@/lib/translations";
import { TranslationProvider } from "@/components/shared/TranslationContext";
import { ToastProvider } from "@/components/ui/ToastProvider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["300", "400", "500", "600", "700"],
});

const notoEthiopic = Noto_Sans_Ethiopic({
  variable: "--font-noto-ethiopic",
  subsets: ["ethiopic"],
  display: "swap",
  preload: false,
});

const notoSerifEthiopic = Noto_Serif_Ethiopic({
  variable: "--font-noto-serif-ethiopic",
  subsets: ["ethiopic"],
  display: "swap",
  preload: false,
});

// Production domain is not confirmed yet; keep it configurable in one place.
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

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const t = await getTranslations(locale);
  const languages = {
    ...Object.fromEntries(locales.map((loc) => [loc, `/${loc}`])),
    "x-default": `/${defaultLocale}`,
  };
  const alternateOgLocales = locales
    .filter((loc) => loc !== locale)
    .map((loc) => ogLocales[loc]);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t.meta.siteName,
      template: `%s | ${t.meta.siteName}`,
    },
    description: t.meta.defaultDescription,
    applicationName: t.meta.siteName,
    authors: [{ name: t.meta.siteName }],
    creator: t.meta.siteName,
    publisher: t.meta.siteName,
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
    ],
    category: "Government & City Administration",
    alternates: { canonical: `/${locale}`, languages },
    openGraph: {
      type: "website",
      locale: ogLocales[locale],
      alternateLocale: alternateOgLocales,
      url: `/${locale}`,
      siteName: t.meta.siteName,
      title: t.meta.siteName,
      description: t.meta.defaultDescription,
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
      title: t.meta.siteName,
      description: t.meta.defaultDescription,
      images: ["/opengraph-image"],
    },
    icons: {
      icon: [
        { url: "/images/favicon.ico", sizes: "any" },
        { url: "/images/icon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/images/favicon.ico",
      apple: "/images/apple-touch-icon.png",
    },
    manifest: "/manifest.json",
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0b4635" },
    { media: "(prefers-color-scheme: dark)", color: "#070a09" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "light dark",
};

// Runs before first paint; ThemeToggle re-applies it after React hydration.
const themeScript = `(function(){try{var s=localStorage.getItem("theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var e=document.documentElement;e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    redirect(`/${defaultLocale}`);
  }

  const t = await getTranslations(locale);
  const direction = getDirection(locale);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "GovernmentOrganization",
        "@id": `${siteUrl}/#organization`,
        name: t.meta.siteName,
        url: `${siteUrl}/${locale}`,
        logo: `${siteUrl}/images/icon-512.png`,
        description: t.meta.defaultDescription,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bishoftu",
          addressRegion: "Oromia",
          addressCountry: "ET",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/${locale}`,
        name: t.meta.siteName,
        inLanguage: locale,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <html
      lang={locale}
      dir={direction}
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${inter.variable} ${notoEthiopic.variable} ${notoSerifEthiopic.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {locale === "zh" && (
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@500;600;700&display=swap"
          />
        )}
        {locale === "ar" && (
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap"
          />
        )}
      </head>
      <body
        className="min-h-full flex flex-col bg-background text-text transition-colors duration-300"
        suppressHydrationWarning
      >
        <TranslationProvider t={t} locale={locale}>
          <ToastProvider>
            <a href="#main-content" className="skip-link">
              {t.a11y.skipToContent}
            </a>
            <div className="locale-wrapper" data-locale={locale}>
              {children}
            </div>
          </ToastProvider>
        </TranslationProvider>
      </body>
    </html>
  );
}
