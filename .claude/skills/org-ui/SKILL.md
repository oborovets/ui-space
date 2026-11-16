---
name: org-ui
description: Use when building or changing UI in apps/* (pages, layouts, forms, tables, dialogs, menus, notifications) with the @org/ui and @org/ui-rhf component libraries.
---

# Building app UI with @org/ui

1. Read `packages/ui/AGENTS.md` first.
2. Then read only the relevant `### <Component>` section of `packages/ui/README.md` or `packages/ui-rhf/README.md`.

## Rules

- Apps import only from `@org/ui`, `@org/ui/utils`, `@org/ui/styles.css` and `@org/ui-rhf`.
- No `@org/ui/src/...` imports, no relative paths into `packages/`, and do not read `dist/`.
- Never import `radix-ui`, `sonner`, `cmdk`, `@tanstack/react-table`, `recharts`, `react-day-picker` or `date-fns` directly. Build missing pieces in `apps/<name>/components/`.
- Changing the library itself follows `SPEC.md`, not this skill.
