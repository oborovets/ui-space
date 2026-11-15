# Wave 4: structure (Tabs, Card, Badge, Avatar, Separator, Breadcrumb)

**Status:** in development (step 2)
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
