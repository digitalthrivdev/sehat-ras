import type { Metadata } from "next";
import NaturalDetoxBenefits from "../../components/NaturalDetoxBenefits";
import NaturalDetoxPlans from "../../components/NaturalDetoxPlans";
import NaturalDetoxProblems from "../../components/NaturalDetoxProblems";
import NaturalDetoxTestimonials from "../../components/NaturalDetoxTestimonials";
import ProductLanding from "../../components/ProductLanding";
import { DETOX_PLANS, TRIAL_PLAN } from "../../../lib/detoxPlans";
import { getProductBySlug } from "../../../lib/products";

const siteUrl = "https://sehatras.com";
const productPath = "/products/natural-detox-juice";
const pageUrl = `${siteUrl}${productPath}`;

const product = getProductBySlug("natural-detox-juice")!;

const ogTitle = `${product.name} | Sehat Ras`;
const metaDescription =
  `${product.desc} Order Natural Detox Juice online — greens, cucumber & lemon blend for daily cleanse & glow. Sehat Ras, India.`;

export const metadata: Metadata = {
  title: `${product.name} — Natural cleanse & order online`,
  description: metaDescription,
  keywords: [
    "natural detox juice",
    "detox juice India",
    "green detox drink",
    "cucumber lemon juice detox",
    "Sehat Ras",
    "नैचुरल डिटॉक्स जूस",
    "body cleanse juice",
  ],
  openGraph: {
    title: ogTitle,
    description: metaDescription,
    url: pageUrl,
    siteName: "Sehat Ras",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: metaDescription,
    creator: "@sehatras",
  },
  alternates: {
    canonical: pageUrl,
    languages: {
      "hi-IN": pageUrl,
      "en-IN": `${pageUrl}?lang=en`,
      "x-default": pageUrl,
    },
  },
};

export default function NaturalDetoxJuiceProductPage() {
  const planPrices = [TRIAL_PLAN.price, ...DETOX_PLANS.map((p) => p.price)];
  const lowPrice = Math.min(...planPrices);
  const highPrice = Math.max(...planPrices);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Sehat Ras",
        url: siteUrl,
        description:
          "Natural health juices for detox, hydration, and daily wellness — Sehat Ras (सेहत का रस).",
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: ogTitle,
        description: metaDescription,
        isPartOf: { "@id": `${siteUrl}/#organization` },
        inLanguage: ["hi-IN", "en-IN"],
        about: { "@id": `${pageUrl}#product` },
      },
      {
        "@type": "Product",
        "@id": `${pageUrl}#product`,
        name: product.name,
        alternateName: product.nameHi,
        description: product.desc,
        image: [product.image],
        brand: { "@type": "Brand", name: "Sehat Ras" },
        category: "Health & wellness beverage",
        offers: {
          "@type": "AggregateOffer",
          url: `${pageUrl}#order`,
          priceCurrency: "INR",
          lowPrice,
          highPrice,
          offerCount: planPrices.length,
          availability: "https://schema.org/InStock",
          seller: { "@id": `${siteUrl}/#organization` },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Sehat Ras",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: product.name,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductLanding
        product={product}
        benefitsOverride={
          <div className="contents">
            <NaturalDetoxProblems />
            <NaturalDetoxBenefits />
          </div>
        }
        beforeOrderSlot={<NaturalDetoxPlans />}
        testimonialsOverride={<NaturalDetoxTestimonials />}
      />
    </>
  );
}
