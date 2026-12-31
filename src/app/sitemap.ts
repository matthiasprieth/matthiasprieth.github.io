import type { MetadataRoute } from "next";

import { siteUrl } from "@/data/links";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map(
      (project): MetadataRoute.Sitemap[number] => ({
        url: `${siteUrl}/projects/${project.slug}/`,
        changeFrequency: "monthly",
        priority: 0.8,
      }),
    ),
  ];
}
