import type { AboutData } from "@/lib/about-data";

const aboutData: AboutData = {
  hero: {
    title: "Waa'ee Bishooftuu",
    description:
      "Eenyummaa, seenaa, juugraafii fi aadaa Bishooftuu beekaa — magaalaa haroowwanii, aadaa fi carraa.",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=80",
    imageAlt: "Ija magaalaa Bishooftuu haroowwan boollaa waliin",
  },
  overview: {
    title: "Ilaalcha Magaalaa",
    description:
      "Bishooftuu (duraan Debre Zeyit jedhamtu) magaalaa naannoo Shawaa Bahaa, Oromiyaa keessatti argamtu dha. Addis Ababaa irraa gara kibba-bahaatti qixxaatti kiiloo meetira 47 fagoo, ol ka'iinsa meetira 1,920 bahaa irraa jirti. Magaalaan kun haroowwan boollaa adda ta'aniin, qilleensa giddu-galeessaa fi bakka istiraateejii karaa guddaa Addis Ababaa–Adaama irratti argamuun beekamti.",
    highlights: [
      "Magaalaa guddoo Naannoo Shawaa Bahaa",
      "Giddu-galeessa magaalaa guddaa Gobolka Oromiyaa",
      "Balbala haroowwan Sulula Guddaa",
      "Magaalaa industirii fi daldalaa guddachaa jirtu",
      "Bakka boqonnaa torban dhumaatti Addis Ababaa irraa jaallatamu",
    ],
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80",
    imageAlt: "Ija magaalaa Bishooftuu haroowwan fi caasaa magaalaa waliin",
  },
  history: {
    title: "Seenaa",
    sections: [
      {
        title: "Madda fi Guddina Duraa",
        content:
          "Seenaan Bishooftuu haroowwan boollaa ishee waliin cimsee hidhata qaba; haroowwan kunniin jaarraawwan hedduuf bakka jireenyaa harkisanii jiran. Naannoon kun dursee ummata Oromootiin baay'ee jiraata ture; haroowwanis bakka aadaa fi hafuuraaf ulfaataa tajaajilan turan. Maqaan 'Bishooftuu' Afaan Oromootiin amala juugraafii naannoo sanaa irratti hundaa'a.",
      },
      {
        title: "Guddina Ammayyaa",
        content:
          "Magaalaan kun yeroo qabannaa Xaaliyaanii (1936–1941) bakka waraanaa fi bulchiinsaatti tajaajiltuun guddina guddaa argatte. Ijaarsi sibiilaa Addis Ababaa–Jibuutii fi booda karaa guddaan guddina ishee cimsuu itti fufe. Bara 1955 muudama magaalaa ta'uun beekamte.",
      },
      {
        title: "Guddina Dhiyoo",
        content:
          "Bara 1990 irraa eegalee Bishooftuu guddina magaalaa fi dinagdee saffisaa argatte. Ijaarsi industiriiwwanii, dhaabbilee barnootaa (Akkaadaamii Humna Qilleensa Itoophiyaa fi kaampaasiiwwan Yuunivarsiitii Saayinsii fi Teknoolojii Adaamaa dabalatee) fi bu'uura turiizimii ishee gara giddu-galeessa guddaa naannootti jijjiire.",
      },
    ],
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&q=80",
    imageAlt: "Suuraa seenaa Bishooftuu",
  },
  geography: {
    title: "Juugraafii fi Naannoo",
    description:
      "Bishooftuu bakka juugraafii adda ta'e, kan haroowwan boollaa (maar) walitti qabamuun uumame keessatti argamti. Magaalaan kun qilleensa gaara-giddu-galeessa kan ho'aa giddu-galeessa waggaa guutuu qaba.",
    features: [
      {
        title: "Haroowwan Boollaa",
        description: "Magaalaan kun haroowwan shan guddan isheetiin beekamti: Hora Arsedi, Hora Bishooftuu, Hora Ceelleellaa, Hora Kilolee fi Hora Magariisa (Buda). Haroowwan kunniin eenyummaa magaalaa, turiizimii fi ikoolojii irratti giddu-galeessa qabu.",
      },
      {
        title: "Qilleensa",
        description: "Qilleensa gaara-giddu-galeessaa (Cwb) kan ho'iin giddu-galeessaan 12°C hanga 25°C jiru. Yeroo roobaa lama: guddaa (Waxabajjii–Onkololeessa) fi gabaabaa (Guraandhala–Caamsa).",
      },
      {
        title: "Mul'ata Uumamaa",
        description: "Gaarreenii fi tuullanii, caasaa boollaa, bosona akaasiyaa fi naannoo haroowwanii lafa jiidha qabuun badhaasa simbirroo fi biqiltuu adda addaa deeggara.",
      },
    ],
    lakes: [
      { name: "Hora Arsedi", area: "8 km²", type: "Haro boollaa" },
      { name: "Hora Bishooftuu", area: "4.5 km²", type: "Haro boollaa" },
      { name: "Hora Ceelleellaa", area: "1.2 km²", type: "Haro boollaa yeroo" },
      { name: "Hora Kilolee", area: "2.3 km²", type: "Haro boollaa" },
      { name: "Hora Magariisa (Buda)", area: "3.8 km²", type: "Haro boollaa" },
    ],
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80",
    imageAlt: "Haroowwan Bishooftuu irraa ol ilaalaman",
  },
  peopleCulture: {
    title: "Ummataa fi Aadaa",
    description:
      "Bishooftuu bakka aadaa adda addaa walitti makamu dha; irra caalaa Oromoo fi hawaasa Itoophiyaa adda addaa waliin jiraatu. Jireenya aadaa magaalaa kun aadaa Oromoo durii fi dhiibbaa magaalaa ammayyaa lamaanis calaqqisiisa.",
    aspects: [
      {
        title: "Afaan",
        content: "Afaan Oromoo afaan guddaa ti; Amaariffaan bal'inaan dubbatama. Ingiliffni daldala, barnootaa fi turiizimii keessatti fayyadama.",
      },
      {
        title: "Aadaa",
        content: "Irreechaa (guyyaa galata Oromoo) waggaa waggaan Hora irratti kabajama; kumaatamaan lakkaa'aman harkisa. Muuziqaa aadaa, shagayyoo fi dhaantoo fi uffata aadaa ammas lubbuu qabu.",
      },
      {
        title: "Nyaata",
        content: "Nyaata addaa naannoo kanaa qurxummii haroowwanii (keessattuu tilapphiyaa), nyaata Oromoo aadaa (buddeena, ittoo, marqaa) fi nyaata bu'uuraa Itoophiyaa (inyeera fi wotii adda addaa) dabalata.",
      },
      {
        title: "Amantii",
        content: "Hawaasni amantii adda addaa nagaan waliin jiraatu: Kiristaanummaa Ortodoksii Itoophiyaa, Islaama, Kiristaanummaa Protestaantii fi amantii aadaa Waaqeffannaa.",
      },
    ],
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80",
    imageAlt: "Kabaja aadaa Bishooftuu keessatti",
  },
  cityIdentity: {
    title: "Eenyummaa Magaalaa",
    description:
      "Eenyummaan Bishooftuu qabeenya uumamaa ishee — haroowwan boollaa — fi bakka uumama, aadaa fi guddina walitti dhufan ta'een bocama.",
    pillars: [
      "Magaalaa Haroowwanii — haroowwan boollaa shan mul'ata lafaa ibsu",
      "Magaalaa Aadaa Walitti Dhufeenyaa — seenaa Oromoo durii fi Itoophiyaan ammayyaa walitti makama",
      "Giddu-galeessa Guddinaa — wirtuu industirii, barnootaa fi turiizimii guddachaa jiru",
      "Magaalaa Magariisa — naannoo haroowwaniitti itti fufiinsa naannoo eeguuf kutannoo",
    ],
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80",
    imageAlt: "Walitti qabama eenyummaa magaalaa Bishooftuu",
  },
  location: {
    title: "Bakka",
    description:
      "Bishooftuu Godina Shawaa Bahaa, Oromiyaa keessatti argamti; Addis Ababaa irraa gara kibba-bahaatti kiiloo meetira 47 fagoo, karaa guddaa Addis Ababaa–Adaama irratti.",
    coordinates: {
      latitude: "8°45′N",
      longitude: "38°59′E",
    },
    distances: [
      { from: "Addis Ababaa", distance: "47 km", time: "konkolaataadhaan ~daqiiqaa 45" },
      { from: "Adaamaa (Nazret)", distance: "53 km", time: "konkolaataadhaan ~daqiiqaa 50" },
      { from: "Buufata Xiyyaaraa Idil-addunyaa Boolee", distance: "38 km", time: "konkolaataadhaan ~daqiiqaa 40" },
    ],
    mapEmbedUrl: "https://maps.google.com/maps?q=8.75N,38.98E&output=embed",
    staticMapImage: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&q=80",
    staticMapAlt: "Kaartaa bakka Bishooftuu Itoophiyaa fi Oromiyaa keessatti agarsiisu",
  },
  testimonials: [
    {
      id: "about-test-1",
      quote:
        "Haroowwan boollaa Bishooftuu qabeenya dhugaa ti. Magaalaan kun bareedina uumamaa fi guddina ammayyaa sirriitti madaalchiti.",
      author: "Daawwataa Idil-addunyaa",
      role: "Daawwataa turiizimii",
      location: "Beriin, Jarmanii",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      imageAlt: "Suuraa daawwataa",
    },
    {
      id: "about-test-2",
      quote:
        "Kutaaleen seenaa sirriitti galmeeffamaniiru; odeeffannoon juugraafiis sirrii dha. Daawwattootaaf baay'ee barsiisaa dha.",
      author: "Doktora Saaraa Kiim",
      role: "Ogeessa juugraafii",
      location: "Seoul, Korea Kibbaa",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80",
      imageAlt: "Suuraa ogeessa juugraafii",
    },
  ],
  partnersAndSponsors: [
    {
      id: "about-partner-1",
      name: "Waajjira Turiizimii Oromiyaa",
      type: "partner",
      website: "https://tourism.oregia.gov.et",
      description: "Beeksisa turiizimii naannoo",
    },
    {
      id: "about-partner-2",
      name: "Waldaa Turiizimii Itoophiyaa",
      type: "partner",
      description: "Qindeessaa turiizimii biyyaalessaa",
    },
    {
      id: "about-sponsor-1",
      name: "Baankii Daldalaa Itoophiyaa",
      type: "sponsor",
      description: "Deeggarsa guddina dinagdee",
    },
  ],
  gallery: [
    {
      id: "about-gallery-1",
      src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      alt: "Ija magaalaa Bishooftuu haroowwan waliin",
      caption: "Ija magaalaa Bishooftuu",
    },
    {
      id: "about-gallery-2",
      src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      alt: "Mul'ata Hora Arsedi",
      caption: "Hora Arsedi",
    },
    {
      id: "about-gallery-3",
      src: "https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=800&q=80",
      alt: "Simbirroo Hora Ceelleellaa",
      caption: "Simbirroo Hora Ceelleellaa",
    },
  ],
  upcomingEvents: [
    {
      id: "about-event-1",
      title: "Ayyaana Irreechaa",
      date: "Onkololeessa 2026",
      location: "Hora Arsedi",
      description: "Ayyaana galata Oromoo waggaa waggaan kabajamu, kabaja aadaa waliin.",
      image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
      imageAlt: "Ayyaana Irreechaa",
    },
  ],
  stats: [
    { label: "Haroowwan", value: "5", source: "Qorannoo Ji'oolojii Itoophiyaa" },
    { label: "Fageenya Addis Ababaa irraa", value: "47", unit: "km" },
    { label: "Ol ka'iinsa", value: "1,920", unit: "m" },
    { label: "Baay'ina Ummataa", value: "180,000+" },
  ],
};

export default aboutData;
