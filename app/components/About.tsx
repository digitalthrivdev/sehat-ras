"use client";

import Image from "next/image";
import { useLanguage } from "../contexts/LanguageContext";
import { useSiteCopy } from "../../lib/useSiteCopy";

export default function About() {
  const { locale } = useLanguage();
  const t = useSiteCopy();
  const paragraphs = t.about.paragraphs;
  const bodyClass = locale === "hi" ? "font-hindi" : "";

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-[#F7F9F6] border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t.about.eyebrow}
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A]">
            {t.about.titleA} <span className="text-gradient">{t.about.titleGradient}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.pexels.com/photos/8852022/pexels-photo-8852022.jpeg"
                alt={t.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 640px"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#2F6B3A]/80 to-transparent p-6">
                <p className="text-white font-hindi font-medium text-lg">{t.about.overlayHi}</p>
                <p className="text-[#A4D65E] text-sm">{t.about.overlayEn}</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 opacity-20">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: "radial-gradient(circle, #6BBF59 1.5px, transparent 1.5px)",
                  backgroundSize: "12px 12px",
                }}
              />
            </div>
          </div>

          <div className="space-y-6">
            {paragraphs.map((para, i) =>
              i === 3 ? (
                <div key={i} className="bg-[#F7F9F6] rounded-2xl p-5 border-l-4 border-[#6BBF59]">
                  <p className={`${bodyClass} text-[#1A1A1A] font-medium leading-relaxed`}>{para}</p>
                </div>
              ) : (
                <p key={i} className={`${bodyClass} text-base text-[#6B7280] leading-loose`}>
                  {para}
                </p>
              ),
            )}

            <a
              href="#products"
              className="btn-gradient text-white font-heading font-semibold px-7 py-3.5 rounded-full inline-flex items-center gap-2 shadow-md"
            >
              {t.about.cta}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
