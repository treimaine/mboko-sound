import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { TRACKS } from "@/lib/data";

const BASE = "https://mbokosound.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core: MetadataRoute.Sitemap = [
    { url: `${BASE}/liens`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
  ];

  const localized = locales.flatMap<MetadataRoute.Sitemap[number]>((locale) => [
    { url: `${BASE}/${locale}`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/${locale}/shop`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...TRACKS.filter((t) => t.published).map((t) => ({
      url: `${BASE}/${locale}/musique/${t.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]);

  return [...core, ...localized];
}
