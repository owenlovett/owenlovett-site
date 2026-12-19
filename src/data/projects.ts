// All project content lives here (PLAN.md §4). Pages read from this file;
// nothing about a project is hard-coded in a page.
//
// Order matters: the order below is the display order (see the rules in
// PLAN.md §4 and the helpers in src/lib/projects.ts).
//
// Anything marked TODO is a placeholder for Owen to fill in (Phase 7).

export type ProjectStatus = "live" | "in-progress" | "archived";

export interface Project {
  slug: string; // URL: /projects/<slug>. Must be unique.
  title: string;
  tagline: string; // one line for cards
  status: ProjectStatus;
  year: number;
  featured: boolean; // shown on home page (first 3 featured only)
  stack: string[]; // e.g. ["React", "Tailwind", "PostgreSQL"]
  problem: string; // why it exists
  built: string[]; // bullet list of what I did
  learned?: string; // what I'd do differently / took away
  links: {
    repo?: string;
    demo?: string;
  }; // no video field in v1; may be added later
  images: { src: string; alt: string }[]; // files in /public/projects/<slug>/
}

export const projects: Project[] = [
  {
    slug: "mold-shop-inventory",
    title: "Mold Shop Inventory App",
    tagline: "Inventory app built for a local mold shop.",
    status: "archived", // TODO: confirm (Railway deployment has lapsed)
    year: 0, // TODO: year built
    featured: true,
    stack: ["TODO: stack"],
    problem: "TODO: what problem the shop had and why this app exists.",
    built: ["TODO: what I built (one bullet per item)."],
    learned: "TODO: what I learned / would do differently.",
    links: {
      // TODO: repo link. No demo: the Railway deployment has lapsed.
    },
    // TODO: screenshots in /public/projects/mold-shop-inventory/
    // (use sample data, not the shop's real inventory).
    images: [],
  },
  {
    slug: "habit-tracker",
    title: "Habit Tracker",
    tagline: "TODO: one-line tagline.",
    status: "in-progress", // TODO: confirm status
    year: 0, // TODO: year built
    featured: true,
    stack: ["TODO: stack"],
    problem: "TODO: why it exists.",
    built: ["TODO: what I built (one bullet per item)."],
    learned: "TODO: what I learned / would do differently.",
    links: {
      // TODO: repo and/or demo links.
    },
    // TODO: screenshots in /public/projects/habit-tracker/
    images: [],
  },
];
