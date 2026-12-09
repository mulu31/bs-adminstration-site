import type { AboutData } from "@/lib/about-data";
import baseData from "./en";

const aboutData: AboutData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "Sobre Bishoftu",
    description:
      "Descubra la identidad, historia, geografía, lagos de cráter y cultura de Bishoftu.",
  },
};

export default aboutData;
