import type { AboutData } from "@/lib/about-data";
import baseData from "./en";

const aboutData: AboutData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "عن بيشوفتو",
    description: "اكتشف هوية بيشوفتو وتاريخها وجغرافيتها وبحيراتها البركانية وثقافتها.",
  },
};

export default aboutData;
