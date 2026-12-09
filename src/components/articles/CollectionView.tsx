import Link from "next/link";
import ArticlesShell from "./ArticlesShell";
import ArticleCard from "./ArticleCard";
import SeriesTimeline from "./SeriesTimeline";
import { getArticleCollection } from "@/lib/articles/collections";
import { getArticlesPath, getCollectionPath } from "@/lib/articles/locale";
import { getCollectionArticles } from "@/lib/articles/repository";
import type { ArticleLanguage } from "@/lib/articles/types";
import { notFound } from "next/navigation";

export default function CollectionView({language, id}: {language: ArticleLanguage; id: string}) {
  const collection = getArticleCollection(id);
  if (!collection) notFound();
  const fa = language === "fa";
  const existing = getCollectionArticles(language,id).filter(article=>!article.episode);
  return <ArticlesShell language={language} alternateHref={getCollectionPath(fa ? "en" : "fa",id)}>
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link href={getArticlesPath(language)} className="text-sm font-semibold text-cyan-300 hover:underline">{fa ? "بازگشت به همه مقاله‌ها ←" : "← Back to all articles"}</Link>
      <header className="mt-8 max-w-4xl"><p className="text-sm font-semibold text-cyan-400">{fa ? "مجموعه مقالات" : "Article collection"}</p><h1 className="mt-4 text-4xl font-black text-white sm:text-6xl">{collection.title[language]}</h1><p className="mt-6 leading-8 text-slate-400">{collection.summary[language]}</p></header>
      {existing.length > 0 && <section className="mt-12" aria-labelledby="existing-articles"><h2 id="existing-articles" className="mb-3 text-2xl font-bold text-white">{fa ? "مقاله‌های منتشرشده" : "Published technical articles"}</h2><p className="mb-6 text-sm leading-7 text-slate-400">{fa ? "مقاله‌های فعلی تا آماده شدن قسمت‌های روایت تاریخی در دسترس می‌مانند." : "Existing technical articles remain available while the chronological episodes are prepared."}</p><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{existing.map(article=><ArticleCard key={article.slug} article={article}/>)}</div></section>}
      <SeriesTimeline language={language} collection={collection}/>
    </div>
  </ArticlesShell>;
}
