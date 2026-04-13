import type { MetadataRoute } from "next";
import { getAllProductSlugs } from "../lib/products";

const siteUrl = "https://sehatras.com"; // ← update before deploy

export default function sitemap(): MetadataRoute.Sitemap {
  const productUrls: MetadataRoute.Sitemap = getAllProductSlugs().map((slug) => ({
    url: `${siteUrl}/products/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...productUrls,
  ];
}
