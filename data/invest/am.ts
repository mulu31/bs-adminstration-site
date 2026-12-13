// Prototype copy and stock assets; replace with verified official investment data before production.
import type { InvestData } from "@/lib/invest-data";

export const hero: InvestData["hero"] = {
  title: "በቢሾፍቱ ኢንቨስት ያድርጉ",
  description:
    "ከአዲስ አበባ በ50 ኪ.ሜ ርቀት ውስጥ የሚገኝ ስትራቴጂካዊ የዕድገት ኮሪደር — ዘመናዊ ትራንስፖርት፣ የስማርት ከተማ ዝግጁነት፣ አስተማማኝ ደህንነትና የሐይቆች ቱሪዝምን ያጣመረ።",
  image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
  imageAlt: "በቢሾፍቱ ዘመናዊ የንግድና የከተማ ዕድገት",
};

export const advantages: InvestData["advantages"] = {
  title: "በቢሾፍቱ ለምን ኢንቨስት ያደርጋሉ?",
  description:
    "ለዋና ከተማዋ ያላት ቅርበት፣ እያደገ ያለው መሠረተ ልማትና ጠንካራ የቱሪዝምና የኢንዱስትሪ መሠረት።",
  items: [
    {
      id: "adv-location",
      title: "ለዋና ከተማዋ ያላት ቅርበት",
      metric: "47 ኪ.ሜ",
      description:
        "በአዲስ አበባ–አዳማ ፈጣን መንገድ ላይ ከአዲስ አበባ ከ100 ኪ.ሜ ባነሰ ርቀት ላይ ትገኛለች።",
    },
    {
      id: "adv-smart",
      title: "ስማርት ከተማና የ5G ዝግጁነት",
      metric: "5G",
      description:
        "ለዘመናዊ ንግድ፣ ሆቴሎችና ኢንዱስትሪዎች ምቹ የሆነ የፋይበርና የ5G ኔትወርክ መስፋፋት።",
    },
    {
      id: "adv-safety",
      title: "24/7 አስተማማኝና ደህንነቱ የተጠበቀ ከተማ",
      metric: "24/7",
      description:
        "በእንግዳ ተቀባይነቷ፣ በተቀናጀ የከተማ ደህንነትና ቀጣይነት ባለው የንግድ እንቅስቃሴ ትታወቃለች።",
    },
    {
      id: "adv-lakes",
      title: "ዓመቱን ሙሉ የቱሪዝም ፍላጎት",
      metric: "5+ ሐይቆች",
      description:
        "የእሳተ ገሞራ ሐይቆችና ዓመታዊው የኢሬቻ በዓል ለሪዞርቶችና የስብሰባ አዳራሾች ከፍተኛ ፍላጎት ይፈጥራሉ።",
    },
  ],
};

export const connectivity: InvestData["connectivity"] = {
  title: "ሁለገብ የትራንስፖርት ትስስር",
  description: "በፈጣን መንገድ፣ በባቡር መስመርና በአየር ትራንስፖርት ኮሪደር የተሳሰረች።",
  nodes: [
    {
      id: "conn-expressway",
      name: "አዲስ አበባ–አዳማ ፈጣን መንገድ",
      type: "ፈጣን መንገድ",
      description: "ቢሾፍቱን ከአዲስ አበባና ከምሥራቅ የሎጂስቲክስ መስመሮች ጋር የሚያገናኝ ዘመናዊ መንገድ።",
    },
    {
      id: "conn-railway",
      name: "የቢሾፍቱ ባቡር ጣቢያ",
      type: "ባቡር",
      description: "በኢትዮ-ጅቡቲ የባቡር መስመር ላይ የመንገደኞችና የዕቃ ማጓጓዣ አገልግሎት።",
    },
    {
      id: "conn-airport",
      name: "ዓለም አቀፍ የአውሮፕላን ማረፊያ ኮሪደር",
      type: "አቪዬሽን",
      description: "በቢሾፍቱ ኮሪደር የታቀደው ታላቅ የአቪዬሽን ልማትና ለቦሌ ዓለም አቀፍ አውሮፕላን ማረፊያ ያለው ቅርበት።",
    },
    {
      id: "conn-bus",
      name: "የከተማና የክልል አውቶቡስ ተርሚናሎች",
      type: "ትራንዚት",
      description: "ነዋሪዎችን፣ ጎብኚዎችንና ንግድን የሚያገለግሉ የትራንስፖርት ማዕከላት።",
    },
  ],
};

