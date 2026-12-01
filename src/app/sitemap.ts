import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/about`, priority: 0.8 },
    ...projects.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, priority: 0.9 })),
  ];
}
