"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Navbar from "./Navbar";
import Footer from "./Footer";
import OrderLeadForm from "./OrderLeadForm";
import ProductStickyOrder from "./ProductStickyOrder";
import { type Product, getProductDisplay } from "../../lib/products";
import About from "./About";
import WhyUs from "./WhyUs";
import Benefits from "./Benefits";
import Testimonials from "./Testimonials";
import { useLanguage } from "../contexts/LanguageContext";
import { useSiteCopy } from "../../lib/useSiteCopy";

/** Hero product video — Natural Detox Juice only */
const NATURAL_DETOX_HERO_VIDEO_SRC =
  "https://cdn.shopify.com/videos/c/o/v/ddaa90fec0dc417b90b5e66b67200dfa.mp4";

function imageFrameClass(slug: string) {
  if (slug === "alkaline-water") {
    return "bg-gradient-to-br from-sky-200 to-blue-300";
  }
  return "bg-gradient-to-br from-lime-300 to-green-500";
}

export default function ProductLanding({
  product,
  benefitsOverride,
  beforeOrderSlot,
  testimonialsOverride,
}: {
  product: Product;
  benefitsOverride?: ReactNode;
  beforeOrderSlot?: ReactNode;
  testimonialsOverride?: ReactNode;
}) {
  const { locale } = useLanguage();
  const t = useSiteCopy();
  const pl = t.productLanding;
  const display = getProductDisplay(product, locale);

  return (
    <>
      <Navbar />
      <main className="pb-24 md:pb-0">
        <section className="relative overflow-hidden bg-[#F7F9F6] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div
              className="absolute -right-32 top-0 h-96 w-96 rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, #A4D65E 0%, transparent 70%)" }}
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {product.slug === "natural-detox-juice" ? (
              <div className="mx-auto flex w-full max-w-5xl flex-col">
                <div
                  className={`relative mb-6 w-full overflow-hidden rounded-xl shadow-xl ring-1 ring-black/5 aspect-[4/3] sm:rounded-2xl sm:mb-8 md:aspect-video lg:mb-10 ${imageFrameClass(product.slug)}`}
                >
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controlsList="nodownload"
                    controls={false}
                    preload="metadata"
                    poster={product.image}
                    aria-label={display.name}
                  >
                    <source src={NATURAL_DETOX_HERO_VIDEO_SRC} type="video/mp4" />
                  </video>
                </div>

                <div className="flex w-full flex-col gap-5 sm:gap-6 md:gap-8">
                  <header className="space-y-2.5 sm:space-y-3">
                    <span
                      className="inline-block rounded-full px-3 py-1 text-[11px] font-semibold text-white shadow sm:text-xs"
                      style={{ backgroundColor: product.badgeColor }}
                    >
                      {display.badge}
                    </span>
                    <h1 className="font-heading text-[1.65rem] font-extrabold leading-[1.15] text-[#1A1A1A] text-balance sm:text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-tight">
                      {display.name}
                    </h1>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6BBF59] sm:text-sm">
                      {display.tagline}
                    </p>
                  </header>

                  <div className="rounded-2xl border border-[#E5E7EB] bg-white/70 p-4 sm:p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2F6B3A] sm:text-xs">
                      {t.naturalDetoxProductHero.recipeLabel}
                    </p>
                    <ul
                      className="mt-3 flex flex-wrap gap-2 sm:mt-3.5 sm:gap-2.5"
                      aria-label={t.naturalDetoxProductHero.recipeLabel}
                    >
                      {t.naturalDetoxProductHero.ingredients.map((ing: string, i: number) => (
                        <li
                          key={`recipe-ing-${i}`}
                          className="rounded-full border border-[#A4D65E]/50 bg-[#F7F9F6] px-3 py-1.5 text-[11px] font-medium text-[#1A1A1A] sm:text-xs"
                        >
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="max-w-2xl text-[15px] leading-relaxed text-[#6B7280] sm:text-base md:max-w-none md:text-[17px] md:leading-[1.65]">
                    {display.desc}
                  </p>

                  <ul className="grid grid-cols-1 gap-3 sm:gap-3.5 md:grid-cols-2 md:gap-x-10 md:gap-y-3.5">
                    {display.benefits.map((b, i) => (
                      <li key={`benefit-${i}`} className="flex items-start gap-3 text-[#1A1A1A]">
                        <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#6BBF59]/15">
                          <svg className="h-3.5 w-3.5 text-[#2F6B3A]" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
                        <span className="text-sm leading-snug sm:text-[15px] sm:leading-relaxed md:text-base">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-1 sm:pt-2">
                    <a
                      href="#order"
                      className="btn-gradient flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 font-heading text-sm font-bold text-white shadow-lg sm:inline-flex sm:w-auto"
                      style={{ boxShadow: "0 8px 25px rgba(107, 191, 89, 0.45)" }}
                    >
                      {pl.orderCta} {display.name}
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                <div className="order-2 lg:order-1">
                  <span
                    className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-semibold text-white shadow"
                    style={{ backgroundColor: product.badgeColor }}
                  >
                    {display.badge}
                  </span>
                  <h1 className="font-heading text-3xl font-extrabold leading-tight text-[#1A1A1A] sm:text-4xl lg:text-5xl">
                    {display.name}
                  </h1>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-[#6BBF59]">{display.tagline}</p>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#6B7280]">{display.desc}</p>

                  <ul className="mt-8 space-y-3">
                    {display.benefits.map((b, i) => (
                      <li key={`benefit-${i}`} className="flex items-start gap-3 text-[#1A1A1A]">
                        <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#6BBF59]/15">
                          <svg className="h-3.5 w-3.5 text-[#2F6B3A]" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
                        <span className="text-sm sm:text-base">{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10 hidden md:block">
                    <a
                      href="#order"
                      className="btn-gradient inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 font-heading text-sm font-bold text-white shadow-lg"
                      style={{ boxShadow: "0 8px 25px rgba(107, 191, 89, 0.45)" }}
                    >
                      {pl.orderCta} {display.name}
                    </a>
                  </div>
                </div>

                <div className="order-1 lg:order-2">
                  <div
                    className={`relative mx-auto aspect-square max-w-md overflow-hidden rounded-[28%] shadow-xl ring-1 ring-black/5 lg:max-w-lg ${imageFrameClass(product.slug)}`}
                  >
                    <Image
                      src={product.image}
                      alt={display.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 480px"
                      priority
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {benefitsOverride ?? <Benefits />}
        <WhyUs />
        <About />
        {testimonialsOverride ?? <Testimonials />}

        {beforeOrderSlot}

        <section id="order" className="scroll-mt-28 bg-white py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <OrderLeadForm productName={display.name} idPrefix={`p-${product.slug}`} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ProductStickyOrder productName={display.name} />
    </>
  );
}
