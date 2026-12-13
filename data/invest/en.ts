// Prototype copy and stock assets; replace with verified official investment data before production.
import type { InvestData } from "@/lib/invest-data";

export const hero: InvestData["hero"] = {
  title: "Invest in Bishoftu",
  description:
    "A strategic growth corridor under 50 km from Addis Ababa — combining multimodal transport, smart-city readiness, 24/7 urban safety, and world-class crater-lake tourism.",
  image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
  imageAlt: "Modern commercial and urban growth in Bishoftu",
};

export const advantages: InvestData["advantages"] = {
  title: "Why Invest in Bishoftu",
  description:
    "Strategic proximity to the capital, expanding infrastructure, and a resilient hospitality and industrial base.",
  items: [
    {
      id: "adv-location",
      title: "Proximity to Capital",
      metric: "47 km",
      description:
        "Located less than 100 km from Addis Ababa along the Addis Ababa–Adama Expressway for rapid market and logistics access.",
    },
    {
      id: "adv-smart",
      title: "Smart City & 5G Readiness",
      metric: "5G Ready",
      description:
        "Expanding high-speed fiber and 5G mobile coverage supporting digital business operations, hospitality, and modern industry.",
    },
    {
      id: "adv-safety",
      title: "24/7 Safe & Active City",
      metric: "24/7",
      description:
        "Recognized for welcoming hospitality, coordinated municipal security, and round-the-clock commercial and tourism activity.",
    },
    {
      id: "adv-lakes",
      title: "Year-Round Tourism Demand",
      metric: "5+ Lakes",
      description:
        "Crater lakes and the annual Irreechaa festival generate sustained demand for resorts, conference halls, and eco-tourism.",
    },
  ],
};

export const connectivity: InvestData["connectivity"] = {
  title: "Multimodal Connectivity",
  description:
    "Connected by expressway, electrified railway, and major aviation infrastructure.",
  nodes: [
    {
      id: "conn-expressway",
      name: "Addis Ababa–Adama Expressway",
      type: "Highway",
      description:
        "Direct high-capacity expressway connecting Bishoftu to Addis Ababa and eastern logistics corridors.",
    },
    {
      id: "conn-railway",
      name: "Bishoftu Railway Station",
      type: "Railway",
      description:
        "Passenger and freight access on the Ethio-Djibouti standard-gauge railway connecting to seaports.",
    },
    {
      id: "conn-airport",
      name: "International Airport Corridor",
      type: "Aviation",
      description:
        "Major international aviation hub development planned in the Bishoftu corridor alongside proximity to Bole International Airport.",
    },
    {
      id: "conn-bus",
      name: "Intercity & Urban Transit Terminals",
      type: "Public Transit",
      description:
        "Regional bus terminals and urban transit links serving commuters, visitors, and commercial freight.",
    },
  ],
};

export const sectors: InvestData["sectors"] = [
  {
    sector: "Hospitality, Resorts & Conference Centers",
    description:
      "Lakefront resorts, eco-lodges, international hotels, and large-scale convention halls serving domestic and international visitors.",
    details: [
      "Lakefront eco-resort & wellness spa developments",
      "International MICE (Meetings, Incentives, Conferences, Exhibitions) halls",
      "Boutique hotels and cultural dining experiences",
    ],
  },
  {
    sector: "Agro-Processing & Food Value Chains",
    description:
      "High-value agricultural processing leveraging fertile Oromia farmlands and direct rail/expressway export links.",
    details: [
      "Dairy, poultry, and livestock processing",
      "Horticulture, cold-chain storage, and packaging",
      "Grain milling and beverage production",
    ],
  },
  {
    sector: "Light Manufacturing & Logistics",
    description:
      "Clean light manufacturing, assembly, and dry-port/logistics hubs benefiting from railway and expressway access.",
    details: [
      "Construction materials and urban supply industries",
      "Textiles, leather, and consumer goods",
      "Warehousing and regional distribution centers",
    ],
  },
  {
    sector: "Real Estate, Mixed-Use & Smart Urban Services",
    description:
      "Modern residential communities, commercial plazas, healthcare facilities, and ICT/education campuses.",
    details: [
      "Mixed-use commercial and residential districts",
      "Private hospitals, diagnostics, and educational institutions",
      "Digital infrastructure and green-energy solutions",
    ],
  },
];

export const facilitation: InvestData["facilitation"] = {
  title: "One-Stop Investment Facilitation",
  description:
    "Informational guide to engaging with Bishoftu City Administration's investment desk (verify procedures directly with the office).",
  steps: [
    {
      title: "1. Sector & Site Consultation",
      description:
        "Meet with the Trade, Industry & Investment Bureau to review priority sectors, zoning, and land-use availability.",
    },
    {
      title: "2. Proposal & Licensing Review",
      description:
        "Submit project feasibility documentation and coordinate federal/regional investment permits through the one-stop desk.",
    },
    {
      title: "3. Utility & Infrastructure Coordination",
      description:
        "Coordinate road access, power, water, and telecom/fiber connections with municipal utility bureaus.",
    },
  ],
  officeContact: {
    office: "Trade, Industry & Investment Bureau (Provisional)",
    location: "Bishoftu City Administration Complex, Bishoftu",
    hours: "Monday – Friday, 8:30 AM – 5:30 PM",
    email: "info@bishoftu.gov.et",
  },
};

export const stats: InvestData["stats"] = [
  { label: "Distance to Capital", value: "47", unit: "km", source: "Expressway (Prototype)" },
  { label: "Transport Modes", value: "4", source: "Road, Rail, Bus, Air Corridor" },
  { label: "5G & Fiber Readiness", value: "5G", source: "Urban Core (Verify)" },
  { label: "City Operations", value: "24/7", source: "Commercial & Tourism Activity" },
];

export const partners: InvestData["partners"] = [
  {
    id: "inv-p1",
    name: "Oromia Investment Commission",
    type: "partner",
    description: "Regional investment facilitation and policy coordination.",
  },
  {
    id: "inv-p2",
    name: "Ethiopian Investment Commission",
    type: "partner",
    description: "National investment licensing and investor support.",
  },
];

const investData: InvestData = {
  hero,
  advantages,
  connectivity,
  sectors,
  facilitation,
  stats,
  partners,
};

export default investData;
