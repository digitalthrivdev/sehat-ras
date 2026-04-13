"use client";

import { useSiteCopy } from "../../lib/useSiteCopy";

const icons = [
  (
    <svg key="1" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 0c2.5 2.5 4 6 4 9s-1.5 6.5-4 9m0-18C9.5 5.5 8 9 8 12s1.5 6.5 4 9"
      />
    </svg>
  ),
  (
    <svg key="2" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  (
    <svg key="3" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
      />
    </svg>
  ),
  (
    <svg key="4" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  ),
];

const colors = ["#6BBF59", "#2F6B3A", "#A4D65E", "#6BBF59"];

export default function WhyUs() {
  const t = useSiteCopy();

  return (
    <section className="py-20 lg:py-28 bg-[#F7F9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-white border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t.whyUs.eyebrow}
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] mb-4">
            {t.whyUs.titleA} <span className="text-gradient">{t.whyUs.titleGradient}</span>
            {t.whyUs.titleQ}
          </h2>
          <p className="text-[#6B7280] max-w-xl mx-auto text-base leading-relaxed">{t.whyUs.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.whyUs.reasons.map((reason, i) => (
            <div
              key={i}
              className="card-hover bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${colors[i]}20`,
                  color: colors[i],
                }}
              >
                {icons[i]}
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#1A1A1A]">{reason.title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
