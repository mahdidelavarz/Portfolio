import { seriesChapters, seriesPlan } from "./series";
export const articleCollections = [
  {
    id: "erp",
    title: { en: "ERP Engineering Journal", fa: "روایت مهندسی توسعه ERP" },
    summary: {
      en: "From the first component to enterprise architecture: the documented development of a manufacturing ERP, including shared tables, PageShell, workflows and production planning.",
      fa: "از اولین کامپوننت تا معماری سازمانی؛ روایت مستند توسعه ERP تولیدی، شامل جدول‌های مشترک، PageShell، گردش کار و برنامه‌ریزی تولید.",
    },
    chapters: seriesChapters,
    plan: seriesPlan,
  },
] as const;
export function getArticleCollection(id: string) {
  return articleCollections.find(collection => collection.id === id);
}
