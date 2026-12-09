import type { Metadata } from "next";
import ArticlesIndexView from "@/components/articles/ArticlesIndexView";
import { OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "روایت مهندسی توسعه ERP",
  description: "روایت مستند توسعه یک ERP تولیدی، از React و TypeScript تا معماری فرانت‌اند، گردش کار و برنامه‌ریزی تولید.",
  keywords: ["ERP", "React", "TypeScript", "Frontend Architecture", "Engineering Journal", "مهدی دلاور", "توسعه ERP", "معماری فرانت‌اند", "برنامه‌نویسی React", "نرم‌افزار سازمانی"],
  alternates: { canonical: "https://mahdidelavar.ir/fa/articles", languages: { en: "https://mahdidelavar.ir/articles", fa: "https://mahdidelavar.ir/fa/articles" } },
  openGraph: { images: [OG_IMAGE], title: "روایت مهندسی توسعه ERP | Mahdi Delavar", description: "روایت مستند توسعه یک ERP تولیدی، از React و TypeScript تا معماری فرانت‌اند، گردش کار و برنامه‌ریزی تولید.", url: "https://mahdidelavar.ir/fa/articles", locale: "fa_IR", alternateLocale: ["en_US"], type: "website" },
};

export default function PersianArticlesPage() {
  return <ArticlesIndexView language="fa" />;
}

