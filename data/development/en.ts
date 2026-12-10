import type {
  DevelopmentCategory,
  ProjectItem,
  StatItem,
  Testimonial,
  PartnerOrSponsor,
  GalleryImage,
  EventItem,
} from '@/types/content';

export const hero = {
  title: 'Development',
  description:
    'Bishoftu\'s development priorities, featured projects, achievements, and future direction for sustainable urban growth.',
  image: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=1200&q=80',
  imageAlt: 'Urban development in Bishoftu',
};

export const overview = {
  title: 'Development Overview',
  description:
    'Bishoftu City Administration pursues a comprehensive development strategy aligned with Ethiopia\'s national development plans (Homegrown Economic Reform, Ten-Year Development Plan) and the Oromia Regional State\'s priorities. The city focuses on integrated urban development that balances economic growth, social inclusion, and environmental sustainability — with the unique crater lakes ecosystem at the center of its identity and development vision.',
  strategicContext: [
    'Alignment with Ethiopia\'s Ten-Year Development Plan (2021–2030)',
    'Implementation of Bishoftu City Structural Plan',
    'Lake Basin Integrated Management Approach',
    'Public-Private Partnership framework for infrastructure',
    'Youth and women empowerment through job creation',
  ],
  image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
  imageAlt: 'Bishoftu development overview',
};

export const developmentAreas: DevelopmentCategory[] = [
  {
    id: 'lake-conservation',
    title: 'Lake Basin Conservation',
    description:
      'Protecting Bishoftu’s five crater lakes through shoreline buffer zones, wastewater treatment, wetland restoration, and community stewardship.',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&q=80',
    imageAlt: 'Crater lake shoreline conservation in Bishoftu',
  },
  {
    id: 'roads-transport',
    title: 'Roads & Urban Mobility',
    description:
      'Expanding asphalt corridors, cobblestone neighborhood streets, storm drainage, and pedestrian walkways connected to the Expressway and Railway.',
    image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=1200&q=80',
    imageAlt: 'Modern urban road network in Bishoftu',
  },
  {
    id: 'housing-urban',
    title: 'Housing & Planned Neighborhoods',
    description:
      'Delivering affordable condominium housing, serviced residential plots, and mixed-use urban districts for growing families.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    imageAlt: 'Modern residential housing development',
  },
  {
    id: 'water-utilities',
    title: 'Water, Utilities & 5G Readiness',
    description:
      'Upgrading clean water distribution, reliable power grids, street lighting, and high-speed fiber/5G digital infrastructure.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80',
    imageAlt: 'Clean water and utility infrastructure',
  },
  {
    id: 'tourism-infra',
    title: 'Tourism & Hospitality Infrastructure',
    description:
      'Developing lakefront promenades, public parks, viewing decks, and convention facilities to elevate visitor experiences.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80',
    imageAlt: 'Lakefront tourism promenade and resort facilities',
  },
];

export const featuredProjects: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Lake Basin Integrated Management Project',
    description:
      'Comprehensive project to protect and rehabilitate the crater lakes ecosystem through pollution control, shoreline management, biodiversity conservation, and community engagement.',
    category: 'Environmental Development',
    status: 'ongoing',
    image: 'https://images.unsplash.com/photo-1656609825408-502f8c2f66e1?w=1200&q=80',
    imageAlt: 'Lake basin management project at Lake Hora',
    location: 'All five crater lakes',
    completionDate: '2027',
  },
  {
    id: 'proj-2',
    title: 'Bishoftu Industrial Park Development',
    description:
      'Development of industrial park infrastructure to attract manufacturing investment, create jobs, and diversify the local economy.',
    category: 'Economic Development',
    status: 'planned',
    image: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=1200&q=80',
    imageAlt: 'Industrial park development site',
    location: 'Designated industrial zone',
    completionDate: '2028',
  },
  {
    id: 'proj-3',
    title: 'Urban Road Network Upgrade',
    description:
      'Upgrading and expanding the city\'s road network including asphalt roads, cobblestone streets, drainage systems, and pedestrian walkways.',
    category: 'Infrastructure Development',
    status: 'ongoing',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    imageAlt: 'Road construction and drainage works',
    location: 'Multiple sub-cities',
    completionDate: '2026',
  },
  {
    id: 'proj-4',
    title: 'Water Supply & Sanitation Expansion',
    description:
      'Expanding water treatment capacity, extending distribution networks, and constructing sewerage systems to serve growing neighborhoods.',
    category: 'Infrastructure Development',
    status: 'ongoing',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    imageAlt: 'Water treatment and distribution infrastructure',
    location: 'City-wide',
    completionDate: '2027',
  },
  {
    id: 'proj-5',
    title: 'Condominium Housing Program',
    description:
      'Construction of affordable condominium housing units to address urban housing demand for low and middle-income residents.',
    category: 'Social Development',
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1656609825408-502f8c2f66e1?w=1200&q=80',
    imageAlt: 'Condominium housing units',
    location: 'Designated housing sites',
    completionDate: '2025',
  },
  {
    id: 'proj-6',
    title: 'Tourism Infrastructure Development',
    description:
      'Developing lakefront promenades, viewing platforms, recreational facilities, and visitor centers to enhance the tourism experience.',
    category: 'Economic Development',
    status: 'planned',
    image: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=1200&q=80',
    imageAlt: 'Lakefront tourism infrastructure',
    location: 'Lake Hora and Lake Bishoftu areas',
    completionDate: '2027',
  },
];

