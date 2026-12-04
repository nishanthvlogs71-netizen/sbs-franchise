import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: "2026-12-04",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/llms.txt`,
      lastModified: "2026-12-04",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/llms-full.txt`,
      lastModified: "2026-12-04",
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
