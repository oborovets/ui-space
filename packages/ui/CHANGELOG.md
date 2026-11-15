# @org/ui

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
