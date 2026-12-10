import type {
  LeadershipProfile,
  OrganizationUnit,
  StrategicPriority,
  InstitutionalResponsibility,
  Testimonial,
  PartnerOrSponsor,
  GalleryImage,
  EventItem,
} from '@/types/content';

export const hero = {
  title: 'City Administration',
  description:
    'Bishoftu City Administration — institutional leadership, organizational structure, vision, mission, and responsibilities.',
  image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
  imageAlt: 'Bishoftu City Administration building',
};

export const introduction = {
  title: 'Administration Overview',
  description:
    'Bishoftu City Administration is the executive organ of the city government, responsible for implementing policies, delivering public services, and managing urban development. The administration operates under the framework of the Ethiopian federal system and the Oromia Regional State, with accountability to the City Council and the residents of Bishoftu.',
  keyFunctions: [
    'Urban planning and infrastructure development',
    'Public service delivery (health, education, sanitation)',
    'Economic development and investment promotion',
    'Environmental protection and lake conservation',
    'Cultural heritage preservation',
    'Revenue collection and financial management',
    'Emergency preparedness and disaster response',
  ],
};

export const leadership: LeadershipProfile[] = [
  {
    name: 'Abebe Tesfaye',
    title: 'Mayor, City Administration',
    bio: 'Leads the executive work of the city administration, coordinates sector bureaus, and represents Bishoftu in regional and federal institutions.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80',
    imageAlt: 'City Mayor portrait',
    responsibilities: [
      'Overall executive leadership of the city administration',
      'Policy implementation and strategic direction',
      'Representation of the city at regional and federal levels',
      'Council liaison and intergovernmental relations',
    ],
  },
  {
    name: 'Hana Bekele',
    title: 'Deputy Mayor',
    bio: 'Supports the Mayor in executive functions and oversees specific administrative sectors on behalf of the city administration.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80',
    imageAlt: 'Deputy Mayor portrait',
    responsibilities: [
      'Assisting the Mayor in executive functions',
      'Overseeing specific administrative sectors',
      'Acting Mayor in the Mayor\'s absence',
    ],
  },
  {
    name: 'Dawit Bekele',
    title: 'City Manager (Prototype)',
    bio: 'Coordinates municipal operations, urban infrastructure delivery, and day-to-day public service standards across all sub-cities.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80',
    imageAlt: 'City Manager portrait',
    responsibilities: [
      'Municipal service coordination',
      'Infrastructure & utility oversight',
      'Sub-city operational performance',
    ],
  },
  {
    name: 'Selamawit Tadesse',
    title: 'Head of Investment & Tourism (Prototype)',
    bio: 'Leads investor facilitation, lakeside tourism promotion, and strategic partnerships supporting Bishoftu\'s sustainable growth.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
    imageAlt: 'Head of Investment and Tourism portrait',
    responsibilities: [
      'One-stop investor facilitation',
      'Hospitality & lake tourism development',
      'Public-private partnerships',
    ],
  },
];

export const organizationalStructure: OrganizationUnit[] = [
  {
    name: 'Office of the Mayor',
    description: 'Executive leadership and strategic coordination',
    children: [
      { name: 'Legal Affairs', description: 'Legal counsel and regulatory compliance' },
      { name: 'Public Relations & Communications', description: 'Media, public information, and stakeholder engagement' },
      { name: 'Internal Audit', description: 'Financial and operational auditing' },
    ],
  },
  {
    name: 'Deputy Mayor\'s Office',
    description: 'Operational oversight of administrative sectors',
    children: [
      { name: 'Cabinet Affairs', description: 'Coordination of executive decisions and cabinet meetings' },
      { name: 'Protocol & International Relations', description: 'Diplomatic and sister-city relations' },
    ],
  },
  {
    name: 'Sector Bureaus & Offices',
    description: 'Functional departments implementing city policies',
    children: [
      {
        name: 'Urban Development & Construction Bureau',
        description: 'Planning, building permits, infrastructure projects',
      },
      {
        name: 'Trade, Industry & Investment Bureau',
        description: 'Business licensing, investment promotion, market development',
      },
      {
        name: 'Health Bureau',
        description: 'Public health services, hospitals, health centers, disease prevention',
      },
      {
        name: 'Education Bureau',
        description: 'Schools, vocational training, literacy programs',
      },
      {
        name: 'Culture, Tourism & Sports Bureau',
        description: 'Cultural heritage, tourism development, sports facilities',
      },
      {
        name: 'Finance & Economic Development Bureau',
        description: 'Budget, revenue, procurement, economic planning',
      },
      {
        name: 'Agriculture & Natural Resources Bureau',
        description: 'Urban agriculture, lake conservation, environmental protection',
      },
      {
        name: 'Women, Children & Social Affairs Bureau',
        description: 'Gender equality, child protection, social welfare',
      },
      {
        name: 'Labor & Social Affairs Bureau',
        description: 'Employment, labor standards, cooperative development',
      },
      {
        name: 'Urban Infrastructure & Utilities Bureau',
        description: 'Roads, water, sanitation, electricity, public lighting',
      },
      {
        name: 'Land Administration & Development Bureau',
        description: 'Land allocation, cadastre, property registration',
      },
      {
        name: 'Emergency & Disaster Risk Management Office',
        description: 'Preparedness, response, and recovery coordination',
      },
    ],
  },
  {
    name: 'Sub-City Administrations',
    description: 'Decentralized service delivery at sub-city level',
    children: [
      { name: 'Sub-City 1', description: 'Central business and commercial district' },
      { name: 'Sub-City 2', description: 'Residential and family neighborhoods' },
      { name: 'Sub-City 3', description: 'Lakefront and recreational zones' },
      { name: 'Sub-City 4', description: 'Industrial and agricultural areas' },
      { name: 'Sub-City 5', description: 'Education and healthcare hub' },
    ],
  },
];

