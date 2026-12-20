// All project content lives here (PLAN.md §4). Pages read from this file;
// nothing about a project is hard-coded in a page.
//
// Order matters: the order below is the display order (see the rules in
// PLAN.md §4 and the helpers in src/lib/projects.ts).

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
    tagline:
      "Inventory and purchase-order tracker built for a small plastic mold shop.",
    status: "archived",
    year: 2026,
    featured: true,
    stack: ["Python", "FastAPI", "SQLite", "JavaScript", "PWA", "Railway"],
    problem:
      "A local mold shop tracked materials and purchase orders in an outdated Microsoft Access database and a set of Excel sheets that kept causing problems. I built a mobile-first web app to replace them, designed around how the shop actually worked, and demoed it to the owner.",
    built: [
      "Material tracking by name and size, with low-stock thresholds, red highlighting, live search and low-stock filters",
      "Purchase order tracking that matches the shop's workflow: placing an order doesn't change inventory, and marking it received does",
      "A FastAPI backend with SQLite, deployed on Railway and installable as a home-screen app (PWA)",
      "Shared shop login with signed session cookies, plus a separate admin password checked on the server for destructive actions",
      "A UI built for non-technical users: plainly labeled buttons, large tap targets and confirmations before anything destructive",
      "CSV import/export, which also gives the shop an easy way to move its existing spreadsheet data in and out",
      "Auto-refresh",
    ],
    learned:
      "The hardest part was figuring out what the shop actually needed and what to build to solve their problem, not the code itself.",
    links: {},
    images: [],
  },
  {
    slug: "simple-streaks",
    title: "Simple Streaks",
    tagline:
      "A habit tracker with streaks, a daily completion heatmap and real-time sync across devices.",
    status: "live",
    year: 2026,
    featured: true,
    stack: ["React", "JavaScript", "Vite", "Firebase Auth", "Firestore", "Vercel"],
    problem:
      "Building habits is easier when you can see your progress. Simple Streaks makes consistency visible at a glance: a streak for each habit, a clear signal when the day is done, and a history of how you've been doing.",
    built: [
      "Daily habits you check off, each with a 🔥 streak counter that resets if you miss a day",
      "A background that turns from red to green once every habit is done for the day",
      "A GitHub-style heatmap of completion history over the past 91 days",
      "Google sign-in with Firebase Authentication, and data stored in Firestore that syncs in real time across devices, including mobile",
      "Firestore security rules so each user can only read and write their own data",
    ],
    links: {
      demo: "https://simple-streaks.vercel.app",
      repo: "https://github.com/owenlovett/habit-tracker",
    },
    images: [],
  },
];
