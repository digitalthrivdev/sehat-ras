import type { MetadataRoute } from "next";

const siteUrl = "https://sehatras.com"; // ← update before deploy

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
