---
name: org-ui
description: Use when building or changing UI (pages, layouts, forms, tables, dialogs, menus, notifications) in this app. Explains which @org/ui / @org/ui-rhf component to use and the rules for using them.
---

# @org/ui

This app's UI library is `@org/ui` (components) with `@org/ui-rhf` (react-hook-form bindings).

1. Read `node_modules/@org/ui/AGENTS.md` before writing UI code. It has the catalog, how to choose a
   component, and the accessibility rules. It matches the installed version.
2. Only for a component whose usage is unclear after that, read its section in
   `node_modules/@org/ui/README.md` (search for `### <Component>`). Do not read `dist/` or `.d.ts` files
   unless a prop is still unknown.
3. Do not add shadcn components or import `radix-ui`, `sonner`, `cmdk`, `@tanstack/react-table`, `recharts`, `react-day-picker` or `date-fns`
   directly. If something is missing from the library, say so and build it from library parts in
   `components/` of this app.
