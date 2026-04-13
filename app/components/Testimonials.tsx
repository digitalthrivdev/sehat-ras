"use client";

import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useSiteCopy } from "../../lib/useSiteCopy";

export default function Testimonials() {
  const { locale } = useLanguage();
  const t = useSiteCopy();
  const items = t.testimonials.items;
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? items.length - 1 : a - 1));
  const next = () => setActive((a) => (a === items.length - 1 ? 0 : a + 1));

  const quoteClass = locale === "hi" ? "font-hindi" : "";

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[#F7F9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-white border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t.testimonials.eyebrow}
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] mb-4">
            {t.testimonials.titleA}{" "}
            <span className="text-gradient">{t.testimonials.titleGradient}</span>
          </h2>
          <p className="text-[#6B7280] max-w-lg mx-auto text-base">{t.testimonials.subtitle}</p>
        </div>

        <div className="max-w-3xl mx-auto mb-10">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative">
            <div className="absolute top-6 right-8 text-6xl text-[#6BBF59]/20 font-serif leading-none">&ldquo;</div>

            <div className="flex gap-1 mb-4">
              {Array.from({ length: items[active].rating }).map((_, i) => (
                <span key={i} className="text-[#A4D65E] text-xl">
                  ★
                </span>
              ))}
            </div>

            <p className={`text-lg text-[#1A1A1A] leading-relaxed mb-6 ${quoteClass}`}>
              &ldquo;{items[active].text}&rdquo;
            </p>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-heading font-bold text-sm"
                  style={{ backgroundColor: items[active].color }}
                >
                  {items[active].initials}
                </div>
                <div>
                  <p className="font-heading font-semibold text-[#1A1A1A]">{items[active].name}</p>
                  <p className="text-sm text-[#6B7280]">{items[active].location}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="bg-[#F7F9F6] border border-[#A4D65E]/30 text-[#2F6B3A] text-xs font-medium px-3 py-1 rounded-full">
                  {items[active].product}
                </span>
                <span className="bg-[#F7F9F6] text-[#6B7280] text-xs px-3 py-1 rounded-full">{items[active].days}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              type="button"
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-[#6BBF59] hover:border-[#6BBF59] hover:text-white transition-all shadow-sm"
              aria-label={t.testimonials.prev}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all ${
                    i === active ? "w-6 h-2.5 bg-[#6BBF59]" : "w-2.5 h-2.5 bg-gray-200 hover:bg-[#A4D65E]"
                  }`}
                  aria-label={`${t.testimonials.goTo} ${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-[#6BBF59] hover:border-[#6BBF59] hover:text-white transition-all shadow-sm"
              aria-label={t.testimonials.next}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
