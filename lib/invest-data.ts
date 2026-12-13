import { createLocaleDataLoader } from "./load-locale-data";
import type {
  InvestmentOpportunity,
  StatItem,
  PartnerOrSponsor,
} from "@/types/content";

export interface InvestData {
  hero: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  advantages: {
    title: string;
    description: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      metric?: string;
    }>;
  };
  connectivity: {
    title: string;
    description: string;
    nodes: Array<{
      id: string;
      name: string;
      type: string;
      description: string;
    }>;
  };
  sectors: InvestmentOpportunity[];
  facilitation: {
    title: string;
    description: string;
    steps: Array<{
      title: string;
      description: string;
    }>;
    officeContact: {
      office: string;
      location: string;
      hours: string;
      email: string;
    };
  };
  stats: StatItem[];
  partners: PartnerOrSponsor[];
}

export const getInvestData = createLocaleDataLoader<InvestData>({
  en: () => import("@/data/invest/en"),
  am: () => import("@/data/invest/am"),
  om: () => import("@/data/invest/om"),
  es: () => import("@/data/invest/es"),
  fr: () => import("@/data/invest/fr"),
  zh: () => import("@/data/invest/zh"),
  ar: () => import("@/data/invest/ar"),
});
