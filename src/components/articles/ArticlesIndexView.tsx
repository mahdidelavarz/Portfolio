import Link from "next/link";
import ArticleCard from "./ArticleCard";
import ArticlesShell from "./ArticlesShell";
import { articleCollections } from "@/lib/articles/collections";
import { getArticleMessages, getCollectionPath } from "@/lib/articles/locale";
import { getCollectionArticles, getPublishedArticles } from "@/lib/articles/repository";
import type { ArticleLanguage } from "@/lib/articles/types";

export default function ArticlesIndexView({ language }: { language: ArticleLanguage }) {
  const messages = getArticleMessages(language);
  const fa = language === "fa";
  const published = getPublishedArticles(language);
  const standalone = published.filter(article => !article.collectionId);
  const number = (n: number) => n.toLocaleString(fa ? "fa-IR" : "en");
  return (
    <ArticlesShell language={language}>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <header className="max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">{messages.eyebrow}</p>
          <h1 className="text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">{messages.indexTitle}</h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">{messages.indexIntroduction}</p>
        </header>
        <section className="mt-12" aria-labelledby="collections-title">
          <h2 id="collections-title" className="mb-5 text-2xl font-bold text-white">{fa ? "مجموعه‌ها" : "Article collections"}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {articleCollections.map(collection => {
              const entries = getCollectionArticles(language, collection.id);
              const episodeCount = new Set(entries.filter(a => a.episode).map(a => a.episode!.number)).size;
              return <Link key={collection.id} href={getCollectionPath(language, collection.id)} className="group flex flex-col rounded-2xl border border-slate-700/60 bg-slate-900/60 p-6 transition hover:border-cyan-400/50 focus-visible:outline-2 focus-visible:outline-cyan-300">
                <p className="text-xs font-semibold text-cyan-400">{fa ? "مجموعه داستانی" : "Development series"}</p>
                <h3 className="mt-3 text-2xl font-bold text-white group-hover:text-cyan-300">{collection.title[language]}</h3>
                <p className="mt-3 flex-1 leading-7 text-slate-400">{collection.summary[language]}</p>
                <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-300"><span>{number(collection.chapters.length)} {fa ? "فصل" : "chapters"}</span><span>{number(collection.plan[language].length)} {fa ? "قسمت پیشنهادی" : "planned episodes"}</span><span>{number(episodeCount)} {fa ? "قسمت منتشرشده" : "published episodes"}</span><span>{number(entries.length)} {fa ? "مقاله در دسترس" : "available articles"}</span></div>
                <span className="mt-5 text-sm font-semibold text-cyan-300">{fa ? "مشاهده مجموعه ←" : "Explore collection →"}</span>
              </Link>;
            })}
          </div>
        </section>
        <section className="mt-14 border-t border-slate-800/80 pt-10" aria-labelledby="standalone-title">
          <h2 id="standalone-title" className="mb-6 text-2xl font-bold text-white">{fa ? "مقاله‌های مستقل" : "Standalone articles"}</h2>
          {standalone.length ? <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{standalone.map(article => <ArticleCard key={article.slug} article={article}/>)}</div> : <p className="text-sm leading-7 text-slate-400">{fa ? "هنوز مقاله مستقلی منتشر نشده است. مقاله‌های فعلی در مجموعه بالا در دسترس‌اند." : "No standalone articles have been published yet. Current articles are available in the collection above."}</p>}
        </section>
        <section className="mt-14 border-t border-slate-800/80 pt-10" aria-labelledby="latest-title">
          <h2 id="latest-title" className="mb-6 text-2xl font-bold text-white">{fa ? "آخرین مقاله‌ها" : "Latest articles"}</h2>
          {published.length ? <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{published.slice(0,6).map(article => <ArticleCard key={article.slug} article={article}/>)}</div> : <p className="text-slate-400">{messages.noArticles}</p>}
        </section>
      </div>
    </ArticlesShell>
  );
}
