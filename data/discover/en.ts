import type {
  DestinationItem,
  GalleryImage,
  InvestmentOpportunity,
  Testimonial,
  PartnerOrSponsor,
  EventItem,
} from '@/types/content';

export const hero = {
  title: 'Discover Bishoftu',
  description:
    'Explore Bishoftu\'s tourism destinations, cultural heritage, natural attractions, and investment opportunities.',
  image: 'https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=1200&q=80',
  imageAlt: 'Bishoftu crater lakes and cityscape',
};

export const introduction = {
  title: 'A Destination Like No Other',
  description:
    'Bishoftu offers a rare combination of natural beauty, cultural richness, and economic opportunity. Just 47 km from Addis Ababa, the city\'s five volcanic crater lakes create a stunning landscape that attracts visitors year-round. Beyond tourism, Bishoftu is a growing hub for investment, with a strategic location, improving infrastructure, and a supportive business environment.',
  highlights: [
    'Five unique volcanic crater lakes',
    'Year-round mild climate',
    'Rich Oromo cultural heritage',
    'Proximity to Addis Ababa and Bole Airport',
    'Growing industrial and commercial base',
    'Vibrant weekend and conference destination',
  ],
};

export const tourismDestinations: DestinationItem[] = [
  {
    id: 'lake-hora',
    name: 'Lake Hora Arsedi',
    description:
      'The largest and most iconic crater lake in Bishoftu. Lake Hora is the centerpiece of the annual Irreechaa festival, attracting hundreds of thousands of celebrants. The lakefront features hotels, restaurants, boat rentals, and walking paths. It is also an Important Bird Area (IBA) with diverse resident and migratory bird species.',
    location: 'Central Bishoftu',
    image: 'https://images.unsplash.com/photo-1652547090917-4be617c71303?w=1200&q=80',
    imageAlt: 'Lake Hora Arsedi with lakeside facilities and birdlife',
    visitorInfo: 'Boat rides, lakeside dining, bird watching, Irreechaa festival site (annual, September/October)',
  },
  {
    id: 'lake-bishoftu',
    name: 'Lake Bishoftu',
    description:
      'A picturesque crater lake surrounded by a developed waterfront with hotels, resorts, restaurants, and recreational facilities. Popular for weekend getaways, conferences, and lakeside dining. The lake offers paddle boats, fishing, and scenic views of the surrounding hills.',
    location: 'Central Bishoftu',
    image: 'https://images.unsplash.com/photo-1587437718616-20486eb36313?w=1200&q=80',
    imageAlt: 'Lake Bishoftu waterfront with hotels and restaurants',
    visitorInfo: 'Resort accommodations, fine dining, conference facilities, paddle boats, weekend destination',
  },
  {
    id: 'lake-cheleleka',
    name: 'Lake Cheleleka',
    description:
      'A seasonal crater lake and internationally recognized Important Bird Area. During the wet season, it attracts vast numbers of migratory and resident waterbirds, including flamingos, pelicans, and storks. A paradise for birdwatchers and nature photographers. The lake largely dries up in the dry season, revealing unique geological features.',
    location: 'East of Bishoftu city center',
    image: 'https://images.unsplash.com/photo-1616430303460-4051677b4388?w=1200&q=80',
    imageAlt: 'Lake Cheleleka with flamingos and migratory birds',
    visitorInfo: 'Bird watching (best November–March), nature photography, seasonal access, guided tours recommended',
  },
  {
    id: 'lake-kilole',
    name: 'Lake Kilole',
    description:
      'A smaller, more secluded crater lake offering a tranquil environment away from the main tourist areas. Surrounded by acacia woodland, it provides opportunities for nature walks, bird watching, and peaceful reflection. Less developed facilities preserve its natural character.',
    location: 'South of Bishoftu',
    image: 'https://images.unsplash.com/photo-1616430303525-b70c1524c5cd?w=1200&q=80',
    imageAlt: 'Lake Kilole in natural woodland setting',
    visitorInfo: 'Nature walks, bird watching, quiet recreation, limited facilities',
  },
  {
    id: 'lake-green',
    name: 'Lake Green (Buda)',
    description:
      'Known locally as Lake Green or Buda, this crater lake is notable for its greenish water coloration due to algae and mineral content. The lake and its surroundings offer a distinct ecological setting. Access may be more limited compared to the central lakes.',
    location: 'Buda area, Bishoftu',
    image: 'https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=1200&q=80',
    imageAlt: 'Lake Green with distinctive coloration',
    visitorInfo: 'Ecological interest, photography, check local access conditions',
  },
  {
    id: 'babogaya',
    name: 'Babogaya Lake & Resort Area',
    description:
      'Located near Bishoftu, the Babogaya area features a lake and resort facilities operated by the Ethiopian Air Force. It offers accommodation, dining, meeting facilities, and recreational activities in a secure, well-maintained environment. Popular for retreats and conferences.',
    location: 'Near Bishoftu (Debre Zeyit area)',
    image: 'https://images.unsplash.com/photo-1652547090917-4be617c71303?w=1200&q=80',
    imageAlt: 'Babogaya lake and resort facilities',
    visitorInfo: 'Resort accommodation, conference facilities, recreation, prior booking may be required',
  },
];

