import type { MetadataRoute } from "next";
import { SITE } from "../data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
