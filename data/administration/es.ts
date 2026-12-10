import type { AdministrationData } from "@/lib/administration-data";
import baseData from "./en";

const administrationData: AdministrationData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "Administración de la Ciudad",
    description:
      "Liderazgo institucional, estructura organizativa, servicios públicos, seguridad ciudadana y responsabilidades.",
  },
  leadership: [
    {
      ...baseData.leadership[0],
      title: "Alcalde de la Ciudad",
      bio: "Dirige la labor ejecutiva de la administración municipal y representa a Bishoftu ante instituciones regionales y federales.",
    },
    {
      ...baseData.leadership[1],
      title: "Vicealcaldesa",
      bio: "Apoya al Alcalde en las funciones ejecutivas y supervisa sectores administrativos clave de la ciudad.",
    },
    {
      ...baseData.leadership[2],
      title: "Gerente de la Ciudad (Prototipo)",
      bio: "Coordina los servicios municipales, la infraestructura urbana y la atención ciudadana en las subciudades.",
    },
    {
      ...baseData.leadership[3],
      title: "Directora de Inversión y Turismo (Prototipo)",
      bio: "Impulsa la facilitación de inversiones, el turismo lacustre y las alianzas estratégicas para el desarrollo.",
    },
  ],
};

export default administrationData;
