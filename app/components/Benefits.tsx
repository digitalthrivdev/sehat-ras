"use client";

import Image from "next/image";
import { useSiteCopy } from "../../lib/useSiteCopy";

const benefitColors = ["#6BBF59", "#2F6B3A", "#A4D65E", "#6BBF59", "#2F6B3A"];

export default function Benefits() {
  const t = useSiteCopy();

  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-[#F7F9F6] border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              {t.benefits.eyebrow}
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] mb-4">
              {t.benefits.titleA}{" "}
              <span className="text-gradient">{t.benefits.titleGradient}</span>
            </h2>
            <p className="text-[#6B7280] text-base leading-relaxed mb-8">{t.benefits.subtitle}</p>

            <div className="space-y-4">
              {t.benefits.items.map((b, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-2xl hover:bg-[#F7F9F6] transition-colors group"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl"
                    style={{ backgroundColor: `${benefitColors[i % benefitColors.length]}15` }}
                  >
                    {b.emoji}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-[#1A1A1A] text-base mb-0.5">{b.title}</h3>
                    <p className="text-[#6B7280] text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-52 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/31660109/pexels-photo-31660109.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 45vw, 320px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-36 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/5946070/pexels-photo-5946070.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 45vw, 320px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="relative h-36 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/4239/restaurant-drink-colorful-colourful.jpg?auto=compress&cs=tinysrgb&w=400"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 45vw, 320px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-52 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/29766063/pexels-photo-29766063.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 45vw, 320px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#2F6B3A] text-white rounded-2xl px-6 py-3 shadow-xl text-center">
              <p className="font-heading font-bold text-base">{t.benefits.floatBadge}</p>
              <div className="flex justify-center mt-1">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i} className="text-[#A4D65E] text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
