// Prototype localized copy; replace with verified official investment data before production.
import type { InvestData } from "@/lib/invest-data";
import baseData from "./en";

const investData: InvestData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "Invertir en Bishoftu",
    description:
      "Un corredor estratégico de crecimiento a menos de 50 km de Adís Abeba: transporte multimodal, ciudad inteligente 5G, seguridad 24/7 y turismo de lagos de cráter.",
  },
  advantages: {
    ...baseData.advantages,
    title: "¿Por qué invertir en Bishoftu?",
    description:
      "Proximidad estratégica a la capital, infraestructura en expansión y una sólida base turística e industrial.",
  },
  connectivity: {
    ...baseData.connectivity,
    title: "Conectividad multimodal",
    description: "Conectada por autopista, ferrocarril electrificado y corredor aéreo internacional.",
  },
  facilitation: {
    ...baseData.facilitation,
    title: "Ventanilla única de facilitación de inversiones",
    description:
      "Guía informativa para contactar con la oficina de inversiones de la Administración de Bishoftu.",
  },
};

export default investData;
