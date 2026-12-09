import type { Metadata } from "next";
import CollectionView from "@/components/articles/CollectionView";
import { OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "روایت مهندسی توسعه ERP",
  description: "روایت مستند توسعه ERP تولیدی، از اولین کامپوننت تا معماری سازمانی و برنامه‌ریزی تولید.",
  keywords: ["Software Engineering", "React", "TypeScript", "Frontend Architecture", "ERP", "مهدی دلاور", "معماری فرانت‌اند", "مهندسی نرم‌افزار", "توسعه ERP"],
  alternates: { canonical: "https://mahdidelavar.ir/fa/articles/collections/erp", languages: { en: "https://mahdidelavar.ir/articles/collections/erp", fa: "https://mahdidelavar.ir/fa/articles/collections/erp" } },
  openGraph: { images: [OG_IMAGE], title: "روایت مهندسی توسعه ERP | مهدی دلاور", description: "روایت مستند توسعه ERP تولیدی، از اولین کامپوننت تا معماری سازمانی و برنامه‌ریزی تولید.", url: "https://mahdidelavar.ir/fa/articles/collections/erp", locale: "fa_IR", alternateLocale: ["en_US"], type: "website" },
};

export default function ERPCollectionPage() { return <CollectionView language="fa" id="erp" />; }