export const achievements: StatItem[] = [
  {
    label: 'Roads Constructed/Upgraded',
    value: '120',
    unit: 'km',
    source: 'Urban Infrastructure Bureau',
  },
  {
    label: 'Water Coverage',
    value: '92',
    unit: '%',
    source: 'Water & Sanitation Office',
  },
  {
    label: 'Condominium Units Delivered',
    value: '3,200',
    unit: 'units',
    source: 'Housing Development Office',
  },
  {
    label: 'Business Licenses Issued',
    value: '1,450',
    unit: 'licenses',
    source: 'Trade & Industry Bureau',
  },
  {
    label: 'Tourist Arrivals (Annual)',
    value: '180,000',
    unit: 'visitors',
    source: 'Culture & Tourism Bureau',
  },
  {
    label: 'Green Space Developed',
    value: '45',
    unit: 'hectares',
    source: 'Environmental Protection Office',
  },
];

export const futureDirection = {
  title: 'Future Development Direction',
  description:
    'The administration\'s medium-to-long-term development aspirations, subject to official approval and resource mobilization.',
  priorities: [
    {
      title: 'Smart City Transformation',
      description:
        'Integrating digital technologies into urban management: e-government services, intelligent traffic systems, digital land administration, and data-driven decision making.',
    },
    {
      title: 'Lake-Centered Circular Economy',
      description:
        'Developing a sustainable economic model around the crater lakes: eco-tourism, sustainable fisheries, water sports, research and education, with strict environmental safeguards.',
    },
    {
      title: 'Industrial & Logistics Hub',
      description:
        'Leveraging proximity to Addis Ababa, the expressway, and the railway to develop Bishoftu as a competitive industrial and logistics center for domestic and export markets.',
    },
    {
      title: 'Inclusive Housing & Neighborhood Upgrading',
      description:
        'Scaling up affordable housing, upgrading informal settlements with tenure security and basic services, and promoting mixed-income, walkable neighborhoods.',
    },
    {
      title: 'Youth Innovation & Employment Ecosystem',
      description:
        'Establishing innovation hubs, vocational training aligned with market needs, startup incubation, and public works programs targeting youth employment.',
    },
    {
      title: 'Climate-Resilient Urban Development',
      description:
        'Mainstreaming climate adaptation in all sectors: flood-resilient infrastructure, drought-responsive water management, renewable energy integration, and green building standards.',
    },
  ],
  disclaimer:
    'These strategic directions represent administrative aspirations and planning priorities. Specific projects, timelines, and budgets require formal approval through the appropriate governmental processes. This section does not constitute a commitment or guarantee of implementation.',
};

const developmentDataEn = {
  hero,
  overview,
  developmentAreas,
  featuredProjects,
  achievements,
  futureDirection,
  testimonials: [
    {
      id: "dev-test-1",
      quote:
        "Development projects show real progress. The road upgrades and housing are visible and making a difference.",
      author: "Meron Girma",
      role: "Resident",
      company: "Bishoftu Sub-City 3",
      location: "Bishoftu",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80",
      imageAlt: "Resident portrait",
    },
    {
      id: "dev-test-2",
      quote:
        "The city's development strategy is well-planned with clear priorities and accountability.",
      author: "Sarah Johnson",
      role: "International Investor",
      company: "East Africa Investments Ltd.",
      location: "Nairobi, Kenya",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
      imageAlt: "Investor portrait",
    },
  ] as Testimonial[],
  partnersAndSponsors: [
    {
      id: "dev-partner-1",
      name: "Oromia Infrastructure Agency",
      type: "partner",
      description: "Regional infrastructure coordination",
    },
    {
      id: "dev-partner-2",
      name: "Bishoftu Urban Development Authority",
      type: "partner",
      description: "Local development planning",
    },
    {
      id: "dev-sponsor-1",
      name: "Commercial Bank of Ethiopia",
      type: "sponsor",
      description: "Project financing",
    },
  ] as PartnerOrSponsor[],
  gallery: [
    {
      id: "dev-gallery-1",
      src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
      alt: "Road construction",
      caption: "Road network upgrade",
    },
    {
      id: "dev-gallery-2",
      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      alt: "Housing development",
      caption: "Condominium housing",
    },
    {
      id: "dev-gallery-3",
      src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      alt: "Lake conservation",
      caption: "Lake basin management",
    },
  ] as GalleryImage[],
  upcomingEvents: [
    {
      id: "dev-event-1",
      title: "Development Stakeholder Workshop",
      date: "November 2026",
      location: "Bishoftu City Hall",
      description: "Workshop on future development priorities.",
    },
  ] as EventItem[],
};

export default developmentDataEn;