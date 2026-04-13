import type { SiteLocale } from "./locale";
import en from "./copy/en";
import hi from "./copy/hi";

/** Parallel Hindi/English trees share structure; values are locale-specific strings. */
export const siteCopy: Record<SiteLocale, typeof en> = {
  en,
  hi: hi as unknown as typeof en,
};

export type SiteCopySlice = (typeof siteCopy)[SiteLocale];