export const cultureHeritage = {
  title: 'Culture & Heritage',
  description:
    'Bishoftu\'s cultural identity is rooted in Oromo traditions while embracing Ethiopia\'s diverse heritage. The city is a living cultural landscape where ancient practices meet contemporary urban life.',
  aspects: [
    {
      title: 'Irreechaa Festival',
      description:
        'The annual Oromo thanksgiving festival (Irreechaa) is celebrated at Lake Hora Arsedi, typically in September or October. It is one of Ethiopia\'s largest cultural gatherings, drawing participants from across the country and diaspora. The festival involves traditional prayers, blessings, music, dance, and cultural displays.',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80',
      imageAlt: 'Irreechaa celebration at Lake Hora',
    },
    {
      title: 'Traditional Music & Dance',
      description:
        'Oromo musical traditions including shagayoo, dhaanto, and geerarsa are performed at cultural events, weddings, and festivals. Traditional instruments (krar, masenqo, washint) accompany distinctive vocal styles. Cultural troupes preserve and perform these traditions.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&q=80',
      imageAlt: 'Traditional Oromo music and dance performance',
    },
    {
      title: 'Crafts & Artisanship',
      description:
        'Local artisans produce traditional crafts: woven textiles (sabbaa, qoloo), pottery, leatherwork, basketry, and jewelry. Markets and cultural centers showcase these products, providing income for artisans and cultural continuity.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&q=80',
      imageAlt: 'Traditional Oromo crafts and textiles',
    },
    {
      title: 'Historical Sites',
      description:
        'Bishoftu and its surroundings contain historical sites from various periods: traditional Oromo gadaa centers, Italian-era buildings, religious sites (churches, mosques), and memorial monuments. These sites reflect the layers of history that have shaped the city.',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80',
      imageAlt: 'Historical building in Bishoftu',
    },
    {
      title: 'Culinary Heritage',
      description:
        'The city\'s food culture blends lake fish specialties (tilapia, catfish prepared in various styles), traditional Oromo dishes (buddeena, ittoo, marqaa, anchote), and Ethiopian staples. Lakeside restaurants are famous for fresh fish served with local spices and injera.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&q=80',
      imageAlt: 'Traditional fish dish from Bishoftu lakes',
    },
  ],
};

