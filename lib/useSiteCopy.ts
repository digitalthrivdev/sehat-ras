"use client";

import { useLanguage } from "../app/contexts/LanguageContext";
import { siteCopy } from "./siteCopy";
import type { SiteLocale } from "./locale";

export function useSiteCopy() {
  const { locale } = useLanguage();
  return siteCopy[locale as SiteLocale];
}
