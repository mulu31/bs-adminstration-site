
import type {
  Testimonial,
  PartnerOrSponsor,
  GalleryImage,
  EventItem,
} from "@/types/content";

export const hero = {
  title: 'About Bishoftu',
  description:
    'Discover the identity, history, crater lakes, Irreechaa heritage, and strategic connectivity of Bishoftu.',
  image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80',
  imageAlt: 'Bishoftu crater lakes and green Rift Valley landscape',
};

export const overview = {
  title: 'City Overview',
  description:
    'Bishoftu (formerly known as Debre Zeyit) is a city in the East Shewa Zone of the Oromia Region, Ethiopia. Located approximately 47 kilometers southeast of Addis Ababa at an elevation of about 1,920 meters above sea level, the city is renowned for its unique cluster of volcanic crater lakes, moderate climate, and strategic location along the Addis Ababa–Adama highway.',
  highlights: [
    'Administrative center of East Shewa Zone',
    'Major urban center in Oromia Region',
    'Gateway to the Great Rift Valley lakes',
    'Growing industrial and commercial hub',
    'Popular weekend destination from Addis Ababa',
  ],
  image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80',
  imageAlt: 'Aerial view of Bishoftu showing lakes and urban layout',
};

export const history = {
  title: 'History',
  sections: [
    {
      title: 'Origins and Early Development',
      content:
        'Bishoftu\'s history is closely tied to its natural crater lakes, which have attracted settlement for centuries. The area was traditionally inhabited by the Oromo people, with the lakes serving as important cultural and spiritual sites. The name "Bishoftu" in Afaan Oromoo relates to the area\'s geographical characteristics.',
    },
    {
      title: 'Modern Development',
      content:
        'The town grew significantly during the Italian occupation (1936–1941) when it served as a military and administrative center. The construction of the Addis Ababa–Djibouti railway and later the highway further boosted its development. In 1955, it was officially recognized as a municipality.',
    },
    {
      title: 'Recent Growth',
      content:
        'Since the 1990s, Bishoftu has experienced rapid urbanization and economic growth. The establishment of industries, educational institutions (including the Ethiopian Air Force Academy and Adama Science and Technology University campuses), and tourism infrastructure has transformed it into a major regional center.',
    },
  ],
  image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&q=80',
  imageAlt: 'Historical photograph of Bishoftu',
};

export const geography = {
  title: 'Geography & Environment',
  description:
    'Bishoftu is situated in a unique geological setting characterized by a cluster of volcanic crater lakes (maars) formed by phreatomagmatic eruptions. The city enjoys a subtropical highland climate with mild temperatures year-round.',
  features: [
    {
      title: 'Crater Lakes',
      description:
        'The city is famous for its five main crater lakes: Lake Hora Arsedi, Lake Bishoftu, Lake Cheleleka, Lake Kilole, and Lake Green (Buda). These lakes are central to the city\'s identity, tourism, and ecology.',
    },
    {
      title: 'Climate',
      description:
        'Subtropical highland climate (Cwb) with average temperatures ranging from 12°C to 25°C. Two rainy seasons: main (June–September) and short (February–April).',
    },
    {
      title: 'Natural Landscape',
      description:
        'Rolling hills, volcanic formations, acacia woodlands, and wetland ecosystems around the lakes support diverse birdlife and flora.',
    },
  ],
  lakes: [
    { name: 'Lake Hora Arsedi', area: '8 km²', type: 'Crater lake · Irreechaa site' },
    { name: 'Lake Bishoftu', area: '4.5 km²', type: 'Crater lake · Hospitality hub' },
    { name: 'Lake Babogaya', area: '3.8 km²', type: 'Crater lake · Eco-tourism' },
    { name: 'Lake Cheleleka', area: '1.2 km²', type: 'Seasonal lake · Bird wetland' },
    { name: 'Lake Kilole', area: '2.3 km²', type: 'Secluded crater lake' },
  ],
  image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&q=80',
  imageAlt: 'Crater lakes and wetlands of Bishoftu',
};

export const peopleCulture = {
  title: 'People & Culture',
  description:
    'Bishoftu is a melting pot of cultures, predominantly Oromo with diverse Ethiopian communities. The city\'s cultural fabric reflects both traditional Oromo heritage and modern urban influences.',
  aspects: [
    {
      title: 'Language',
      content:
        'Afaan Oromoo is the primary language, with Amharic widely spoken. English is used in business, education, and tourism.',
    },
    {
      title: 'Traditions',
      content:
        'Irreechaa (Oromo thanksgiving festival) is celebrated annually at Lake Hora, attracting hundreds of thousands. Traditional music, dance (shagayoo, dhaanto), and attire remain vibrant.',
    },
    {
      title: 'Cuisine',
      content:
        'Local specialties include fish dishes from the lakes (especially tilapia), traditional Oromo foods (buddeena, ittoo, marqaa), and Ethiopian staples (injera with various wats).',
    },
    {
      title: 'Religion',
      content:
        'Diverse religious communities coexist: Ethiopian Orthodox Christianity, Islam, Protestant Christianity, and traditional Waaqeffannaa beliefs.',
    },
  ],
  image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80',
  imageAlt: 'Cultural celebration in Bishoftu',
};

