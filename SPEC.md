# @org/ui library rules

## 1. Scope and principles

- Built on [shadcn/ui](https://ui.shadcn.com) (new-york-v4): Radix primitives, Tailwind v4, `cva`.
- Small public surface: the public API is exactly `src/index.ts` and `src/utils.ts`.
- Accessible by default: keyboard, focus, labels and ARIA work without extra props.
- RHF-ready, not RHF-coupled: components follow a prop contract (section 5) that a future
  `@org/ui-rhf` package can wrap with `Controller`. There is no `react-hook-form` dependency.

## 2. Tech stack and versions

| Tool        | Version                                | Notes                            |
| ----------- | -------------------------------------- | -------------------------------- |
| React       | 19 only                                | `ref` is a prop, no `forwardRef` |
| Tailwind    | v4 (CSS-first)                         | consumers must use Tailwind v4   |
| Radix       | unified `radix-ui` package             | as in shadcn new-york-v4         |
| Build       | tsdown (Rolldown)                      | ESM only, `.d.ts` emitted        |
| Playground  | Storybook 10 (`@storybook/react-vite`) | addon-a11y, addon-docs           |
| Node / pnpm | Node >= 20.19, pnpm workspace          | `packageManager` pins pnpm       |

Pins and reasoning:

- **TypeScript `~5.9`**: typescript-eslint 8.x supports `typescript >=4.8.4 <6.1.0`, so 7.x is not usable yet.
- **ESLint `~9.39`**: `eslint-plugin-react@7.37.5` and `eslint-plugin-jsx-a11y@6.10.2` only declare ESLint `^9` peers. Do not move to ESLint 10 until they do.
- **Lint stack instead of Airbnb**: `eslint-config-airbnb@19` is eslintrc-only (no flat config), has no TypeScript
  support and is unmaintained. We use typescript-eslint `strictTypeChecked` + `stylisticTypeChecked`, react,
  react-hooks, jsx-a11y `strict`, import-x and prettier, plus Airbnb-inspired rules (`eqeqeq`,
  `prefer-template`, `object-shorthand`, `no-nested-ternary`, `no-console`, import order, no default exports).

## 3. Folder and file structure

File names are kebab-case.

```
packages/ui/
├── .storybook/            main.ts, preview.tsx, preview.css (playground only)
├── src/
│   ├── index.ts           public entry: explicit named re-exports
│   ├── utils.ts           public entry: `cn` (server-safe)
│   ├── styles.css         theme tokens, copied to dist/styles.css
│   ├── lib/           cn.ts, use-controllable-state.ts
│   ├── primitives/        vendored shadcn code (internal)
│   └── components/
│       ├── field/         internal: use-field-ids, field-label, field-group-label, field-helper-text
│       └── <name>/        <name>.tsx, <name>.stories.tsx, index.ts
└── tsdown.config.ts
```

## 4. `primitives/` vs `components/`

- `primitives/` holds vendored shadcn code, kept close to upstream. Header:
  `// Based on shadcn/ui new-york-v4 <name>, synced YYYY-MM-DD`.
- Primitives use relative imports (`../lib/cn`), have `"use client"` removed, and are formatted with Prettier.
  Only lint-required or documented local edits are allowed (note them under the header).
- Primitives are internal and never exported from `index.ts`.
- `components/` wraps primitives into the public, field-aware API.

## 5. Component API rules

- Named exports only; components are `function` declarations (no `React.FC`, no `forwardRef`, no `defaultProps`).
- Props are a `type` named `<Name>Props`, exported, and extend `React.ComponentProps<...>`.
- `ref` is a regular prop (React 19) and targets the focusable control (Chip: the root span;
  RadioGroup: the group root (focus moves to the checked radio); Autocomplete: the trigger).
- `className` targets the outermost element; inner parts get `<part>ClassName`
  (`inputClassName`, `triggerClassName`, `contentClassName`, `checkboxClassName`, `textareaClassName`, `groupClassName`, `itemClassName`,
  `switchClassName`).
- Unknown props go to the control.
- Support controlled and uncontrolled use: `value`/`defaultValue`/`on*Change`, `checked`/`defaultChecked`.
- RHF-readiness contract: always pass through `name`, `id`, `onBlur`, `disabled`, `required`
  (and `ref`) to the control.
- Boolean props have no `is` prefix (`loading`, `error`, `selected`).
- Variants use `cva`; export `<name>Variants` only when useful to consumers.
- Every part carries a `data-slot` attribute.

## 6. Field pattern

Form controls (TextField, Textarea, Select, Autocomplete, Checkbox, RadioGroup, Switch) share: `label`, `helperText`, `error: boolean`.

- ids come from `useId` (`useFieldIds`), overridable by `id`.
- The label uses `htmlFor` with the control id.
- With `error`, the control gets `aria-invalid="true"` and the helper text is styled as destructive.
- With helper text, the control gets `aria-describedby` pointing to it (merged with a user value).
- `required` shows an `aria-hidden` `*` marker in the label and sets `required` on the control.
- Groups (RadioGroup) use `role="radiogroup"` labelled by `FieldGroupLabel` via `aria-labelledby`;
  `aria-invalid`/`aria-describedby` go on the group.

## 7. Accessibility checklist

- Every control is reachable and operable by keyboard (Tab, Space, Enter, arrows where applicable).
- Visible focus ring (`focus-visible:ring-[3px]`).
- Controls have an accessible name (label, `aria-label` or `aria-labelledby`).
- No violations in the Storybook a11y addon (`a11y.test = 'error'`).
- Loading uses `aria-busy` and blocks interaction.
- Never nest interactive elements (Chip uses sibling buttons).

## 8. Styling and theming

- Only theme token classes (`bg-primary`, `text-muted-foreground`, ...). No hex/oklch/raw colors outside `styles.css`.
- CSS variables keep shadcn names for compatibility with shadcn themes.
- Dark mode via the `.dark` class (`@custom-variant dark`).
- Merge classes with `cn` (clsx + tailwind-merge); consumer `className` comes last.
- Unchecked boundaries of checkbox/radio/switch use `border-muted-foreground` (3:1).
- `styles.css` contains tokens, `@theme inline` and `@source "./"`; no `@import "tailwindcss"` and no global base styles.

## 9. Server / client

- The build adds `'use client';` as a banner to the `index` bundle only.
- `@org/ui/utils` (`cn`) has no directive and is safe in Server Components.
- Never put a `'use client'` directive in source files.

## 10. Adding a component

1. Vendor the primitive (if needed) into `src/primitives/` with the header comment.
2. Build the component in `src/components/<name>/<name>.tsx` following sections 5 to 8.
3. Add `<name>.stories.tsx` (CSF3, `satisfies Meta`, `tags: ['autodocs']`) covering every state.
4. Add `src/components/<name>/index.ts` and explicit named exports in `src/index.ts`.
5. Add an entry under `[Unreleased]` in `packages/ui/CHANGELOG.md` and update the package README.
6. Run `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm build`, `pnpm check:package`.

## 11. Versioning and changelog

- SemVer. Below 1.0 a minor release may contain breaking changes.
- Changelog follows Keep a Changelog 1.1.0; every PR adds a line to `[Unreleased]`.
- Removing or renaming an export or a prop is a breaking change.

## 12. Future

- `@org/ui-rhf`: wrappers that connect the components to react-hook-form via `Controller`.
- Public Popover; Autocomplete multi-select and option groups; others as needed.
