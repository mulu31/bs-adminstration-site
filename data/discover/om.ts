import type { DiscoverData } from "@/lib/discover-data";

const discoverData: DiscoverData = {
  hero: {
    title: "Bishooftuu daawwadhaa",
    description:
      "Iddoowwan turizimii, qabeenya aadaa, hawwattoota uumamaa fi carraa invastimantii Bishooftuu keessaa sakatta'aa.",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=80",
    imageAlt: "Haroowwan bolkaa fi mul'ata magaalaa Bishooftuu",
  },
  introduction: {
    title: "Iddoo Daawwannaa Fakkaataa Hin Qabne",
    description:
      "Bishooftuun bareedina uumamaa, qabeenya aadaa fi carraa dinagdee walitti makuu dhaan adda taate dhiyeessiti. Finfinnee irraa km 47 qofa fagaattu, haroowwan bolkaa shan isheetii mul'ata ajaa'ibaa uumuu dhaan waggaa guutuu daawwattoota harkisuu. Turizimii ala, Bishooftuun iddoo istiraateejikii qabdu, bu'uuraalee misoomaa fooyya'aa jiran fi naannoo daldalaa deeggarsa qabu waliin buufata invastimantii guddachaa jirti.",
    highlights: [
      "Haroowwan bolkaa shan adda ta'an",
      "Haala qilleensa madaalawaa waggaa guutuu",
      "Qabeenya aadaa Oromoo badhaadhaa",
      "Dhihoo Finfinnee fi buufata xiyyaaraa Boolee",
      "Bu'uura industirii fi daldalaa guddachaa jiru",
      "Iddoo daawwannaa dhuma torbanii fi walga'ii hawwataa",
    ],
  },
  tourismDestinations: [
    {
      id: "lake-hora",
      name: "Hora Arsadii",
      description:
        "Haroowwan bolkaa Bishooftuu keessatti guddaa fi beekamaa ta'e. Hora Arsadiin giddugala ayyaana Irreechaa waggaa waggaan itti kabajamu yoo ta'u, kumaatama lakkoofsa dhibbeentaa harkisa. Qarqarri haroo hoteloota, mana nyaataa, kireeffannaa bidiruu fi daandiiwwan deemaa dabalata. Akkasumas iddoo simbirroo barbaachisaa kan gosoota simbirroo biyya keessaa fi dhaabbataa garaagaraa qabu.",
      location: "Giddugala Bishooftuu",
      image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80",
      imageAlt: "Hora Arsadii iddoowwan qarqara haroo fi simbirroo waliin",
      visitorInfo: "Gara bidiruu, nyaata qarqara haroo, simbirroo ilaaluu, iddoo ayyaana Irreechaa (waggaa waggaan, Fulbaana/Onkololeessa)",
    },
    {
      id: "lake-bishoftu",
      name: "Hora Bishooftuu",
      description:
        "Qarqara misoomeen hoteloota, rizoorotii, mana nyaataa fi iddoowwan bashannanaa dhaan marfame haroo bolkaa bareedaa. Yeroo boqonnaa dhuma torbanii, walga'ii fi nyaata qarqara harooof jaallatamaa. Haroon kun bidiruuwwan qoonqoo, qurxummii qabuu fi iillaa gaarawwan naannoo agarsiisa.",
      location: "Giddugala Bishooftuu",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80",
      imageAlt: "Qarqara Hora Bishooftuu hoteloota fi mana nyaataa waliin",
      visitorInfo: "Jireenya rizoorotii, nyaata gaarii, iddoowwan walga'ii, bidiruu qoonqoo, iddoo boqonnaa dhuma torbanii",
    },
    {
      id: "lake-cheleleka",
      name: "Hora Cheleleka",
      description:
        "Haroo bolkaa yeroo muraasaa fi iddoo simbirroo barbaachisaa addunyaa irratti beekamaa. Yeroo roobaa, simbirroo bishaanii dhaabbataa fi dhaabbataa hin taane baay'ee kan fakkaatan flamingoo, pelekanii fi gosa biraa harkisa. Simbirroo ilaaltota fi suuraa uumamaa kaasaniif jannata. Yeroo gogaa irra caalaa gogu, amaloota geolojikaa addaa mul'isa.",
      location: "Gara bahaa giddugala magaalaa Bishooftuu",
      image: "https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=600&q=80",
      imageAlt: "Hora Cheleleka flamingoo fi simbirroo dhaabbataa waliin",
      visitorInfo: "Simbirroo ilaaluu (gara caalaatti Nofeembar–Bitootessa gaarii), suuraa uumamaa kaasuu, seenaa yeroodhaan, imala qajeelfama waliin gorfama",
    },
    {
      id: "lake-kilole",
      name: "Hora Kiloolee",
      description:
        "Iddoo turizimii ijoorraa fagaattee naannoo tasgabbaa'aa dhiyeessu haroo bolkaa xixiqqaa fi caalaatti of irratti callise. Bosona akashiyaadhaan marfamaa, deemaa uumamaa, simbirroo ilaaluu fi yaadannoo tasgabbaa'aa carraa kenna. Tajaajilli misoomaa xiqqaan amala uumamaa isaa eega.",
      location: "Kibba Bishooftuu",
      image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80",
      imageAlt: "Hora Kiloolee bosona uumamaa keessatti",
      visitorInfo: "Deemaa uumamaa, simbirroo ilaaluu, bashannana tasgabbaa'aa, tajaajila daangeffamaa",
    },
    {
      id: "lake-green",
      name: "Hora Budaa (Magariisa)",
      description:
        "Naannoo sana keessatti Hora Magariisa yookaan Budaa jedhamuun beekama; haroon bolkaa kun halluu bishaanii addaa sababa algaa fi qabeenya mineraalii irraa qabaata. Haroon fi naannoon isaa haala sirna uumamaa addaa dhiyeessa. Argannoon iddoo kanaa haroowwan giddugalaa waliin yoo madaalame daangeffamaa ta'uu danda'a.",
      location: "Naannoo Budaa, Bishooftuu",
      image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80",
      imageAlt: "Hora Budaa halluu isaa adda ta'een",
      visitorInfo: "Fedhii sirna uumamaa, suuraa kaasuu, haala argannoo naannoo sanaa mirkaneessaa",
    },
    {
      id: "babogaya",
      name: "Babogaya Hora fi Naannoo Rizoorotii",
      description:
        "Bishooftuu dhiyootti argama; naannoon Babogaya haroo fi iddoowwan rizoorotii Humnaan Qilleensaa Itoophiyaan bulchaman of keessatti qabata. Jireenya, nyaata, iddoowwan walga'ii fi sochii bashannanaa naannoo nagaa fi gaariitti kunuunfamuu keessatti dhiyeessa. Boqonnaa fi walga'iiwwaan jaallatamaa.",
      location: "Bishooftuu dhiyootti (naannoo Debre Zeyit)",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80",
      imageAlt: "Hora Babogaya fi iddoowwan rizoorotii",
      visitorInfo: "Jireenya rizoorotii, iddoowwan walga'ii, bashannana, duraan dursee iddoo qabachuun barbaachisuu danda'a",
    },
  ],
  cultureHeritage: {
    title: "Aadaa fi Qabeenya Seenaa",
    description:
      "Eenyummaan aadaa Bishooftuu duudhaa Oromoo irratti hundaa'a; qabeenya aadaa Itoophiyaa garaagaraa immoo ni fudhatti. Magaalaan kun iddoo aadaa lubbu qabuu kan duudhaan durii fi jireenya magaalaa ammayyaa itti wal argu dha.",
    aspects: [
      {
        title: "Ayyaana Irreechaa",
        description:
          "Ayyaanni galata Oromoo waggaa waggaan (Irreechaa) Hora Arsadii irratti kabajama, yeroo baay'ee Fulbaana yookaan Onkololeessa. Walga'iiwwan aadaa gurguddoo Itoophiyaa keessaa tokko waan ta'eef hirmaattoota biyya guutuu fi diyaaspooooraa irraa harkisa. Ayyaanni kun kadhaa aadaa, eebba, muuziqaa, shubbisa fi agarsiisa aadaa of keessatti qabata.",
        image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&q=80",
        imageAlt: "Kabaja Irreechaa Hora Arsadii irratti",
      },
      {
        title: "Muuziqaa fi Shubbisa Aadaa",
        description:
          "Duudhaan muuziqaa Oromoo kanneen akka shagayoo, dhaantoo fi geerarsaa ayyaana aadaa, cidhaa fi kabajaa irratti dhiyaatu. Meeshaaleen aadaa (kiraar, masaankoo, waashint) unaalee sagalee adda ta'an waliin deemu. Gareen aadaa duudhaa kanneen eegaa fi agarsiisa.",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80",
        imageAlt: "Agarsiisa muuziqaa fi shubbisa Oromoo aadaa",
      },
      {
        title: "Ogummaa Harkaa fi Aartii",
        description:
          "Ogeeyyiin harkaa naannoo sanaa ogummaa aadaa oomishu: uffata hophaa'aa (sabbaa, qoloo), oomisha suphee, hojii gogaa, hojii hambaafii fi faaya. Gabaa fi iddoowwan aadaa oomishaalee kana agarsiisu, ogeeyyiif galii fi aadaaf itti fufiinsa kenna.",
        image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80",
        imageAlt: "Ogummaa harkaa fi uffata Oromoo aadaa",
      },
      {
        title: "Iddoowwan Seenaa",
        description:
          "Bishooftuun fi naannoon isaa iddoowwan seenaa yeroo garaagaraa irraa hafan qaba: iddoowwan gadaa Oromoo aadaa, gamoowwan yeroo Xaaliyaanii, iddoowwan amantaa (waaqeffannaa, masgiida) fi yaadannoo. Iddoowwan kunneen sadarkaa seenaa magaalaa kana bocan calaqqisiisu.",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80",
        imageAlt: "Gamoo seenaa Bishooftuu keessatti",
      },
      {
        title: "Qabeenya Nyaataa",
        description:
          "Aadaa nyaata magaalaa kanaa nyaata qurxummii haroo addaa (tilapiyaa, kaatfiish akkaataa garaagaraan qophaa'e), nyaata aadaa Oromoo (buddeena, ittoo, marqaa, anchottee) fi nyaata bu'uuraa Itoophiyaa walitti maka. Manneen nyaataa qarqara haroo qurxummii haaraa masalaa naannoo fi injeraa waliin dhiyeessuun beekamoo.",
        image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&q=80",
        imageAlt: "Nyaata qurxummii aadaa haroowwan Bishooftuu irraa",
      },
    ],
  },
  investmentOpportunities: [
    {
      sector: "Turizimii fi Keessummeessummaa",
      description:
        "Haroowwan bolkaa, qilleensi fi dhihoo Finfinnee Bishooftuu bu'uuraalee turizimii dandeettii gaafannoo cimaa uumu. Carraan sanaan hunda keessatti jira.",
      details: [
        "Qarqara haroo irratti lodoo naannoo fi hoteloota butiikii",
        "Iddoowwan walga'ii fi boqonnaa maamiltoota korporaatiikaa fi mootummaaf",
        "Iddoowwan ispoortii bishaanii fi bashannanaa (kaayaakii, dooni shaafaa, qurxummii qabuu)",
        "Iddoowwan turizimii aadaa (muuzeeyumoota, iddoowwan aadaa, ganda ogummaa harkaa)",
        "Bu'uuraalee simbirroo ilaaluu fi turizimii uumamaa",
      ],
    },
    {
      sector: "Qophaa'ina Oomisha Qonnaa fi Industirii Salphaa",
      description:
        "Naannoon qonnaa marsaa isaa midhaan, kuduraa, fuduraa, biqiltuu fi beeyladaa oomisha. Dandeettii lafa industirii fi fooyya'iinsa bu'uuraalee misoomaa waliin makamee, sectorichi carraa qophaa'inaa dhiyeessa.",
      details: [
        "Daakuu midhaan dhaqaa fi qophaa'ina midhaanii",
        "Qophaa'ina fuduraa fi kuduraa (cuunfaa, nyaata itti fufiinsa qabu, oomisha goggogaa)",
        "Qophaa'ina aannanii fi foonii",
        "Oomisha nyaata beeyladaa",
        "Meeshaalee ijaarsaa (simintoo, seeraamikii, hojii sibiilaa)",
      ],
    },
    {
      sector: "Misooma Daldalaa fi Qabeenya Lafaa",
      description:
        "Magaalessummaa saffisaa fi guddinni uummataa iddoo daldalaa, mana jireenyaa fi misooma walitti makameef gaafannoo uumu.",
      details: [
        "Mana gurgurtaa fi gamoowwan gurgurtaa",
        "Misooma walitti makame (jireenya + daldala)",
        "Pirojektota mana jireenyaa gatii madaalawaa (walitti dhufeenya mootummaa fi dhuunfaa)",
        "Mana jireenyaa barattootaa fi hojjettootaa dhaabbilee barnootaa dhiyootti",
        "Misooma parka industirii fi iddoo loojistikii",
      ],
    },
    {
      sector: "Barnoota fi Misooma Dandeettii",
      description:
        "Bishooftuu fi naannoo isaa keessatti yuunivarsiitota hedduu fi dhaabbilee leenjii ogummaa fi teeknikaa waan jiraniif, tajaajila barnootaa dabalataa gaafannoon jira.",
      details: [
        "Dhaabbilee barnoota olaanaa dhuunfaa (sagantaalee mirkanaa'an)",
        "Iddoowwan leenjii ogummaa addaa (teeknoolojii odeeffannoo fi qunnamtii, keessummeessummaa, ogummaa teeknikaa)",
        "Mana barumsa afaanii (Ingiliffa, afaanota idil-addunyaa)",
        "Iddoowwan qorannoo fi misoomaa (qonna, naannoo, xiyyaara)",
      ],
    },
    {
      sector: "Tajaajila Fayyaa",
      description:
        "Uummanni guddachaa jiru fi gaheen rifeeraalii naannoo tajaajila fayyaa addaaf gaafannoo uumu.",
      details: [
        "Kiliinikoota addaa (kardiyoolojii, onkoolojii, ortoopedikii, daayalisis)",
        "Iddoowwan suuraa fayyaa fi laaboraatoorii",
        "Iddoowwan da'umsaa fi daa'immanii",
        "Telemedisiinii fi waltajjii fayyaa dijitaalaa",
      ],
    },
  ],
  businessEnvironment: {
    title: "Naannoo Daldalaa",
    description:
      "Bishooftuun invastaroota fi daldalaaf faayidaalee istiraateejikii walitti makuu dhiyeessiti.",
    factors: [
      {
        title: "Iddoo Istiraateejikii",
        description:
          "Finfinnee irraa daandii saffisaa dhaan km 47; buufata xiyyaaraa idil-addunyaa Boolee irraa km 38; karaa dinagdee fi baaburaa Finfinnee–Jibuutii irratti. Gabboota biyya keessaa fi idil-addunyaaf argannoo kallattii.",
      },
      {
        title: "Bu'uuraalee Misoomaa",
        description:
          "Networkii daandii fooyya'aa jiru, ellektirikii amanamaa (gridii biyyaalessa waliin walqabate), sirna bishaanii fi qulqullinaa babal'achaa jiru, walqunnamtii dijitaalaa guddachaa jiru (fibar ooptik) fi dhihoo buufata goggogaa Moojoo.",
      },
      {
        title: "Humna Hojjettootaa",
        description:
          "Yuunivarsiitii Saayinsii fi Teeknoolojii Adaamaa, Yuunivarsiitii Xiyyaaraa Siivilii Itoophiyaa, koolleejjota leenjii ogummaa fi teeknikaa irraa eebbifamtoota argachuu akkasumas humna hojjettootaa leenjifamaa fi walakkaa-leenjifamaa guddachaa jiru argachuu. Baasii hojjetaa dorgommii qabu.",
      },
      {
        title: "Deeggarsa fi Mirkana",
        description:
          "Mirkannoon invastimantii Itoophiyaa hojiirra oola (boqonnaa gibiraa, seeraan alaa meeshaalee kaappitaalaa galchuu, kasaaraa darbaa). Bulchiinsi magaalaa mijataa taasisuu dhiyeessa: argannoo lafaa, deeggarsa hayyamaa, walqabsiisa tajaajilaa fi tajaajila booda deebii.",
      },
      {
        title: "Qulqullina Jireenyaa",
        description:
          "Haalli qilleensa madaalawaa, naannoo bareedaa, iddoowwan bashannanaa, mana barumsaa idil-addunyaa, dhaabbilee fayyaa fi hawaasa alagaa guddachaa jiru Bishooftuu hojjetaa cimaa tursiisuuf hawwataa godhu.",
      },
    ],
  },
  gallery: [
    {
      id: "gallery-1",
      src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80",
      alt: "Iillaa magaalaa Bishooftuu xiyyaara irraa haroowwan bolkaa fi caasaa magaalaa agarsiisu",
      caption: "Bishooftuu ol irraa ilaalamee — magaalaa haroowwanii",
    },
    {
      id: "gallery-2",
      src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80",
      alt: "Aduun Hora Arsadii irratti seenu",
      caption: "Hora Arsadii yeroo aduun seenu",
    },
    {
      id: "gallery-3",
      src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80",
      alt: "Qarqara Hora Bishooftuu hoteloota fi mana nyaataa waliin",
      caption: "Qarqara Hora Bishooftuu",
    },
    {
      id: "gallery-4",
      src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80",
      alt: "Kabaja ayyaana Irreechaa Hora Arsadii irratti",
      caption: "Ayyaana galata Irreechaa waggaa waggaan",
    },
    {
      id: "gallery-5",
      src: "https://images.unsplash.com/photo-1652547090917-4be617c71303?w=600&q=80",
      alt: "Flamingoo fi simbirroo dhaabbataa Hora Cheleleka irratti",
      caption: "Simbirroo Hora Cheleleka irratti",
    },
    {
      id: "gallery-6",
      src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80",
      alt: "Daandii giddugala magaalaa Bishooftuu",
      caption: "Giddugala magaalaa Bishooftuu",
    },
    {
      id: "gallery-7",
      src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&q=80",
      alt: "Gabaa aadaa Bishooftuu keessatti argamu",
      caption: "Iillaa gabaa naannoo",
    },
    {
      id: "gallery-8",
      src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80",
      alt: "Pirojektii misooma magaalaa adeemsa irra jiru",
      caption: "Misooma bu'uuraalee",
    },
    {
      id: "gallery-9",
      src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80",
      alt: "Agarsiisa aadaa Oromoo",
      caption: "Kabaja qabeenya aadaa",
    },
  ],
  testimonials: [
    {
      id: "disc-test-1",
      quote: "Haroowwan bolkaan ajaa'iboo dha. Irreechaan Hora Arsadii irratti kabajamu muuxannoo aadaa ol'aanaa dha.",
      author: "Hanna Wolde",
      role: "Daawwattuu",
      company: "Visit Ethiopia Travel",
      location: "Finfinnee",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      imageAlt: "Suuraa daawwattuu",
    },
    {
      id: "disc-test-2",
      quote: "Carraan invastimantii Bishooftuu dhugaa dha. Magaalaan saffisaan guddachaa jirti, iddoo istiraateejikii cimaa qabdi.",
      author: "Sarah Johnson",
      role: "Invastara Idil-addunyaa",
      company: "East Africa Investments Ltd.",
      location: "Naayiroobii, Keeniyaa",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80",
      imageAlt: "Suuraa invastaraa",
    },
  ],
  partnersAndSponsors: [
    {
      id: "disc-partner-1",
      name: "Waajjira Turizimii Oromiyaa",
      type: "partner",
      website: "https://tourism.oregia.gov.et",
      description: "Beeksisa turizimii",
    },
    {
      id: "disc-partner-2",
      name: "Waltajjii Invastimantii Afrikaa Bahaa",
      type: "partner",
      website: "https://eastafricainvestmentforum.com",
      description: "Mijataa invastimantii",
    },
    {
      id: "disc-sponsor-1",
      name: "Ethio Telecom",
      type: "sponsor",
      description: "Bu'uuraalee turizimii dijitaalaa",
    },
  ],
  upcomingEvents: [
    {
      id: "disc-event-1",
      title: "Ayyaana Irreechaa",
      date: "Fulbaana 2026",
      location: "Hora Arsadii",
      description: "Ayyaana galata Oromoo waggaa waggaan.",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      imageAlt: "Ayyaana Irreechaa",
    },
    {
      id: "disc-event-2",
      title: "Waltajjii Invastimantii Bishooftuu",
      date: "Onkololeessa 2026",
      location: "Mana Maree Magaalaa Bishooftuu",
      description: "Invastaroonni fi hawaasni daldalaa wal argan.",
    },
  ],
  hospitalityDirectory: [
    {
      id: "hosp-1",
      name: "Naannoo Rizoortiiwwanii fi Ispaa Qarqara Haroo",
      category: "Rizoortiiwwan",
      location: "Qarqara Haroo Kuriftuu fi Bishooftuu",
      description:
        "Rizoortiiwwan qarqara haroo tajaajila bultii, ispaa, yaabbannoo doonii fi nyaata qopheessan.",
      highlights: ["Kutaalee qarqara haroo", "Ispaa fi boqonnaa", "Tajaajila doonii"],
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
      imageAlt: "Rizoortii qarqara haroo",
    },
    {
      id: "hosp-2",
      name: "Hoteelota Wiirtuu Magaalaa",
      category: "Hoteelota",
      location: "Wiirtuu Bishooftuu fi Sarara Daandii Saffisaa",
      description:
        "Hoteelota daldalaa fi maatii waajjiraalee bulchiinsaa fi geejjibaatti dhiyoo ta’an.",
      highlights: ["Tajaajila 24/7", "Intarneetii saffisaa", "Dhiyeenya daandii"],
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      imageAlt: "Hoteela ammayyaa",
    },
    {
      id: "hosp-3",
      name: "Galmawwan Walgahii fi Qophii Bishooftuu",
      category: "Galmawwan Walgahii",
      location: "Wiirtuu Magaalaa fi Sarara Horaa",
      description:
        "Galmawwan walgahii, koonfiransii biyyaalessaa fi sagantaalee hawaasaa keessummeessan.",
      highlights: ["Teessoo bal’aa", "Meeshaalee sagalee fi suuraa", "Bakka dhaabbii konkolaataa"],
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
      imageAlt: "Galma walgahii",
    },
    {
      id: "hosp-4",
      name: "Paarkiiwwan Qarqara Haroo fi Iddoowwan Boqonnaa",
      category: "Boqonnaa fi Bashannana",
      location: "Hora Arsadii fi Baabogaayaa",
      description:
        "Iddoowwan magariisaa qarqara haroo deemsa miilaa, boqonnaa maatii fi daawwannaa simbirrootaaf banaa ta’an.",
      highlights: ["Dhaqqabummaa qarqara haroo", "Bakka boqonnaa gaaddisa qabu", "Ilaalcha uumamaa"],
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      imageAlt: "Paarkii qarqara haroo",
    },
  ],
  stats: [
    { label: "Haroowwan Bolkaa", value: "5", source: "Qorannoo Geolojii Itoophiyaa" },
    { label: "Hawwattoota Turizimii", value: "12+", source: "Waajjira Aadaa fi Turizimii" },
    { label: "Daawwattoota Waggaa", value: "180,000+", source: "Istaatistiksii Turizimii" },
    { label: "Sectoroota Invastimantii", value: "6", source: "Waajjira Daldalaa fi Industirii" },
  ],
};

export default discoverData;
