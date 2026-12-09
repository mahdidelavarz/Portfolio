import Link from "next/link";
import { getArticleMessages, getArticlePath } from "@/lib/articles/locale";
import { getSeriesEpisodes } from "@/lib/articles/repository";
import type { articleCollections } from "@/lib/articles/collections";
import type { ArticleLanguage } from "@/lib/articles/types";

export default function SeriesTimeline({ language, collection }: { language: ArticleLanguage; collection: (typeof articleCollections)[number] }) {
  const messages = getArticleMessages(language);
  const episodes = getSeriesEpisodes(language, collection.id);
  const planned = collection.plan[language];
  const seriesChapters = collection.chapters;
  const fa = language === "fa";
  const locale = fa ? "fa-IR" : "en";
  const number = (value: number) => value.toLocaleString(locale);
  const published = new Map(episodes.map((article) => [article.episode!.number, article]));

  return (
    <section className="mt-14 border-t border-slate-800/80 pt-10" aria-labelledby={`${language}-series-title`}>
      <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">{messages.seriesEyebrow}</p>
      <h2 id={`${language}-series-title`} className="mt-3 text-3xl font-bold text-white">{messages.seriesTitle}</h2>
      <p className="mt-4 max-w-3xl leading-8 text-slate-400">{messages.seriesIntroduction}</p>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">{fa ? "این نقشه پیشنهادی بر اساس تاریخ توسعه پروژه است، نه زمان‌بندی انتشار. تنها قسمت‌های تأیید و منتشرشده لینک مطالعه دارند." : "This evolving roadmap follows the development history, not a release schedule. Only approved, published episodes link to an article."}</p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
        <span className="rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2">{number(seriesChapters.length)} {fa ? "فصل" : "chapters"}</span>
        <span className="rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2">{number(planned.length)} {fa ? "قسمت پیشنهادی" : "planned episodes"}</span>
        <span className="rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2">{number(planned.filter((entry) => published.has(entry.number)).length)} {fa ? "قسمت منتشرشده" : "published episodes"}</span>
      </div>
      <div className="mt-8 space-y-4">
        {seriesChapters.map((chapter, index) => {
          const entries = planned.filter((entry) => entry.chapter === chapter.number);
          const count = entries.filter((entry) => published.has(entry.number)).length;
          return (
            <details key={chapter.number} open={index === 0 || count > 0} className="group rounded-2xl border border-slate-700/60 bg-slate-900/40">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 rounded-2xl p-5 focus-visible:outline-2 focus-visible:outline-cyan-300 sm:p-6">
                <span className="block">
                  <span className="block text-xs font-medium text-cyan-400">{fa ? "فصل" : "Chapter"} {number(chapter.number)}</span>
                  <span className="mt-1 block text-xl font-semibold text-white">{fa ? chapter.fa : chapter.en}</span>
                  <span className="mt-2 block text-sm text-slate-400">{number(count)} / {number(entries.length)} {fa ? "منتشرشده" : "published"}</span>
                </span>
                <span aria-hidden="true" className="text-xl text-slate-400 transition-transform group-open:rotate-180">⌄</span>
              </summary>
              <ol start={entries[0]?.number ?? 1} className="mx-5 mb-6 border-s border-slate-700/70 sm:mx-6">
                {entries.map((entry) => {
                  const episode = published.get(entry.number);
                  return (
                    <li key={entry.number} className="relative mb-5 ps-5 last:mb-0 sm:ps-7">
                      <span aria-hidden="true" className={`absolute -start-[6px] top-2 h-3 w-3 rounded-full border-2 ${episode ? "border-cyan-300 bg-cyan-400" : "border-slate-600 bg-slate-900"}`} />
                      <p className="text-xs text-slate-400">{messages.episode} {number(entry.number)} · <span dir="ltr" className="inline-block">{entry.period}</span></p>
                      {episode ? (
                        <Link href={getArticlePath(language, episode.slug)} className="mt-1 inline-block rounded-sm font-semibold text-white hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-300">{episode.title}</Link>
                      ) : (
                        <p className="mt-1 font-medium text-slate-300">{entry.title} <span className="ms-2 text-xs font-normal text-slate-400">{fa ? "در برنامه" : "Planned"}</span></p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </details>
          );
        })}
      </div>
    </section>
  );
}
