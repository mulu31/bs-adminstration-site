// Prototype copy and stock assets; replace with approved locale data before production.
import type {
  DestinationItem,
  ProjectItem,
  StatItem,
  Testimonial,
  PartnerOrSponsor,
  VideoItem,
  Tour360Item,
  EventItem,
  NewsItem,
  GalleryImage,
} from "@/types/content";

export const hero = {
  headline: "A City of Culture, Nature and Opportunity",
  description:
    "Get to know Bishoftu through information about its identity, culture, administration, development, and places to discover.",
  primaryCta: { label: "Explore Bishoftu", href: "/about" },
  secondaryCta: { label: "Investment Opportunities", href: "/discover" },
  videoDesktopId: "tOma-dkY5r4",
  videoTabletId: "N8tnM9KyLos",
  videoMobileId: "URFc9rH1ACk",
  image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
  imageAlt: "Panoramic view of Bishoftu city with its lakes and urban landscape",
};

export const cityIntroduction = {
  title: "A city with a distinctive identity",
  description:
    "Bishoftu is a city in Ethiopia’s Oromia Region. This website shares information about the city’s history, culture, administration, development, and places to discover.",
  image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80",
  imageAlt: "Bishoftu city view",
  link: { label: "Learn more about Bishoftu", href: "/about" },
};

export const atAGlance: StatItem[] = [
  {
    label: "Population",
    value: "180,000+",
    source: "Oromia Regional Bureau of Finance and Economics",
  },
  {
    label: "Area",
    value: "196",
    unit: "km²",
    source: "City Structural Plan",
  },
  {
    label: "Elevation",
    value: "1,920",
    unit: "m",
    source: "Geographical Survey of Ethiopia",
  },
  {
    label: "Crater Lakes",
    value: "5",
    source: "Geological Survey of Ethiopia",
  },
  {
    label: "Distance from Addis Ababa",
    value: "47",
    unit: "km",
    source: "Addis Ababa–Adama Expressway",
  },
  {
    label: "Hospitals & Health Centers",
    value: "12+",
    source: "Health Bureau (Prototype)",
  },
  {
    label: "Schools & Colleges",
    value: "65+",
    source: "Education Bureau (Prototype)",
  },
  {
    label: "Resorts, Hotels & Halls",
    value: "40+",
    source: "Tourism & Hospitality (Prototype)",
  },
  {
    label: "Transit & Rail Hubs",
    value: "Railway + Bus",
    source: "Ethio-Djibouti Rail & Terminals",
  },
];

export const leadershipHighlight = {
  name: "Council of City Administration",
  title: "Leadership & Governance",
  description:
    "The City Administration is led by the Mayor, elected by the City Council, supported by Deputy Mayors and sector bureaus. Learn about the leadership structure and institutional responsibilities.",
  image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80",
  imageAlt: "City leadership meeting",
  link: { label: "Meet the Administration", href: "/administration" },
  show: true,
};

export const developmentHighlights: ProjectItem[] = [
  {
    id: "dev-1",
    title: "Lake Basin Integrated Management",
    description:
      "Comprehensive program to protect and rehabilitate the crater lakes ecosystem through pollution control, shoreline management, biodiversity conservation, and community engagement.",
    category: "Environmental",
    status: "ongoing",
    image: "https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=800&q=80",
    imageAlt: "Lake shoreline in Bishoftu",
    location: "All five crater lakes",
  },
  {
    id: "dev-2",
    title: "Urban Road Network Upgrade",
    description:
      "Upgrading and expanding the city's road network including asphalt roads, cobblestone streets, drainage systems, and pedestrian walkways.",
    category: "Infrastructure",
    status: "ongoing",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    imageAlt: "Road construction equipment",
    location: "Multiple sub-cities",
  },
  {
    id: "dev-3",
    title: "Condominium Housing Program",
    description:
      "Construction of affordable condominium housing units to address urban housing demand for low and middle-income residents.",
    category: "Social Development",
    status: "completed",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    imageAlt: "Apartment building",
    location: "Designated housing sites",
  },
  {
    id: "dev-4",
    title: "Tourism Infrastructure Development",
    description:
      "Developing lakefront promenades, viewing platforms, recreational facilities, and visitor centers to enhance the tourism experience.",
    category: "Economic Development",
    status: "planned",
    image: "https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=800&q=80",
    imageAlt: "Lakeside dock",
    location: "Lake Hora and Lake Bishoftu areas",
  },
];

