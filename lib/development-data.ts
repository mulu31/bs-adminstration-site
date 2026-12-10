import { createLocaleDataLoader } from "./load-locale-data";
import type {
  DevelopmentCategory,
  ProjectItem,
  StatItem,
  Testimonial,
  PartnerOrSponsor,
  GalleryImage,
  EventItem,
} from "@/types/content";

export interface DevelopmentData {
  hero: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  overview: {
    title: string;
    description: string;
    strategicContext: string[];
    image: string;
    imageAlt: string;
  };
  developmentAreas: DevelopmentCategory[];
  featuredProjects: ProjectItem[];
  achievements: StatItem[];
  futureDirection: {
    title: string;
    description: string;
    priorities: Array<{
      title: string;
      description: string;
    }>;
    disclaimer: string;
  };
  testimonials: Testimonial[];
  partnersAndSponsors: PartnerOrSponsor[];
  gallery: GalleryImage[];
  upcomingEvents: EventItem[];
}

export const getDevelopmentData = createLocaleDataLoader<DevelopmentData>({
  en: () => import("@/data/development/en"),
  am: () => import("@/data/development/am"),
  om: () => import("@/data/development/om"),
  es: () => import("@/data/development/es"),
  fr: () => import("@/data/development/fr"),
  zh: () => import("@/data/development/zh"),
  ar: () => import("@/data/development/ar"),
});
