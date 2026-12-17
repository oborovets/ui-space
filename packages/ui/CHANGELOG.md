# @org/ui

## 0.1.1

### Patch Changes

- 059db65: Ship `AGENTS.md` (compact usage guide for coding agents) and a Claude Code skill template in `agent-skill/`.
- 450a3a3: ChartTooltipContent: gap between the series label and its value (they touched in narrow tooltips).
- 0a6320f: Add `Chart` (shadcn chart on Recharts 3): `ChartContainer` with a required accessible `label`, tooltip and legend content, curated Recharts parts re-exported, and the `--chart-1..5` palette tokens. Adds `recharts` and `react-is` as dependencies.
- d30a1c0: Add `DataTable` (TanStack Table v9): sorting, pagination, row selection, column visibility, global filter, loading/empty states, client and manual (server) modes, overridable labels. Adds `@tanstack/react-table` as a dependency.
- 96d4583: Disabled fields (`TextField`, `Textarea`, `Select`, `Autocomplete`, `Checkbox`, `Switch`, `RadioGroup`) now dim only the label and control; helper, error and counter text keep full contrast (fixes an axe color-contrast violation). `TextField` input text is no longer dimmed twice. No API change.
- 79831cb: Docs: app setup now includes the `border-color` base rule (Tailwind v4 borders default to `currentColor`).
- d4ede24: Add `Alert` (`AlertTitle`, `AlertDescription`; `default`/`destructive`) and `EmptyState`. DataTable's default empty message renders an `EmptyState` (no API change).
- a19cfc2: Add `Spinner` and `Skeleton`. `Button` and `DataTable` use them internally; DataTable's loading status region now stays mounted. No API change.
- 218f283: Add `Toaster` and `toast` (sonner 2, token-styled, theme follows `.dark` on `<html>`). Adds `sonner` as a dependency.
- 0a6320f: Add `AmountField` (money input; integer minor units, currency symbol and fraction digits from `Intl`) and `FormAmountField`.
- 0a6320f: Add `DatePicker` (ISO `YYYY-MM-DD` value, `min` / `max`, translated `locale`; adds `react-day-picker` as a dependency) and `FormDatePicker`. Also exports `dateLocaleEnUS` and `dateLocaleUk`.
- 3e81040: Add `Dialog` parts (`Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose`) with `showCloseButton`/`closeLabel`, and `ConfirmDialog` (alert dialog with async `onConfirm`, loading state and `destructive` variant).
- b56e20d: Add `DropdownMenu` parts (items, checkbox/radio items, labels, separators, shortcuts, submenus). `DataTable`'s Columns control is now a dropdown menu with checkbox items (no API change).
- 53274b9: Add public `Popover` parts (`Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverAnchor`) and `Tooltip` (`Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider`; works without a provider).
- 0a6320f: Add `Sheet` (side panel / mobile bottom sheet) with `side`, translatable `closeLabel`, scrolling and reduced-motion support.
- d9bdbf2: Add `Avatar` (`AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount`; `label` names the avatar, decorative otherwise) and `Tabs` (`TabsList` with `default`/`line` variants, `TabsTrigger`, `TabsContent`).
- c862cec: Add `Breadcrumb` (`BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink` with `asChild`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`).
- 24f46a7: Add `Separator`, `Badge` (`badgeVariants`) and `Card` parts (`CardHeader`, `CardTitle` with `asChild`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`).
- 3eefccc: Add `Table` and its composable parts (`TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`) with `density`, `striped`, `stickyHeader` and `scrollLabel`.

## 0.1.0

Initial release (2026-11-15).

### Added

- `Button` component (variants, sizes, `loading`, icons, `asChild`).
- `Chip` component (clickable, selectable, deletable).
- `TextField` component (label, helper text, error, adornments).
- `Select` component (options, groups, controlled and uncontrolled).
- `Checkbox` component (checked, unchecked, indeterminate).
- `cn` utility, exported from `@org/ui/utils` (safe in Server Components).
- `Textarea` component (auto-resize, character counter).
- `RadioGroup` component (options, descriptions, orientation).
- `Switch` component (`sm` / `default` sizes).
- `Autocomplete` component (searchable single select, custom filter, async loading).
- Theme stylesheet `@org/ui/styles.css` (shadcn neutral tokens, light and dark).
- Storybook playground with the a11y addon.

### Changed

- Checkbox: unchecked border uses `border-muted-foreground` for WCAG 1.4.11 contrast.
