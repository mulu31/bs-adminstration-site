// Prototype localized copy; replace with verified translations before production.
import type { HomeData } from "@/lib/home-data";
import baseData from "./en";

const homeData: HomeData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    headline: "文化、自然与机遇之城",
    description:
      "全面了解比绍夫图的城市风貌、文化遗产、市政管理、发展建设与旅游投资机遇。",
    primaryCta: { label: "探索比绍夫图", href: "/about" },
    secondaryCta: { label: "投资机遇", href: "/invest" },
  },
  cityIntroduction: {
    ...baseData.cityIntroduction,
    title: "独具魅力的火山湖之城",
    description:
      "比绍夫图位于埃塞俄比亚奥罗米亚州，本网站为您呈现城市历史、文化、政务、发展与旅游资源。",
    link: { label: "了解更多关于比绍夫图", href: "/about" },
  },
  atAGlance: [
    { label: "常住人口", value: "180,000+", source: "奥罗米亚州财政局" },
    { label: "城市面积", value: "196", unit: "km²", source: "城市总体规划" },
    { label: "海拔高度", value: "1,920", unit: "m", source: "埃塞俄比亚地理调查" },
    { label: "火山口湖", value: "5", source: "埃塞俄比亚地质调查" },
    { label: "距亚的斯亚贝巴", value: "47", unit: "km", source: "阿达玛高速公路" },
    { label: "医院与卫生中心", value: "12+", source: "卫生局" },
    { label: "学校与学院", value: "65+", source: "教育局" },
    { label: "度假村、酒店与会议厅", value: "40+", source: "旅游局" },
  ],
  leadershipHighlight: {
    ...baseData.leadershipHighlight,
    name: "市政府委员会",
    title: "市政领导与治理",
    description: "市政府由市长、副市长及各行业主管部门共同领导，服务市民与投资者。",
    link: { label: "了解市政府", href: "/administration" },
  },
  developmentHighlights: [
    {
      ...baseData.developmentHighlights[0],
      title: "火山口湖流域综合治理",
      description: "通过生态保护、岸线管理与社区参与，全面保护和修复五大火山口湖生态系统。",
      category: "生态环保",
      location: "五大火山口湖",
    },
    {
      ...baseData.developmentHighlights[1],
      title: "城市道路网络升级工程",
      description: "扩建和升级城市沥青道路、石板街道、排水系统与人行步道。",
      category: "基础设施",
      location: "多个城市分区",
    },
    {
      ...baseData.developmentHighlights[2],
      title: "保障性公寓住房计划",
      description: "建设经济适用公寓住房，满足城市中低收入居民的住房需求。",
      category: "社会发展",
      location: "规划住宅区",
    },
    {
      ...baseData.developmentHighlights[3],
      title: "旅游基础设施建设",
      description: "建设湖滨步道、观景平台、休闲设施与游客服务中心，提升旅游体验。",
      category: "经济发展",
      location: "霍拉湖与比绍夫图湖区",
    },
  ],
  testimonials: [
    {
      ...baseData.testimonials[0],
      quote: "比绍夫图已从宁静小镇蜕变为充满活力的城市，拥有世界级的火山口湖景观与不断成长的营商环境。",
      role: "企业主",
      location: "比绍夫图",
    },
    {
      ...baseData.testimonials[1],
      quote: "霍拉湖的伊雷查节令人难忘。比绍夫图的文化、热情好客与自然之美令人赞叹。",
      role: "游客",
      location: "亚的斯亚贝巴",
    },
    {
      ...baseData.testimonials[2],
      quote: "作为投资者，比绍夫图兼具战略区位、市场需求与完善的基础设施规划，极具吸引力。",
      role: "国际投资者",
    },
  ],
  closingCta: {
    ...baseData.closingCta,
    title: "发现更多比绍夫图",
    description:
      "从壮丽的火山口湖到充满活力的文化与增长中的经济，比绍夫图期待您的到访与投资。",
    link: { label: "探索比绍夫图", href: "/discover" },
  },
};

export default homeData;
