import type { Metadata } from "next";
import Link from "next/link";
import ChallengeShell from "@/components/challenges/ChallengeShell";
import EnterpriseLab from "@/components/enterprise-lab/EnterpriseLab";
import { OG_IMAGE } from "@/lib/seo";
export const metadata: Metadata = {
 title:"Enterprise Frontend Lab",
 description:"Interactive React demos of enterprise table state, workflow permissions and editable schedules using synthetic data.",
 keywords:["React","TypeScript","ERP","Frontend Architecture","آزمایشگاه فرانت‌اند","معماری فرانت‌اند","گردش کار","مهدی دلاور"],
 alternates:{canonical:"https://mahdidelavar.ir/challenges/enterprise"},
 openGraph:{title:"Enterprise Frontend Lab",description:"Interactive enterprise frontend engineering scenarios.",url:"https://mahdidelavar.ir/challenges/enterprise",images:[OG_IMAGE]}
};
export default function EnterprisePage(){return <ChallengeShell wide><div dir="ltr" lang="en" className="py-8 sm:py-12"><Link href="/challenges" className="text-sm text-cyan-300 hover:underline">← Back to challenges</Link><header className="my-8 max-w-3xl"><p className="text-xs uppercase tracking-widest text-cyan-400">Interactive engineering demos</p><h1 className="mt-3 text-3xl font-black sm:text-5xl">Enterprise Frontend Lab</h1><p className="mt-4 leading-8 text-slate-400">Three architectural decisions inspired by real ERP development. All data and business rules are synthetic; these are local browser simulations, not a production ERP, benchmark or access-control system.</p></header><EnterpriseLab/></div></ChallengeShell>;}
