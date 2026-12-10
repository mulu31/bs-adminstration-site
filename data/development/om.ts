import type { DevelopmentData } from "@/lib/development-data";

const developmentData: DevelopmentData = {
  hero: {
    title: "Misooma",
    description:
      "Dursa misoomaa Bishooftuu, pirojektota filatamoo, milkaa'ina fi kallattii misooma gara fuulduraa jiru.",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=80",
    imageAlt: "Misooma magaalaa Bishooftuu",
  },
  overview: {
    title: "Ilaalcha Waliigalaa Misoomaa",
    description:
      "Bulchiinsi Magaalaa Bishooftuu karoora misooma biyyaalessa Itoophiyaa (Reefarmii Dinagdee Biyya Keessaa fi Karoora Misooma Waggoota Kudhanii) fi dursa Mootummaa Naannoo Oromiyaa waliin deebisuu tarsiimoo misooma guutuu hordofa. Magaalaan kun misooma magaalaa walitti makame kan guddina dinagdee, hirmaannaa hawaasummaa fi itti fufiinsa naannoo walqixxeessu irratti xiyyeeffatti; sirni uumamaa haroowwan bolkaa adda ta'e eenyummaa fi mul'ata misooma ishee keessatti giddugala ta'a.",
    strategicContext: [
      "Karoora Misooma Waggoota Kudhanii Itoophiyaa (2021–2030) waliin walsimu",
      "Karoora Caasaa Magaalaa Bishooftuu hojiirra oolchuu",
      "Mala Bulchiinsa Guutuu Hanqaaqqisa Haroowwanii",
      "Caasaa hariiroo mootummaa fi dhuunfaa bu'uuraalee misoomaaf",
      "Hojii uumuu dhaan dargaggoo fi dubartoota humna kennuu",
    ],
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80",
    imageAlt: "Ilaalcha waliigalaa misooma Bishooftuu",
  },
  developmentAreas: [
    {
      id: "urban-dev",
      title: "Misooma fi Karoora Magaalaa",
      description:
        "Karoora caasaa magaalaa hojiirra oolchuun guddina bakkaa qindeessuu, itti fayyadama lafaa bulchuu, qubbeenyaa idilee hin taane sirreessuu fi lafa tajaajila qabu hunda walqixxummaadhaan akka argamu gochuu. Sochoota ijoo: karoora guddaa haaromsuu, naannoo babal'achaaaf karoora misooma naannoo qopheessuu, sirna hayyama ijaarsaa fi kabajamuu cimsuu.",
      image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80",
      imageAlt: "Kaartaa karoora magaalaa Bishooftuu",
    },
    {
      id: "infrastructure",
      title: "Misooma Bu'uuraalee",
      description:
        "Bu'uuraalee misoomaa murteessaa babal'isuu fi fooyyessuu: networkii daandii (asfaaltii, dhagaa nyaachisaa, bishaan yaasuu), sirna bishaan dhugaatii fi qulqullina, raabsa ellektirikii, ibsaa daandii fi walqunnamtii dijitaalaa. Daandiiwwan dursa argatan: dallaa daandii saffisaa Finfinnee–Adaamaa fi fooyya'iinsa daandiiwwan keessoo magaalaa.",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80",
      imageAlt: "Misooma bu'uuraalee Bishooftuu keessatti",
    },
    {
      id: "economic-dev",
      title: "Misooma Dinagdee",
      description:
        "Parkanii industirii ijaaruu, deeggarsa daldala xixiqqaa fi giddugaleessaa, gabaa haaromsuu, bu'uuraalee turizimii fi salphisa daldalaa dhaan hojii daldalaa fi invastimantiif haala mijataa uumuu. Sectoroota xiyyeeffannoo: qophaa'ina oomisha qonnaa, industirii salphaa, meeshaalee ijaarsaa, keessummeessummaa fi tajaajila teeknoolojii odeeffannoo fi qunnamtiin deeggarame.",
      image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&q=80",
      imageAlt: "Sochii dinagdee Bishooftuu keessatti",
    },
    {
      id: "social-dev",
      title: "Misooma Hawaasummaa",
      description:
        "Argannoo barnoota qulqulluu (ijaarsa mana barumsaa, babal'isa leenjii ogummaa fi teeknikaa), fayyaa (fooyya'iinsa hospitaalaa, babal'isa buufata fayyaa, tajaajila addaa), mana jireenyaa (sagantaalee kondominiyeemii, mana jireenyaa gatii madaalawaa) fi eegumsa hawaasummaa (networkii deeggarsaa, deeggarsa qaama miidhamtootaa, kunuunsa jaarsolii) fooyyessuu.",
      image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80",
      imageAlt: "Dhaabbilee misooma hawaasummaa Bishooftuu keessatti",
    },
    {
      id: "environmental-dev",
      title: "Misooma Naannoo",
      description:
        "Sirna uumamaa haroowwan bolkaa bulchiinsa hanqaaqqisa haroo walitti makame, qulqullina bishaan yaa dhiqamaa, haaromsa bulchiinsa kosii jabaa, magariisa magaalaa, misooma bosonaa fi dizaayinii magaalaa jijjiirama qilleensaaf obsaa ta'e dhaan eeguu. Haroowwan kunneen qabeenya naannootti akkasumas bu'uura dinagdee turizimii magaalaatti ta'u.",
      image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80",
      imageAlt: "Eegumsa haroo Bishooftuu keessatti",
    },
  ],
  featuredProjects: [
    {
      id: "proj-1",
      title: "Pirojektii Bulchiinsa Guutuu Hanqaaqqisa Haroo",
      description:
        "Pirojektii guutuu sirna uumamaa haroowwan bolkaa to'annoo faalamaa, bulchiinsa qarqara haroo, eegumsa bioodeeversitii fi hirmaannaa hawaasaa dhaan eeguu fi deebisanii ijaaruuf.",
      category: "Misooma Naannoo",
      status: "ongoing",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80",
      imageAlt: "Pirojektii bulchiinsa hanqaaqqisa haroo Hora irratti",
      location: "Haroowwan bolkaa shan hunda",
      completionDate: "2027",
    },
    {
      id: "proj-2",
      title: "Misooma Parka Industirii Bishooftuu",
      description:
        "Bu'uuraalee parka industirii ijaaruun invastimanti oomishaa harkisuuf, hojii uumuuf fi dinagdee naannoo adda baasuuf.",
      category: "Misooma Dinagdee",
      status: "planned",
      image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&q=80",
      imageAlt: "Iddoo misooma parka industirii",
      location: "Zoonii industirii ramadame",
      completionDate: "2028",
    },
    {
      id: "proj-3",
      title: "Fooyya'iinsa Networkii Daandii Magaalaa",
      description:
        "Networkii daandii magaalaa fooyyessuu fi babal'isuu: daandiiwwan asfaaltii, daandiiwwan dhagaa nyaachisaa, sirna bishaan yaasuu fi daandiiwwan miilaa.",
      category: "Misooma Bu'uuraalee",
      status: "ongoing",
      image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80",
      imageAlt: "Hojii ijaarsa daandii fi bishaan yaasuu",
      location: "Magaalaa xiqqaa hedduu keessatti",
      completionDate: "2026",
    },
    {
      id: "proj-4",
      title: "Babal'isa Bishaan Dhugaatii fi Qulqullinaa",
      description:
        "Dandeettii qulqullina bishaanii babal'isuu, networkii raabsaa diriirsuu fi sirna bishaan yaa dhiqamaa naannoo guddachaa jiraaniif tajaajiluuf ijaaruu.",
      category: "Misooma Bu'uuraalee",
      status: "ongoing",
      image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80",
      imageAlt: "Bu'uuraalee qulqullina fi raabsa bishaanii",
      location: "Gua magaalaa",
      completionDate: "2027",
    },
    {
      id: "proj-5",
      title: "Sagantaa Mana Jireenyaa Kondominiyeemii",
      description:
        "Fedhii mana jireenyaa jiraattoota galtee gadi aananiif fi giddugaleessaaf deebisuuf mana jireenyaa kondominiyeemii gatii madaalawaa ijaaruu.",
      category: "Misooma Hawaasummaa",
      status: "completed",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80",
      imageAlt: "Mana jireenyaa kondominiyeemii",
      location: "Iddoowwan jireenyaa ramadaman",
      completionDate: "2025",
    },
    {
      id: "proj-6",
      title: "Misooma Bu'uuraalee Turizimii",
      description:
        "Muuxannoo turizimii fooyyessuuf daandiiwwan qarqara haroo, iddoowwan ilaalaa, bakka bashannanaa fi buufata simattootaa ijaaruu.",
      category: "Misooma Dinagdee",
      status: "planned",
      image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&q=80",
      imageAlt: "Bu'uuraalee turizimii qarqara haroo",
      location: "Naannoo Hora fi Hora Bishooftuu",
      completionDate: "2027",
    },
  ],
  achievements: [
    {
      label: "Daandiiwwan Ijaaraman/Fooyya'an",
      value: "120",
      unit: "km",
      source: "Waajjira Bu'uuraalee Misoomaa Magaalaa",
    },
    {
      label: "Hammamtaa Bishaan Dhugaatii",
      value: "92",
      unit: "%",
      source: "Waajjira Bishaanii fi Qulqullinaa",
    },
    {
      label: "Mana Kondominiyeemii Kennaman",
      value: "3,200",
      unit: "gabatee",
      source: "Waajjira Misooma Mana Jireenyaa",
    },
    {
      label: "Hayyamoota Daldalaa Kennaman",
      value: "1,450",
      unit: "hayyama",
      source: "Waajjira Daldalaa fi Industirii",
    },
    {
      label: "Simannaa Turistootaa (Waggaa)",
      value: "180,000",
      unit: "daawwattoota",
      source: "Waajjira Aadaa fi Turizimii",
    },
    {
      label: "Iddoo Magariisaa Misoome",
      value: "45",
      unit: "heektaara",
      source: "Waajjira Eegumsa Naannoo",
    },
  ],
  futureDirection: {
    title: "Kallattii Misooma Gara Fuulduraa",
    description: "Hawwii misooma yeroo giddugaleessaa fi dheeraa bulchiinsaa, hayyama mootummaa fi qabeenya walitti qabuu irratti hundaa'e.",
    priorities: [
      {
        title: "Jijjiirama Magaalaa Ammayyaa",
        description:
          "Teeknoolojii dijitaalaa bulchiinsa magaalaa keessatti makuu: tajaajila mootummaa elektirooniksii, sirna konkolaataa beekaa, bulchiinsa lafaa dijitaalaa fi murtoo odeeffannoo irratti hundaa'e.",
      },
      {
        title: "Dinagdee Marsoo Haroo Irratti Xiyyeeffatte",
        description:
          "Moodela dinagdee itti fufiinsa qabu haroowwan bolkaa marsaa: turizimii naannoo, qurxummii itti fufiinsa qabu, ispoortii bishaanii, qorannoo fi barnoota, eegumsa naannoo cimaadhaan.",
      },
      {
        title: "Iddoo Industirii fi Loojistikii",
        description:
          "Dhihoo Finfinnee, expressway fi baaburaa fayyadamuun Bishooftuu akka buufata industirii fi loojistikii dorgommii qabu gabaa biyya keessaa fi alaaf ijaaruu.",
      },
      {
        title: "Mana Jireenyaa Hunda Dabalatu fi Fooyya'iinsa Naannoo",
        description:
          "Mana jireenyaa gatii madaalawaa babal'isuu, qubbeenyaa idilee hin taane mirga qabeenyaa fi tajaajila bu'uuraa waliin fooyyessuu, naannoo galtee walitti makame fi miilaan deemsifamuu dhiyeessuu.",
      },
      {
        title: "Ecosystemii Kalaqaa fi Hojii Dargaggootaa",
        description:
          "Iddoowwan kalaqaa, leenjii ogummaa fedhii gabaa waliin walsimu, inkubeeshinii dhaabbata haaraa fi sagantaalee hojii mootummaa hojii dargaggootaaf qophaa'aniif ijaaruu.",
      },
      {
        title: "Misooma Magaalaa Jijjiirama Qilleensaaf Obsaa",
        description:
          "Mala madaqsuu jijjiirama qilleensaa sectoroota hunda keessatti galchu: bu'uuraalee lolaa obsaa, bulchiinsa bishaanii gogaa deebisu, makaa humna haaromsaa fi sadarkaa ijaarsa magariisaa.",
      },
    ],
    disclaimer: "Kallattiin tarsiimoo kunneen hawwii bulchiinsaa fi dursa karoora agarsiisu. Pirojektota, sagantaa yeroo fi baajata adda ta'e adeemsa mootummaa barbaachisaa dhaan hayyama idilee barbaachisa. Kutaan kun waadaa yookaan mirkaneessa hojiirra oolmaa hin ta'u.",
  },
  testimonials: [
    {
      id: "dev-test-1",
      quote: "Pirojektota misoomaa keessatti guddinni dhugaa mul'ata. Fooyya'iinsi daandii fi mana jireenyaa mul'ataa fi garaagarummaa fidu.",
      author: "Meroon Girmaa",
      role: "Jiraattuu",
      company: "Magaalaa Xiqqaa 3 Bishooftuu",
      location: "Bishooftuu",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80",
      imageAlt: "Suuraa jiraattuu",
    },
    {
      id: "dev-test-2",
      quote: "Tarsiimoon misooma magaalaa kanaa dursa fi itti gaafatamummaa ifa ta'e waliin gaariitti karoorfame.",
      author: "Saaraa Joonson",
      role: "Invastara Idil-addunyaa",
      company: "East Africa Investments Ltd.",
      location: "Naayiroobii, Keeniyaa",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
      imageAlt: "Suuraa invastaraa",
    },
  ],
  partnersAndSponsors: [
    {
      id: "dev-partner-1",
      name: "Ejensii Bu'uuraalee Misoomaa Oromiyaa",
      type: "partner",
      description: "Qindeessaa bu'uuraalee misoomaa naannoo",
    },
    {
      id: "dev-partner-2",
      name: "Abbaa Taayitaa Misooma Magaalaa Bishooftuu",
      type: "partner",
      description: "Karoora misooma naannoo",
    },
    {
      id: "dev-sponsor-1",
      name: "Baankii Daldala Itoophiyaa",
      type: "sponsor",
      description: "Faayinaansii pirojektii",
    },
  ],
  gallery: [
    {
      id: "dev-gallery-1",
      src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
      alt: "Ijaarsa daandii",
      caption: "Fooyya'iinsa networkii daandii",
    },
    {
      id: "dev-gallery-2",
      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      alt: "Misooma mana jireenyaa",
      caption: "Mana jireenyaa kondominiyeemii",
    },
    {
      id: "dev-gallery-3",
      src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      alt: "Eegumsa haroo",
      caption: "Bulchiinsa hanqaaqqisa haroo",
    },
  ],
  upcomingEvents: [
    {
      id: "dev-event-1",
      title: "Guyyaa Marii Qooda Fudhattoota Misoomaa",
      date: "Sadaasa 2026",
      location: "Mana Maree Magaalaa Bishooftuu",
      description: "Marii waa'ee dursa misooma gara fuulduraa.",
    },
  ],
};

export default developmentData;
