# owenlovett.com

My personal portfolio site: who I am, what I've built, and my resume.

**Live:** [owenlovett.com](https://owenlovett.com)

## Stack

- [Next.js](https://nextjs.org) (App Router) with TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- Deployed on [Vercel](https://vercel.com); every push to `main` deploys automatically

## Features

- Terminal-inspired design with monospace type and a violet accent
- Light and dark mode: follows the system setting, with a toggle that remembers your choice
- Project pages generated from a single data file
- Resume viewable online and downloadable as a PDF
- Responsive from phones to desktops, keyboard accessible
- SEO basics: per-page metadata, Open Graph image, sitemap and robots.txt
- Mobile Lighthouse scores of 98+ on every page at launch

## Running locally

Requires [Node.js](https://nodejs.org) (LTS).

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm run build   # production build
npm run lint    # lint check
```

## Project structure

```
src/
  app/              Pages and routes (home, projects, about, resume, 404)
  components/       UI components
  data/
    projects.ts     All project content
    site.ts         Name, tagline and social links
  lib/
    projects.ts     Helpers for ordering and looking up projects
public/
  resume.pdf        Resume served at /resume.pdf
  projects/<slug>/  Project screenshots
```

### Adding a project

Add an entry to `src/data/projects.ts`. The order in that file is the display order, and projects with `featured: true` appear on the home page. Screenshots go in `public/projects/<slug>/`. Slugs must be unique; the build fails on a duplicate.

## How I built this

I built this site with two AI coding agents working in defined roles, with me directing and approving each step:

- **Claude** wrote the plan and implemented the structure: scaffold, data model, routes, metadata and SEO.
- **Codex** reviewed the plan, owned the visual design and front end, and reviewed Claude's code for bugs.

The process is documented in the repo:

- [`PLAN.md`](PLAN.md): the build plan, broken into phases with handoffs. It includes Codex's plan review and Claude's response to each point, requests between the agents, Lighthouse results, and a handoff log of every step.
- [`CLAUDE.md`](CLAUDE.md) and [`AGENTS.md`](AGENTS.md): each agent's role and rules, including which files it owns.
- Commit messages are prefixed with who made the change (`owen:`, `claude:`, `codex:`).

I made the product and design decisions, reviewed every change, and tested each phase in the browser before moving on. The site launched in stages: a preview deployment first, with search indexing blocked, and the custom domain attached only after the real content was in place.
