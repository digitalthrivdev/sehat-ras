"use client";

import { Suspense, createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { LANG_QUERY, type SiteLocale } from "../../lib/locale";

export type { SiteLocale } from "../../lib/locale";

const STORAGE_KEY = "sehatras-locale";

type LanguageContextValue = {
  locale: SiteLocale;
  setLocale: (locale: SiteLocale) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<SiteLocale>("hi");

  useEffect(() => {
    document.documentElement.lang = locale === "hi" ? "hi" : "en";
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale]);

  const setLocale = useCallback((next: SiteLocale) => {
    setLocaleState(next);
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      <Suspense fallback={null}>
        <LanguageUrlSync />
      </Suspense>
      {children}
    </LanguageContext.Provider>
  );
}

function parseLocaleFromParams(searchParams: URLSearchParams): SiteLocale | null {
  const v = searchParams.get(LANG_QUERY);
  if (v === "en") return "en";
  if (v === "hi") return "hi";
  if (v === null) return null;
  return "hi";
}

/** Syncs `?lang=` ↔ context; default Hindi = omit query param. */
function LanguageUrlSync() {
  const { locale, setLocale } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const storageBootstrapDone = useRef(false);

  useEffect(() => {
    const fromParam = parseLocaleFromParams(searchParams);
    if (fromParam !== null) {
      setLocale(fromParam);
      storageBootstrapDone.current = true;
      return;
    }

    let next: SiteLocale = "hi";
    if (!storageBootstrapDone.current) {
      storageBootstrapDone.current = true;
      try {
        if (localStorage.getItem(STORAGE_KEY) === "en") next = "en";
      } catch {
        /* ignore */
      }
    }
    setLocale(next);
  }, [searchParams, setLocale]);

  useEffect(() => {
    const urlSaysEn = searchParams.get(LANG_QUERY) === "en";
    const wantEn = locale === "en";
    if (urlSaysEn === wantEn) return;

    const p = new URLSearchParams(searchParams.toString());
    if (wantEn) {
      p.set(LANG_QUERY, "en");
    } else {
      p.delete(LANG_QUERY);
    }
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [locale, pathname, router, searchParams]);

  return null;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
