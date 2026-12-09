import type { AboutData } from "@/lib/about-data";
import baseData from "./en";

const aboutData: AboutData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "关于比绍夫图",
    description: "探索比绍夫图的城市定位、历史沿革、火山口湖地理风貌与文化传统。",
  },
};

export default aboutData;
