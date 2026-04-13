"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, getProductDisplay } from "../../lib/products";
import { useLanguage } from "../contexts/LanguageContext";
import { useSiteCopy } from "../../lib/useSiteCopy";
import { withLang } from "../../lib/locale";

export default function Products() {
  const { locale } = useLanguage();
  const t = useSiteCopy();

  return (
    <section id="products" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#F7F9F6] border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t.productsSection.eyebrow}
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] mb-4">
            {t.productsSection.titleA} <span className="text-gradient">{t.productsSection.titleGradient}</span>
          </h2>
          <p className="text-[#6B7280] max-w-xl mx-auto text-base leading-relaxed">{t.productsSection.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {PRODUCTS.map((product) => {
            const d = getProductDisplay(product, locale);
            return (
              <div
                key={product.id}
                className={`card-hover rounded-3xl overflow-hidden border ${
                  product.featured ? "border-[#6BBF59] shadow-xl ring-2 ring-[#6BBF59]/20" : "border-gray-100 shadow-sm"
                } bg-white flex flex-col sm:flex-row`}
              >
                <div className="relative h-52 sm:h-full sm:min-h-[260px] sm:w-[42%] sm:max-w-md flex-shrink-0 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={d.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute top-3 left-3 text-white text-xs font-semibold px-3 py-1 rounded-full shadow"
                    style={{ backgroundColor: product.badgeColor }}
                  >
                    {d.badge}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 min-w-0 justify-center">
                  <p className="text-xs font-semibold text-[#6BBF59] uppercase tracking-wider mb-1">{d.tagline}</p>
                  <h3 className="font-heading font-bold text-xl text-[#1A1A1A] mb-2">{d.name}</h3>
                  <p className={`text-[#6B7280] text-sm leading-relaxed mb-4 flex-1 ${locale === "hi" ? "font-hindi" : ""}`}>{d.desc}</p>

                  <ul className="space-y-1.5 mb-5">
                    {d.benefits.map((b) => (
                      <li key={b} className={`flex items-center gap-2 text-sm text-[#1A1A1A] ${locale === "hi" ? "font-hindi" : ""}`}>
                        <span className="w-4 h-4 rounded-full bg-[#6BBF59]/15 flex items-center justify-center flex-shrink-0">
                          <svg className="w-2.5 h-2.5 text-[#2F6B3A]" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={withLang(`/products/${product.slug}#order`, locale)}
                    className={`w-full py-3 rounded-full font-heading font-semibold text-sm text-center transition-all ${
                      product.featured ? "btn-gradient text-white shadow-md" : "btn-outline"
                    }`}
                  >
                    {product.featured ? t.productsSection.orderNowFeatured : t.productsSection.orderNow}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