export const discoverHighlights: DestinationItem[] = [
  {
    id: "dest-1",
    name: "Lake Hora Arsedi",
    description:
      "The largest and most famous crater lake in Bishoftu, popular for recreation, bird watching, and the annual Irreechaa festival.",
    location: "Central Bishoftu",
    image: "https://images.unsplash.com/photo-1652547090917-4be617c71303?w=800&q=80",
    imageAlt: "Lake and trees",
  },
  {
    id: "dest-2",
    name: "Lake Bishoftu",
    description:
      "A picturesque crater lake surrounded by hotels and restaurants, offering boat rides, dining, and weekend getaways.",
    location: "Central Bishoftu",
    image: "https://images.unsplash.com/photo-1587437718616-20486eb36313?w=800&q=80",
    imageAlt: "Wooded water landscape",
  },
  {
    id: "dest-3",
    name: "Lake Cheleleka",
    description:
      "A seasonal lake and important bird area, attracting migratory birds and nature enthusiasts.",
    location: "Near Bishoftu",
    image: "https://images.unsplash.com/photo-1616430303460-4051677b4388?w=800&q=80",
    imageAlt: "Green lakeshore",
  },
  {
    id: "dest-4",
    name: "Lake Kilole",
    description:
      "A smaller, more secluded crater lake offering a tranquil environment away from the main tourist areas.",
    location: "South of Bishoftu",
    image: "https://images.unsplash.com/photo-1616430303525-b70c1524c5cd?w=800&q=80",
    imageAlt: "Dock on calm water",
  },
];

export const latestUpdates: {
  title: string;
  description: string;
  items: NewsItem[];
  show: boolean;
} = {
  title: "Latest Updates",
  description: "Recent announcements, news, and institutional updates from Bishoftu City Administration.",
  items: [
    {
      id: "update-1",
      title: "Lake Hora Irreechaa Festival 2026",
      date: "September 2026",
      category: "Culture",
      summary:
        "The annual Irreechaa thanksgiving festival will be celebrated at Lake Hora Arsedi, expecting hundreds of thousands of participants from across Ethiopia and the diaspora.",
      image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80",
      imageAlt: "Irreechaa festival celebration",
      link: { label: "Read more", href: "/discover" },
    },
    {
      id: "update-2",
      title: "New Water Supply Project Launched",
      date: "August 2026",
      category: "Infrastructure",
      summary:
        "The city launched a new water supply and sanitation expansion project to serve growing neighborhoods with reliable clean water.",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
      imageAlt: "Water infrastructure project",
      link: { label: "Read more", href: "/development" },
    },
    {
      id: "update-3",
      title: "Investment Opportunity Roadmap Released",
      date: "July 2026",
      category: "Investment",
      summary:
        "Bishoftu City Administration released a new investment opportunity roadmap highlighting tourism, agro-processing, and industrial development sectors.",
      link: { label: "Read more", href: "/discover" },
    },
  ],
  show: true,
};

export const closingCta = {
  title: "Discover More of Bishoftu",
  description:
    "From its stunning lakes to its vibrant culture and growing economy, Bishoftu has much to offer. Plan your visit or explore investment opportunities.",
  link: { label: "Explore Bishoftu", href: "/discover" },
};

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    quote:
      "Bishoftu has transformed from a quiet town into a dynamic city with stunning natural attractions and a growing business environment. The crater lakes are world-class.",
    author: "Alemu Tesfaye",
    role: "Business Owner",
    company: "Oromia Craft Ventures",
    location: "Bishoftu",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    imageAlt: "Business owner portrait",
  },
  {
    id: "test-2",
    quote:
      "The Irreechaa festival at Lake Hora was an unforgettable experience. The culture, hospitality, and natural beauty of Bishoftu are truly special.",
    author: "Hanna Wolde",
    role: "Tourist",
    company: "Visit Ethiopia Travel",
    location: "Addis Ababa",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    imageAlt: "Tourist portrait",
  },
  {
    id: "test-3",
    quote:
      "As an investor, Bishoftu offers a compelling combination of strategic location, growing demand, and quality infrastructure. The city's development plans are well-structured.",
    author: "Sarah Johnson",
    role: "International Investor",
    company: "East Africa Investments Ltd.",
    location: "Nairobi, Kenya",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
    imageAlt: "Investor portrait",
  },
  {
    id: "test-4",
    quote:
      "The city administration is transparent and engaged with citizens. Community participation in planning is evident, and the development projects show real progress.",
    author: "Meron Girma",
    role: "Resident",
    company: "Bishoftu Sub-City 3",
    location: "Bishoftu",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    imageAlt: "Resident portrait",
  },
];

