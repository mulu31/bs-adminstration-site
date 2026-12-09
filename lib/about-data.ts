import { createLocaleDataLoader } from "./load-locale-data";
import type {
  StatItem,
  Testimonial,
  PartnerOrSponsor,
  GalleryImage,
  EventItem,
} from "@/types/content";

export interface AboutData {
  hero: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  overview: {
    title: string;
    description: string;
    highlights: string[];
    image: string;
    imageAlt: string;
  };
  history: {
    title: string;
    sections: Array<{
      title: string;
      content: string;
    }>;
    image: string;
    imageAlt: string;
  };
  geography: {
    title: string;
    description: string;
    features: Array<{
      title: string;
      description: string;
    }>;
    lakes: Array<{
      name: string;
      area: string;
      type: string;
    }>;
    image: string;
    imageAlt: string;
  };
  peopleCulture: {
    title: string;
    description: string;
    aspects: Array<{
      title: string;
      content: string;
    }>;
    image: string;
    imageAlt: string;
  };
  cityIdentity: {
    title: string;
    description: string;
    pillars: string[];
    image: string;
    imageAlt: string;
  };
  location: {
    title: string;
    description: string;
    coordinates: {
      latitude: string;
      longitude: string;
    };
    distances: Array<{
      from: string;
      distance: string;
      time: string;
    }>;
    mapEmbedUrl: string;
    staticMapImage: string;
    staticMapAlt: string;
  };
  testimonials: Testimonial[];
  partnersAndSponsors: PartnerOrSponsor[];
  gallery: GalleryImage[];
  upcomingEvents: EventItem[];
  stats: StatItem[];
}

export const getAboutData = createLocaleDataLoader<AboutData>({
  en: () => import("@/data/about/en"),
  am: () => import("@/data/about/am"),
  om: () => import("@/data/about/om"),
  es: () => import("@/data/about/es"),
  fr: () => import("@/data/about/fr"),
  zh: () => import("@/data/about/zh"),
  ar: () => import("@/data/about/ar"),
});
