// Prototype copy and stock assets; replace with approved locale data before production.
import type { HomeData } from "@/lib/home-data";

const homeData: HomeData = {
  hero: {
    headline: "የባህል፣ የተፈጥሮና የዕድል ከተማ",
    description:
      "የቢሾፍቱን ማንነት፣ ባህል፣ አስተዳደር፣ ልማትና የጉብኝት ቦታዎች የሚያሳይ መረጃ በማግኘት ከተማዋን ይወቁ።",
    primaryCta: { label: "ቢሾፍቱን ያስሱ", href: "/about" },
    secondaryCta: { label: "የኢንቨስትመንት ዕድሎች", href: "/discover" },
    videoDesktopId: "tOma-dkY5r4",
    videoTabletId: "N8tnM9KyLos",
    videoMobileId: "URFc9rH1ACk",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
    imageAlt: "ሐይቆቹንና የከተማ ገጽታውን የሚያሳይ የቢሾፍቱ ሰፊ እይታ",
  },
  cityIntroduction: {
    title: "ልዩ ማንነት ያላት ከተማ",
    description:
      "ቢሾፍቱ በኢትዮጵያ ኦሮሚያ ክልል የምትገኝ ከተማ ናት። ይህ ድረ-ገጽ ስለ ከተማዋ ታሪክ፣ ባህል፣ አስተዳደር፣ ልማትና ሊጎበኙ ስለሚችሉ ቦታዎች መረጃ ያቀርባል።",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80",
    imageAlt: "የቢሾፍቱን ሐይቅና አረንጓዴ ዳርቻ የሚያሳይ ምስል",
    link: { label: "ስለ ቢሾፍቱ ተጨማሪ ይወቁ", href: "/about" },
  },
  atAGlance: [
    {
      label: "የሕዝብ ብዛት",
      value: "180,000+",
      source: "የኦሮሚያ ክልል የፋይናንስና ኢኮኖሚ ቢሮ",
    },
    {
      label: "ስፋት",
      value: "196",
      unit: "km²",
      source: "የከተማ መዋቅራዊ ዕቅድ",
    },
    {
      label: "ከፍታ",
      value: "1,920",
      unit: "m",
      source: "የኢትዮጵያ መልክዓ ምድራዊ ጥናት",
    },
    {
      label: "የእሳተ ገሞራ ሐይቆች",
      value: "5",
      source: "የኢትዮጵያ የምድር ጥናት",
    },
    {
      label: "ከአዲስ አበባ ያለው ርቀት",
      value: "47",
      unit: "km",
      source: "አዲስ አበባ–አዳማ ፈጣን መንገድ",
    },
    {
      label: "ሆስፒታሎችና ጤና ጣቢያዎች",
      value: "12+",
      source: "የጤና ቢሮ (ጊዜያዊ)",
    },
    {
      label: "ትምህርት ቤቶችና ኮሌጆች",
      value: "65+",
      source: "የትምህርት ቢሮ (ጊዜያዊ)",
    },
    {
      label: "ሪዞርቶች፣ ሆቴሎችና አዳራሾች",
      value: "40+",
      source: "የቱሪዝም ቢሮ (ጊዜያዊ)",
    },
    {
      label: "የባቡርና የአውቶቡስ ጣቢያዎች",
      value: "ባቡር + አውቶቡስ",
      source: "ኢትዮ-ጅቡቲ ባቡርና ተርሚናሎች",
    },
  ],
  leadershipHighlight: {
    name: "የከተማ አስተዳደር ምክር ቤት",
    title: "አመራርና አስተዳደር",
    description:
      "የከተማ አስተዳደሩ በከተማ ምክር ቤት የተመረጠ ከንቲባ ይመራል፤ በምክትል ከንቲባዎችና በዘርፍ ቢሮዎች ይደገፋል። ስለ አመራር አወቃቀሩና ስለ ተቋማዊ ኃላፊነቶች ይወቁ።",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80",
    imageAlt: "የከተማ አመራር ስብሰባ",
    link: { label: "አስተዳደሩን ያውቁ", href: "/administration" },
    show: true,
  },
  developmentHighlights: [
    {
      id: "dev-1",
      title: "የሐይቅ ተፋሰስ አጠቃላይ አስተዳደር",
      description:
        "የብክለት ቁጥጥር፣ የዳርቻ አስተዳደር፣ የብዝሃ ሕይወት ጥበቃና የማኅበረሰብ ተሳትፎ በማካሄድ የእሳተ ገሞራ ሐይቆችን ሥነ-ምህዳር ለመጠበቅና ለማሻሻል የተዘጋጀ አጠቃላይ ፕሮግራም።",
      category: "አካባቢ",
      status: "ongoing",
      image: "https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=800&q=80",
      imageAlt: "የሐይቅ ዳርቻ የሚያሳይ ምስል",
      location: "አምስቱ የእሳተ ገሞራ ሐይቆች በሙሉ",
    },
    {
      id: "dev-2",
      title: "የከተማ መንገድ መረብ ማሻሻያ",
      description:
        "አስፋልት መንገዶችን፣ የድንጋይ አጠራር ጎዳናዎችን፣ የውሃ ማፋሰሻ ሥርዓቶችንና የእግረኛ መንገዶችን ጨምሮ የከተማዋን የመንገድ መረብ ማሻሻልና ማስፋፋት።",
      category: "መሠረተ ልማት",
      status: "ongoing",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      imageAlt: "የመንገድ ግንባታ መሣሪያ የሚያሳይ ምስል",
      location: "በርካታ ንዑስ ከተሞች",
    },
    {
      id: "dev-3",
      title: "የኮንዶሚኒየም መኖሪያ ቤት ፕሮግራም",
      description:
        "ለዝቅተኛና መካከለኛ ገቢ ነዋሪዎች የመኖሪያ ፍላጎትን ለመመለስ ተመጣጣኝ የኮንዶሚኒየም መኖሪያ ቤቶችን መገንባት።",
      category: "ማኅበራዊ ልማት",
      status: "completed",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      imageAlt: "የመኖሪያ ሕንፃ የሚያሳይ ምስል",
      location: "የተመደቡ የመኖሪያ ቦታዎች",
    },
    {
      id: "dev-4",
      title: "የቱሪዝም መሠረተ ልማት ልማት",
      description:
        "የጉብኝት ልምድን ለማሻሻል የሐይቅ ዳርቻ መንገዶችን፣ የመመልከቻ መድረኮችን፣ የመዝናኛ ተቋማትንና የጎብኚ ማዕከላትን ማዘጋጀት።",
      category: "ኢኮኖሚያዊ ልማት",
      status: "planned",
      image: "https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=800&q=80",
      imageAlt: "የሐይቅ ዳርቻ መርከብ ማረፊያ የሚያሳይ ምስል",
      location: "የሆራ ሐይቅና የቢሾፍቱ ሐይቅ አካባቢዎች",
    },
  ],
  discoverHighlights: [
    {
      id: "dest-1",
      name: "ሐይቅ ሆራ አርሰዲ",
      description:
        "በቢሾፍቱ ትልቁና በጣም የታወቀው የእሳተ ገሞራ ሐይቅ ነው፤ ለመዝናኛ፣ ለአእዋፍ ምልከታና ለዓመታዊው የኢሬቻ በዓል ተወዳጅ ነው።",
      location: "መሀል ቢሾፍቱ",
      image: "https://images.unsplash.com/photo-1652547090917-4be617c71303?w=800&q=80",
      imageAlt: "ሐይቅና ዛፎችን የሚያሳይ ምስል",
    },
    {
      id: "dest-2",
      name: "ሐይቅ ቢሾፍቱ",
      description:
        "በሆቴሎችና ሬስቶራንቶች የተከበበ፣ የጀልባ ጉዞ፣ ምግብና የሳምንት መጨረሻ እረፍት የሚያቀርብ ውብ የእሳተ ገሞራ ሐይቅ።",
      location: "መሀል ቢሾፍቱ",
      image: "https://images.unsplash.com/photo-1587437718616-20486eb36313?w=800&q=80",
      imageAlt: "በዛፎች የተከበበ የውሃ ዳርቻ የሚያሳይ ምስል",
    },
    {
      id: "dest-3",
      name: "ሐይቅ ቸሌሌቃ",
      description:
        "ወቅታዊ ሐይቅና አስፈላጊ የአእዋፍ መካሪ አካባቢ ናት፤ የሚፈልሱ አእዋፍንና የተፈጥሮ አፍቃሪዎችን ትስባለች።",
      location: "ቢሾፍቱ አቅራቢያ",
      image: "https://images.unsplash.com/photo-1616430303460-4051677b4388?w=800&q=80",
      imageAlt: "አረንጓዴ የሐይቅ ዳርቻ የሚያሳይ ምስል",
    },
    {
      id: "dest-4",
      name: "ሐይቅ ኪሎሌ",
      description:
        "ከዋና የቱሪስት አካባቢዎች ርቆ የተረጋጋ አካባቢ የሚያቀርብ ትንሽና ራሱን የተናጠለ የእሳተ ገሞራ ሐይቅ።",
      location: "ከቢሾፍቱ በስተደቡብ",
      image: "https://images.unsplash.com/photo-1616430303525-b70c1524c5cd?w=800&q=80",
      imageAlt: "በተረጋጋ ውሃ ላይ ያለ መርከብ ማረፊያ የሚያሳይ ምስል",
    },
  ],
  latestUpdates: {
    title: "የቅርብ ጊዜ ዝማኔዎች",
    description: "ከቢሾፍቱ ከተማ አስተዳደር የቅርብ ጊዜ ማስታወቂያዎች፣ ዜናዎችና ተቋማዊ ዝማኔዎች።",
    items: [
      {
        id: "update-1",
        title: "የሆራ ሐይቅ የኢሬቻ በዓል 2026",
        date: "ሴፕቴምበር 2026",
        category: "ባህል",
        summary:
          "ዓመታዊው የኢሬቻ ምስጋና በዓል በሆራ አርሰዲ ሐይቅ ይከበራል፤ ከመላው ኢትዮጵያና ከውጭ ሀገር የሚመጡ በመቶ ሺዎች የሚቆጠሩ ተሳታፊዎች ይጠበቃሉ።",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80",
        imageAlt: "የኢሬቻ በዓል ስንቅ",
        link: { label: "ተጨማሪ ያንብቡ", href: "/discover" },
      },
      {
        id: "update-2",
        title: "አዲስ የውሃ አቅርቦት ፕሮጀክት ተጀመረ",
        date: "ኦገስት 2026",
        category: "መሠረተ ልማት",
        summary:
          "ከተማዋ እያደጉ ያሉትን ሰፈሮች በአስተማማኝ ንጹሕ ውሃ ለማገልገል አዲስ የውሃ አቅርቦትና የንጽሕና ማስፋፊያ ፕሮጀክት ጀመረች።",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
        imageAlt: "የውሃ መሠረተ ልማት ግንባታ",
        link: { label: "ተጨማሪ ያንብቡ", href: "/development" },
      },
      {
        id: "update-3",
        title: "የኢንቨስትመንት ዕድል መንገድ ካርታ ተለቀቀ",
        date: "ጁላይ 2026",
        category: "ኢንቨስትመንት",
        summary:
          "የቢሾፍቱ ከተማ አስተዳደር ቱሪዝምን፣ የግብርና ምርት ማቀነባበርንና የኢንዱስትሪ ልማት ዘርፎችን የሚያሳይ አዲስ የኢንቨስትመንት ዕድል መንገድ ካርታ አውጥቷል።",
        link: { label: "ተጨማሪ ያንብቡ", href: "/discover" },
      },
    ],
    show: true,
  },
  testimonials: [
    {
      id: "test-1",
      quote:
        "ቢሾፍቱ ከጸጥተኛ ከተማነት ወደ ሕያው ከተማነት ተለውጣለች፤ ውብ የተፈጥሮ መስህቦችና እያደገ ያለ የንግድ አካባቢ አሏት። የእሳተ ገሞራ ሐይቆቿ በዓለም ደረጃ የሚገኙ ናቸው።",
      author: "አለሙ ተስፋዬ",
      role: "የንግድ ባለቤት",
      company: "የኦሮሚያ የእጅ ሥራ ንግድ",
      location: "ቢሾፍቱ",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      imageAlt: "የንግድ ባለቤት ፎቶ",
    },
    {
      id: "test-2",
      quote:
        "በሆራ ሐይቅ የተካሄደው የኢሬቻ በዓል የማይረሳ ተሞክሮ ነበር። የቢሾፍቱ ባህል፣ እንግዳ ተቀባይነትና የተፈጥሮ ውበት በእውነት ልዩ ናቸው።",
      author: "ሀና ወልደ",
      role: "ጎብኝ",
      company: "የኢትዮጵያ ጉብኝት የጉዞ አገልግሎት",
      location: "አዲስ አበባ",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
      imageAlt: "የጎብኚ ፎቶ",
    },
    {
      id: "test-3",
      quote:
        "እንደ ባለሀብት፣ ቢሾፍቱ ስትራቴጂያዊ ቦታ፣ እያደገ ያለ ፍላጎትና ጥራት ያለው መሠረተ ልማት አንድ ላይ የምታገኝ ናት። የከተማዋ የልማት ዕቅዶች በጥሩ ሁኔታ የተዋቀሩ ናቸው።",
      author: "ሳራ ጆንሰን",
      role: "ዓለም አቀፍ ባለሀብት",
      company: "የምስራቅ አፍሪካ ኢንቨስትመንት ኃ.የተ.የግ.ማ",
      location: "ናይሮቢ፣ ኬንያ",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
      imageAlt: "የባለሀብት ፎቶ",
    },
    {
      id: "test-4",
      quote:
        "የከተማ አስተዳደሩ ግልጽ ነው፤ ከዜጎች ጋርም ይነጋገራል። በዕቅድ ሂደት ውስጥ የማኅበረሰብ ተሳትፎ በግልጽ ይታያል፤ የልማት ፕሮጀክቶቹም እውነተኛ እድገት ያሳያሉ።",
      author: "መሮን ግርማ",
      role: "ነዋሪ",
      company: "የቢሾፍቱ ንዑስ ከተማ 3",
      location: "ቢሾፍቱ",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      imageAlt: "የነዋሪ ፎቶ",
    },
  ],
  partnersAndSponsors: [
    {
      id: "partner-1",
      name: "የኦሮሚያ ቱሪዝም ቢሮ",
      type: "partner",
      website: "https://tourism.oregia.gov.et",
      description: "የክልሉ የቱሪዝም ማስተዋወቅና ቅንጅት",
    },
    {
      id: "partner-2",
      name: "የምስራቅ አፍሪካ ኢንቨስትመንት መድረክ",
      type: "partner",
      website: "https://eastafricainvestmentforum.com",
      description: "የኢንቨስትመንት ማመቻቸትና የንግድ ትስስር",
    },
    {
      id: "partner-3",
      name: "የቢሾፍቱ የንግድ ምክር ቤት",
      type: "partner",
      description: "የአካባቢ ንግድ ድጋፍና የኢኮኖሚ ልማት",
    },
    {
      id: "sponsor-1",
      name: "ኢትዮ ቴሌኮም",
      type: "sponsor",
      description: "የዲጂታል መሠረተ ልማትና ተገናኝነት",
    },
    {
      id: "sponsor-2",
      name: "የኢትዮጵያ ንግድ ባንክ",
      type: "sponsor",
      description: "የፋይናንስ አገልግሎትና የኢኮኖሚ ልማት",
    },
    {
      id: "sponsor-3",
      name: "የኦሮሚያ ስርጭት መረብ",
      type: "sponsor",
      description: "ሚዲያና የሕዝብ መረጃ",
    },
  ],
  tour360: [
    {
      id: "tour-1",
      title: "ሐይቅ ሆራ አርሰዲ 360°",
      youtubeId: "dQw4w9WgXcQ",
      description: "በቢሾፍቱ በጣም የታወቀውን የእሳተ ገሞራ ሐይቅ የሚያሳይ አጠቃላይ እይታ።",
    },
    {
      id: "tour-2",
      title: "ሐይቅ ቢሾፍቱ 360°",
      youtubeId: "dQw4w9WgXcQ",
      description: "የቢሾፍቱ ሐይቅ ዳርቻ ሰፊ እይታ።",
    },
    {
      id: "tour-3",
      title: "የከተማዋ ማዕከል 360°",
      youtubeId: "dQw4w9WgXcQ",
      description: "በቢሾፍቱ የከተማ ማዕከል ዙሪያ ምናባዊ ጉዞ።",
    },
  ],
  videoGallery: [
    {
      id: "video-1",
      title: "ቢሾፍቱ፦ የሐይቆች ከተማ",
      youtubeId: "dQw4w9WgXcQ",
      description: "ስለ ቢሾፍቱ የእሳተ ገሞራ ሐይቆችና የከተማ ገጽታ አጠቃላይ እይታ።",
    },
    {
      id: "video-2",
      title: "በሆራ ሐይቅ የተካሄደው የኢሬቻ በዓል",
      youtubeId: "dQw4w9WgXcQ",
      description: "ዓመታዊው የኦሮሞ ምስጋና በዓል ክብረ በዓል።",
    },
    {
      id: "video-3",
      title: "የቢሾፍቱ የልማት ፕሮጀክቶች",
      youtubeId: "dQw4w9WgXcQ",
      description: "እየተካሄዱ ያሉና የተጠናቀቁ የልማት ሥራዎችን የሚያሳይ።",
    },
  ],
  upcomingEvents: [
    {
      id: "event-1",
      title: "የኢሬቻ ምስጋና በዓል",
      date: "ሴፕቴምበር 2026",
      location: "ሆራ አርሰዲ ሐይቅ፣ ቢሾፍቱ",
      description:
        "በባህላዊ ጸሎት፣ ሙዚቃ፣ ጭፈራና የባህል ትዕይንቶች የሚከበር ዓመታዊ የኦሮሞ ምስጋና በዓል።",
      image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      imageAlt: "የኢሬቻ በዓል",
    },
    {
      id: "event-2",
      title: "የቢሾፍቱ ኢንቨስትመንት መድረክ",
      date: "ኦክቶበር 2026",
      location: "የቢሾፍቱ ከተማ አዳራሽ",
      description:
        "ዓለም አቀፍና የአገር ውስጥ ባለሀብቶች የኢንቨስትመንት ዕድሎችን ለመመልመል ከከተማ አስተዳደሩ ጋር ይገናኛሉ።",
    },
    {
      id: "event-3",
      title: "የሆራ ሐይቅ የባህል ሳምንት",
      date: "ኖቬምበር 2026",
      location: "ሆራ ሐይቅና የከተማው ማዕከል",
      description:
        "የቢሾፍቱን ቅርስ የሚያከብሩ የባህል ትዕይንቶች፣ የእጅ ሥራ ዕይታና የሐይቅ ዳርቻ እንቅስቃሴዎች።",
    },
  ],
  gallery: [
    {
      id: "gallery-1",
      src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      alt: "የቢሾፍቱ የአየር ላይ እይታ፤ የእሳተ ገሞራ ሐይቆችንና የከተማ አቀማመጥን የሚያሳይ",
      caption: "ቢሾፍቱ ከላይ ሲታይ — የሐይቆች ከተማ",
    },
    {
      id: "gallery-2",
      src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      alt: "በሆራ አርሰዲ ሐይቅ ላይ የፀሐይ መጥለቅ",
      caption: "ሆራ ሐይቅ በፀሐይ መጥለቅ ሰዓት",
    },
    {
      id: "gallery-3",
      src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
      alt: "የቢሾፍቱ ሐይቅ ዳርቻ ከሆቴሎችና ሬስቶራንቶች ጋር",
      caption: "የቢሾፍቱ ሐይቅ ዳርቻ",
    },
    {
      id: "gallery-4",
      src: "https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=800&q=80",
      alt: "በቸሌሌቃ ሐይቅ የሚፈልሱ አእዋፍ",
      caption: "የቸሌሌቃ ሐይቅ አእዋፍ",
    },
    {
      id: "gallery-5",
      src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
      alt: "የከተማ ልማት ስብሰባ",
      caption: "የከተማ ልማት ዕቅድ",
    },
    {
      id: "gallery-6",
      src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
      alt: "ዘመናዊ የመኖሪያ ቤት ግንባታ",
      caption: "የኮንዶሚኒየም መኖሪያ ቤት ፕሮጀክት",
    },
  ],
  closingCta: {
    title: "ቢሾፍቱን የበለጠ ያስሱ",
    description:
      "ከሚያስደንቁ ሐይቆቿ እስከ ሕያው ባህሏና እያደገ ያለ ኢኮኖሚው ድረስ ቢሾፍቱ የምታቀርበው ብዙ ነገር አለው። ጉብኝትዎን ያቅዱ ወይም የኢንቨስትመንት ዕድሎችን ያስሱ።",
    link: { label: "ቢሾፍቱን ያስሱ", href: "/discover" },
  },
  faqs: [
    {
      question: "ቢሾፍቱ የት ትገኛለች?",
      answer: "ቢሾፍቱ በኢትዮጵያ ኦሮሚያ ክልል የምትገኝ ከተማ ናት። ስለ ከተማዋ ተጨማሪ መረጃ ለማግኘት «ስለ ቢሾፍቱ» የሚለውን ገጽ ይመልከቱ።",
    },
    {
      question: "በዚህ ድረ-ገጽ ምን መረጃ ማግኘት እችላለሁ?",
      answer: "ድረ-ገጹ ስለ ቢሾፍቱ ማንነት፣ የከተማ አስተዳደር፣ ልማት እና ሊጎበኙ ስለሚችሉ ቦታዎች መረጃ ይሰጣል።",
    },
    {
      question: "ድረ-ገጹ በምን ቋንቋዎች ይገኛል?",
      answer: "ድረ-ገጹ በእንግሊዝኛ፣ በአማርኛ እና በአፋን ኦሮሞ ይገኛል።",
    },
    {
      question: "በዚህ ድረ-ገጽ ማመልከቻ ማስገባት ወይም ክፍያ መፈጸም እችላለሁ?",
      answer: "አይቻልም። ይህ ድረ-ገጽ መረጃ ለማቅረብ ብቻ ነው፤ የመንግሥት ማመልከቻዎችን፣ ክፍያዎችን ወይም ሌሎች ግብይቶችን አያከናውንም።",
    },
  ],
};

export default homeData;
