// Prototype localized copy; replace with verified translations before production.
import type { HomeData } from "@/lib/home-data";
import baseData from "./en";

const homeData: HomeData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    headline: "مدينة الثقافة والطبيعة والفرص",
    description:
      "تعرّف على بيشوفتو من خلال هويتها وثقافتها وإدارتها ومشاريعها التنموية ومعالمها السياحية.",
    primaryCta: { label: "استكشف بيشوفتو", href: "/about" },
    secondaryCta: { label: "فرص الاستثمار", href: "/invest" },
  },
  cityIntroduction: {
    ...baseData.cityIntroduction,
    title: "مدينة ذات هوية متفردة",
    description:
      "تقع بيشوفتو في إقليم أوروميا بإثيوبيا. يقدم هذا الموقع معلومات عن تاريخ المدينة وثقافتها وإدارتها وتنميتها ومعالمها.",
    link: { label: "اعرف المزيد عن بيشوفتو", href: "/about" },
  },
  atAGlance: [
    { label: "عدد السكان", value: "180,000+", source: "مكتب المالية الإقليمي" },
    { label: "المساحة", value: "196", unit: "km²", source: "المخطط الهيكلي" },
    { label: "الارتفاع", value: "1,920", unit: "m", source: "المسح الجغرافي" },
    { label: "البحيرات البركانية", value: "5", source: "المسح الجيولوجي" },
    { label: "المسافة عن أديس أبابا", value: "47", unit: "km", source: "الطريق السريع" },
    { label: "المستشفيات والمراكز", value: "12+", source: "مكتب الصحة" },
    { label: "المدارس والكليات", value: "65+", source: "مكتب التعليم" },
    { label: "المنتجعات والفنادق والقاعات", value: "40+", source: "مكتب السياحة" },
  ],
  leadershipHighlight: {
    ...baseData.leadershipHighlight,
    name: "مجلس إدارة المدينة",
    title: "القيادة والحوكمة",
    description: "تُدار المدينة من قبل رئيس البلدية ونائبه والمكاتب القطاعية لخدمة السكان والمستثمرين.",
    link: { label: "تعرّف على الإدارة", href: "/administration" },
  },
  developmentHighlights: [
    {
      ...baseData.developmentHighlights[0],
      title: "الإدارة المتكاملة لحوض البحيرات",
      description: "برنامج شامل لحماية وتأهيل النظام البيئي للبحيرات البركانية عبر صون التنوع الحيوي وإدارة الشواطئ.",
      category: "البيئة",
      location: "البحيرات البركانية الخمس",
    },
    {
      ...baseData.developmentHighlights[1],
      title: "تحديث شبكة الطرق الحضرية",
      description: "توسيع وتطوير الطرق الإسفلتية والشوارع المرصوفة وأنظمة الصرف وممرات المشاة.",
      category: "البنية التحتية",
      location: "عدة أحياء بالمدينة",
    },
    {
      ...baseData.developmentHighlights[2],
      title: "برنامج الإسكان الميسر",
      description: "إنشاء وحدات سكنية ميسرة لتلبية الطلب الحضري للأسر منخفضة ومتوسطة الدخل.",
      category: "التنمية الاجتماعية",
      location: "مواقع الإسكان المعتمدة",
    },
    {
      ...baseData.developmentHighlights[3],
      title: "تطوير البنية التحتية السياحية",
      description: "تطوير الممشى البحري على ضفاف البحيرات ومنصات المشاهدة ومراكز الزوار.",
      category: "التنمية الاقتصادية",
      location: "منطقتا بحيرة هورا وبيشوفتو",
    },
  ],
  testimonials: [
    {
      ...baseData.testimonials[0],
      quote: "تحولت بيشوفتو إلى مدينة ديناميكية تتميز بمعالم طبيعية خلابة وبيئة أعمال متنامية.",
      role: "صاحب عمل",
      location: "بيشوفتو",
    },
    {
      ...baseData.testimonials[1],
      quote: "كان مهرجان إيريتشا في بحيرة هورا تجربة لا تُنسى؛ الثقافة والضيافة والجمال الطبيعي هنا استثنائية.",
      role: "زائرة",
      location: "أديس أبابا",
    },
    {
      ...baseData.testimonials[2],
      quote: "كمستثمرة، توفر بيشوفتو مزيجاً مثالياً من الموقع الاستراتيجي والبنية التحتية وخطط التنمية الواضحة.",
      role: "مستثمرة دولية",
    },
  ],
  closingCta: {
    ...baseData.closingCta,
    title: "اكتشف المزيد عن بيشوفتو",
    description:
      "من بحيراتها البركانية الخلابة إلى ثقافتها النابضة بالحياة واقتصادها المتنامي، تقدم بيشوفتو فرصاً واعدة.",
    link: { label: "استكشف بيشوفتو", href: "/discover" },
  },
};

export default homeData;
