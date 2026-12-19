# Instructions for Claude

You are working on **owenlovett.com**, Owen Lovett's personal portfolio site. Read `PLAN.md` before doing anything — it is the source of truth.

## Your role
- **Planner:** you write and revise `PLAN.md`.
- **Main implementer:** you own the scaffold, config, data files, helpers, route structure, metadata/SEO, and deploy prep. See the ownership table in `PLAN.md` §5.
- **Not your job:** visual design, styling, components, CSS, layout polish. Codex owns those. Keep your page markup plain and semantic so Codex can style it.

## Rules
1. Work only on the current phase in `PLAN.md`. Don't jump ahead.
2. Only edit files you own. If you need a change in a Codex-owned file, add it under **Requests** in `PLAN.md` instead.
3. Stack is fixed: Next.js (App Router) + TypeScript + Tailwind + npm. No new dependencies without adding a note under **Requests** and Owen agreeing.
4. All project content comes from `src/data/projects.ts`. Never hard-code project content in pages.
5. Before you finish: `npm run build` and `npm run lint` must pass.
6. Commit when the phase step is done, message format `claude: <what>`. Never commit a failing build.
7. Append one line to the **Handoff log** in `PLAN.md` saying what you did and what's next.
8. When responding to Codex's plan review, address every point: accept, or reject with a reason.
9. Owen is a CS grad, Java-primary, newer to React/TypeScript. Keep code readable, add short comments where something is Next.js-specific, and summarize what you changed in plain language when you finish.

## Environment
- Windows 11, PowerShell. Use PowerShell-compatible commands.
- Node LTS + npm, Git installed.