export const investmentOpportunities: InvestmentOpportunity[] = [
  {
    sector: 'Tourism & Hospitality',
    description:
      'Bishoftu\'s crater lakes, climate, and proximity to Addis Ababa create strong demand for tourism infrastructure. Opportunities exist across the value chain.',
    details: [
      'Eco-lodges and boutique hotels on lakefront properties',
      'Conference and retreat facilities for corporate and government clients',
      'Water sports and recreation centers (kayaking, sailing, fishing)',
      'Cultural tourism facilities (museums, cultural centers, craft villages)',
      'Bird watching and nature tourism infrastructure',
      'Wellness and spa resorts leveraging the mild climate',
    ],
  },
  {
    sector: 'Agro-Processing & Light Manufacturing',
    description:
      'The surrounding agricultural hinterland produces cereals, pulses, vegetables, fruits, and livestock. Combined with industrial land availability and infrastructure improvements, the sector offers processing opportunities.',
    details: [
      'Flour milling and grain processing',
      'Fruit and vegetable processing (juices, preserves, dried products)',
      'Dairy and meat processing',
      'Animal feed production',
      'Construction materials (cement, ceramics, steel fabrication)',
      'Textile and garment manufacturing',
    ],
  },
  {
    sector: 'Commercial & Real Estate Development',
    description:
      'Rapid urbanization and population growth drive demand for commercial space, housing, and mixed-use developments.',
    details: [
      'Shopping centers and retail complexes',
      'Mixed-use developments (residential + commercial)',
      'Affordable housing projects (public-private partnerships)',
      'Student and workforce housing near educational institutions',
      'Industrial park and logistics facility development',
    ],
  },
  {
    sector: 'Education & Skills Development',
    description:
      'With multiple universities and TVET institutions in and around Bishoftu, there is demand for complementary education services.',
    details: [
      'Private higher education institutions (accredited programs)',
      'Specialized vocational training centers (ICT, hospitality, technical trades)',
      'Language schools (English, international languages)',
      'Research and development centers (agriculture, environment, aviation)',
    ],
  },
  {
    sector: 'Healthcare Services',
    description:
      'Growing population and regional referral function create demand for specialized health services.',
    details: [
      'Specialty clinics (cardiology, oncology, orthopedics, dialysis)',
      'Diagnostic imaging and laboratory centers',
      'Maternity and pediatric facilities',
      'Telemedicine and digital health platforms',
      'Pharmaceutical distribution and retail',
    ],
  },
];

export const businessEnvironment = {
  title: 'Business Environment',
  description:
    'Bishoftu offers a combination of strategic advantages for investors and businesses.',
  factors: [
    {
      title: 'Strategic Location',
      description:
        '47 km from Addis Ababa via expressway; 38 km from Bole International Airport; on the Addis Ababa–Djibouti economic corridor and railway line. Direct access to national and international markets.',
    },
    {
      title: 'Infrastructure',
      description:
        'Improving road network, reliable electricity (connected to national grid), expanding water and sanitation systems, growing digital connectivity (fiber optic), and proximity to the Modjo Dry Port.',
    },
    {
      title: 'Workforce',
      description:
        'Access to graduates from Adama Science and Technology University, Ethiopian Civil Aviation University, TVET colleges, and a growing pool of skilled and semi-skilled labor. Competitive labor costs.',
    },
    {
      title: 'Incentives & Support',
      description:
        'Ethiopia\'s investment incentives apply (tax holidays, duty-free capital goods import, loss carry-forward). City administration provides facilitation: land access, licensing support, utility connections, and aftercare services.',
    },
    {
      title: 'Quality of Life',
      description:
        'Mild climate, scenic environment, recreational amenities, international schools, healthcare facilities, and a growing expatriate community make Bishoftu attractive for talent retention.',
    },
  ],
};

export const gallery: GalleryImage[] = [
  {
    id: 'gallery-1',
    src: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&q=80',
    alt: 'Aerial view of Bishoftu showing crater lakes and city layout',
    caption: 'Bishoftu from above — the city of lakes',
  },
  {
    id: 'gallery-2',
    src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80',
    alt: 'Sunset over Lake Hora Arsedi',
    caption: 'Lake Hora at sunset',
  },
  {
    id: 'gallery-3',
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80',
    alt: 'Lake Bishoftu waterfront with hotels and restaurants',
    caption: 'Lake Bishoftu waterfront',
  },
  {
    id: 'gallery-4',
    src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80',
    alt: 'Irreechaa festival celebration at Lake Hora',
    caption: 'Annual Irreechaa thanksgiving festival',
  },
  {
    id: 'gallery-5',
    src: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&q=80',
    alt: 'Flamingos and migratory birds at Lake Cheleleka',
    caption: 'Birdlife at Lake Cheleleka',
  },
  {
    id: 'gallery-6',
    src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80',
    alt: 'Bishoftu city center streetscape',
    caption: 'Bishoftu city center',
  },
  {
    id: 'gallery-7',
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80',
    alt: 'Traditional market in Bishoftu',
    caption: 'Local market scene',
  },
  {
    id: 'gallery-8',
    src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80',
    alt: 'Urban development project in progress',
    caption: 'Infrastructure development',
  },
  {
    id: 'gallery-9',
    src: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&q=80',
    alt: 'Traditional Oromo cultural performance',
    caption: 'Cultural heritage celebration',
  },
];

