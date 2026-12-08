// Prototype localized copy; replace with verified translations before production.
import type { HomeData } from "@/lib/home-data";
import baseData from "./en";

const homeData: HomeData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    headline: "Une ville de culture, de nature et d'opportunités",
    description:
      "Découvrez Bishoftu à travers son identité, sa culture, son administration, son développement et ses lieux incontournables.",
    primaryCta: { label: "Explorer Bishoftu", href: "/about" },
    secondaryCta: { label: "Opportunités d'investissement", href: "/invest" },
  },
  cityIntroduction: {
    ...baseData.cityIntroduction,
    title: "Une ville à l'identité distinctive",
    description:
      "Bishoftu est une ville de la région d'Oromia en Éthiopie. Ce site présente son histoire, sa culture, son administration, son développement et ses sites à découvrir.",
    link: { label: "En savoir plus sur Bishoftu", href: "/about" },
  },
  atAGlance: [
    { label: "Population", value: "180,000+", source: "Bureau Régional des Finances" },
    { label: "Superficie", value: "196", unit: "km²", source: "Plan Structurel" },
    { label: "Altitude", value: "1,920", unit: "m", source: "Étude Géographique" },
    { label: "Lacs de cratère", value: "5", source: "Service Géologique" },
    { label: "Distance d'Addis-Abeba", value: "47", unit: "km", source: "Autoroute" },
    { label: "Hôpitaux et centres", value: "12+", source: "Bureau de la Santé" },
    { label: "Écoles et collèges", value: "65+", source: "Bureau de l'Éducation" },
    { label: "Resorts, hôtels et salles", value: "40+", source: "Bureau du Tourisme" },
  ],
  leadershipHighlight: {
    ...baseData.leadershipHighlight,
    name: "Conseil d'Administration",
    title: "Direction et Gouvernance",
    description:
      "L'administration municipale est dirigée par le Maire, le Maire adjoint et les bureaux sectoriels.",
    link: { label: "Découvrir l'Administration", href: "/administration" },
  },
  developmentHighlights: [
    {
      ...baseData.developmentHighlights[0],
      title: "Gestion Intégrée du Bassin Lacustre",
      description:
        "Programme global visant à protéger et réhabiliter l'écosystème des lacs de cratère par la conservation et la gestion des berges.",
      category: "Environnement",
      location: "Les cinq lacs de cratère",
    },
    {
      ...baseData.developmentHighlights[1],
      title: "Modernisation du Réseau Routier Urbain",
      description:
        "Extension et rénovation des routes asphaltées, rues pavées, systèmes de drainage et trottoirs piétons.",
      category: "Infrastructure",
      location: "Plusieurs arrondissements",
    },
    {
      ...baseData.developmentHighlights[2],
      title: "Programme de Logements en Copropriété",
      description:
        "Construction de logements abordables pour répondre à la demande urbaine des ménages à revenus faibles et moyens.",
      category: "Développement Social",
      location: "Sites résidentiels désignés",
    },
    {
      ...baseData.developmentHighlights[3],
      title: "Développement des Infrastructures Touristiques",
      description:
        "Aménagement de promenades lacustres, belvédères, équipements de loisirs et centres d'accueil.",
      category: "Développement Économique",
      location: "Lacs Hora et Bishoftu",
    },
  ],
  testimonials: [
    {
      ...baseData.testimonials[0],
      quote:
        "Bishoftu est devenue une ville dynamique dotée d'attraits naturels remarquables et d'un environnement des affaires en plein essor.",
      role: "Chef d'entreprise",
      location: "Bishoftu",
    },
    {
      ...baseData.testimonials[1],
      quote:
        "Le festival Irreechaa au lac Hora a été inoubliable. La culture, l'hospitalité et la beauté naturelle de Bishoftu sont exceptionnelles.",
      role: "Visiteuse",
      location: "Addis-Abeba",
    },
    {
      ...baseData.testimonials[2],
      quote:
        "Pour les investisseurs, Bishoftu réunit un emplacement stratégique, des infrastructures solides et une vision de développement claire.",
      role: "Investisseuse Internationale",
    },
  ],
  closingCta: {
    ...baseData.closingCta,
    title: "Découvrir davantage Bishoftu",
    description:
      "De ses lacs de cratère à sa culture dynamique et son économie en pleine croissance, Bishoftu a beaucoup à offrir.",
    link: { label: "Explorer Bishoftu", href: "/discover" },
  },
};

export default homeData;
