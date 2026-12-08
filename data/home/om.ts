// Prototype copy and stock assets; replace with approved locale data before production.
import type { HomeData } from "@/lib/home-data";

const homeData: HomeData = {
  hero: {
    headline: "Magaalaa Aadaa, Uumamaa fi Carraa",
    description:
      "Odeeffannoo waa'ee eenyummaa, aadaa, bulchiinsa, misoomaa fi iddoowwan daawwannaa Bishooftuu argachuun magaalaa kana beekaa.",
    primaryCta: { label: "Bishooftuu daawwadhaa", href: "/about" },
    secondaryCta: { label: "Carraawwan invastimantii", href: "/discover" },
    videoDesktopId: "tOma-dkY5r4",
    videoTabletId: "N8tnM9KyLos",
    videoMobileId: "URFc9rH1ACk",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
    imageAlt: "Ilaalcha bal'aa magaalaa Bishooftuu haroowwan ishee fi naannoo magaalaa waliin",
  },
  cityIntroduction: {
    title: "Magaalaa eenyummaa addaa qabdu",
    description:
      "Bishooftuun magaalaa naannoo Oromiyaa, Itoophiyaa keessatti argamtuudha. Marsariitiin kun waa'ee seenaa, aadaa, bulchiinsa, misoomaa fi iddoowwan daawwannaa magaalaa kanaa odeeffannoo dhiyeessa.",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80",
    imageAlt: "Suuraa haroo fi qarqara magariisa Bishooftuu agarsiisu",
    link: { label: "Waa'ee Bishooftuu dabalata baradhaa", href: "/about" },
  },
  atAGlance: [
    {
      label: "Baay'ina uummataa",
      value: "180,000+",
      source: "Waajjira Faayinaansii fi Dinagdee Naannoo Oromiyaa",
    },
    {
      label: "Bal'ina lafaa",
      value: "196",
      unit: "km²",
      source: "Karoora Caasaa Magaalaa",
    },
    {
      label: "Olka'iinsa",
      value: "1,920",
      unit: "m",
      source: "Qorannoo Geograafii Itoophiyaa",
    },
    {
      label: "Haroowwan boollaa",
      value: "5",
      source: "Qorannoo Geoolojii Itoophiyaa",
    },
    {
      label: "Fageenya Finfinnee irraa",
      value: "47",
      unit: "km",
      source: "Daandii Saffisaa Finfinnee–Adaamaa",
    },
    {
      label: "Hospitaalotaa fi Buufataalee Fayyaa",
      value: "12+",
      source: "Biiroo Fayyaa (Yeroo)",
    },
    {
      label: "Manneen Barnootaa fi Koollejoota",
      value: "65+",
      source: "Biiroo Barnootaa (Yeroo)",
    },
    {
      label: "Rizoortiiwwan, Hoteelotaa fi Galmawwan",
      value: "40+",
      source: "Biiroo Tuurizimii (Yeroo)",
    },
    {
      label: "Buufataalee Baaburaa fi Otoobisii",
      value: "Baabura + Otoobisii",
      source: "Sarara Baaburaa Itoophiyaa–Jibuutii",
    },
  ],
  leadershipHighlight: {
    name: "Mana Maree Bulchiinsa Magaalaa",
    title: "Hoggansi fi Bulchiinsi",
    description:
      "Bulchiinsi magaalaa kana hogganta Kantiibaa koree magaalaa dhagaadhaan filatame, kan deeggersu immoo Kantiibaa bakka bu'ootaa fi waajjiraalee sektoroota adda addaatiin. Caasaa hoggansaa fi itti gaafatamummaa dhaabbilee waa'ee isaa baradhaa.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80",
    imageAlt: "Walga'ii hoggantoota magaalaa",
    link: { label: "Bulchiinsaa beekaa", href: "/administration" },
    show: true,
  },
  developmentHighlights: [
    {
      id: "dev-1",
      title: "Bulchiinsa Waliigalaa Naannoo Haroo",
      description:
        "Sagantaa bal'aa naannoo haroowwan boollaa kunuunsuu fi deebisuuf, to'annoo faalamaa, bulchiinsa qarqara haroo, eegumsa baay'ina lubbuu qabeeyyii fi hirmaannaa hawaasaa waliin.",
      category: "Naannoo",
      status: "ongoing",
      image: "https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=800&q=80",
      imageAlt: "Suuraa qarqara haroo agarsiisu",
      location: "Haroowwan boollaa shanan hunda",
    },
    {
      id: "dev-2",
      title: "Fooyya'iinsa Sirna Daandii Magaalaa",
      description:
        "Sirna daandii magaalaa fooyyessuu fi babal'isuu, daandii asfaaltii, daandii dhagaa, sirna bishaan yaasuu fi daandii miilaa dabalatee.",
      category: "Bu'uuraalee misoomaa",
      status: "ongoing",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      imageAlt: "Suuraa meeshaa ijaarsa daandii agarsiisu",
      location: "Kutaalee magaalaa hedduu",
    },
    {
      id: "dev-3",
      title: "Sagantaa Manneen Jireenyaa Kondominiyeemii",
      description:
        "Manneen jireenyaa kondominiyeemii gatii madaalawaa ijaaruu, fedhii jireenyaa jiraattoota galii gadi aanaa fi giddu-galeessaa deebisuuf.",
      category: "Misooma hawaasummaa",
      status: "completed",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      imageAlt: "Suuraa gamoo jireenyaa agarsiisu",
      location: "Iddoowwan jireenyaa murtaa'an",
    },
    {
      id: "dev-4",
      title: "Misooma Bu'uura Turizimii",
      description:
        "Muuxannoo daawwannaa fooyyessuuf daandii qarqara haroo, iddoo ilaalchaa, dhaabbilee bashannanaa fi buufata daawwattootaa ijaaruu.",
      category: "Misooma dinagdee",
      status: "planned",
      image: "https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=800&q=80",
      imageAlt: "Suuraa buufata qarqara haroo agarsiisu",
      location: "Naannoo Horaa fi Haroo Bishooftuu",
    },
  ],
  discoverHighlights: [
    {
      id: "dest-1",
      name: "Hora Arsadii",
      description:
        "Hara boollaa Bishooftuu keessaa kan guddaa fi beekamaa, bashannanaaf, ilaaluu simbiraaf fi ayyaana Irreechaa waggaa waggaadhaan jaallatamaa ta'e.",
      location: "Giddugala Bishooftuu",
      image: "https://images.unsplash.com/photo-1652547090917-4be617c71303?w=800&q=80",
      imageAlt: "Suuraa haroo fi muka agarsiisu",
    },
    {
      id: "dest-2",
      name: "Hora Bishooftuu",
      description:
        "Hara boollaa bareedaa, hoteelota fi mana nyaataadhaan marfame, imala bidiruu, nyaata fi boqonnaa dhuma torbee dhiyeessu.",
      location: "Giddugala Bishooftuu",
      image: "https://images.unsplash.com/photo-1587437718616-20486eb36313?w=800&q=80",
      imageAlt: "Suuraa bishaan mukaadhaan marfame agarsiisu",
    },
    {
      id: "dest-3",
      name: "Hora Chelelekaa",
      description:
        "Hara yeroo murtaa'ee mul'atu fi bakka simbirtootaaf guddaa, simbiraalee socho'aa fi jaalatamtoota uumamaa harkisu.",
      location: "Bishooftuu bira",
      image: "https://images.unsplash.com/photo-1616430303460-4051677b4388?w=800&q=80",
      imageAlt: "Suuraa qarqara haroo magariisaa agarsiisu",
    },
    {
      id: "dest-4",
      name: "Hora Kilole",
      description:
        "Hara boollaa xiqqaa fi calaqee, naannoo qabbanaa'aa iddoowwan turistii ijoo irraa fagoo dhiyeessu.",
      location: "Kibba Bishooftuu",
      image: "https://images.unsplash.com/photo-1616430303525-b70c1524c5cd?w=800&q=80",
      imageAlt: "Suuraa buufata bishaan tasgabbaa'aa agarsiisu",
    },
  ],
  latestUpdates: {
    title: "Oduu fi odeeffannoo haaraa",
    description: "Beeksisawwan, oduu fi odeeffannoo dhaabbataa haaraa Bulchiinsa Magaalaa Bishooftuu irraa.",
    items: [
      {
        id: "update-1",
        title: "Ayyaana Irreechaa Hara Horaa 2026",
        date: "Fulbaana 2026",
        category: "Aadaa",
        summary:
          "Ayyaanni galata Irreechaa waggaa waggaan Hara Arsadii irratti kabajama; hirmaattoonni hanga miliyoonaa Itoophiyaa hundaa fi diasporaa irraa dhufan eegamu.",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80",
        imageAlt: "Kabaja ayyaana Irreechaa",
        link: { label: "Dabalata dubbisaa", href: "/discover" },
      },
      {
        id: "update-2",
        title: "Pirojektii Bishaan Qulqulluu Haaraan Jalqabame",
        date: "Hagayya 2026",
        category: "Bu'uuraalee misoomaa",
        summary:
          "Magaalaan kun pirojektii babal'ina bishaan qulqulluu fi qulqullina naannoo haaraa, kutaa magaalaa guddachaa jiran bishaan qulqulluu amansiisaa ta'een tajaajiluuf jalqabde.",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
        imageAlt: "Pirojektii bu'uura bishaanii",
        link: { label: "Dabalata dubbisaa", href: "/development" },
      },
      {
        id: "update-3",
        title: "Karoorri Carraa Invastimantii Gadhiifame",
        date: "Adoolessa 2026",
        category: "Invastimantii",
        summary:
          "Bulchiinsi Magaalaa Bishooftuu karoora carraa invastimantii haaraa baase, kunis sektoroota turizimii, qopheessaa oomisha qonnaa fi misooma industirii agarsiisa.",
        link: { label: "Dabalata dubbisaa", href: "/discover" },
      },
    ],
    show: true,
  },
  testimonials: [
    {
      id: "test-1",
      quote:
        "Bishooftuun magaalaa cal calmii irraa gara magaalaa sochii qabduu, kan haala uumamaa bareedaa fi naannoo daldalaa guddachaa jiru taateetti jijjiiramte. Haroowwan boollaa ishee sadarkaa addunyaa irratti argamu.",
      author: "Alemu Tesfaye",
      role: "Abbaa daldalaa",
      company: "Dhaabbata Hojii Harkaa Oromiyaa",
      location: "Bishooftuu",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      imageAlt: "Suuraa abbaa daldalaa",
    },
    {
      id: "test-2",
      quote:
        "Ayyaanni Irreechaa Hara Horaa irratti kabajame muuxannoo hin dagatamne ture. Aadaan, keessummeessummaan fi bareedinni uumamaa Bishooftuu dhugumatti adda ta'e.",
      author: "Hanna Wolde",
      role: "Daawwattuu",
      company: "Sochii Imala Itoophiyaa",
      location: "Finfinnee",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
      imageAlt: "Suuraa daawwattuu",
    },
    {
      id: "test-3",
      quote:
        "Akka invastaraatti, Bishooftuun bakka istiraateejii, fedhii guddachaa fi bu'uura misoomaa qulqulluu walitti qabdi. Karoorri misoomaa magaalaa kanaa sirriitti caasaa qaba.",
      author: "Sarah Johnson",
      role: "Invastara idil-addunyaa",
      company: "Dhaabbata Invastimantii Afrikaa Bahaa",
      location: "Naayiroobii, Keeniyaa",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
      imageAlt: "Suuraa invastaraa",
    },
    {
      id: "test-4",
      quote:
        "Bulchiinsi magaalaa ifaadha, lammiilee waliinis ni haasa'a. Hirmaannaan hawaasaa karoora keessatti mul'ata, pirojektiiwwan misoomaas guddina dhugaa agarsiisu.",
      author: "Meron Girma",
      role: "Jiraattuu",
      company: "Kutaa Magaalaa 3ffaa Bishooftuu",
      location: "Bishooftuu",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      imageAlt: "Suuraa jiraattuu",
    },
  ],
  partnersAndSponsors: [
    {
      id: "partner-1",
      name: "Waajjira Turizimii Oromiyaa",
      type: "partner",
      website: "https://tourism.oregia.gov.et",
      description: "Beeksisa fi qindeessaa turizimii naannoo",
    },
    {
      id: "partner-2",
      name: "Waltajjii Invastimantii Afrikaa Bahaa",
      type: "partner",
      website: "https://eastafricainvestmentforum.com",
      description: "Mijaawaa invastimantii fi walqunnamtii daldalaa",
    },
    {
      id: "partner-3",
      name: "Mana Maree Daldalaa Bishooftuu",
      type: "partner",
      description: "Deeggarsa daldalaa naannoo fi misooma dinagdee",
    },
    {
      id: "sponsor-1",
      name: "Ethio Telecom",
      type: "sponsor",
      description: "Bu'uura dijitaalaa fi qunnamtii",
    },
    {
      id: "sponsor-2",
      name: "Baankii Daldalaa Itoophiyaa",
      type: "sponsor",
      description: "Tajaajila faayinaansii fi misooma dinagdee",
    },
    {
      id: "sponsor-3",
      name: "Networkii Tamsaasa Oromiyaa",
      type: "sponsor",
      description: "Miidiyaa fi odeeffannoo uummataa",
    },
  ],
  tour360: [
    {
      id: "tour-1",
      title: "Hora Arsadii 360°",
      youtubeId: "dQw4w9WgXcQ",
      description: "Ilaalcha marsee hara boollaa Bishooftuu keessaa kan beekamaa.",
    },
    {
      id: "tour-2",
      title: "Hora Bishooftuu 360°",
      youtubeId: "dQw4w9WgXcQ",
      description: "Ilaalcha bal'aa qarqara Hara Bishooftuu.",
    },
    {
      id: "tour-3",
      title: "Giddugala Magaalaa 360°",
      youtubeId: "dQw4w9WgXcQ",
      description: "Deemsa virtual giddugala magaalaa Bishooftuu keessa.",
    },
  ],
  videoGallery: [
    {
      id: "video-1",
      title: "Bishooftuu: Magaalaa Haroowwanii",
      youtubeId: "dQw4w9WgXcQ",
      description: "Ilaalcha waliigalaa haroowwan boollaa fi naannoo magaalaa Bishooftuu.",
    },
    {
      id: "video-2",
      title: "Ayyaana Irreechaa Hara Horaa",
      youtubeId: "dQw4w9WgXcQ",
      description: "Kabaja ayyaana galata Oromoo waggaa waggaan.",
    },
    {
      id: "video-3",
      title: "Pirojektiiwwan Misooma Bishooftuu",
      youtubeId: "dQw4w9WgXcQ",
      description: "Hojiiwwan misoomaa gaggeeffamaa jiranii fi xumuraman agarsiisa.",
    },
  ],
  upcomingEvents: [
    {
      id: "event-1",
      title: "Ayyaana Galata Irreechaa",
      date: "Fulbaana 2026",
      location: "Hara Arsadii, Bishooftuu",
      description:
        "Ayyaana galata Oromoo waggaa waggaan, kadhaa aadaa, muuziqaa, shubbisaa fi agarsiisa aadaa waliin.",
      image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      imageAlt: "Ayyaana Irreechaa",
    },
    {
      id: "event-2",
      title: "Waltajjii Invastimantii Bishooftuu",
      date: "Onkololeessa 2026",
      location: "Galma Magaalaa Bishooftuu",
      description:
        "Invastaroonni idil-addunyaa fi naannoo bulchiinsa magaalaa waliin wal argu carraa invastimantii qorachuuf.",
    },
    {
      id: "event-3",
      title: "Torban Aadaa Hara Horaa",
      date: "Sadaasa 2026",
      location: "Hara Horaa fi giddugala magaalaa",
      description:
        "Agarsiisa aadaa, agarsiisa hojii harkaa fi sochiiwwan qarqara haroo, qabeenya Bishooftuu kabaju.",
    },
  ],
  gallery: [
    {
      id: "gallery-1",
      src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      alt: "Ilaalcha qilleensa irraa Bishooftuu, haroowwan boollaa fi caasaa magaalaa agarsiisu",
      caption: "Bishooftuu ol irraa — magaalaa haroowwanii",
    },
    {
      id: "gallery-2",
      src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      alt: "Aduu lixa Hara Arsadii irratti",
      caption: "Horaa yeroo aduu lixu",
    },
    {
      id: "gallery-3",
      src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
      alt: "Qarqara Hara Bishooftuu hoteelotaa fi manneen nyaataa waliin",
      caption: "Qarqara Hara Bishooftuu",
    },
    {
      id: "gallery-4",
      src: "https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=800&q=80",
      alt: "Simbirtoota socho'aa Hara Chelelekaa irratti",
      caption: "Simbirtoota Hara Chelelekaa",
    },
    {
      id: "gallery-5",
      src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
      alt: "Walga'ii misooma magaalaa",
      caption: "Karoora misooma magaalaa",
    },
    {
      id: "gallery-6",
      src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
      alt: "Misooma jireenya ammayyaa",
      caption: "Pirojektii manneen jireenyaa kondominiyeemii",
    },
  ],
  closingCta: {
    title: "Bishooftuu caalaatti daawwadhaa",
    description:
      "Haroowwan ishee dinqisiisoo irraa hanga aadaa ishee sochii qabu fi dinagdee guddachaa jiruutti, Bishooftuun waan baay'ee dhiyeessu qabdi. Imala kee karoorfadhu yookaan carraa invastimantii qoradhu.",
    link: { label: "Bishooftuu daawwadhaa", href: "/discover" },
  },
  faqs: [
    {
      question: "Bishooftuun eessa argamti?",
      answer: "Bishooftuun magaalaa naannoo Oromiyaa, Itoophiyaa keessatti argamtuudha. Odeeffannoo dabalataaf fuula «Waa'ee Bishooftuu» ilaalaa.",
    },
    {
      question: "Marsariitii kana irratti odeeffannoo akkamii argadhaa?",
      answer: "Waa'ee eenyummaa Bishooftuu, bulchiinsa magaalaa, misoomaa fi iddoowwan daawwannaa odeeffannoo argadhaa.",
    },
    {
      question: "Marsariitiin kun afaanota kamiin jira?",
      answer: "Marsariitiin kun Afaan Ingiliffaa, Afaan Amaaraa fi Afaan Oromootiin ni argama.",
    },
    {
      question: "As irratti iyyannoo galchuu yookaan kaffaltii kaffaluu nan danda'aa?",
      answer: "Lakki. Kun marsariitii odeeffannoo qofa dhiyeessuudha; iyyannoo toora interneetii, kaffaltii yookaan tajaajila mootummaa biroo hin kennu.",
    },
  ],
};

export default homeData;
