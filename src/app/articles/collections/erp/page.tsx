import type { Metadata } from "next";
import CollectionView from "@/components/articles/CollectionView";
import { OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "ERP Engineering Journal",
  description: "The documented evolution of a manufacturing ERP, from the first components to enterprise architecture and production planning.",
  keywords: ["Software Engineering", "React", "TypeScript", "Frontend Architecture", "ERP", "مهدی دلاور", "معماری فرانت‌اند", "مهندسی نرم‌افزار", "توسعه ERP"],
  alternates: { canonical: "https://mahdidelavar.ir/articles/collections/erp", languages: { en: "https://mahdidelavar.ir/articles/collections/erp", fa: "https://mahdidelavar.ir/fa/articles/collections/erp" } },
  openGraph: { images: [OG_IMAGE], title: "ERP Engineering Journal | Mahdi Delavar", description: "The documented evolution of a manufacturing ERP, from the first components to enterprise architecture and production planning.", url: "https://mahdidelavar.ir/articles/collections/erp", locale: "en_US", alternateLocale: ["fa_IR"], type: "website" },
};

export default function ERPCollectionPage() { return <CollectionView language="en" id="erp" />; }
