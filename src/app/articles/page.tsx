import type { Metadata } from "next";
import ArticlesIndexView from "@/components/articles/ArticlesIndexView";
import { OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Engineering Articles",
  description: "Technical articles and software development stories on frontend architecture, engineering decisions, ERP and independent projects.",
  keywords: ["Software Engineering", "React", "TypeScript", "Frontend Architecture", "ERP", "مهدی دلاور", "معماری فرانت‌اند", "مهندسی نرم‌افزار", "توسعه ERP"],
  alternates: { canonical: "https://mahdidelavar.ir/articles", languages: { en: "https://mahdidelavar.ir/articles", fa: "https://mahdidelavar.ir/fa/articles" } },
  openGraph: { images: [OG_IMAGE], title: "Engineering Articles | Mahdi Delavar", description: "Technical articles and software development stories on frontend architecture, engineering decisions, ERP and independent projects.", url: "https://mahdidelavar.ir/articles", locale: "en_US", alternateLocale: ["fa_IR"], type: "website" },
};

export default function ArticlesPage() { return <ArticlesIndexView language="en" />; }
