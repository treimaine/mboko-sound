import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";

const BASE = "https://mbokosound.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE}/liens`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
  ].concat(locales.flatMap((locale) => [
    {
      url: `${BASE}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${BASE}/${locale}/shop`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
  ]));
}
