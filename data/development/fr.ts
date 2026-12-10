import type { DevelopmentData } from "@/lib/development-data";
import baseData from "./en";

const developmentData: DevelopmentData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "Développement",
    description:
      "Priorités de développement, projets phares, réalisations et orientations futures de Bishoftu.",
  },
};

export default developmentData;
