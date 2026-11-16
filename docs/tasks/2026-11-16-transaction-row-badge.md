# Transaction row: category tile with member badge

**Status:** done
**Request:** Two icons in a transaction row (category + member avatar) look heavy; combine them. User picked variant B from mockups: soft tinted category tile with a small member badge.

---

## 2026-11-16 — Implemented (main session, small UI change; no planner/developer)
- `components/categories/category-tile.tsx`: rounded-xl tile, `bg-chart-N/15` + icon in `text-chart-N`; optional decorative member badge (initial, `ring-background`, `aria-hidden`; name stays in the text).
- `lib/colors.ts`: `tileClass`. Used in `transaction-list.tsx` (with badge, avatar removed from subtitle) and `category-list.tsx` (no badge).
- Checked in the browser at 375px, light and dark. typecheck, lint, format pass.

## 2026-11-16 — Done
- Acceptance criteria met: yes
- Commit: 24dff98
