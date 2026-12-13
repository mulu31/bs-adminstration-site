// Prototype copy and stock assets; replace with verified official investment data before production.
import type { InvestData } from "@/lib/invest-data";

export const hero: InvestData["hero"] = {
  title: "Bishooftuutti Invastimantii Godhaa",
  description:
    "Daandii guddinaa tarsiimawaa Finfinnee irraa km 50 gadiitti argamu — geejjiba ammayyaa, qophii magaalaa ammayyaa, nageenya 24/7 fi tuurizimii haroowwan boollaa kan walitti qabate.",
  image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
  imageAlt: "Guddina daldalaa fi magaalaa ammayyaa Bishooftuu",
};

export const advantages: InvestData["advantages"] = {
  title: "Maaliif Bishooftuutti Invastimantii Godhuu Qabdu?",
  description:
    "Dhiyeenya magaalaa guddoo biyyattii, bu’uuraalee misoomaa babal’achaa jiranii fi bu’uura tuurizimii fi industirii cimaa.",
  items: [
    {
      id: "adv-location",
      title: "Dhiyeenya Magaalaa Guddoo",
      metric: "47 km",
      description:
        "Daandii Saffisaa Finfinnee–Adaamaa irratti Finfinnee irraa km 100 gadiitti argamti.",
    },
    {
      id: "adv-smart",
      title: "Magaalaa Ammayyaa & Qophii 5G",
      metric: "5G Ready",
      description:
        "Tajaajilli faayibarii fi 5G babal’achaa jiru daldala ammayyaa, hoteelotaa fi industirii deeggara.",
    },
    {
      id: "adv-safety",
      title: "Magaalaa Nageenya Qabdu 24/7",
      metric: "24/7",
      description:
        "Keessummummaa gaarii, nageenya qindaa’aa fi sochii daldalaa fi tuurizimii sa’aatii 24 tiin beekamti.",
    },
    {
      id: "adv-lakes",
      title: "Fedhii Tuurizimii Waggaa Guutuu",
      metric: "Haroowwan 5+",
      description:
        "Haroowwan boollaa fi ayyaanni Irreechaa fedhii rizoortiiwwanii fi galmawwan walgahii guddaa uumu.",
    },
  ],
};

export const connectivity: InvestData["connectivity"] = {
  title: "Walqunnamtii Geejjibaa Hedduu",
  description:
    "Daandii saffisaa, daandii baaburaa fi bu’uuraalee geejjiba qilleensaatiin kan walqunnamte.",
  nodes: [
    {
      id: "conn-expressway",
      name: "Daandii Saffisaa Finfinnee–Adaamaa",
      type: "Daandii Saffisaa",
      description:
        "Daandii guddaa Bishooftuu Finfinnee fi sarara daldalaa bahaa waliin walqunnamsiisu.",
    },
    {
      id: "conn-railway",
      name: "Buufata Baaburaa Bishooftuu",
      type: "Baabura",
      description:
        "Tajaajila imaltootaa fi fe’umsaa sarara baaburaa Itoophiyaa–Jibuutii irratti argamu.",
    },
    {
      id: "conn-airport",
      name: "Kooridarii Buufata Xiyyaaraa Idil-Addunyaa",
      type: "Aviiyeeshinii",
      description:
        "Misooma aviiyeeshinii guddaa kooridarii Bishooftuutti karoorfamee fi dhiyeenya Buufata Xiyyaaraa Boolee.",
    },
    {
      id: "conn-bus",
      name: "Buufataalee Otoobisii Magaalaa fi Naannoo",
      type: "Geejjiba Uummataa",
      description:
        "Buufataalee geejjibaa jiraattota, daawwattootaa fi daldala tajaajilan.",
    },
  ],
};

