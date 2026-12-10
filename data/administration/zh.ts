import type { AdministrationData } from "@/lib/administration-data";
import baseData from "./en";

const administrationData: AdministrationData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "市政管理",
    description: "比绍夫图市政府领导架构、组织机构、公共服务、城市安全与机构职责。",
  },
  leadership: [
    {
      ...baseData.leadership[0],
      title: "市长",
      bio: "负责市政府全面行政工作，统筹各行业局并代表比绍夫图市对接州及联邦机构。",
    },
    {
      ...baseData.leadership[1],
      title: "副市长",
      bio: "协助市长开展行政工作，分管城市重点公共服务与行政部门。",
    },
    {
      ...baseData.leadership[2],
      title: "城市经理（示例）",
      bio: "统筹各分区市政运营、城市基础设施建设与日常公共服务标准。",
    },
    {
      ...baseData.leadership[3],
      title: "投资与旅游局负责人（示例）",
      bio: "推动一站式投资服务、火山湖旅游推广与公私合作项目落地。",
    },
  ],
};

export default administrationData;
