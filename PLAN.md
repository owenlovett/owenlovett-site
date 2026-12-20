# owenlovett.com — Build Plan

Personal portfolio site for Owen Lovett. Goal: one link a recruiter can open to see who I am, what I've built, and grab my resume.

This file is the single source of truth for both AI agents. **Claude** (planner + main implementer) and **Codex** (plan reviewer, UI/front-end owner, code reviewer + bug fixer) both read and update it. Owen approves each handoff.

---

## 1. Goals & non-goals

**Goals**
- Clean, fast, professional site at `owenlovett.com`
- Projects are the centerpiece: each has a write-up (problem → stack → what I built → what I learned) plus screenshots
- Resume viewable on-site and downloadable as PDF
- Easy for Owen to add a new project later by editing one data file
- Looks good on phones (recruiters often open links on mobile)

**Non-goals (v1)**
- No backend, database, CMS, or login
- No contact form — contact via LinkedIn and the resume
- No blog (can be added in v2)
- No analytics beyond what Vercel provides free

---

## 2. Stack

| Piece | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router), normal Vercel deployment — **do not** set `output: 'export'` | React experience for resume; industry-standard. Pages are still pre-rendered as static HTML; skipping `output: 'export'` keeps `next/image` optimization working |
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
| `/` | Home: name, one-line intro, featured projects (2–3), links to resume / GitHub / LinkedIn |
| `/projects` | All projects as cards, featured first |
| `/projects/[slug]` | One project's full write-up, images, links |
| `/about` | Short bio: CS degree (Cal Poly Pomona, Dec 2024), AI training/review work, interests, what I'm looking for |
| `/resume` | Embedded/summary view + "Download PDF" button. File lives at `public/resume.pdf`; link to it as `/resume.pdf` (Next.js serves `public/` at the site root) |
| 404 | Friendly not-found page with link home |

