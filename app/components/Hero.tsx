"use client";

import Image from "next/image";
import { useSiteCopy } from "../../lib/useSiteCopy";

export default function Hero() {
  const t = useSiteCopy();

  return (
    <section className="relative min-h-screen bg-[#F7F9F6] overflow-hidden flex items-center pt-20">
      <div
        className="absolute top-10 right-0 w-[600px] h-[600px] opacity-20 -z-0"
        style={{
          background: "radial-gradient(circle, #6BBF59 0%, #A4D65E 40%, transparent 70%)",
          borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-10 -z-0"
        style={{
          background: "radial-gradient(circle, #2F6B3A 0%, transparent 70%)",
          borderRadius: "40% 60% 70% 30% / 40% 70% 30% 60%",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white border border-[#A4D65E] rounded-full px-4 py-1.5 mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#6BBF59] animate-pulse" />
              <span className="text-sm font-medium text-[#2F6B3A]">{t.hero.badge}</span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] leading-tight mb-4">
              {t.hero.titleA}{" "}
              <span className="text-gradient">{t.hero.titleGradient}</span>
            </h1>

            <p className="font-hindi text-lg text-[#6B7280] mb-4 leading-relaxed">{t.hero.taglineHi}</p>

            <p className="text-[#6B7280] text-base leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">{t.hero.sub}</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a
                href="#products"
                className="btn-gradient text-white font-heading font-semibold px-8 py-4 rounded-full text-base inline-flex items-center justify-center gap-2 shadow-lg"
              >
                {t.hero.ctaPrimary}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#products"
                className="btn-outline font-heading font-semibold px-8 py-4 rounded-full text-base inline-flex items-center justify-center gap-2"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className="flex gap-8 justify-center lg:justify-start">
              {t.hero.stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="font-heading font-bold text-2xl text-[#2F6B3A]">{stat.value}</p>
                  <p className="text-xs text-[#6B7280]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 relative flex justify-center">
            <div className="relative w-[320px] h-[420px] sm:w-[400px] sm:h-[500px] animate-float">
              <div
                className="absolute inset-0 rounded-3xl"
                style={{
                  background: "linear-gradient(135deg, #6BBF59 0%, #A4D65E 50%, #2F6B3A 100%)",
                  borderRadius: "60% 40% 55% 45% / 50% 60% 40% 50%",
                  opacity: 0.15,
                }}
              />
              <Image
                src="https://images.pexels.com/photos/8679340/pexels-photo-8679340.jpeg"
                alt={t.hero.imageAlt}
                fill
                sizes="(max-width: 640px) 320px, 400px"
                className="object-cover rounded-3xl shadow-2xl"
                priority
              />
            </div>

            <div className="absolute top-8 -left-4 sm:-left-10 bg-white rounded-2xl shadow-lg px-3 py-2 flex items-center gap-2 animate-float-delay">
              <span className="text-2xl">🫚</span>
              <div>
                <p className="text-xs font-semibold text-[#1A1A1A]">{t.hero.chipGinger}</p>
                <p className="text-[10px] text-[#6B7280]">{t.hero.chipGingerSub}</p>
              </div>
            </div>
            <div className="absolute top-1/3 -right-4 sm:-right-8 bg-white rounded-2xl shadow-lg px-3 py-2 flex items-center gap-2 animate-float-slow">
              <span className="text-2xl">🍋</span>
              <div>
                <p className="text-xs font-semibold text-[#1A1A1A]">{t.hero.chipLemon}</p>
                <p className="text-[10px] text-[#6B7280]">{t.hero.chipLemonSub}</p>
              </div>
            </div>
            <div className="absolute bottom-12 -left-4 sm:-left-8 bg-white rounded-2xl shadow-lg px-3 py-2 flex items-center gap-2 animate-float">
              <span className="text-2xl">🌿</span>
              <div>
                <p className="text-xs font-semibold text-[#1A1A1A]">{t.hero.chipMint}</p>
                <p className="text-[10px] text-[#6B7280]">{t.hero.chipMintSub}</p>
              </div>
            </div>

            <div className="absolute bottom-4 right-0 sm:-right-4 bg-[#2F6B3A] text-white rounded-2xl shadow-lg px-4 py-3">
              <p className="text-xs font-medium opacity-80">{t.hero.badgeDoctor}</p>
              <p className="font-heading font-bold text-sm">{t.hero.badgeFormula}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80L60 69.3C120 59 240 37 360 32C480 27 600 37 720 42.7C840 48 960 48 1080 42.7C1200 37 1320 27 1380 21.3L1440 16V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
