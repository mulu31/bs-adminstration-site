import type { DiscoverData } from "@/lib/discover-data";
import baseData from "./en";

const discoverData: DiscoverData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "Descubrir Bishoftu",
    description:
      "Explore los lagos de cráter, el festival Irreechaa, resorts, hoteles y salones de conferencias.",
  },
};

export default discoverData;
