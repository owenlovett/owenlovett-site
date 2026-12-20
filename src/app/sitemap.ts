// Generates /sitemap.xml at build time: a list of every page for search engines.

import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/about", "/resume"];

  const pages = staticRoutes.map((path) => ({ url: `${siteUrl}${path}` }));
  const projectPages = getAllProjects().map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
  }));

  return [...pages, ...projectPages];
}
