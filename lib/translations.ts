import { cache } from "react";
import { Locale, isValidLocale, defaultLocale } from "./locale";

export interface Translations {
  language: {
    en: string;
    am: string;
    om: string;
    es: string;
    fr: string;
    zh: string;
    ar: string;
  };
  nav: {
    home: string;
    about: string;
    administration: string;
    development: string;
    discover: string;
    invest: string;
  };
  hero: {
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  actions: {
    readMore: string;
    learnMore: string;
    explore: string;
    contactUs: string;
    viewAll: string;
  };
  footer: {
    quickLinks: string;
    contactInfo: string;
    followUs: string;
    copyright: string;
    creditPrefix: string;
    address: string;
    phone: string;
    email: string;
  };
  sections: {
    atAGlance: string;
    leadership: string;
    developmentHighlights: string;
    discoverHighlights: string;
    latestUpdates: string;
    cityOverview: string;
    history: string;
    geography: string;
    peopleCulture: string;
    cityIdentity: string;
    location: string;
    visionMission: string;
    strategicPriorities: string;
    responsibilities: string;
    developmentAreas: string;
    featuredProjects: string;
    achievements: string;
    futureDirection: string;
    tourismDestinations: string;
    cultureHeritage: string;
    investmentOpportunities: string;
    businessEnvironment: string;
    gallery: string;
    hospitalityDirectory: string;
    publicServices: string;
    publicSafety: string;
    connectivity: string;
  };
  homeSections: {
    introEyebrow: string;
    statsTitle: string;
    testimonialsEyebrow: string;
    testimonialsTitle: string;
    partnersEyebrow: string;
    partnersTitle: string;
    tourEyebrow: string;
    tourTitle: string;
    galleryTitle: string;
    faqEyebrow: string;
    faqTitle: string;
    faqDescription: string;
    developmentDescription: string;
    discoverDescription: string;
    eventsEyebrow: string;
    eventsTitle: string;
    eventsDescription: string;
    testimonialsDescription: string;
    partnersDescription: string;
    partnerLabel: string;
    sponsorLabel: string;
    websiteLabel: string;
    tourDescription: string;
    galleryDescription: string;
  };
  status: {
    planned: string;
    ongoing: string;
    completed: string;
  };
  meta: {
    siteName: string;
    defaultDescription: string;
    pages: {
      about: { title: string; description: string };
      administration: { title: string; description: string };
      development: { title: string; description: string };
      discover: { title: string; description: string };
      invest: { title: string; description: string };
    };
  };
  ui: {
    breadcrumb: string;
    home: string;
    overview: string;
    keyFunctions: string;
    strategicContext: string;
    craterLakes: string;
    latitude: string;
    longitude: string;
    distances: string;
    introduction: string;
    visitorInfo: string;
    expectedCompletion: string;
    vision: string;
    mission: string;
    coreValues: string;
    organization: string;
    executiveLeadership: string;
    executiveLeadershipDescription: string;
    visionMissionDescription: string;
    strategicPrioritiesDescription: string;
    organizationalStructure: string;
    organizationalStructureDescription: string;
    institutionalResponsibilitiesDescription: string;
    administrationAtAGlance: string;
    administrationStatsDescription: string;
    developmentAreasDescription: string;
    featuredProjectsDescription: string;
    keyAchievements: string;
    achievementsDescription: string;
    tourismDescription: string;
    cultureDescription: string;
    investmentDescription: string;
    businessDescription: string;
    keyFigures: string;
    keyStatistics: string;
    keyStatisticsDescription: string;
    discoverStatsDescription: string;
    notFoundTitle: string;
    notFoundDescription: string;
    goBack: string;
    backToHome: string;
    quickNavigation: string;
    search: string;
    filter: string;
    all: string;
    noResults: string;
    gridView: string;
    listView: string;
    close: string;
    previous: string;
    next: string;
    viewDetails: string;
    subscribeTitle: string;
    subscribeDescription: string;
    subscribePlaceholder: string;
    subscribeButton: string;
    subscribeSuccess: string;
    subscribeInvalid: string;
    onThisPage: string;
  };
  a11y: {
    mainNavigation: string;
    menuToggle: string;
    languageSelector: string;
    currentLanguage: string;
    closeMenu: string;
    openMenu: string;
    skipToContent: string;
    toggleTheme: string;
    backToTop: string;
  };
  placeholder: {
    contentPending: string;
    imagePending: string;
    noData: string;
  };
}

interface TranslationModule {
  default: {
    translations: Translations;
  };
}

const translationModules: Record<Locale, () => Promise<TranslationModule>> = {
  en: () => import("@/data/translations/en"),
  am: () => import("@/data/translations/am"),
  om: () => import("@/data/translations/om"),
  es: () => import("@/data/translations/es"),
  fr: () => import("@/data/translations/fr"),
  zh: () => import("@/data/translations/zh"),
  ar: () => import("@/data/translations/ar"),
};

export const getTranslations = cache(async (locale: Locale): Promise<Translations> => {
  if (!isValidLocale(locale)) {
    locale = defaultLocale;
  }

  try {
    const mod = await translationModules[locale]();
    return mod.default.translations;
  } catch {
    const fallbackMod = await translationModules[defaultLocale]();
    return fallbackMod.default.translations;
  }
});