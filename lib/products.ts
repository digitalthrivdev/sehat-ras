import type { SiteLocale } from "./locale";

export type Product = {
  id: number;
  slug: string;
  badge: string;
  badgeColor: string;
  name: string;
  nameHi: string;
  tagline: string;
  taglineHi: string;
  desc: string;
  descHi: string;
  benefits: string[];
  benefitsHi: string[];
  image: string;
  liquidColor: string;
  featured?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: "alkaline-water",
    badge: "Daily Essential",
    badgeColor: "#6BBF59",
    name: "Alkaline Water",
    nameHi: "अल्कलाइन वॉटर",
    tagline: "Hydration & Balance",
    taglineHi: "हाइड्रेशन और संतुलन",
    desc: "Rich in natural minerals to support digestion, energy levels, and overall internal balance throughout your day.",
    descHi:
      "प्राकृतिक खनिजों से भरपूर — पाचन, एनर्जी और दिन भर आंतरिक संतुलन के लिए।",
    benefits: ["Daily hydration", "Internal balance", "Energy support"],
    benefitsHi: ["रोज़ की हाइड्रेशन", "आंतरिक संतुलन", "एनर्जी सपोर्ट"],
    image:
      "https://www.phoxwater.com/cdn/shop/articles/Lemon_Water_In_Glass_Bottle.webp?v=1734604537?auto=compress&cs=tinysrgb&w=600",
    liquidColor: "from-sky-200 to-blue-300",
  },
  {
    id: 2,
    slug: "natural-detox-juice",
    badge: "Detox Specialist",
    badgeColor: "#4A7C59",
    name: "Natural Detox Juice",
    nameHi: "नैचुरल डिटॉक्स जूस",
    tagline: "Cleanse + Revitalize",
    taglineHi: "सफाई + ताज़गी",
    desc: "A refreshing blend of leafy greens, cucumber, and lemon designed to flush out toxins and restore your natural glow.",
    descHi:
      "हरी पत्तेदार सब्जियों, खीरा और नींबू का ताज़ा मिश्रण — टॉक्सिन बाहर करने और नैचुरल ग्लो के लिए।",
    benefits: ["Flushes toxins", "Clears skin", "Improves digestion"],
    benefitsHi: ["टॉक्सिन बाहर निकालने में मदद", "त्वचा साफ", "पाचन सुधार"],
    image:
      "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/1/detox_juice.webp?v=1734604537?auto=compress&cs=tinysrgb&w=600",
    liquidColor: "from-lime-300 to-green-500",
    featured: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS.map((p) => p.slug);
}

export function getProductDisplay(product: Product, locale: SiteLocale) {
  if (locale === "hi") {
    return {
      badge: product.badge,
      name: product.nameHi,
      tagline: product.taglineHi,
      desc: product.descHi,
      benefits: product.benefitsHi,
    };
  }
  return {
    badge: product.badge,
    name: product.name,
    tagline: product.tagline,
    desc: product.desc,
    benefits: product.benefits,
  };
}
