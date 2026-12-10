import type { AdministrationData } from "@/lib/administration-data";

const administrationData: AdministrationData = {
  hero: {
    title: "Bulchiinsa Magaalaa",
    description:
      "Bulchiinsa Magaalaa Bishooftuu — hoogganna dhaabbataa, caasaa dhaabbataa, mul'ata, ergama fi gahee.",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=80",
    imageAlt: "Ijaada bulchiinsa magaalaa Bishooftuu",
  },
  introduction: {
    title: "Ilaalcha Bulchiinsaa",
    description:
      "Bulchiinsi Magaalaa Bishooftuu qaama raawwii mootummaa magaalaa ti; imaammata raawwachuu, tajaajila hawaasaa dhiyeessuu fi guddina magaalaa bulchuu irratti itti gaafatamummaa qaba. Bulchiinsi kun sirna federaala Itoophiyaa fi Mootummaa Naannoo Oromiyaa jalatti hojjeta; Mana Maree Magaalaa fi jiraattoota Bishooftuutti gaafatama.",
    keyFunctions: [
      "Karoora magaalaa fi guddina bu'uura tajaajilaa",
      "Dhiyeessii tajaajila hawaasaa (fayyaa, barnoota, qulqullina)",
      "Guddina dinagdee fi beeksisa invastimentii",
      "Eegumsa naannoo fi eegumsa haroowwanii",
      "Eegumsa seenaa aadaa",
      "Sassaabuu galii fi bulchiinsa faayinaansii",
      "Qophii balaa fi deebii balaa",
    ],
  },
  leadership: [
    {
      name: "Abbabaa Tasfaayee",
      title: "Kantiibaa, Bulchiinsa Magaalaa",
      bio: "Hojii olaanaa bulchiinsa magaalaa geggeessa, waajjiraalee damee walitti fida, Bishooftuu naannoo fi sadarkaa federaalaatti bakka bu'a.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
      imageAlt: "Suuraa kantiibaa magaalaa",
      responsibilities: [
        "Hoogganna raawwii waliigalaa bulchiinsa magaalaa",
        "Raawwii imaammataa fi qajeelfama istiraateejii",
        "Magaalaa sadarkaa naannoo fi federaalaatti bakka bu'uu",
        "Walqunnamtii Mana Maree fi hariiroo mootummaa gidduutti",
      ],
    },
    {
      name: "Haannaa Baqqalaa",
      title: "Kantiiba Itti Aanaa",
      bio: "Hojii olaanaa keessatti kantiibaa deeggarti, sektaroota bulchiinsaa murasaa maqaa bulchiinsa magaalaa kanaan tooda.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
      imageAlt: "Suuraa kantiibaa itti aanaa",
      responsibilities: [
        "Kantiibaa hojii raawwii keessatti gargaaruu",
        "Sektaroota bulchiinsaa adda ta'an to'achuu",
        "Yeroo kantiibaan hin jiraanne bakka bu'ee hojjechuu",
      ],
    },
    {
      name: "Daawit Baqqalaa",
      title: "Hoogganaa Mana Qopheessaa (Yeroo)",
      bio: "Tajaajila mana qopheessaa, ijaarsa bu'uuraalee misoomaa fi qulqullina tajaajila uummataa kutaalee magaalaa hunda keessatti qindeessa.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
      imageAlt: "Suuraa hoogganaa mana qopheessaa",
      responsibilities: [
        "Qindoomina tajaajila mana qopheessaa",
        "Hordoffii bu'uuraalee misoomaa",
      ],
    },
    {
      name: "Salaamawit Taaddasaa",
      title: "Itti Gaafatamtuu Invastimantii fi Tuurizimii (Yeroo)",
      bio: "Deeggarsa invastarootaa, beeksisa tuurizimii qarqara haroo fi michooma guddina itti fufiinsa qabuuf hojjetu ni hooggana.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
      imageAlt: "Suuraa itti gaafatamtuu invastimantii fi tuurizimii",
      responsibilities: [
        "Deeggarsa invastimantii bakka tokkoo",
        "Misooma tuurizimii fi hoteelotaa",
      ],
    },
  ],
  organizationalStructure: [
    {
      name: "Waajjira Kantiibaa",
      description: "Hoogganna raawwii fi qindeessaa istiraateejii",
      children: [
        { name: "Dhimma Seeraa", description: "Gorsa seeraa fi kabajuu danbii" },
        { name: "Hariiroo Ummataa fi Quunnamtii", description: "Miidiyaa, odeeffannoo ummataa fi hirmaannaa qooda fudhattootaa" },
        { name: "Odiitii Keessoo", description: "Odiitii faayinaansii fi hojii" },
      ],
    },
    {
      name: "Waajjira Kantiibaa Itti Aanaa",
      description: "To'annoo hojii sektaroota bulchiinsaa",
      children: [
        { name: "Dhimma Kaabinee", description: "Qindeessaa murtoo raawwii fi walgahii kaabinee" },
        { name: "Pirotokoolii fi Hariiroo Idil-addunyaa", description: "Hariiroo dippilomaasii fi magaalaa obboleettii" },
      ],
    },
    {
      name: "Waajjiroota Sektaraa",
      description: "Dhiyeessii hojii imaammata magaalaa raawwatan",
      children: [
        {
          name: "Waajjira Guddina Magaalaa fi Ijaarsaa",
          description: "Karoora, hayyama ijaarsaa, pirojektoota bu'uura tajaajilaa",
        },
        {
          name: "Waajjira Daldala, Industirii fi Invastimentii",
          description: "Hayyama daldalaa, beeksisa invastimentii, guddina gabaa",
        },
        {
          name: "Waajjira Fayyaa",
          description: "Tajaajila fayyaa hawaasaa, hospitaalota, buufata fayyaa, ittisa dhukkubaa",
        },
        {
          name: "Waajjira Barnootaa",
          description: "Mana barumsaa, leenjii ogummaa, sagantaa dubbisu fi barreessuu",
        },
        {
          name: "Waajjira Aadaa, Turiizimii fi Ispoortii",
          description: "Seenaa aadaa, guddina turiizimii, dhaabbata ispoortii",
        },
        {
          name: "Waajjira Faayinaansii fi Guddina Dinagdee",
          description: "Baajata, galii, bittaa, karoora dinagdee",
        },
        {
          name: "Waajjira Qonnaa fi Qabeenya Uumamaa",
          description: "Qonna magaalaa, eegumsa haroowwanii, eegumsa naannoo",
        },
        {
          name: "Waajjira Dubartootaa, Ijoollee fi Dhimma Hawaasaa",
          description: "Walqixxummaa saalaa, eegumsa ijoollee, tajaajila hawaasaa",
        },
        {
          name: "Waajjira Hojjetaa fi Dhimma Hawaasaa",
          description: "Hirmaannaa hojii, sadarkaa hojjetaa, guddina waldaa hojii",
        },
        {
          name: "Waajjira Bu'uura Tajaajila Magaalaa fi Tajaajilaa",
          description: "Karaa, bishaan, qulqullina, ellektirikii, ibsaa hawaasaa",
        },
        {
          name: "Waajjira Bulchiinsa Lafaa fi Guddinaa",
          description: "Qoodaa laftaa, kaadaasterii, galmee qabeenyaa",
        },
        {
          name: "Waajjira Qophii Balaa fi Bulchiinsa Balaa",
          description: "Qophii, deebii, fi qindeessaa deebisuu",
        },
      ],
    },
    {
      name: "Bulchiinsaalee Kutaa Magaalaa",
      description: "Dhiyeessii tajaajila bakka bu'ee sadarkaa kutaa magaalaatti",
      children: [
        { name: "Kutaa Magaalaa 1", description: "Wirtuu daldalaa fi naannoo daldalaa giddugaleessaa" },
        { name: "Kutaa Magaalaa 2", description: "Naannoo jireenyaa fi maatii" },
        { name: "Kutaa Magaalaa 3", description: "Naannoo qarqara haroo fi boqonnaa" },
        { name: "Kutaa Magaalaa 4", description: "Naannoo industirii fi qonnaa" },
        { name: "Kutaa Magaalaa 5", description: "Giddu-galeessa barnootaa fi fayyaa" },
      ],
    },
  ],
  visionMission: {
    vision: "Magaalaa badhaadhuu, hunda hammatte fi itti fufiinsa qabdu, bakka jiraataan hundi tajaajila qulqullina qabu, carraa fi naannoo qulqulluu argatu.",
    mission: "Tajaajila hawaasaa gahumsa qabu, ifa ta'e fi hawaasa irratti xiyyeeffate dhiyeessuu; guddina dinagdee itti fufiinsa qabu oofuu; fi seenaa uumamaa fi aadaa magaalaa dhaloota dhufuuf eeguu.",
    coreValues: [
      "Ifa ta'uu fi itti gaafatamummaa",
      "Tajaajila hawaasa irratti xiyyeeffate",
      "Guddina itti fufiinsa qabu",
      "Haltee fi olaantummaa",
      "Walqixxummaa fi hammachuu",
    ],
  },
  strategicPriorities: [
    {
      title: "Bulchiinsa Gaarii fi Dandeettii Dhaabbataa",
      description:
        "Jijjiirama dijitaalaa, guddina hojjettootaa fi bulchiinsa raawwii gidduudhaan bulchiinsa ifa, itti gaafatamaa fi gahumsa qabu cimsuu.",
    },
    {
      title: "Guddina Magaalaa Tokkummaa",
      description:
        "Karoora caasaa magaalaa raawwachuu, bulchiinsa laftaa fooyyessuu, fi bu'uura tajaajila gahaa waliin babal'ina karoorfame mirkaneeffachuu.",
    },
    {
      title: "Bu'uura Tajaajila fi Tajaajila Hawaasaa",
      description:
        "Fedhii magaalaa guddachaa jiru guutuuf marsee karaa, dhiyeessii bishaanii, qulqullina, ellektirikii fi geejjiba hawaasaa babal'isuu.",
    },
    {
      title: "Guddina Dinagdee fi Uumuu Hojii",
      description:
        "Invastimentii beeksisuu, dhaabbilee xixiqqaa fi giddu-galeessaa deeggaruu, paarkii industirii misoomsuu, fi carraa hojii dargaggootaa fi dubartootaaf uumuu.",
    },
    {
      title: "Guddina Hawaasaa fi Qabeenya Namoomaa",
      description:
        "Barnoota qulqullina qabu, tajaajila fayyaa fi naga tajaajila hawaasaa jiraattoota hundaaf dhaqqabamaa gochuu.",
    },
    {
      title: "Itti Fufiinsa Naannoo fi Eegumsa Haroowwanii",
      description:
        "Ekoosisteemii haroowwan boollaa eeguu, kosii bulchuu, bakkeewwan magariisa babal'isuu, fi karoora magaalaa jijjiirama qilleensaa dandamatu.",
    },
    {
      title: "Seenaa Aadaa fi Beeksisa Turiizimii",
      description:
        "Bakkeewwan aadaa eeguu, bu'uura turiizimii misoomsuu, fi Bishooftuu bakka daawwannaa duraa ta'uun beeksisuu.",
    },
  ],
  responsibilities: [
    {
      title: "Karoora Magaalaa fi To'annoo Guddinaa",
      description:
        "Karoora caasaa magaalaa qopheessuu fi raawwachuu, hayyama ijaarsaa kennuu, itti fayyadama laftaa to'achuu, fi babal'ina magaalaa labsii federaalaa fi naannootti hunda'e bulchuu.",
    },
    {
      title: "Dhiyeessii Tajaajila Hawaasaa",
      description:
        "Waajjiroota sektaraa fi bulchiinsaalee kutaa magaalaa gidduudhaan barnoota hawaasaa, fayyaa, dhiyeessii bishaanii, qulqullina, bulchiinsa kosii fi tajaajila naga hawaasaa bulchuu fi to'achuu.",
    },
    {
      title: "Guddina Dinagdee fi Uumuu Galii",
      description:
        "Daldalaa fi invastimentiif naannoo mijataa uumuu, galii magaalaa (gibira, kaffaltii, hayyama) sassaabuu, fi qabeenya hawaasaa fi dhaabbilee bulchuu.",
    },
    {
      title: "Guddina Bu'uura Tajaajilaa fi Suphaa",
      description:
        "Karaa, riqaa, ijaarsa hawaasaa, gabaa, paarkii, ibsaa karaa fi bu'uura tajaajila munisipaalii kaan karoorfachuu, ijaaruu fi suphuu.",
    },
    {
      title: "Eegumsa Naannoo fi Bulchiinsa Qabeenya Uumamaa",
      description:
        "Haroowwan boollaa fi lafa jiidha qabuu eeguu, booda'ina to'achuu, kosii goggogaa fi dhangala'aa bulchuu, fi magariisa magaalaa fi madaqsuu jijjiirama qilleensaa babal'isuu.",
    },
    {
      title: "Eegumsa Seenaa Aadaa",
      description:
        "Bakkeewwan seenaa fi aadaa adda baasuu, galmeessuu fi eeguu; dhaabbilee aadaa deeggaruu; ayyaanota fi taateewwan aadaa qindeessuu.",
    },
    {
      title: "Qophii Balaa fi Deebii Balaa",
      description:
        "Karoora of-eeggannoo qopheessuu, hir'isuu balaa qindeessuu, fi deebii lola, balaa ibiddaa, daddarbaa dhukkubaa fi balaa biraaf oofuu.",
    },
    {
      title: "Hirmaannaa Jiraattootaa fi Bulchiinsa Hirmaachisaa",
      description:
        "Karooraa fi baajata keessatti hirmaannaa ummataa salphisu, sirna deebii komii hojjechiisuu, fi dhaqqabama odeeffannoo mirkaneeffachuu.",
    },
  ],
  testimonials: [
    {
      id: "admin-test-1",
      quote:
        "Bulchiinsi magaalaa ifa waan ta'eef jiraattootaa waliin walqunnama. Hirmaannaan hawaasaa karoora keessatti mul'ata.",
      author: "Meroon Girmmaa",
      role: "Jiraattuu",
      company: "Kutaa Magaalaa 3 Bishooftuu",
      location: "Bishooftuu",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80",
      imageAlt: "Suuraa jiraattuu",
    },
    {
      id: "admin-test-2",
      quote:
        "Hoogganni mul'ataa fi deebii kenna. Durtii guddinaa sirriitti caasaa qaba fi ibsameera.",
      author: "Alamuu Tasfaayee",
      role: "Abbaa daldalaa",
      company: "Oromiyaa Kiraafii Vaanchara",
      location: "Bishooftuu",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      imageAlt: "Suuraa abbaa daldalaa",
    },
  ],
  partnersAndSponsors: [
    {
      id: "admin-partner-1",
      name: "Waajjira Faayinaansii Naannoo Oromiyaa",
      type: "partner",
      description: "Karoora faayinaansii fi qindeessaa naannoo",
    },
    {
      id: "admin-partner-2",
      name: "Mana Maree Magaalaa Bishooftuu",
      type: "partner",
      description: "To'annoo seeraa fi hirmaannaa hawaasaa",
    },
    {
      id: "admin-sponsor-1",
      name: "Itoo Telekom",
      type: "sponsor",
      description: "Hariiroo jijjiirama dijitaalaa",
    },
  ],
  gallery: [
    {
      id: "admin-gallery-1",
      src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80",
      alt: "Walgahii bulchiinsa magaalaa",
      caption: "Walgahii hoogganaa",
    },
    {
      id: "admin-gallery-2",
      src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80",
      alt: "Tumsa gareen",
      caption: "Tumsa gareen",
    },
  ],
  upcomingEvents: [
    {
      id: "admin-event-1",
      title: "Dubbii Invastimentii",
      date: "Sadaasa 2026",
      location: "Galma Magaalaa Bishooftuu",
      description: "Invastoroonni carraa barbaaduuf bulchiinsaa waliin wal argan.",
    },
  ],
  publicServices: [
    {
      id: "srv-civil",
      title: "Galmee Siviilii fi Tajaajila Jiraattummaa",
      department: "Waajjiraalee Kutaa Magaalaa fi Gandaa",
      description: "Tajaajila waraqaa eenyummaa, dhalootaa fi fuudhaa kutaa magaalaa hunda keessatti kennamu.",
      location: "Kutaalee Magaalaa 5 Hunda",
      hours: "Wiixata – Jimaata, 2:30 – 11:30",
    },
    {
      id: "srv-business",
      title: "Hayyama Daldalaa fi Deeggarsa Invastimantii",
      department: "Biiroo Daldalaa, Industirii fi Invastimantii",
      description: "Galmee daldalaa, haaromsa hayyamaa fi deeggarsa invastarootaa.",
      location: "Gamoo Bulchiinsa Magaalaa",
      hours: "Wiixata – Jimaata, 2:30 – 11:30",
    },
    {
      id: "srv-health",
      title: "Hospitaalota Uummataa fi Buufataalee Fayyaa",
      department: "Biiroo Fayyaa",
      description: "Tajaajila yaalaa fi yeroo hatattamaa Hospitaala Waliigalaa Bishooftuu fi buufataalee fayyaa.",
      location: "Guutuu Magaalaa",
      hours: "Tajaajila Hatattamaa 24/7",
    },
    {
      id: "srv-education",
      title: "Manneen Barnootaa, Koollejootaa fi Istaadiyeemii",
      department: "Biiroo Barnootaa fi Ispoortii",
      description: "Manneen barnootaa, koollejoota teeknikaa, paarkiiwwanii fi istaadiyeemii magaalaa.",
      location: "Kutaalee Magaalaa 1–5",
      hours: "Sa’aatii Hojii Idilee",
    },
  ],
  publicSafety: [
    {
      id: "safe-police",
      label: "Poolisii Magaalaa fi Eegumsa 24/7",
      number: "991 (Mirkaneeffamuu qaba)",
      availability: "24/7",
      description: "Eegumsa hawaasaa fi deebii saffisaa naannoo jireenyaa, qarqara haroo fi daldalaa.",
    },
    {
      id: "safe-fire",
      label: "Balaa Ibiddaa fi Ittisa Balaa",
      number: "939 (Mirkaneeffamuu qaba)",
      availability: "24/7",
      description: "Qindoomina ittisaa fi deebii balaa ibiddaa.",
    },
    {
      id: "safe-hospital",
      label: "Yaala Hatattamaa fi Ambulaansii",
      number: "907 (Mirkaneeffamuu qaba)",
      availability: "24/7",
      description: "Tajaajila yaala hatattamaa fi ambulaansii sa’aatii 24.",
    },
  ],
  stats: [
    { label: "Waajjiroota Sektaraa", value: "12", source: "Caasaa Bulchiinsaa" },
    { label: "Bulchiinsaalee Kutaa Magaalaa", value: "5", source: "Dhiyeessii Tajaajila Bakka bu'ee" },
    { label: "Miseensota Hooggansaa", value: "2", source: "Waajjira Kantiibaa" },
    { label: "Durtii Istiraateejii", value: "6", source: "Karoora Misoomaa" },
  ],
};

export default administrationData;
