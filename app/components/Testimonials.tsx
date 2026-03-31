"use client";

import { useState } from "react";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Delhi",
    initials: "PS",
    color: "#6BBF59",
    rating: 5,
    text: "Sehat Ras ka fat loss juice sach mein kaam karta hai! 3 hafton mein mujhe clearly energy zyada mehsoos ho rahi hai aur pet ki bloating bilkul kam ho gayi hai.",
    product: "Fat Loss Ras",
    days: "21 days",
  },
  {
    name: "Rahul Verma",
    location: "Mumbai",
    initials: "RV",
    color: "#2F6B3A",
    rating: 5,
    text: "I was skeptical at first, but after 2 weeks of using the alkaline water daily, my digestion improved significantly. No more acidity issues. Highly recommend!",
    product: "Alkaline Water",
    days: "14 days",
  },
  {
    name: "Sunita Patel",
    location: "Ahmedabad",
    initials: "SP",
    color: "#A4D65E",
    rating: 5,
    text: "Beauty Care Juice ne meri skin ko ek natural glow diya hai. Colleagues ne notice kiya aur poocha kya hua! Bahut khush hoon is product se.",
    product: "Beauty Care Juice",
    days: "30 days",
  },
  {
    name: "Amit Kumar",
    location: "Pune",
    initials: "AK",
    color: "#6BBF59",
    rating: 5,
    text: "The fat loss ras combined with light exercise gave me amazing results. Lost 3 kg in 3 weeks without starving. Natural and effective — exactly what they promised.",
    product: "Fat Loss Ras",
    days: "21 days",
  },
  {
    name: "Neha Singh",
    location: "Jaipur",
    initials: "NS",
    color: "#2F6B3A",
    rating: 5,
    text: "Sehat Ras ki quality bahut achi hai. Ingredients fresh hain, taste bhi natural hai. Mujhe specially morning mein peena pasand hai — poora din energetic feel hota hai!",
    product: "Fat Loss Ras",
    days: "18 days",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[#F7F9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-white border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Customer Love
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] mb-4">
            Real People,{" "}
            <span className="text-gradient">Real Results</span>
          </h2>
          <p className="text-[#6B7280] max-w-lg mx-auto text-base">
            Don&apos;t just take our word for it. Here&apos;s what our customers say about
            their Sehat Ras journey.
          </p>
        </div>

        {/* Main testimonial (featured) */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative">
            {/* Quote icon */}
            <div className="absolute top-6 right-8 text-6xl text-[#6BBF59]/20 font-serif leading-none">
              &ldquo;
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                <span key={i} className="text-[#A4D65E] text-xl">★</span>
              ))}
            </div>

            <p className="font-hindi text-lg text-[#1A1A1A] leading-relaxed mb-6">
              &ldquo;{testimonials[active].text}&rdquo;
            </p>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-heading font-bold text-sm"
                  style={{ backgroundColor: testimonials[active].color }}
                >
                  {testimonials[active].initials}
                </div>
                <div>
                  <p className="font-heading font-semibold text-[#1A1A1A]">
                    {testimonials[active].name}
                  </p>
                  <p className="text-sm text-[#6B7280]">
                    {testimonials[active].location}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="bg-[#F7F9F6] border border-[#A4D65E]/30 text-[#2F6B3A] text-xs font-medium px-3 py-1 rounded-full">
                  {testimonials[active].product}
                </span>
                <span className="bg-[#F7F9F6] text-[#6B7280] text-xs px-3 py-1 rounded-full">
                  {testimonials[active].days}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-[#6BBF59] hover:border-[#6BBF59] hover:text-white transition-all shadow-sm"
              aria-label="Previous"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all ${
                    i === active
                      ? "w-6 h-2.5 bg-[#6BBF59]"
                      : "w-2.5 h-2.5 bg-gray-200 hover:bg-[#A4D65E]"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-[#6BBF59] hover:border-[#6BBF59] hover:text-white transition-all shadow-sm"
              aria-label="Next"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mini cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {testimonials.slice(0, 3).map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-left bg-white rounded-2xl p-4 border transition-all ${
                active === i
                  ? "border-[#6BBF59] shadow-md"
                  : "border-gray-100 hover:border-[#A4D65E]"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold font-heading"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-[#1A1A1A] text-sm">{t.name}</p>
                  <div className="flex">
                    {Array.from({ length: t.rating }).map((_, ri) => (
                      <span key={ri} className="text-[#A4D65E] text-xs">★</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-[#6B7280] text-xs line-clamp-2">{t.text}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
