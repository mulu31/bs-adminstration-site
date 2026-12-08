// Prototype localized copy; replace with verified translations before production.
import type { HomeData } from "@/lib/home-data";
import baseData from "./en";

const homeData: HomeData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    headline: "Una ciudad de cultura, naturaleza y oportunidades",
    description:
      "Conozca Bishoftu a través de información sobre su identidad, cultura, administración, desarrollo y lugares por descubrir.",
    primaryCta: { label: "Explorar Bishoftu", href: "/about" },
    secondaryCta: { label: "Oportunidades de inversión", href: "/invest" },
  },
  cityIntroduction: {
    ...baseData.cityIntroduction,
    title: "Una ciudad con identidad propia",
    description:
      "Bishoftu es una ciudad en la región de Oromia, Etiopía. Este sitio comparte información sobre su historia, cultura, administración, desarrollo y atractivos turísticos.",
    link: { label: "Más información sobre Bishoftu", href: "/about" },
  },
  atAGlance: [
    { label: "Población", value: "180,000+", source: "Oficina Regional de Finanzas" },
    { label: "Superficie", value: "196", unit: "km²", source: "Plan Estructural" },
    { label: "Altitud", value: "1,920", unit: "m", source: "Estudio Geográfico" },
    { label: "Lagos de cráter", value: "5", source: "Servicio Geológico" },
    { label: "Distancia a Adís Abeba", value: "47", unit: "km", source: "Autopista" },
    { label: "Hospitales y centros", value: "12+", source: "Oficina de Salud" },
    { label: "Escuelas y colegios", value: "65+", source: "Oficina de Educación" },
    { label: "Resorts, hoteles y salones", value: "40+", source: "Oficina de Turismo" },
  ],
  leadershipHighlight: {
    ...baseData.leadershipHighlight,
    name: "Consejo de Administración",
    title: "Liderazgo y Gobernanza",
    description:
      "La administración municipal está dirigida por el Alcalde, el Vicealcalde y las oficinas sectoriales.",
    link: { label: "Conocer la Administración", href: "/administration" },
  },
  developmentHighlights: [
    {
      ...baseData.developmentHighlights[0],
      title: "Gestión Integrada de la Cuenca Lacustre",
      description:
        "Programa integral para proteger y rehabilitar el ecosistema de los lagos de cráter mediante control ambiental y conservación.",
      category: "Ambiental",
      location: "Los cinco lagos de cráter",
    },
    {
      ...baseData.developmentHighlights[1],
      title: "Modernización de la Red Vial Urbana",
      description:
        "Ampliación y mejora de vías asfaltadas, calles adoquinadas, drenaje y paseos peatonales en la ciudad.",
      category: "Infraestructura",
      location: "Múltiples subciudades",
    },
    {
      ...baseData.developmentHighlights[2],
      title: "Programa de Vivienda en Condominio",
      description:
        "Construcción de viviendas asequibles para responder a la demanda urbana de residentes de ingresos bajos y medios.",
      category: "Desarrollo Social",
      location: "Zonas residenciales",
    },
    {
      ...baseData.developmentHighlights[3],
      title: "Infraestructura Turística Lacustre",
      description:
        "Desarrollo de paseos frente al lago, miradores, instalaciones recreativas y centros de visitantes.",
      category: "Desarrollo Económico",
      location: "Lagos Hora y Bishoftu",
    },
  ],
  testimonials: [
    {
      ...baseData.testimonials[0],
      quote:
        "Bishoftu ha pasado de ser una ciudad tranquila a un centro dinámico con atractivos naturales únicos y un entorno empresarial creciente.",
      role: "Empresario",
      location: "Bishoftu",
    },
    {
      ...baseData.testimonials[1],
      quote:
        "El festival Irreechaa en el lago Hora fue una experiencia inolvidable. La cultura, hospitalidad y belleza natural son excepcionales.",
      role: "Visitante",
      location: "Adís Abeba",
    },
    {
      ...baseData.testimonials[2],
      quote:
        "Como inversora, Bishoftu ofrece una combinación ideal de ubicación estratégica, conectividad y planes de desarrollo bien estructurados.",
      role: "Inversora Internacional",
    },
  ],
  closingCta: {
    ...baseData.closingCta,
    title: "Descubra más de Bishoftu",
    description:
      "Desde sus impresionantes lagos de cráter hasta su vibrante cultura y economía en crecimiento, Bishoftu ofrece oportunidades únicas.",
    link: { label: "Explorar Bishoftu", href: "/discover" },
  },
};

export default homeData;
