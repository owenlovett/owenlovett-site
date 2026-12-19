# owenlovett.com — Build Plan

Personal portfolio site for Owen Lovett. Goal: one link a recruiter can open to see who I am, what I've built, and grab my resume.

This file is the single source of truth for both AI agents. **Claude** (planner + main implementer) and **Codex** (plan reviewer, UI/front-end owner, code reviewer + bug fixer) both read and update it. Owen approves each handoff.

---

## 1. Goals & non-goals

**Goals**
- Clean, fast, professional site at `owenlovett.com`
- Projects are the centerpiece: each has a write-up (problem → stack → what I built → what I learned) plus screenshots/video
- Resume viewable on-site and downloadable as PDF
- Easy for Owen to add a new project later by editing one data file
- Looks good on phones (recruiters often open links on mobile)

**Non-goals (v1)**
- No backend, database, CMS, or login
- No contact form — `mailto:` link only
- No blog (can be added in v2)
- No analytics beyond what Vercel provides free

---

## 2. Stack

| Piece | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router), static export where possible | React experience for resume; industry-standard |
| Language | TypeScript | Type safety feels familiar coming from Java |
| Styling | Tailwind CSS | Fast for Codex to iterate on visuals |
| Hosting | Vercel (free Hobby tier) | Auto-deploys on every push to `main` |
| Repo | GitHub, public | The repo itself is a portfolio piece |
| Package manager | npm | Already installed with Node |

No other dependencies without a note in the **Requests** section below.

---

## 3. Site map

| Route | Purpose |
|---|---|
| `/` | Home: name, one-line intro, featured projects (2–3), links to resume / GitHub / LinkedIn / email |
| `/projects` | All projects as cards, featured first |
| `/projects/[slug]` | One project's full write-up, images, links |
| `/about` | Short bio: CS degree (Cal Poly Pomona, Dec 2024), AI training/review work, interests, what I'm looking for |
| `/resume` | Embedded/summary view + "Download PDF" button (`/public/resume.pdf`) |
| 404 | Friendly not-found page with link home |

Global: header nav (Home, Projects, About, Resume), footer (GitHub, LinkedIn, email, © year).

---

## 4. Content model

All project content lives in **one file**: `src/data/projects.ts`. Pages read from it; nothing is hard-coded in components.

```ts
export type ProjectStatus = "live" | "in-progress" | "archived";

export interface Project {
  slug: string;            // URL: /projects/<slug>
  title: string;
  tagline: string;         // one line for cards
  status: ProjectStatus;
  year: number;
  featured: boolean;       // shown on home page
  stack: string[];         // e.g. ["React", "Tailwind", "PostgreSQL"]
  problem: string;         // why it exists
  built: string[];         // bullet list of what I did
  learned?: string;        // what I'd do differently / took away
  links: {
    repo?: string;
    demo?: string;
    video?: string;        // screen recording for apps no longer deployed
  };
  images: { src: string; alt: string }[];  // files in /public/projects/<slug>/
}
```

Site-wide info (name, email, socials, intro line) lives in `src/data/site.ts`.

### Starter projects (Owen to confirm/fill in — marked TODO in data file)

1. **Video Game Collection Tracker** — full-stack web app. Stack: React, Tailwind, Node/Express, PostgreSQL, RAWG.io API. *TODO: status, repo link, screenshots.*
2. **Mold Shop Inventory App** — inventory app built for a local mold shop; deployed on Railway, the deployment has since lapsed. Show via screenshots + short screen recording. *TODO: stack, screenshots/video.*
3. **Discord Movie Night Bot** — Python bot. Stack: discord.py, aiohttp, OMDb API, cogs architecture. *TODO: repo link, demo GIF.*
4. **Aquarium Tank Manager** (in progress) — mobile app: tells you when a tank has finished cycling, plus a water-change/maintenance tracker. Added once work starts.

---

## 5. Ownership — who touches what

| Area | Owner | Notes |
|---|---|---|
| `PLAN.md` | Claude writes; Codex adds review notes | Owen approves changes |
| Project scaffold, `package.json`, `next.config.*`, `tsconfig.json` | Claude | Codex requests new deps via **Requests** |
| `src/data/**`, `src/lib/**` (types, helpers) | Claude | Codex doesn't change data shapes |
| `src/app/**` route files: structure, data loading, `metadata`, `generateStaticParams` | Claude | |
| JSX markup + layout inside pages | Codex | Codex may restyle/restructure markup freely |
| `src/components/**` | Codex | |
| `tailwind.config.*`, `src/app/globals.css`, fonts, colors, icons | Codex | |
| Accessibility + responsive behavior | Codex | |
| SEO: `metadata`, Open Graph image, `sitemap.ts`, `robots.ts` | Claude | |
| Deploy config, domain notes | Claude + Owen | Owen clicks the buttons in Vercel |
| Bug fixes found in review | Codex | Anything that changes data shapes goes back to Claude |

**Rule:** if you need to change something you don't own, don't — write it in **Requests** and hand off.

---

## 6. Phases & handoffs

Each phase ends with: `npm run build` passes, `npm run lint` passes, a commit, and a line in the **Handoff log**.

