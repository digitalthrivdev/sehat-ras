"use client";

import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useSiteCopy } from "../../lib/useSiteCopy";

export default function NaturalDetoxTestimonials() {
  const { locale } = useLanguage();
  const t = useSiteCopy();
  const dt = t.detoxTestimonials;
  const nav = t.testimonials;
  const items = dt.items;
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? items.length - 1 : a - 1));
  const next = () => setActive((a) => (a === items.length - 1 ? 0 : a + 1));

  const quoteClass = locale === "hi" ? "font-hindi" : "";

  return (
    <section id="testimonials" className="bg-[#F7F9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block rounded-full border border-[#A4D65E] bg-white px-4 py-1.5 text-sm font-semibold text-[#2F6B3A]">
            {dt.badge}
          </span>
          <h2 className="mb-4 font-heading text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
            {dt.titleA}
            <span className="text-gradient">{dt.titleGradient}</span>
          </h2>
          <p className={`mx-auto max-w-lg text-base text-[#6B7280] ${quoteClass}`}>{dt.subtitle}</p>
        </div>

        <div className="mx-auto mb-10 max-w-3xl">
          <div className="relative rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
            <div className="absolute right-8 top-6 font-serif text-6xl leading-none text-[#6BBF59]/20">&ldquo;</div>

            <div className="mb-4 flex gap-1">
              {Array.from({ length: items[active].rating }).map((_, i) => (
                <span key={i} className="text-xl text-[#A4D65E]">
                  ★
                </span>
              ))}
            </div>

            <p className={`mb-6 text-lg leading-relaxed text-[#1A1A1A] ${quoteClass}`}>
              &ldquo;{items[active].text}&rdquo;
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full font-heading text-sm font-bold text-white"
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
                <span className="rounded-full border border-[#A4D65E]/30 bg-[#F7F9F6] px-3 py-1 text-xs font-medium text-[#2F6B3A]">
                  {dt.productChip}
                </span>
                <span className="rounded-full bg-[#F7F9F6] px-3 py-1 text-xs text-[#6B7280]">{items[active].days}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-all hover:border-[#6BBF59] hover:bg-[#6BBF59] hover:text-white"
              aria-label={nav.prev}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2">
              {items.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all ${
                    i === active ? "h-2.5 w-6 bg-[#6BBF59]" : "h-2.5 w-2.5 bg-gray-200 hover:bg-[#A4D65E]"
                  }`}
                  aria-label={`${nav.goTo} ${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-all hover:border-[#6BBF59] hover:bg-[#6BBF59] hover:text-white"
              aria-label={nav.next}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
