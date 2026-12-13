// Prototype localized copy; replace with verified official investment data before production.
import type { InvestData } from "@/lib/invest-data";
import baseData from "./en";

const investData: InvestData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "Investir à Bishoftu",
    description:
      "Un corridor de croissance stratégique à moins de 50 km d'Addis-Abeba : transport multimodal, ville intelligente 5G, sécurité 24/7 et tourisme lacustre.",
  },
  advantages: {
    ...baseData.advantages,
    title: "Pourquoi investir à Bishoftu ?",
    description:
      "Proximité de la capitale, infrastructures en expansion et base touristique et industrielle solide.",
  },
  connectivity: {
    ...baseData.connectivity,
    title: "Connectivité multimodale",
    description: "Reliée par autoroute, voie ferrée électrifiée et corridor aérien international.",
  },
  facilitation: {
    ...baseData.facilitation,
    title: "Guichet unique de facilitation des investissements",
    description:
      "Guide d'information pour contacter le bureau des investissements de l'Administration de Bishoftu.",
  },
};

export default investData;
