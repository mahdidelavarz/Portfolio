import type { ArticleLanguage } from "./types";

export const articleMessages = {
  en: {
    articles: "Articles",
    brand: "Engineering Articles",
    brandDescription: "Notes, decisions, and development stories",
    eyebrow: "Engineering notes",
    indexTitle: "Engineering Articles",
    indexIntroduction: "Technical articles, engineering decisions, and development stories across software architecture, frontend engineering, and independent projects.",
    collection: "Growing collection",
    allArticles: "All articles",
    allArticlesNav: "All articles",
    portfolio: "Portfolio",
    plannedCollection: "The first articles are currently being prepared for publication.",
    plannedArticle: "Planned article",
    seeAll: "See all",
    readArticle: "Read article",
    backToArticles: "Back to articles",
    published: "Published",
    readingTime: "Reading time",
    relatedArticles: "Related articles",
    previous: "Previous",
    next: "Next",
    tags: "Article tags",
    noArticles: "No articles available",
    footer: "Engineering notes by Mahdi Delavar",
    languageName: "English",
    alternateLanguageName: "فارسی",
    seriesEyebrow: "Story series",
    seriesTitle: "Building an ERP, episode by episode",
    seriesIntroduction: "A true story, told in order: what broke while building a manufacturing ERP, what I tried first, and what stayed.",
    episode: "Episode",
    of: "of",
    soFar: "So far",
    whatILearned: "What I learned",
    comingSoon: "Coming soon",
    previousEpisode: "Previous episode",
    nextEpisode: "Next episode",
  },
  fa: {
    articles: "مقاله‌ها",
    brand: "مقاله‌های مهندسی",
    brandDescription: "یادداشت‌ها، تصمیم‌ها و مطالعات فنی",
    eyebrow: "یادداشت‌های مهندسی",
    indexTitle: "مقاله‌های مهندسی",
    indexIntroduction: "مقاله‌های فنی، تصمیم‌های مهندسی و روایت توسعه نرم‌افزار؛ از معماری و مهندسی فرانت‌اند تا تجربه ساخت پروژه‌های مستقل.",
    collection: "مجموعه‌ای در حال رشد",
    allArticles: "همه مقاله‌ها",
    allArticlesNav: "همه مقاله‌ها",
    portfolio: "نمونه‌کارها",
    plannedCollection: "نخستین مقاله‌ها در حال آماده‌سازی برای انتشار هستند.",
    plannedArticle: "مقاله در دست تهیه",
    seeAll: "مشاهده همه",
    readArticle: "مطالعه مقاله",
    backToArticles: "بازگشت به مقاله‌ها",
    published: "تاریخ انتشار",
    readingTime: "زمان مطالعه",
    relatedArticles: "مقاله‌های مرتبط",
    previous: "قبلی",
    next: "بعدی",
    tags: "برچسب‌های مقاله",
    noArticles: "مقاله‌ای موجود نیست",
    footer: "یادداشت‌های مهندسی مهدی دلاور",
    languageName: "فارسی",
    alternateLanguageName: "English",
    seriesEyebrow: "سری داستانی",
    seriesTitle: "ساختن یک ERP، قسمت به قسمت",
    seriesIntroduction: "یک داستان واقعی به ترتیب زمان: موقع ساختن ERP یک کارخانه چه چیزهایی شکست، اول چه کار کردم و چه چیزی ماند.",
    episode: "قسمت",
    of: "از",
    soFar: "تا اینجا",
    whatILearned: "چی یاد گرفتم",
    comingSoon: "به‌زودی",
    previousEpisode: "قسمت قبل",
    nextEpisode: "قسمت بعد",
  },
} as const;

export function getArticleMessages(language: ArticleLanguage) {
  return articleMessages[language];
}

export function getArticlesPath(language: ArticleLanguage) {
  return language === "fa" ? "/fa/articles" : "/articles";
}

export function getArticlePath(language: ArticleLanguage, slug: string) {
  return `${getArticlesPath(language)}/${slug}`;
}

export function formatArticleDate(date: string | null, language: ArticleLanguage) {
  if (!date) return getArticleMessages(language).plannedArticle;
  return new Intl.DateTimeFormat(language === "fa" ? "fa-IR" : "en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function getCollectionPath(language: ArticleLanguage, id: string) {
  return `${getArticlesPath(language)}/collections/${id}`;
}