const discoverDataEn = {
  hero,
  introduction,
  tourismDestinations,
  cultureHeritage,
  investmentOpportunities,
  businessEnvironment,
  gallery,
  testimonials: [
    {
      id: "disc-test-1",
      quote:
        "The crater lakes are breathtaking. Irreechaa at Lake Hora is a cultural highlight.",
      author: "Hanna Wolde",
      role: "Tourist",
      company: "Visit Ethiopia Travel",
      location: "Addis Ababa",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      imageAlt: "Tourist portrait",
    },
    {
      id: "disc-test-2",
      quote:
        "Bishoftu's investment opportunities are real. The city is growing fast with strong strategic positioning.",
      author: "Sarah Johnson",
      role: "International Investor",
      company: "East Africa Investments Ltd.",
      location: "Nairobi, Kenya",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      imageAlt: "Investor portrait",
    },
  ] as Testimonial[],
  partnersAndSponsors: [
    {
      id: "disc-partner-1",
      name: "Oromia Tourism Bureau",
      type: "partner",
      website: "https://tourism.oregia.gov.et",
      description: "Tourism promotion",
    },
    {
      id: "disc-partner-2",
      name: "East Africa Investment Forum",
      type: "partner",
      website: "https://eastafricainvestmentforum.com",
      description: "Investment facilitation",
    },
    {
      id: "disc-sponsor-1",
      name: "Ethio Telecom",
      type: "sponsor",
      description: "Digital tourism infrastructure",
    },
  ] as PartnerOrSponsor[],
  upcomingEvents: [
    {
      id: "disc-event-1",
      title: "Irreechaa Festival",
      date: "September 2026",
      location: "Lake Hora Arsedi",
      description:
        "Annual Oromo thanksgiving festival.",
      image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
      imageAlt: "Irreechaa festival",
    },
    {
      id: "disc-event-2",
      title: "Bishoftu Investment Forum",
      date: "October 2026",
      location: "Bishoftu City Hall",
      description: "Investors and business community meet.",
    },
  ] as EventItem[],
  hospitalityDirectory: [
    {
      id: "hosp-1",
      name: "Lakefront Resorts & Spa District",
      category: "Resorts",
      location: "Lake Kuriftu & Lake Bishoftu Shores",
      description:
        "Full-service lakefront resorts offering accommodation, wellness spas, boat rides, and scenic dining.",
      highlights: ["Lakefront suites", "Wellness & spa", "Boat & recreation access"],
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
      imageAlt: "Lakefront resort terrace",
    },
    {
      id: "hosp-2",
      name: "Central Business & Transit Hotels",
      category: "Hotels",
      location: "Central Bishoftu & Expressway Corridor",
      description:
        "Comfortable business and family hotels providing convenient access to city administration offices and transit hubs.",
      highlights: ["24/7 reception", "High-speed Wi-Fi", "Expressway access"],
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      imageAlt: "Modern hotel exterior",
    },
    {
      id: "hosp-3",
      name: "Bishoftu Convention & Event Halls",
      category: "Conference Halls",
      location: "City Center & Lake Hora Corridor",
      description:
        "Multi-purpose conference centers, civic halls, and banquet venues hosting national summits and community events.",
      highlights: ["Large seating capacity", "Audio-visual facilities", "Parking & catering"],
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
      imageAlt: "Conference and convention hall",
    },
    {
      id: "hosp-4",
      name: "Lakeside Parks & Rest Areas",
      category: "Rest & Recreation",
      location: "Lake Hora Arsedi & Babogaya",
      description:
        "Public lakeside promenades, shaded gardens, and family rest areas open for weekend recreation and cultural walks.",
      highlights: ["Public lakeside access", "Shaded rest areas", "Bird watching"],
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      imageAlt: "Lakeside park and scenic view",
    },
  ],
  stats: [
    {
      label: 'Crater Lakes',
      value: '5',
      source: 'Geological Survey of Ethiopia',
    },
    {
      label: 'Tourist Attractions',
      value: '12+',
      source: 'Culture & Tourism Bureau',
    },
    {
      label: 'Annual Visitors',
      value: '180,000+',
      source: 'Tourism Statistics',
    },
    {
      label: 'Investment Sectors',
      value: '6',
      source: 'Trade & Industry Bureau',
    },
  ],
};

export default discoverDataEn;