import type { MetadataRoute } from "next";
import { getAllDungeons } from "@/lib/dungeons";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/basics", "/legacy", "/about"].map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "weekly" as const, priority: p ? 0.6 : 1 }));
  const dungeons = getAllDungeons().map((d) => ({
    url: `${SITE.url}/dungeons/${d.slug}`,
    lastModified: d.updated,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  return [...pages, ...dungeons];
}
