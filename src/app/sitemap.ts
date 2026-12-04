import type { MetadataRoute } from "next";

import { publicProjects } from "@/content/projects";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/work",
    ...publicProjects.map((project) => `/work/${project.slug}`),
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: site.updated,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route === "/work" ? 0.8 : 0.6,
  }));
}