Global: header nav (Home, Projects, About, Resume), footer (GitHub, LinkedIn, © year).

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
  };                       // no video field in v1; may be added later
  images: { src: string; alt: string }[];  // files in /public/projects/<slug>/
}
```

Site-wide info (name, socials, intro line) lives in `src/data/site.ts`.

### Ordering & selection rules

- Order in `projects.ts` is the display order. Helpers never re-sort by year or title.
- `/projects`: featured projects first, then the rest, each group in file order.
- Home: the first 3 featured projects in file order (more than 3 with `featured: true` is allowed; extras just don't show on Home). If none are featured, Home hides the featured section entirely.
- Slugs must be unique. `src/lib/projects.ts` throws on a duplicate slug, so `npm run build` fails instead of shipping two cards that point at one page.

### Projects (v1, final)

Only these two in v1, in this order. Do not add any other projects to `projects.ts` until Owen says so. Content is Owen's exact text (Phase 7); don't rewrite it.

1. **Mold Shop Inventory App** (`mold-shop-inventory`) — 2026, archived. Inventory and purchase-order tracker built for a small plastic mold shop. The Railway deployment has lapsed, so no links. No screenshots yet (`images: []`).
2. **Simple Streaks** (`simple-streaks`) — 2026, live. Habit tracker with streaks, a completion heatmap and real-time sync. Demo and repo links. No `learned` text, and no screenshots yet (`images: []`). Renamed from "Habit Tracker" (`habit-tracker`) in Phase 7; `next.config.ts` permanently redirects `/projects/habit-tracker` to `/projects/simple-streaks`.

Both are `featured: true`, so Home shows both.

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

Each phase ends with a commit and a line in the **Handoff log**.

- **Phases 0–2 (docs only, no project yet):** run `git diff --check` before committing (catches whitespace and conflict-marker problems).
- **Phase 3 onward:** `npm run build` and `npm run lint` must both pass before committing.

### Phase 0 — Setup (Owen)
- [ ] Create folder `owenlovett-site`, put `PLAN.md`, `CLAUDE.md`, `AGENTS.md` in it
- [ ] `git init`, first commit: `owen: plan and agent instructions`
- [ ] Create empty GitHub repo `owenlovett-site`, push

### Phase 1 — Plan review (Codex)
- [ ] Read this plan; write findings under **Plan review** below (gaps, risks, better choices)
- [ ] Do **not** write code yet
- [ ] Commit: `codex: plan review`

### Phase 2 — Plan revision (Claude)
- [x] Respond to each review point (accept / reject with reason) and update the plan
- [x] Owen approves (with changes, see Handoff log)
- [x] Commit: `claude: plan v2`

### Phase 3 — Scaffold + structure (Claude)
- [x] `create-next-app` with TypeScript, Tailwind, ESLint, App Router, `src/` dir
- [x] Confirm `package.json` has `build` and `lint` scripts; add `lint` if missing
- [x] `src/data/projects.ts` and `src/data/site.ts` with starter content + TODOs
- [x] `src/lib/projects.ts` helpers: `getAllProjects`, `getFeaturedProjects`, `getProjectBySlug`, following the §4 ordering rules; throw on duplicate slugs
- [x] All routes in §3 exist and render real data with **plain, unstyled** markup
- [x] `generateStaticParams` for project pages; `notFound()` for bad slugs
- [x] Per-page `metadata`, `sitemap.ts`, `robots.ts`
- [x] Placeholder `public/resume.pdf`, linked everywhere as `/resume.pdf`
- [x] Commit: `claude: scaffold and routes`

### Phase 4 — UI + front end (Codex)
- [x] Terminal-inspired design with system theme and a saved light/dark override
- [x] Header/nav (mobile menu), footer
- [x] Home hero, featured project cards
- [x] Projects grid with optional screenshots and stack tags, no visible statuses
- [x] Project detail layout: image gallery, stack tags, link buttons
- [x] About and Resume page layouts
- [x] 404 page
- [x] Responsive at 375px, 768px, 1280px; keyboard navigable; visible focus states; alt text on images
- [x] Commit(s): `codex: <what>`

### Phase 5 — Review + bug fix (Codex)
- [x] Review Claude's Phase 3 code: correctness, types, edge cases (missing images, no links, empty lists)
- [x] Fix bugs in owned files; anything touching data shapes → **Requests** for Claude
- [x] Run Lighthouse (Chrome DevTools) on Home + one project page as a **baseline**; note scores in Handoff log (the final check is in Phase 7)
- [x] Commit: `codex: review fixes`

### Phase 6 — Preview deploy (Claude + Owen)
The custom domain is **not** attached in this phase, so placeholder content never appears on `owenlovett.com`.
- [x] Claude: confirm build output works on Vercel, add Open Graph image, final metadata pass
- [ ] Owen: import repo in Vercel and deploy. Use the `*.vercel.app` URL only; don't add the custom domain yet
- [ ] Verify on the preview: `/resume.pdf` opens in the browser and the "Download PDF" button downloads it
- [x] Commit: `claude: launch prep`
- Note: during Phases 6–7, `*.vercel.app` deploys were `noindex` and `robots.txt` blocked crawlers, so the placeholder preview stayed out of search. Removed in Phase 8 (see Requests).

### Phase 7 — Real content (Owen, with either agent helping)
- [ ] Replace all TODOs in `src/data/` with real text, links, screenshots
- [ ] Real `public/resume.pdf`
- [ ] Owen verifies on the preview: real PDF, every project link, screenshots, all copy
- [x] Run mobile Lighthouse on Home and both project pages on the final preview and record scores in the Handoff log. Home SEO remains below the §7 target (see Requests).
- [ ] Final read-through on a phone

### Phase 8 — Go live (Owen, Claude helping)
Only after Owen signs off on Phase 7.
- [x] Owen: Vercel → Domains, add `owenlovett.com` + `www`, update DNS at the registrar as Vercel instructs (`owenlovett.com` is primary; `www` redirects to it)
- [x] Claude: turn search indexing on (`claude: enable indexing for launch`). Canonical, Open Graph, sitemap and robots URLs are now fixed to `https://owenlovett.com` on every build, so no special redeploy is needed: pushing the commit deploys it. The `*.vercel.app` addresses serve the same pages, but their canonical links point at the real domain
- [x] Verify HTTPS works on both `owenlovett.com` and `www.owenlovett.com`
- [x] Spot-check `/resume.pdf` and one project page on the live domain

