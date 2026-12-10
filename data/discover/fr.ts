import type { DiscoverData } from "@/lib/discover-data";
import baseData from "./en";

const discoverData: DiscoverData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "Découvrir Bishoftu",
    description:
      "Explorez les lacs de cratère, le festival Irreechaa, les resorts, hôtels et salles de conférence.",
  },
};

export default discoverData;