export const partnersAndSponsors: PartnerOrSponsor[] = [
  {
    id: "partner-1",
    name: "Oromia Tourism Bureau",
    type: "partner",
    website: "https://tourism.oregia.gov.et",
    description: "Regional tourism promotion and coordination",
  },
  {
    id: "partner-2",
    name: "East Africa Investment Forum",
    type: "partner",
    website: "https://eastafricainvestmentforum.com",
    description: "Investment facilitation and business networking",
  },
  {
    id: "partner-3",
    name: "Bishoftu Chamber of Commerce",
    type: "partner",
    description: "Local business support and economic development",
  },
  {
    id: "sponsor-1",
    name: "Ethio Telecom",
    type: "sponsor",
    description: "Digital infrastructure and connectivity",
  },
  {
    id: "sponsor-2",
    name: "Commercial Bank of Ethiopia",
    type: "sponsor",
    description: "Financial services and economic development",
  },
  {
    id: "sponsor-3",
    name: "Oromia Broadcasting Network",
    type: "sponsor",
    description: "Media and public information",
  },
];

export const videoGallery: VideoItem[] = [
  {
    id: "video-1",
    title: "Bishoftu: City of Lakes",
    youtubeId: "dQw4w9WgXcQ",
    description: "An overview of Bishoftu's crater lakes and city landscape.",
  },
  {
    id: "video-2",
    title: "Irreechaa Festival at Lake Hora",
    youtubeId: "dQw4w9WgXcQ",
    description: "The annual Oromo thanksgiving festival celebration.",
  },
  {
    id: "video-3",
    title: "Bishoftu Development Projects",
    youtubeId: "dQw4w9WgXcQ",
    description: "Showcasing ongoing and completed development initiatives.",
  },
];

export const tour360: Tour360Item[] = [
  {
    id: "tour-1",
    title: "Lake Hora Arsedi 360°",
    youtubeId: "dQw4w9WgXcQ",
    description: "Immersive view of Bishoftu's most famous crater lake.",
  },
  {
    id: "tour-2",
    title: "Lake Bishoftu 360°",
    youtubeId: "dQw4w9WgXcQ",
    description: "Panoramic view of Lake Bishoftu waterfront.",
  },
  {
    id: "tour-3",
    title: "City Center 360°",
    youtubeId: "dQw4w9WgXcQ",
    description: "Virtual walk through Bishoftu city center.",
  },
];

export const upcomingEvents: EventItem[] = [
  {
    id: "event-1",
    title: "Irreechaa Thanksgiving Festival",
    date: "September 2026",
    location: "Lake Hora Arsedi, Bishoftu",
    description:
      "Annual Oromo thanksgiving festival with traditional prayers, music, dance, and cultural displays.",
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
    imageAlt: "Irreechaa festival",
  },
  {
    id: "event-2",
    title: "Bishoftu Investment Forum",
    date: "October 2026",
    location: "Bishoftu City Hall",
    description:
      "International and local investors meet with city administration to explore investment opportunities.",
  },
  {
    id: "event-3",
    title: "Lake Hora Cultural Week",
    date: "November 2026",
    location: "Lake Hora and city center",
    description:
      "Cultural performances, crafts exhibition, and lakefront activities celebrating Bishoftu's heritage.",
  },
];

export const gallery: GalleryImage[] = [
  {
    id: "gallery-1",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    alt: "Aerial view of Bishoftu showing crater lakes and city layout",
    caption: "Bishoftu from above — the city of lakes",
  },
  {
    id: "gallery-2",
    src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
    alt: "Sunset over Lake Hora Arsedi",
    caption: "Lake Hora at sunset",
  },
  {
    id: "gallery-3",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    alt: "Lake Bishoftu waterfront with hotels and restaurants",
    caption: "Lake Bishoftu waterfront",
  },
  {
    id: "gallery-4",
    src: "https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=800&q=80",
    alt: "Migratory birds at Lake Cheleleka",
    caption: "Birdlife at Lake Cheleleka",
  },
  {
    id: "gallery-5",
    src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
    alt: "City development meeting",
    caption: "Urban development planning",
  },
  {
    id: "gallery-6",
    src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    alt: "Modern housing development",
    caption: "Condominium housing project",
  },
];

const homeDataEn = {
  hero,
  cityIntroduction,
  atAGlance,
  leadershipHighlight,
  developmentHighlights,
  discoverHighlights,
  latestUpdates,
  testimonials,
  partnersAndSponsors,
  videoGallery,
  tour360,
  upcomingEvents,
  gallery,
  closingCta,
  faqs: [
    {
      question: "Where is Bishoftu located?",
      answer: "Bishoftu is in the Oromia Region of Ethiopia. Visit the About Bishoftu page for more city information.",
    },
    {
      question: "What can I find on this website?",
      answer: "This website provides information about Bishoftu's identity, city administration, development, and places to discover.",
    },
    {
      question: "Which languages are available?",
      answer: "The website is available in English, Amharic, and Afaan Oromoo.",
    },
    {
      question: "Can I submit an application or make a payment here?",
      answer: "No. This is an informational website and does not provide online applications, payments, or other government transactions.",
    },
  ],
};

export default homeDataEn;