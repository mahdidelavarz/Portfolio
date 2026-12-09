import type { Metadata } from "next";
import ArticlesIndexView from "@/components/articles/ArticlesIndexView";
import { OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "مقاله‌های مهندسی",
  description: "مقاله‌های فنی و روایت توسعه نرم‌افزار؛ معماری فرانت‌اند، پروژه‌های مستقل و تجربه توسعه ERP.",
  keywords: ["Software Engineering", "React", "TypeScript", "Frontend Architecture", "ERP", "مهدی دلاور", "معماری فرانت‌اند", "مهندسی نرم‌افزار", "توسعه ERP"],
  alternates: { canonical: "https://mahdidelavar.ir/fa/articles", languages: { en: "https://mahdidelavar.ir/articles", fa: "https://mahdidelavar.ir/fa/articles" } },
  openGraph: { images: [OG_IMAGE], title: "مقاله‌های مهندسی | مهدی دلاور", description: "مقاله‌های فنی و روایت توسعه نرم‌افزار؛ معماری فرانت‌اند، پروژه‌های مستقل و تجربه توسعه ERP.", url: "https://mahdidelavar.ir/fa/articles", locale: "fa_IR", alternateLocale: ["en_US"], type: "website" },
};

export default function ArticlesPage() { return <ArticlesIndexView language="fa" />; }
