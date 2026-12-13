// Prototype localized copy; replace with verified official investment data before production.
import type { InvestData } from "@/lib/invest-data";
import baseData from "./en";

const investData: InvestData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "投资比绍夫图",
    description:
      "距亚的斯亚贝巴不足50公里的战略增长走廊——集综合交通、5G智慧城市、24/7城市安全与火山口湖旅游于一体。",
  },
  advantages: {
    ...baseData.advantages,
    title: "为什么选择比绍夫图",
    description: "毗邻首都的区位优势、持续升级的基础设施以及稳健的文旅与工业基础。",
  },
  connectivity: {
    ...baseData.connectivity,
    title: "综合交通互联",
    description: "高速公路、电气化铁路与国际航空走廊高效联通。",
  },
  facilitation: {
    ...baseData.facilitation,
    title: "一站式投资促进服务指南",
    description: "联系比绍夫图市政府投资服务窗口的参考指南。",
  },
};

export default investData;