### Phase 0 — Setup (Owen)
- [ ] Create folder `owenlovett-site`, put `PLAN.md`, `CLAUDE.md`, `AGENTS.md` in it
- [ ] `git init`, first commit: `owen: plan and agent instructions`
- [ ] Create empty GitHub repo `owenlovett-site`, push

### Phase 1 — Plan review (Codex)
- [ ] Read this plan; write findings under **Plan review** below (gaps, risks, better choices)
- [ ] Do **not** write code yet
- [ ] Commit: `codex: plan review`

### Phase 2 — Plan revision (Claude)
- [ ] Respond to each review point (accept / reject with reason) and update the plan
- [ ] Owen approves
- [ ] Commit: `claude: plan v2`

### Phase 3 — Scaffold + structure (Claude)
- [ ] `create-next-app` with TypeScript, Tailwind, ESLint, App Router, `src/` dir
- [ ] `src/data/projects.ts` and `src/data/site.ts` with starter content + TODOs
- [ ] `src/lib/projects.ts` helpers: `getAllProjects`, `getFeaturedProjects`, `getProjectBySlug`
- [ ] All routes in §3 exist and render real data with **plain, unstyled** markup
- [ ] `generateStaticParams` for project pages; `notFound()` for bad slugs
- [ ] Per-page `metadata`, `sitemap.ts`, `robots.ts`
- [ ] Placeholder `public/resume.pdf`
- [ ] Commit: `claude: scaffold and routes`

### Phase 4 — UI + front end (Codex)
- [ ] Visual direction: clean, modern, readable; light + dark mode following system setting
- [ ] Header/nav (mobile menu), footer
- [ ] Home hero, featured project cards
- [ ] Projects grid with status badges
- [ ] Project detail layout: image gallery, stack tags, link buttons
- [ ] About and Resume page layouts
- [ ] 404 page
- [ ] Responsive at 375px, 768px, 1280px; keyboard navigable; visible focus states; alt text on images
- [ ] Commit(s): `codex: <what>`

### Phase 5 — Review + bug fix (Codex)
- [ ] Review Claude's Phase 3 code: correctness, types, edge cases (missing images, no links, empty lists)
- [ ] Fix bugs in owned files; anything touching data shapes → **Requests** for Claude
- [ ] Run Lighthouse (Chrome DevTools) on Home + one project page; note scores in Handoff log
- [ ] Commit: `codex: review fixes`

### Phase 6 — Deploy (Claude + Owen)
- [ ] Claude: confirm build output works on Vercel, add Open Graph image, final metadata pass
- [ ] Owen: import repo in Vercel, deploy, add `owenlovett.com` + `www` in Vercel → Domains, update DNS at the registrar as Vercel instructs
- [ ] Verify HTTPS works on both `owenlovett.com` and `www.owenlovett.com`
- [ ] Commit: `claude: launch prep`

### Phase 7 — Real content (Owen, with either agent helping)
- [ ] Replace all TODOs in `src/data/` with real text, links, screenshots
- [ ] Real `resume.pdf`
- [ ] Final read-through on a phone

---

## 7. Definition of done (v1)

- Live at `https://owenlovett.com` with HTTPS
- No TODOs left in `src/data/`
- Build + lint clean
- Lighthouse ≥ 90 on Performance, Accessibility, Best Practices, SEO for Home
- Looks right on a phone
- Owen can explain every file in the repo

---

## 8. Commit convention

`<who>: <what>` — e.g. `claude: add project helpers`, `codex: project card hover states`, `owen: real resume pdf`.
One commit per handoff at minimum. Never commit with a failing build.

---

## Plan review

### Must fix

- **Build and lint timing (PLAN.md lines 116, 133–140).** Phases 0–2 require npm scripts before the project exists. Start both checks in Phase 3, explicitly include a lint script in the scaffold, and use a diff check for earlier documentation handoffs.
- **Resume URL (PLAN.md lines 49, 140).** Linking to `/public/resume.pdf` would break the download. Store the file at `public/resume.pdf` and use `/resume.pdf` for both viewing and downloading. Verify both actions on the deployed preview.
- **Launch order (PLAN.md lines 140, 160–169).** The production domain could serve a placeholder resume and unfinished project descriptions. Use a preview for Phase 6. Publish to the custom domain only after Owen verifies the real PDF, project links, screenshots and copy in Phase 7.

### Nice to have

- **Project selection (PLAN.md lines 45–46, 64–69).** Adding a fourth featured project leaves the home page order ambiguous. Preserve file order within each group, show up to three featured projects on Home and hide that section when none qualify. Reject duplicate slugs during the build so each card resolves to its own write-up.
- **Performance check (PLAN.md lines 157, 166–169, 178).** Phase 5 scores may miss the impact of real screenshots and video. Repeat the mobile Lighthouse run on the final preview with the largest project gallery and Home, then check Home against the four 90-point targets.

## Requests
*(Either agent: things you need the other owner to change. Format: `- [from → to] request — status`)*

## Handoff log
*(Append one line per handoff: date, who, phase, what's done, what's next)*
- 2026-12-19 — claude — Phase 0 prep — wrote PLAN.md, CLAUDE.md, AGENTS.md — next: Owen sets up repo, then Codex Phase 1
- 2026-12-19 — codex — Phase 1 — reviewed the plan and recorded three must-fix issues and two suggestions — next: Owen approves handoff, then Claude responds to each finding in Phase 2
