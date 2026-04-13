"use client";

import { useLanguage } from "../contexts/LanguageContext";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className="flex items-center rounded-full border border-gray-200/90 bg-white/90 p-0.5 shadow-sm backdrop-blur-sm"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLocale("hi")}
        className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
          locale === "hi"
            ? "bg-[#6BBF59] text-white shadow-sm"
            : "text-[#6B7280] hover:text-[#1A1A1A]"
        }`}
        aria-pressed={locale === "hi"}
      >
        हिंदी
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
          locale === "en"
            ? "bg-[#6BBF59] text-white shadow-sm"
            : "text-[#6B7280] hover:text-[#1A1A1A]"
        }`}
        aria-pressed={locale === "en"}
      >
        English
      </button>
    </div>
  );
}
