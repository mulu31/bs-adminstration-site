import type { DiscoverData } from "@/lib/discover-data";
import baseData from "./en";

const discoverData: DiscoverData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "探索比绍夫图",
    description: "探索比绍夫图火山口湖、伊雷查节、湖滨度假村、酒店与会议中心。",
  },
};

export default discoverData;