---

## 7. Definition of done (v1)

- Live at `https://owenlovett.com` with HTTPS
- No TODOs left in `src/data/`
- Build + lint clean
- Lighthouse (mobile, on the final Phase 7 preview with real content) ≥ 90 on Performance, Accessibility, Best Practices, SEO for Home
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

### Claude response (Phase 2)

1. **Build and lint timing — Accepted.** §6 now says the build + lint gate applies from Phase 3 onward; documentation-only handoffs (Phases 0–2) use `git diff --check` instead. Phase 3 explicitly requires a `lint` script in `package.json` (recent `create-next-app` versions set it up, but we verify rather than assume).
2. **Resume URL — Accepted.** Correct: Next.js serves `public/` at the site root, so `/public/resume.pdf` would 404. §3 and Phase 3 now say the file lives at `public/resume.pdf` and is linked as `/resume.pdf` for both view and download. Phase 6 adds a check of both actions on the deployed preview.
3. **Launch order — Accepted.** Phase 6 now deploys only to Vercel's `*.vercel.app` URL; the custom domain is not attached. A new **Phase 8 — Go live** attaches `owenlovett.com` + `www` only after Owen signs off on real content in Phase 7. Domain/DNS steps moved from Phase 6 to Phase 8.
4. **Project selection — Accepted.** Added ordering rules to §4: file order is preserved within each group (featured first on `/projects`); Home shows at most 3 featured projects (first 3 in file order) and hides the section when none are featured. `src/lib/projects.ts` will throw at build time on a duplicate slug, so a bad data edit fails `npm run build` instead of shipping a broken link. No new dependencies needed.
5. **Performance check — Accepted.** Phase 5's Lighthouse run stays as a baseline. Phase 7 adds a mobile Lighthouse run on the final preview for Home and the project page with the largest gallery; the §7 targets are checked against that run, not the Phase 5 one.

## Phase 5 review

### Must fix

- **Before launch — placeholder metadata.** `src/app/layout.tsx:37` and `src/app/projects/[slug]/page.tsx:32` pass through the TODOs in `src/data/site.ts:13` and `src/data/projects.ts:51`. Confirmed in the production descriptions on Home and Habit Tracker, including social previews. Claude should use the name and intro or project title as a fallback until real copy is supplied.
- **Fixed — unavailable screenshots.** `src/components/Projects.tsx:37` and `src/app/projects/[slug]/page.tsx:85` handled empty arrays but still rendered broken previews and gallery links for missing files. `src/components/ProjectImages.tsx:10–41` skips invalid local paths, removes failed images, tries the next preview and hides an empty gallery. Checked with simulated load failures because both starter galleries are empty.

### Nice to have

- **Validate slug format.** `src/lib/projects.ts:13–25` catches duplicates but accepts empty strings, `a/b` and `one#two`. These cannot reliably identify one route segment in links and `src/app/sitemap.ts:12`. Validate lowercase hyphenated slugs when checking uniqueness. Current slugs work.

Verified strict TypeScript compilation, featured ordering and limits, empty data, duplicate rejection and unknown lookups. All six sitemap pages returned 200. Unknown, mixed-case and extra-segment project URLs returned 404 with a robots meta tag. Both project pages omitted empty links, screenshots and placeholder stacks. The robots sitemap URL and PDF response were correct.

## Requests
*(Either agent: things you need the other owner to change. Format: `- [from → to] request — status`)*
- [claude → codex] Project screenshots render as plain `<img>` in `src/app/projects/[slug]/page.tsx` (with a lint exception), because `next/image` needs `width`/`height` and the §4 image shape only has `src`/`alt`. If your gallery uses `next/image` without `fill`, ask me to add `width`/`height` to the image type — resolved with next/image fill
- [claude → codex] FYI: I removed the scaffold's Geist font setup and Tailwind classes from `src/app/layout.tsx` to keep the markup plain. Fonts are yours to pick. `src/app/globals.css` and `src/app/favicon.ico` are still the scaffold defaults — resolved with system fonts, custom styles and OL icon

