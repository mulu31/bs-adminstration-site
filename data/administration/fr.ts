import type { AdministrationData } from "@/lib/administration-data";
import baseData from "./en";

const administrationData: AdministrationData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "Administration de la ville",
    description:
      "Direction institutionnelle, structure organisationnelle, services publics, sécurité et responsabilités.",
  },
  leadership: [
    {
      ...baseData.leadership[0],
      title: "Maire de la ville",
      bio: "Dirige l'action exécutive de l'administration municipale et représente Bishoftu auprès des institutions régionales et fédérales.",
    },
    {
      ...baseData.leadership[1],
      title: "Maire adjointe",
      bio: "Assiste le Maire dans les fonctions exécutives et supervise les secteurs administratifs clés de la ville.",
    },
    {
      ...baseData.leadership[2],
      title: "Directeur municipal (Prototype)",
      bio: "Coordonne les services municipaux, les infrastructures urbaines et la qualité du service public.",
    },
    {
      ...baseData.leadership[3],
      title: "Directrice Investissement & Tourisme (Prototype)",
      bio: "Accompagne les investisseurs, promeut le tourisme lacustre et développe les partenariats stratégiques.",
    },
  ],
};

export default administrationData;
