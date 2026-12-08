import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { OG_IMAGE } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study not found", robots: { index: false, follow: false } };
  const canonical = `https://mahdidelavar.ir/case-studies/${slug}`;
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical },
    keywords: [...study.tags, "Enterprise ERP", "Mahdi Delavar", "مهدی دلاور", "معماری فرانت‌اند", "نرم‌افزار سازمانی", "توسعه سیستم ERP"],
    openGraph: { type: "article", title: study.title, description: study.summary, url: canonical, images: [OG_IMAGE], locale: "en_US" },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-950 via-gray-950 to-blue-950 px-4 py-12 sm:px-6 md:py-20">
      <article className="mx-auto max-w-3xl text-slate-300">
        <Link href="/#projects" className="text-sm font-medium text-cyan-400 hover:underline">← Back to portfolio</Link>
        <header className="mt-8 border-b border-slate-700/50 pb-8">
          <p className="text-sm font-semibold text-cyan-400">Engineering case study · Enterprise ERP</p>
          <h1 className="mt-3 text-3xl font-bold text-white sm:text-5xl">{study.title}</h1>
          <p className="mt-4 text-lg leading-relaxed">{study.summary}</p>
          <p className="mt-4 text-sm text-slate-400">Mahdi Delavar · Petco</p>
        </header>
        <div className="space-y-8 py-8">
          <section><h2 className="mb-3 text-2xl font-semibold text-white">The problem</h2><p className="leading-relaxed">{study.problem}</p></section>
          <section><h2 className="mb-3 text-2xl font-semibold text-white">Engineering decision</h2><p className="leading-relaxed">{study.decision}</p></section>
          <section><h2 className="mb-3 text-2xl font-semibold text-white">Implementation</h2><ul className="list-disc space-y-2 pl-5 leading-relaxed">{study.implementation.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section className="rounded-2xl border border-cyan-400/20 bg-slate-800/40 p-5"><h2 className="mb-3 text-2xl font-semibold text-white">Outcome</h2><p className="leading-relaxed">{study.outcome}</p></section>
          <section><h2 className="mb-3 text-2xl font-semibold text-white">Trade-offs and lessons</h2><p className="leading-relaxed">{study.tradeoff}</p></section>
          <section className="border-t border-slate-700/50 pt-6"><h2 className="mb-3 text-lg font-semibold text-white">Development evidence</h2><p className="mb-3 text-sm text-slate-400">Public development-history records; proprietary ERP source is not included.</p><ul className="space-y-2">{study.sources.map((source) => <li key={source}><a href={`https://github.com/mahdidelavarz/ERP-dev-history/blob/main/features/${source}.md`} target="_blank" rel="noopener noreferrer" className="break-words text-sm text-cyan-400 hover:underline">{source.replaceAll("-", " ")}</a></li>)}</ul></section>
        </div>
        <nav aria-label="More case studies" className="border-t border-slate-700/50 pt-6"><h2 className="mb-4 text-lg font-semibold text-white">More engineering case studies</h2><div className="grid gap-3 sm:grid-cols-2">{caseStudies.filter((item) => item.slug !== slug).map((item) => <Link key={item.slug} href={`/case-studies/${item.slug}`} className="rounded-xl border border-slate-700/50 bg-slate-800/40 p-4 text-sm text-cyan-400 hover:border-cyan-400/50">{item.title}</Link>)}</div></nav>
      </article>
    </main>
  );
}
