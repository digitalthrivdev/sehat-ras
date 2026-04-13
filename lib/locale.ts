export type SiteLocale = "hi" | "en";

/** Query param for language (`?lang=en` | `?lang=hi`). Omit = Hindi (default). */
export const LANG_QUERY = "lang" as const;

/**
 * Adds or strips `lang` on internal links so navigation keeps the selected language.
 * Preserves path, other query keys, and hash (e.g. `/#section`, `#order`).
 */
export function withLang(href: string, locale: SiteLocale): string {
  const hashIdx = href.indexOf("#");
  const pathAndQuery = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
  const hash = hashIdx >= 0 ? href.slice(hashIdx) : "";
  const normalized = pathAndQuery.startsWith("/") ? pathAndQuery : `/${pathAndQuery}`;
  const u = new URL(normalized === "" ? "/" : normalized, "http://placeholder.local");
  if (locale === "hi") {
    u.searchParams.delete(LANG_QUERY);
  } else {
    u.searchParams.set(LANG_QUERY, "en");
  }
  const q = u.searchParams.toString();
  return (u.pathname || "/") + (q ? `?${q}` : "") + hash;
}