export const sectors: InvestData["sectors"] = [
  {
    sector: "ሆቴሎች፣ ሪዞርቶችና የስብሰባ አዳራሾች",
    description: "በሐይቆች ዳርቻ የሚገነቡ ሪዞርቶች፣ ዓለም አቀፍ ሆቴሎችና የስብሰባ ማዕከላት።",
    details: [
      "በሐይቅ ዳርቻ የሚገነቡ የኢኮ-ሪዞርትና ስፓ ፕሮጀክቶች",
      "ዓለም አቀፍ የስብሰባና የኤግዚቢሽን አዳራሾች",
      "ዘመናዊ ሆቴሎችና የባህል ምግብ ቤቶች",
    ],
  },
  {
    sector: "አግሮ-ፕሮሰሲንግና የምግብ ማቀነባበሪያ",
    description: "የአካባቢውን የግብርና ምርት ከባቡርና ፈጣን መንገድ ጋር የሚያስተሳስር ዘርፍ።",
    details: [
      "የወተት፣ የዶሮ እርባታና የእንስሳት ተዋጽኦ ማቀነባበሪያ",
      "የአትክልትና ፍራፍሬ ቀዝቃዛ ማከማቻና ማሸጊያ",
      "የእህል ወፍጮና የመጠጥ ማምረቻ",
    ],
  },
  {
    sector: "ቀላል ማኑፋክቸሪንግና ሎጂስቲክስ",
    description: "ከባቡርና ከፈጣን መንገድ ትስስር ተጠቃሚ የሆኑ ንጹሕ ኢንዱስትሪዎችና ማከማቻዎች።",
    details: [
      "የግንባታ ግብዓቶችና የከተማ ልማት ምርቶች",
      "ጨርቃጨርቅ፣ ቆዳና የፍጆታ ዕቃዎች",
      "የዕቃ ማከማቻና የክልል ስርጭት ማዕከላት",
    ],
  },
  {
    sector: "ሪል እስቴት፣ ቅይጥ ልማትና ዘመናዊ አገልግሎቶች",
    description: "ዘመናዊ የመኖሪያ ሰፈሮች፣ የንግድ ማዕከላት፣ ሆስፒታሎችና የትምህርት ተቋማት።",
    details: [
      "ቅይጥ የንግድና የመኖሪያ ሕንፃዎች",
      "የግል ሆስፒታሎችና የትምህርት ካምፓሶች",
      "ዲጂታል መሠረተ ልማትና አረንጓዴ ኃይል",
    ],
  },
];

export const facilitation: InvestData["facilitation"] = {
  title: "የአንድ መስኮት የኢንቨስትመንት አገልግሎት መመሪያ",
  description: "ከቢሾፍቱ ከተማ አስተዳደር የኢንቨስትመንት ቢሮ ጋር ለመሥራት የሚረዳ መረጃዊ መመሪያ።",
  steps: [
    {
      title: "1. የዘርፍና የቦታ ምክክር",
      description: "ከንግድ፣ ኢንዱስትሪና ኢንቨስትመንት ቢሮ ጋር ቅድሚያ ስለሚሰጣቸው ዘርፎችና የቦታ አቅርቦት ይወያዩ።",
    },
    {
      title: "2. የፕሮጀክት ጥናትና ፈቃድ",
      description: "የፕሮጀክት ሰነዶችን በማቅረብ በአንድ መስኮት አገልግሎት አስፈላጊውን ፈቃድ ያግኙ።",
    },
    {
      title: "3. የመሠረተ ልማት ቅንጅት",
      description: "የመንገድ፣ የመብራት፣ የውሃና የቴሌኮም አገልግሎቶችን ከሚመለከታቸው ተቋማት ጋር ያቀናጁ።",
    },
  ],
  officeContact: {
    office: "የንግድ፣ ኢንዱስትሪና ኢንቨስትመንት ቢሮ (ጊዜያዊ)",
    location: "የቢሾፍቱ ከተማ አስተዳደር ሕንፃ፣ ቢሾፍቱ",
    hours: "ሰኞ – ዓርብ፣ 2:30 – 11:30",
    email: "info@bishoftu.gov.et",
  },
};

export const stats: InvestData["stats"] = [
  { label: "ከዋና ከተማዋ ያለው ርቀት", value: "47", unit: "ኪ.ሜ", source: "ፈጣን መንገድ" },
  { label: "የትራንስፖርት አማራጮች", value: "4", source: "መንገድ፣ ባቡር፣ አውቶቡስ፣ አየር" },
  { label: "የ5G ዝግጁነት", value: "5G", source: "ዋና የከተማ ክፍሎች (ይረጋገጥ)" },
  { label: "የከተማ እንቅስቃሴ", value: "24/7", source: "የንግድና የቱሪዝም እንቅስቃሴ" },
];

export const partners: InvestData["partners"] = [
  {
    id: "inv-p1",
    name: "የኦሮሚያ ኢንቨስትመንት ኮሚሽን",
    type: "partner",
    description: "የክልል የኢንቨስትመንት ማበረታቻና የፖሊሲ ቅንጅት።",
  },
  {
    id: "inv-p2",
    name: "የኢትዮጵያ ኢንቨስትመንት ኮሚሽን",
    type: "partner",
    description: "ብሔራዊ የኢንቨስትመንት ፈቃድና የባለሀብቶች ድጋፍ።",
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