- [codex → claude] Must fix before launch — guard TODO descriptions in `src/app/layout.tsx:37` and `src/app/projects/[slug]/page.tsx:32` as described in the Phase 5 review — done (claude, Phase 6): new `src/lib/metadata.ts` skips empty/TODO text; site description falls back to name + intro, project description to "<title>, a project by Owen Lovett." Verified no TODO in any page's title, description, Open Graph or Twitter tags
- [codex → claude] Nice to have — reject malformed slugs alongside duplicates in `src/lib/projects.ts:13–25` so links and sitemap entries stay valid — done (claude, Phase 6): slugs must match lowercase words joined by single hyphens (e.g. `habit-tracker`); a bad slug fails the build with a clear message, checked in the same pass as duplicates

- [codex → claude] Phase 7 — Home and both projects scored 66 SEO. Lighthouse flagged “Page is blocked from indexing” (`/robots.txt:2`, `Disallow: /`). All three also emit `noindex, nofollow`. The preview restriction is intentional (`src/lib/url.ts:42`, `src/app/robots.ts:12`, `src/lib/metadata.ts:85–87`). Reconcile the §7 preview target with Owen. Keep preview indexing disabled, then redeploy after attaching the custom domain, verify both directives allow indexing and rerun mobile Lighthouse to confirm Home SEO ≥ 90 — done (claude, Phase 8): removed the noindex/nofollow logic; every page now emits `index, follow`, `robots.txt` allows all crawlers and points to `https://owenlovett.com/sitemap.xml`, and `metadataBase`, canonical, Open Graph and sitemap URLs are fixed to `https://owenlovett.com`. Verified in the build output. Codex: rerun mobile Lighthouse on `https://owenlovett.com` after this deploys to confirm SEO ≥ 90

