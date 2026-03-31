import type { MetadataRoute } from "next";

const siteUrl = "https://sehatras.com"; // ← update before deploy

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
