import { createLocaleDataLoader } from "./load-locale-data";
import type {
  DestinationItem,
  DirectoryItem,
  GalleryImage,
  InvestmentOpportunity,
  StatItem,
  Testimonial,
  PartnerOrSponsor,
  EventItem,
} from "@/types/content";

export interface DiscoverData {
  hero: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  introduction: {
    title: string;
    description: string;
    highlights: string[];
  };
  tourismDestinations: DestinationItem[];
  hospitalityDirectory?: DirectoryItem[];
  cultureHeritage: {
    title: string;
    description: string;
    aspects: Array<{
      title: string;
      description: string;
      image: string;
      imageAlt: string;
    }>;
  };
  investmentOpportunities: InvestmentOpportunity[];
  businessEnvironment: {
    title: string;
    description: string;
    factors: Array<{
      title: string;
      description: string;
    }>;
  };
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  partnersAndSponsors: PartnerOrSponsor[];
  upcomingEvents: EventItem[];
  stats: StatItem[];
}

export const getDiscoverData = createLocaleDataLoader<DiscoverData>({
  en: () => import("@/data/discover/en"),
  am: () => import("@/data/discover/am"),
  om: () => import("@/data/discover/om"),
  es: () => import("@/data/discover/es"),
  fr: () => import("@/data/discover/fr"),
  zh: () => import("@/data/discover/zh"),
  ar: () => import("@/data/discover/ar"),
});
