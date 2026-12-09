import type { Metadata } from "next";
import ArticlesIndexView from "@/components/articles/ArticlesIndexView";
import { OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "ERP Engineering Journal",
  description: "Follow the evolution of a manufacturing ERP, from React and TypeScript foundations to reusable frontend architecture, business workflows and production planning.",
  keywords: ["ERP", "React", "TypeScript", "Frontend Architecture", "Engineering Journal", "مهدی دلاور", "توسعه ERP", "معماری فرانت‌اند", "برنامه‌نویسی React", "نرم‌افزار سازمانی"],
  alternates: { canonical: "https://mahdidelavar.ir/articles", languages: { en: "https://mahdidelavar.ir/articles", fa: "https://mahdidelavar.ir/fa/articles" } },
  openGraph: { images: [OG_IMAGE], title: "ERP Engineering Journal | Mahdi Delavar", description: "Follow the evolution of a manufacturing ERP, from React and TypeScript foundations to reusable frontend architecture, business workflows and production planning.", url: "https://mahdidelavar.ir/articles", locale: "en_US", alternateLocale: ["fa_IR"], type: "website" },
};

export default function ArticlesPage() {
  return <ArticlesIndexView language="en" />;
}

