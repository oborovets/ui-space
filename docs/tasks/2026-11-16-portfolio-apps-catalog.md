# Portfolio: apps catalog

**Status:** done
**Request:** List the budget app inside the portfolio app so visitors can see all apps (more will come). No CV content.

---

## 2026-11-16 — Implemented (main session, small change; no planner/developer)
- `apps/portfolio/lib/apps.ts`: typed `portfolioApps` list (name, description, url, demoUrl, status, stack, icon) — add future apps here.
- `apps/portfolio/app/page.tsx`: "Apps" page with a responsive card grid (1/2/3 columns): icon tile, status badge, h2 title, description, stack badges, "Open app" and "Try the demo" links (new tab, sr-only hint).
- `lucide-react` added to portfolio. Checked in the browser at desktop and 375px. typecheck, lint, build, format pass.

## 2026-11-16 — Done
- Acceptance criteria met: yes
- Commit: 3460a05
