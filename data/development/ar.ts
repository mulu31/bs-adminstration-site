import type { DevelopmentData } from "@/lib/development-data";
import baseData from "./en";

const developmentData: DevelopmentData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "التنمية",
    description: "أولويات التنمية في بيشوفتو والمشاريع الرئيسية والإنجازات والتوجه المستقبلي.",
  },
};

export default developmentData;
