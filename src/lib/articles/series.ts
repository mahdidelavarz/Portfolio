import type { ArticleLanguage } from "./types";
import roadmap from "../../../docs/erp-journal/roadmap.json";

export type SeriesPlanEntry = {
  number: number;
  chapter: number;
  period: string;
  title: string;
};

export const seriesPlan: Record<ArticleLanguage, SeriesPlanEntry[]> = {
  en: roadmap.episodes.map(({ number, chapter, period, title }) => ({ number, chapter, period, title })),
  fa: roadmap.episodes.map(({ number, chapter, period, titleFa }) => ({ number, chapter, period, title: titleFa })),
};

export const seriesChapters = roadmap.chapters;
