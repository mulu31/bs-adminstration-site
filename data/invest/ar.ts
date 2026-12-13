// Prototype localized copy; replace with verified official investment data before production.
import type { InvestData } from "@/lib/invest-data";
import baseData from "./en";

const investData: InvestData = {
  ...baseData,
  hero: {
    ...baseData.hero,
    title: "استثمر في بيشوفتو",
    description:
      "ممر نمو استراتيجي على بُعد أقل من 50 كم من أديس أبابا — يجمع بين النقل متعدد الوسائط، جاهزية المدن الذكية 5G، الأمان على مدار الساعة، وسياحة البحيرات البركانية.",
  },
  advantages: {
    ...baseData.advantages,
    title: "لماذا تستثمر في بيشوفتو؟",
    description: "قرب استراتيجي من العاصمة وبنية تحتية متنامية وقاعدة سياحية وصناعية واعدة.",
  },
  connectivity: {
    ...baseData.connectivity,
    title: "الربط متعدد الوسائط",
    description: "متصلة عبر الطريق السريع والسكك الحديدية الكهربائية وممر الطيران الدولي.",
  },
  facilitation: {
    ...baseData.facilitation,
    title: "دليل تسهيل الاستثمار (النافذة الواحدة)",
    description: "دليل تعريفي للتواصل مع مكتب الاستثمار في إدارة مدينة بيشوفتو.",
  },
};

export default investData;