export const sectors: InvestData["sectors"] = [
  {
    sector: "Hoteelota, Rizoortiiwwanii fi Galmawwan Walgahii",
    description:
      "Rizoortiiwwan qarqara haroo, hoteelota idil-addunyaa fi galmawwan walgahii gurguddoo.",
    details: [
      "Misooma ikoo-rizoortii fi ispaa qarqara haroo",
      "Galmawwan walgahii fi agarsiisaa idil-addunyaa",
      "Hoteelota ammayyaa fi manneen nyaataa aadaa",
    ],
  },
  {
    sector: "Qopheessuu Qonnaa (Agro-Processing)",
    description:
      "Qabeenya qonnaa naannichaa daandii baaburaa fi daandii saffisaa waliin walitti hidhuu.",
    details: [
      "Qopheessuu aannanii, lukkuu fi bu’aalee horii",
      "Kuusaa qorraa fi paakeejingii kuduraa fi muduraa",
      "Daakuu midhaanii fi oomisha dhugaatii",
    ],
  },
  {
    sector: "Maaniifaakcharingii Salphaa fi Loojistiksii",
    description:
      "Industiriiwwan qulqulluu fi wiirtuuwwan kuusaa meeshaa buufata baaburaa fi daandii saffisaatti fayyadaman.",
    details: [
      "Meeshaalee ijaarsaa fi oomishaalee misooma magaalaa",
      "Uffata, gogaa fi meeshaalee fayyadamaa",
      "Wiirtuuwwan kuusaa fi raabsaa naannoo",
    ],
  },
  {
    sector: "Riil Isteetii fi Tajaajila Magaalaa Ammayyaa",
    description:
      "Naannoowwan jireenyaa ammayyaa, giddugaleessota daldalaa, hospitaalotaa fi dhaabbilee barnootaa.",
    details: [
      "Gamoowwan walmakaa daldalaa fi jireenyaa",
      "Hospitaalota dhuunfaa fi kaampasii barnootaa",
      "Bu’uuraalee dijitaalaa fi anniisaa magariisaa",
    ],
  },
];

export const facilitation: InvestData["facilitation"] = {
  title: "Qajeelfama Tajaajila Invastimantii Bakka Tokkoo",
  description:
    "Qajeelfama odeeffannoo Biiroo Invastimantii Bulchiinsa Magaalaa Bishooftuu waliin hojjechuuf gargaaru.",
  steps: [
    {
      title: "1. Marii Damee fi Iddoo",
      description:
        "Biiroo Daldalaa, Industirii fi Invastimantii waliin dameewwan dursa argatanii fi lafa qophaa’e irratti mari’adhaa.",
    },
    {
      title: "2. Qorannoo Pirojektii fi Hayyama",
      description:
        "Sanadoota pirojektii dhiyeessuun tajaajila bakka tokkoo keessatti hayyama invastimantii argadhaa.",
    },
    {
      title: "3. Qindoomina Bu’uuraalee Misoomaa",
      description:
        "Daandii, humna ibsaa, bishaanii fi tajaajila telekoomii waajjiraalee dhimmi ilaalu waliin qindeessaa.",
    },
  ],
  officeContact: {
    office: "Biiroo Daldalaa, Industirii fi Invastimantii (Yeroo)",
    location: "Gamoo Bulchiinsa Magaalaa Bishooftuu, Bishooftuu",
    hours: "Wiixata – Jimaata, 2:30 – 11:30",
    email: "info@bishoftu.gov.et",
  },
};

export const stats: InvestData["stats"] = [
  { label: "Fageenya Finfinnee irraa", value: "47", unit: "km", source: "Daandii Saffisaa" },
  { label: "Filannoo Geejjibaa", value: "4", source: "Daandii, Baabura, Otoobisii, Qilleensa" },
  { label: "Qophii 5G", value: "5G", source: "Wiirtuu Magaalaa (Mirkaneeffamuu qaba)" },
  { label: "Sochii Magaalaa", value: "24/7", source: "Daldalaa fi Tuurizimii" },
];

export const partners: InvestData["partners"] = [
  {
    id: "inv-p1",
    name: "Komishinii Invastimantii Oromiyaa",
    type: "partner",
    description: "Deeggarsa invastimantii fi qindoomina imaammataa naannoo.",
  },
  {
    id: "inv-p2",
    name: "Komishinii Invastimantii Itoophiyaa",
    type: "partner",
    description: "Hayyama invastimantii biyyaalessaa fi deeggarsa invastarootaa.",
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
