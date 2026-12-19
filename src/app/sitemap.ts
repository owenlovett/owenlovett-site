// Generates /sitemap.xml at build time: a list of every page for search engines.

import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getAllProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/about", "/resume"];

  const pages = staticRoutes.map((path) => ({ url: `${site.url}${path}` }));
  const projectPages = getAllProjects().map((project) => ({
    url: `${site.url}/projects/${project.slug}`,
  }));

  return [...pages, ...projectPages];
}
