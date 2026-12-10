import type { AdministrationData } from "@/lib/administration-data";
import baseData from "./en";

const administrationData: AdministrationData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "إدارة المدينة",
    description: "القيادة المؤسسية والهيكل التنظيمي والخدمات العامة والسلامة والمسؤوليات.",
  },
  leadership: [
    {
      ...baseData.leadership[0],
      title: "رئيس البلدية",
      bio: "يقود العمل التنفيذي لإدارة المدينة وينسق المكاتب القطاعية ويمثل بيشوفتو إقليمياً وفيدرالياً.",
    },
    {
      ...baseData.leadership[1],
      title: "نائبة رئيس البلدية",
      bio: "تدعم رئيس البلدية في المهام التنفيذية وتشرف على القطاعات الإدارية الرئيسية في المدينة.",
    },
    {
      ...baseData.leadership[2],
      title: "مدير المدينة (نموذج)",
      bio: "ينسق العمليات البلدية وتنفيذ البنية التحتية ومعايير الخدمات العامة في الأحياء.",
    },
    {
      ...baseData.leadership[3],
      title: "مديرة الاستثمار والسياحة (نموذج)",
      bio: "تقود تسهيل الاستثمار والترويج لسياحة البحيرات والشراكات الاستراتيجية للنمو المستدام.",
    },
  ],
};

export default administrationData;
