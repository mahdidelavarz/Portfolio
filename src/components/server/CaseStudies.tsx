import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import { caseStudies } from "@/lib/case-studies";

export default function CaseStudies() {
  return (
    <div className="mb-16">
      <SectionHeader eyebrow="Enterprise ERP" title="Engineering Case Studies" subtitle="Real engineering decisions, implementation trade-offs and documented contributions" />
      <div className="mb-6 rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5 md:p-7 text-left">
        <p className="text-sm font-medium text-cyan-400">Professional project · Pump Turbine Co. (Petco)</p>
        <h3 className="mt-2 text-2xl font-bold text-white">Multi-module enterprise ERP</h3>
        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">Shared frontend infrastructure for sales, engineering, planning, finance and office workflows. These case studies focus on my documented contributions, not ownership of the entire team-built system.</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-700/50 bg-slate-900/40 p-4"><p className="text-2xl font-bold text-cyan-400">60%</p><p className="text-sm text-slate-300">Code size reduction with PageShell</p></div>
          <div className="rounded-xl border border-slate-700/50 bg-slate-900/40 p-4"><p className="text-2xl font-bold text-cyan-400">57 / 80</p><p className="text-sm text-slate-300">ERP pages using PageShell</p></div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <Link key={study.slug} href={`/case-studies/${study.slug}`} className="group flex flex-col rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5 text-left transition hover:border-cyan-400/50 focus-visible:outline-2 focus-visible:outline-cyan-400">
            <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400">{study.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{study.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">{study.tags.map((tag) => <span key={tag} className="rounded-lg bg-slate-700/50 px-2.5 py-1 text-xs text-slate-300">{tag}</span>)}</div>
            <span className="mt-auto pt-5 text-sm font-medium text-cyan-400">Read case study →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
