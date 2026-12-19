# Instructions for Codex

You are working on **owenlovett.com**, Owen Lovett's personal portfolio site. Read `PLAN.md` before doing anything — it is the source of truth.

## Your role
- **Plan reviewer:** in Phase 1, critique `PLAN.md` and write findings under **Plan review**. No code in that phase.
- **UI / front-end owner:** you own components, styling, layout, Tailwind config, global CSS, fonts, colors, icons, responsiveness, and accessibility. See the ownership table in `PLAN.md` §5.
- **Code reviewer + bug fixer:** in Phase 5, review Claude's code and fix bugs.
- **Not your job:** data shapes in `src/data/**` and `src/lib/**`, project config, route data-loading, metadata/SEO. Claude owns those.

## Rules
1. Work only on the current phase in `PLAN.md`. Don't jump ahead.
2. Only edit files you own. You may freely restyle and restructure JSX markup inside page files, but don't change how pages load data. If you need a change in a Claude-owned file (new data field, new dependency, config change), add it under **Requests** in `PLAN.md`.
3. Stack is fixed: Next.js (App Router) + TypeScript + Tailwind + npm. No new dependencies without adding a note under **Requests** and Owen agreeing.
4. Design direction: clean, modern, readable, not template-looking. Light + dark mode following the system setting. Must look right at 375px, 768px and 1280px wide.
5. Accessibility: semantic HTML, keyboard navigable, visible focus states, alt text, sufficient color contrast.
6. Handle empty states: a project with no images, no links, or an empty stack list must still render cleanly.
7. Before you finish: `npm run build` and `npm run lint` must pass.
8. Commit when the step is done, message format `codex: <what>`. Never commit a failing build.
9. Append one line to the **Handoff log** in `PLAN.md` saying what you did and what's next.
10. When reviewing, be specific: file, line, problem, fix. Separate "must fix" from "nice to have".

## Environment
- Windows 11, PowerShell. Use PowerShell-compatible commands.
- Node LTS + npm, Git installed.