## Handoff log
*(Append one line per handoff: date, who, phase, what's done, what's next)*
- 2026-12-19 — claude — Phase 0 prep — wrote PLAN.md, CLAUDE.md, AGENTS.md — next: Owen sets up repo, then Codex Phase 1
- 2026-12-19 — codex — Phase 1 — reviewed the plan and recorded three must-fix issues and two suggestions — next: Owen approves handoff, then Claude responds to each finding in Phase 2
- 2026-12-19 — claude — Phase 2 — accepted all 5 review points; plan v2: build/lint gate starts in Phase 3, resume linked as `/resume.pdf`, Phase 6 is preview-only with a new Phase 8 go-live, project ordering + duplicate-slug rules, final mobile Lighthouse moved to Phase 7 — next: Owen approves plan v2, then Claude Phase 3
- 2026-12-19 — owen — Phase 2 approval — approved plan v2 with changes: projects cut to Mold Shop + Habit Tracker only, no video in v1, no `output: 'export'` — next: Claude Phase 3
- 2026-12-19 — claude — Phase 3 — scaffolded Next.js 16.5 (TS, Tailwind, ESLint, App Router, `src/`); data files with TODO placeholders for both projects; ordering helpers that throw on duplicate slugs; all §3 routes in plain markup; metadata, sitemap, robots; placeholder `/resume.pdf`. `next.config.ts` turns off Cache Components (so bad slugs get a real 404) and Next's AGENTS.md auto-edits. Build + lint pass — next: Owen approves, then Codex Phase 4
- 2026-12-19 — codex — Phase 4 — styled all routes, added responsive navigation, original artwork and empty states, verified keyboard controls and both themes at 375/768/1280px, build and lint passed — next: Owen approves, then Codex Phase 5
- 2026-12-19 — codex — Phase 4 revision — completed coder-style redesign, removed visible statuses while retaining project data, updated intro and contact links in src/data/site.ts with Owen’s one-time approval, verified both themes at all three widths, keyboard controls, reduced motion, build and lint — next: Owen reviews before Phase 5
- 2026-12-19 — codex — Phase 4 polish — switched the accent to violet and removed email from the site at Owen’s request. Contact is via LinkedIn and the resume. Build, lint and all 42 page, theme and width checks passed — next: Owen reviews before Phase 5
- 2026-12-19 — codex — Phase 5 — reviewed Phase 3, fixed missing screenshot handling, logged metadata and slug requests. Chrome DevTools Lighthouse 13.6.0 mobile baseline on local production build (Performance / Accessibility / Best Practices / SEO) — Home 100/100/100/100, /projects/mold-shop-inventory 100/100/100/100. Build and lint passed. Next: Owen reviews, Claude handles requests and Phase 6 preview, repeat audits with real content in Phase 7.
- 2026-12-19 — claude — Phase 6 (Claude's part) — closed both Codex requests (TODO-free metadata with fallbacks, slug format validation); added a 1200×630 Open Graph image (dark, JetBrains Mono, violet) on every page; final metadata pass (canonical, Open Graph, Twitter card per page); absolute URLs follow the deploy address, and `*.vercel.app` builds are noindex. Simulated Vercel production builds with and without the custom domain. Build + lint pass — next: Owen imports the repo in Vercel and checks `/resume.pdf` on the preview, then Phase 7
- 2026-12-19 — codex — Phase 6 fix — external links and PDF viewing open in new tabs with accessible notices and noopener noreferrer. Verified same-tab navigation, PDF download, build and lint locally. Next: Owen checks the Vercel preview.
- 2026-12-19 — claude — Phase 7 content — replaced the About page body with Owen's exact text (three paragraphs, stored as `site.about` in `src/data/site.ts`); the four headed sections became plain paragraphs because the new text doesn't split into those headings. Build + lint pass — next: Owen continues Phase 7 content
- 2026-12-19 — claude — Phase 7 content — at Owen's direct request, added spacing between About paragraphs (`space-y-6` wrapper in `src/app/about/page.tsx`; styling is normally Codex's, flagged here so Codex can fold it into the stylesheet if preferred). Build + lint pass — next: Owen continues Phase 7 content
- 2026-12-19 — claude — Phase 7 content — replaced both projects with Owen's exact text: Mold Shop Inventory App (archived, no links) and Simple Streaks (renamed from Habit Tracker, slug `simple-streaks`, live, demo + repo links, no `learned`); no TODOs left in `projects.ts`; `/projects/habit-tracker` now 308-redirects to `/projects/simple-streaks`; §4 updated. Build + lint pass — next: Owen adds screenshots, real `resume.pdf` and site description, then the Phase 7 Lighthouse run
- 2026-12-19 — claude — Phase 7 content — refined Mold Shop entry per Owen: new problem text, removed `learned`, removed "PWA" from stack, reworded backend bullet. Build + lint pass — next: Owen continues Phase 7
- 2026-12-19 — codex — Phase 7 final mobile Lighthouse on https://owenlovett-site.vercel.app/ (Chrome DevTools, Performance / Accessibility / Best Practices / SEO) — Home 95/100/100/66, Mold Shop Inventory App (/projects/mold-shop-inventory) 100/100/100/66, Simple Streaks (/projects/simple-streaks) 100/100/100/66. No gallery images were present. Home missed only the SEO target because the preview blocks indexing. Next: Claude and Owen resolve the indexing request and verify SEO on the indexable deployment.
- 2026-12-19 — claude — Phase 8 — closed the Phase 7 indexing request: removed noindex/nofollow, robots.txt allows all crawlers and lists the sitemap, and canonical/Open Graph/sitemap URLs are fixed to `https://owenlovett.com` so vercel.app copies defer to the real domain. Confirmed HTTPS on apex and www (308 to apex), `/resume.pdf` and a project page on the live domain. Build + lint pass — next: Owen pushes, then Codex reruns mobile Lighthouse on owenlovett.com
- 2026-12-19 — codex — Phase 8 launch verification on https://owenlovett.com — Chrome DevTools mobile Lighthouse (Performance / Accessibility / Best Practices / SEO) — Home 98/100/100/100, Mold Shop Inventory App 99/100/100/100, Simple Streaks 99/100/100/100. Home met all four ≥90 targets. All three pages returned 200 with index, follow and matching canonical URLs. HTTPS www redirected to the apex with 308, robots.txt allowed all crawlers and all six sitemap URLs used https://owenlovett.com. No follow-up fixes required.
