"use client";

import Image from "next/image";
import { useSiteCopy } from "../../lib/useSiteCopy";

export default function NaturalDetoxBenefits() {
  const b = useSiteCopy().detoxBenefits;

  return (
    <section className="overflow-hidden bg-white py-20 lg:py-28" aria-labelledby="natural-detox-benefits-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-5 inline-block rounded-full border border-[#A4D65E] bg-[#F7F9F6] px-4 py-1.5 text-sm font-semibold text-[#2F6B3A]">
              {b.eyebrow}
            </span>
            <h2 id="natural-detox-benefits-heading" className="mb-4 font-heading text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              {b.titleA} <span className="text-gradient">{b.titleGradient}</span>
            </h2>
            <p className="font-hindi mb-2 text-base leading-relaxed text-[#6B7280]">{b.introHi}</p>
            <p className="mb-8 text-base leading-relaxed text-[#6B7280]">{b.introEn}</p>

            <div className="space-y-4">
              {b.items.map((item, i) => (
                <div
                  key={`detox-benefit-${item.title}-${i}`}
                  className="group flex items-start gap-4 rounded-2xl p-4 transition-colors hover:bg-[#F7F9F6]"
                >
                  <div
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl text-2xl"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    {item.emoji}
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#1A1A1A]">
                      {item.title}{" "}
                      <span className="font-hindi font-medium text-[#2F6B3A]">({item.subtitle})</span>
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6B7280]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-52 overflow-hidden rounded-2xl shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/1346347/pexels-photo-1346347.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 45vw, 320px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-36 overflow-hidden rounded-2xl shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/5945562/pexels-photo-5945562.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 45vw, 320px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-8 space-y-4">
                <div className="relative h-36 overflow-hidden rounded-2xl shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 45vw, 320px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-52 overflow-hidden rounded-2xl shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 45vw, 320px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-2xl bg-[#2F6B3A] px-6 py-3 text-center text-white shadow-xl">
              <p className="font-heading text-base font-bold">{b.badgeFloatA}</p>
              <p className="mt-0.5 font-hindi text-xs text-white/85">{b.badgeFloatHi}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
