import { createLocaleDataLoader } from "./load-locale-data";
import type {
  LeadershipProfile,
  OrganizationUnit,
  StrategicPriority,
  InstitutionalResponsibility,
  PublicServiceItem,
  SafetyContactItem,
  StatItem,
  Testimonial,
  PartnerOrSponsor,
  GalleryImage,
  EventItem,
} from "@/types/content";

export interface AdministrationData {
  hero: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  introduction: {
    title: string;
    description: string;
    keyFunctions: string[];
  };
  leadership: LeadershipProfile[];
  organizationalStructure: OrganizationUnit[];
  visionMission: {
    vision: string;
    mission: string;
    coreValues: string[];
  };
  strategicPriorities: StrategicPriority[];
  responsibilities: InstitutionalResponsibility[];
  publicServices?: PublicServiceItem[];
  publicSafety?: SafetyContactItem[];
  testimonials: Testimonial[];
  partnersAndSponsors: PartnerOrSponsor[];
  gallery: GalleryImage[];
  upcomingEvents: EventItem[];
  stats: StatItem[];
}

export const getAdministrationData = createLocaleDataLoader<AdministrationData>({
  en: () => import("@/data/administration/en"),
  am: () => import("@/data/administration/am"),
  om: () => import("@/data/administration/om"),
  es: () => import("@/data/administration/es"),
  fr: () => import("@/data/administration/fr"),
  zh: () => import("@/data/administration/zh"),
  ar: () => import("@/data/administration/ar"),
});
