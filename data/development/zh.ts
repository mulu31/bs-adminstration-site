import type { DevelopmentData } from "@/lib/development-data";
import baseData from "./en";

const developmentData: DevelopmentData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "城市发展",
    description: "比绍夫图的发展重点、重点基础设施项目、建设成就与未来可持续发展方向。",
  },
};

export default developmentData;
