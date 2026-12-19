// Helpers for reading project data. Pages call these instead of reading
// src/data/projects.ts directly, so the ordering rules (PLAN.md §4) live in
// one place.

import { projects, type Project } from "@/data/projects";

// How many featured projects the home page shows.
const HOME_FEATURED_LIMIT = 3;

// Fail fast on duplicate slugs. This runs when the module is first imported,
// which happens during `npm run build`, so a duplicate breaks the build
// instead of shipping two cards that point at one page.
function assertUniqueSlugs(list: Project[]): void {
  const seen = new Set<string>();
  for (const project of list) {
    if (seen.has(project.slug)) {
      throw new Error(
        `Duplicate project slug "${project.slug}" in src/data/projects.ts. Every slug must be unique.`,
      );
    }
    seen.add(project.slug);
  }
}

assertUniqueSlugs(projects);

/** All projects: featured first, then the rest, each group in file order. */
export function getAllProjects(): Project[] {
  // filter() keeps the original order, so file order is preserved in each group.
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return [...featured, ...rest];
}

/** The first 3 featured projects in file order (may be empty). */
export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).slice(0, HOME_FEATURED_LIMIT);
}

/** One project by slug, or undefined if no project has that slug. */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
