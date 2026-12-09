import type { AboutData } from "@/lib/about-data";
import baseData from "./en";

const aboutData: AboutData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "À propos de Bishoftu",
    description:
      "Découvrez l'identité, l'histoire, la géographie, les lacs de cratère et la culture de Bishoftu.",
  },
};

export default aboutData;
