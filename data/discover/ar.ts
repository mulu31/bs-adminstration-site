import type { DiscoverData } from "@/lib/discover-data";
import baseData from "./en";

const discoverData: DiscoverData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "اكتشف بيشوفتو",
    description:
      "استكشف البحيرات البركانية ومهرجان إيريتشا والمنتجعات والفنادق وقاعات المؤتمرات.",
  },
};

export default discoverData;
