import { createLocaleDataLoader } from "./load-locale-data";
import type {
  Testimonial,
  PartnerOrSponsor,
  VideoItem,
  Tour360Item,
  EventItem,
  NewsItem,
  GalleryImage,
} from "@/types/content";

export interface HomeData {
  hero: {
    headline: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    videoDesktopId?: string;
    videoTabletId?: string;
    videoMobileId?: string;
    image: string;
    imageAlt: string;
  };
  cityIntroduction: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    link: { label: string; href: string };
  };
  atAGlance: Array<{
    label: string;
    value: string | number;
    unit?: string;
    source?: string;
  }>;
  leadershipHighlight: {
    name: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    link: { label: string; href: string };
    show: boolean;
  };
  developmentHighlights: Array<{
    id: string;
    title: string;
    description: string;
    category: string;
    status: "planned" | "ongoing" | "completed";
    image?: string;
    imageAlt?: string;
    location?: string;
  }>;
  discoverHighlights: Array<{
    id: string;
    name: string;
    description: string;
    location: string;
    image?: string;
    imageAlt?: string;
  }>;
  latestUpdates: {
    title: string;
    description: string;
    items: NewsItem[];
    show: boolean;
  };
  testimonials: Testimonial[];
  partnersAndSponsors: PartnerOrSponsor[];
  videoGallery: VideoItem[];
  tour360: Tour360Item[];
  upcomingEvents: EventItem[];
  gallery: GalleryImage[];
  closingCta: {
    title: string;
    description: string;
    link: { label: string; href: string };
  };
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export const getHomeData = createLocaleDataLoader<HomeData>({
  en: () => import("@/data/home/en"),
  am: () => import("@/data/home/am"),
  om: () => import("@/data/home/om"),
  es: () => import("@/data/home/es"),
  fr: () => import("@/data/home/fr"),
  zh: () => import("@/data/home/zh"),
  ar: () => import("@/data/home/ar"),
});
