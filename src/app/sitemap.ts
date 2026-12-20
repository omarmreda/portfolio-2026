import type { MetadataRoute } from "next";

const site = "https://www.omarreda.dev";
const lastModified = "2026-12-20";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site, lastModified, priority: 1 },
    { url: `${site}/work/jira-templates`, lastModified, priority: 0.8 },
    { url: `${site}/cv`, lastModified, priority: 0.8 },
  ];
}