export const visionMission = {
  vision:
    'A prosperous, inclusive, and sustainable city where every resident has access to quality services, opportunity, and a clean environment.',
  mission:
    'Deliver efficient, transparent, and citizen-centered public services; drive sustainable economic development; and protect the city\'s natural and cultural heritage for future generations.',
  coreValues: [
    'Transparency and Accountability',
    'Citizen-Centered Service',
    'Sustainable Development',
    'Innovation and Excellence',
    'Equity and Inclusion',
  ],
};

export const strategicPriorities: StrategicPriority[] = [
  {
    title: 'Good Governance & Institutional Capacity',
    description:
      'Strengthening transparent, accountable, and efficient administration through digital transformation, staff development, and performance management.',
  },
  {
    title: 'Integrated Urban Development',
    description:
      'Implementing the city structural plan, improving land management, and ensuring planned expansion with adequate infrastructure.',
  },
  {
    title: 'Infrastructure & Public Services',
    description:
      'Expanding road networks, water supply, sanitation, electricity, and public transportation to meet growing urban demands.',
  },
  {
    title: 'Economic Development & Job Creation',
    description:
      'Promoting investment, supporting SMEs, developing industrial parks, and creating employment opportunities for youth and women.',
  },
  {
    title: 'Social Development & Human Capital',
    description:
      'Improving access to quality education, healthcare, and social protection services for all residents.',
  },
  {
    title: 'Environmental Sustainability & Lake Conservation',
    description:
      'Protecting the crater lakes ecosystem, managing waste, promoting green spaces, and climate-resilient urban planning.',
  },
  {
    title: 'Cultural Heritage & Tourism Promotion',
    description:
      'Preserving cultural sites, developing tourism infrastructure, and promoting Bishoftu as a premier destination.',
  },
];

export const responsibilities: InstitutionalResponsibility[] = [
  {
    title: 'Urban Planning & Development Control',
    description:
      'Preparing and implementing the city structural plan, issuing building permits, regulating land use, and managing urban expansion in accordance with federal and regional proclamations.',
  },
  {
    title: 'Public Service Delivery',
    description:
      'Managing and overseeing public education, health, water supply, sanitation, waste management, and social welfare services through sector bureaus and sub-city administrations.',
  },
  {
    title: 'Economic Development & Revenue Generation',
    description:
      'Creating an enabling environment for business and investment, collecting city revenues (taxes, fees, licenses), and managing public assets and enterprises.',
  },
  {
    title: 'Infrastructure Development & Maintenance',
    description:
      'Planning, constructing, and maintaining roads, bridges, public buildings, markets, parks, street lighting, and other municipal infrastructure.',
  },
  {
    title: 'Environmental Protection & Natural Resource Management',
    description:
      'Conserving the crater lakes and wetlands, regulating pollution, managing solid and liquid waste, and promoting urban greening and climate adaptation.',
  },
  {
    title: 'Cultural Heritage Preservation',
    description:
      'Identifying, documenting, and protecting historical and cultural sites; supporting cultural institutions; organizing cultural festivals and events.',
  },
  {
    title: 'Emergency Preparedness & Disaster Response',
    description:
      'Developing contingency plans, coordinating disaster risk reduction, and leading response efforts for floods, fires, disease outbreaks, and other emergencies.',
  },
  {
    title: 'Citizen Engagement & Participatory Governance',
    description:
      'Facilitating public participation in planning and budgeting, operating grievance redress mechanisms, and ensuring access to information.',
  },
];

