import type { MetadataRoute } from "next"

import { now, site } from "@/lib/content"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/now`,
      lastModified: now.updated,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ]
}
