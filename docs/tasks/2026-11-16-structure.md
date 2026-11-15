# Wave 4: structure (Tabs, Card, Badge, Avatar, Separator, Breadcrumb)

**Status:** done
**Request:** "Давай наступну хвилю компонентів" — the structure wave proposed earlier: Tabs, Card, Badge, Avatar, Separator, Breadcrumb. (success/warning tokens are a separate task.)

---

## 2026-11-16 — Planned (planner)
- Step 1: Separator (Radix, decorative default), Badge (static label, Chip's 4 variants, `asChild` for links), Card parts (`CardTitle asChild`); SPEC conventions (vendoring non-Radix into components/, title `asChild` vs `titleAs`, Badge vs Chip).
- Step 2: Avatar (`label` → role=img; otherwise aria-hidden; image alt=""; groups) + Tabs (Radix; visible focus ring on panels; overflow via className).
- Step 3: Breadcrumb (localisable nav label, BreadcrumbPage without fake link, ellipsis with sr label, collapsed menu story).
- Each step patch changeset; check:stories stays 100%. Open questions: none (defaults stated).

## 2026-11-16 — Implemented step 1 (developer)
- Added `primitives/separator.tsx`, `components/separator/`, `components/badge/` (Chip's 4 variants, `asChild`), `components/card/` (7 parts, `CardTitle asChild`) + stories; sync comment in `chip.tsx`; exports, README, SPEC §4/§5/§7/§12, `.changeset/structure-separator-badge-card.md`.
- tsc, lint, format, build, check:package pass; check:stories ui 161/161, ui-rhf 4/4, no opt-outs. Browser: CardTitle asChild → h3; semantic Separator role=separator; Badge dark readable.
- Commit: b911999 (step 1).

## 2026-11-16 — Implemented step 2 (developer)
- Added `primitives/avatar.tsx`, `primitives/tabs.tsx`, `components/avatar/` (label → role=img, alt=""), `components/tabs/` (panel focus ring) + stories; exports, README, SPEC §7/§12, `.changeset/structure-avatar-tabs.md`.
- Deviation (accepted): AvatarFallback / AvatarGroupCount use `text-foreground` — axe flagged muted-foreground on bg-muted (4.34:1), consistent with SPEC §8.
- tsc, lint, format, build, check:package pass; check:stories ui 176/176, ui-rhf 4/4. Browser: vertical Tabs ArrowDown → Password active; panel shows 3px ring on keyboard focus; Avatar role=img "Jane Doe", img alt="".
- Commit: e5d5c02 (step 2).

## 2026-11-16 — Implemented step 3 (developer)
- Added `components/breadcrumb/` (7 parts, local a11y edits) + stories; exports, README, SPEC §7 (+ collapsed-menu exception), `.changeset/structure-breadcrumb.md`.
- axe did not flag BreadcrumbSeparator's role, kept as upstream.
- tsc, lint, format, build, check:package pass; check:stories ui 182/182, ui-rhf 4/4. Browser: nav "breadcrumb", page aria-current without role=link, ellipsis trigger named "Show hidden pages", Enter opens menu with link items.

## 2026-11-16 — Done
- All three steps committed on `feat/structure`.
- Commit: aebad7d (step 3).