const administrationDataEn = {
  hero,
  introduction,
  leadership,
  organizationalStructure,
  visionMission,
  strategicPriorities,
  responsibilities,
  testimonials: [
    {
      id: "admin-test-1",
      quote:
        "The city administration is transparent and engaged with citizens. Community participation in planning is evident.",
      author: "Meron Girma",
      role: "Resident",
      company: "Bishoftu Sub-City 3",
      location: "Bishoftu",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80",
      imageAlt: "Resident portrait",
    },
    {
      id: "admin-test-2",
      quote:
        "Leadership is visible and responsive. The development priorities are well-structured and communicated.",
      author: "Alemu Tesfaye",
      role: "Business Owner",
      company: "Oromia Craft Ventures",
      location: "Bishoftu",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      imageAlt: "Business owner portrait",
    },
  ] as Testimonial[],
  partnersAndSponsors: [
    {
      id: "admin-partner-1",
      name: "Oromia Regional Finance Bureau",
      type: "partner",
      description: "Financial planning and regional coordination",
    },
    {
      id: "admin-partner-2",
      name: "Bishoftu City Council",
      type: "partner",
      description: "Legislative oversight and community engagement",
    },
    {
      id: "admin-sponsor-1",
      name: "Ethio Telecom",
      type: "sponsor",
      description: "Digital transformation partnership",
    },
  ] as PartnerOrSponsor[],
  gallery: [
    {
      id: "admin-gallery-1",
      src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80",
      alt: "City administration meeting",
      caption: "Leadership meeting",
    },
    {
      id: "admin-gallery-2",
      src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80",
      alt: "Team collaboration",
      caption: "Team collaboration",
    },
  ] as GalleryImage[],
  upcomingEvents: [
    {
      id: "admin-event-1",
      title: "Investment Forum",
      date: "October 2026",
      location: "Bishoftu City Hall",
      description:
        "Investors meet with administration to explore opportunities.",
    },
  ] as EventItem[],
  publicServices: [
    {
      id: "srv-civil",
      title: "Civil Registration & Residency Services",
      department: "Sub-City & Kebele Service Desks",
      description:
        "Birth, marriage, and residency identification services provided at decentralized sub-city offices.",
      location: "All 5 Sub-City Administrations",
      hours: "Mon – Fri, 8:30 AM – 5:30 PM",
    },
    {
      id: "srv-business",
      title: "Trade Licensing & Investment Facilitation",
      department: "Trade, Industry & Investment Bureau",
      description:
        "Business registration guidance, trade license renewals, and investor facilitation desk.",
      location: "City Administration Complex",
      hours: "Mon – Fri, 8:30 AM – 5:30 PM",
    },
    {
      id: "srv-health",
      title: "Public Hospitals & Health Centers",
      department: "Health Bureau",
      description:
        "Primary, maternal, and emergency medical care across Bishoftu General Hospital and community health centers.",
      location: "Citywide Health Network",
      hours: "24/7 Emergency Services",
    },
    {
      id: "srv-education",
      title: "Public Schools, TVET & City Stadium",
      department: "Education, Culture & Sports Bureaus",
      description:
        "Primary/secondary schools, vocational colleges, public libraries, parks, and municipal sports facilities.",
      location: "Sub-Cities 1–5",
      hours: "Standard Institutional Hours",
    },
  ],
  publicSafety: [
    {
      id: "safe-police",
      label: "City Police & 24/7 Patrol",
      number: "991 (Verify Local Desk)",
      availability: "24/7",
      description: "Community policing and rapid response across residential, lakefront, and commercial zones.",
    },
    {
      id: "safe-fire",
      label: "Fire & Emergency Rescue",
      number: "939 (Verify Local Desk)",
      availability: "24/7",
      description: "Municipal fire response and disaster risk management coordination.",
    },
    {
      id: "safe-hospital",
      label: "Hospital Emergency & Ambulance",
      number: "907 (Verify Local Desk)",
      availability: "24/7",
      description: "Round-the-clock emergency medical dispatch and trauma care.",
    },
  ],
  stats: [
    {
      label: 'Sector Bureaus',
      value: '12',
      source: 'Administrative Structure',
    },
    {
      label: 'Sub-City Administrations',
      value: '5',
      source: 'Decentralized Service Delivery',
    },
    {
      label: 'Leadership Members',
      value: '2',
      source: 'Office of the Mayor',
    },
    {
      label: 'Strategic Priorities',
      value: '6',
      source: 'Development Plan',
    },
  ],
};

export default administrationDataEn;