export const cityIdentity = {
  title: 'City Identity',
  description:
    'Bishoftu\'s identity is shaped by its natural endowments — the crater lakes — and its role as a convergence point for nature, culture, and development.',
  pillars: [
    'City of Lakes — Five volcanic crater lakes define the landscape',
    'Cultural Crossroads — Traditional Oromo heritage meets modern Ethiopia',
    'Development Hub — Growing industrial, educational, and tourism center',
    'Green City — Commitment to environmental sustainability around the lakes',
  ],
  image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80',
  imageAlt: 'Bishoftu city identity montage',
};

export const location = {
  title: 'Strategic Location & Connectivity',
  description:
    'Bishoftu is located in East Shewa Zone, Oromia Region, 47 km southeast of Addis Ababa — connected by the Addis Ababa–Adama Expressway, the Ethio-Djibouti Railway station, and proximity to Bole International Airport.',
  coordinates: {
    latitude: '8°45′N',
    longitude: '38°59′E',
  },
  distances: [
    { from: 'Addis Ababa (via Expressway)', distance: '47 km', time: '~40 min by car' },
    { from: 'Bole International Airport', distance: '38 km', time: '~35 min by car' },
    { from: 'Bishoftu Railway Station', distance: 'In-City', time: 'Ethio-Djibouti Rail' },
    { from: 'Adama (Nazret)', distance: '53 km', time: '~45 min by car' },
  ],
  mapEmbedUrl: 'https://maps.google.com/maps?q=8.75N,38.98E&output=embed',
  staticMapImage: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1200&q=80',
  staticMapAlt: 'Expressway and railway connectivity in Bishoftu',
};

const aboutDataEn = {
  hero,
  overview,
  history,
  geography,
  peopleCulture,
  cityIdentity,
  location,
  testimonials: [
    {
      id: "about-test-1",
      quote:
        "Bishoftu's crater lakes are a true treasure. The city balances natural beauty with modern development perfectly.",
      author: "Multi-national Visitor",
      role: "Tourist",
      location: "Berlin, Germany",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      imageAlt: "Visitor portrait",
    },
    {
      id: "about-test-2",
      quote:
        "The history sections are well-documented and the geography info is accurate. Very educational for visitors.",
      author: "Dr. Sarah Kim",
      role: "Geographer",
      location: "Seoul, South Korea",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
      imageAlt: "Geographer portrait",
    },
  ] as Testimonial[],
  partnersAndSponsors: [
    {
      id: "about-partner-1",
      name: "Oromia Tourism Bureau",
      type: "partner",
      website: "https://tourism.oregia.gov.et",
      description: "Regional tourism promotion",
    },
    {
      id: "about-partner-2",
      name: "Ethio Tourism Association",
      type: "partner",
      description: "National tourism coordination",
    },
    {
      id: "about-sponsor-1",
      name: "Commercial Bank of Ethiopia",
      type: "sponsor",
      description: "Economic development sponsorship",
    },
  ] as PartnerOrSponsor[],
  gallery: [
    {
      id: "about-gallery-1",
      src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      alt: "Bishoftu cityscape with lakes",
      caption: "Bishoftu cityscape",
    },
    {
      id: "about-gallery-2",
      src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      alt: "Lake Hora landscape",
      caption: "Lake Hora",
    },
    {
      id: "about-gallery-3",
      src: "https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=800&q=80",
      alt: "Birdlife at Cheleleka",
      caption: "Birdlife at Lake Cheleleka",
    },
  ] as GalleryImage[],
  upcomingEvents: [
    {
      id: "about-event-1",
      title: "Irreechaa Festival",
      date: "September 2026",
      location: "Lake Hora Arsedi",
      description:
        "Annual Oromo thanksgiving festival with traditional celebrations.",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      imageAlt: "Irreechaa festival",
    },
  ] as EventItem[],
  stats: [
    {
      label: 'Lakes',
      value: '5',
      source: 'Geological Survey of Ethiopia',
    },
    {
      label: 'Distance from Addis Ababa',
      value: '47',
      unit: 'km',
      source: 'Oromia Transport Bureau',
    },
    {
      label: 'Elevation',
      value: '1,920',
      unit: 'm',
      source: 'Ethiopian Mapping Agency',
    },
    {
      label: 'Population',
      value: '180,000+',
      source: 'Oromia Regional Bureau of Finance and Economics',
    },
  ],
};

export default aboutDataEn;