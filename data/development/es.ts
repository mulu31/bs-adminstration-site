import type { DevelopmentData } from "@/lib/development-data";
import baseData from "./en";

const developmentData: DevelopmentData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "Desarrollo",
    description:
      "Prioridades de desarrollo, proyectos destacados, logros y dirección futura de Bishoftu.",
  },
};

export default developmentData;
