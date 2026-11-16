# @org/ui library rules

## 1. Scope and principles

- Built on [shadcn/ui](https://ui.shadcn.com) (new-york-v4): Radix primitives, Tailwind v4, `cva`.
- Small public surface: the public API is exactly `src/index.ts` and `src/utils.ts`.
- Accessible by default: keyboard, focus, labels and ARIA work without extra props.
- RHF-ready, not RHF-coupled: components follow a prop contract (section 5) that the
  `@org/ui-rhf` package wraps with `useController`. `@org/ui` has no `react-hook-form` dependency;
  the bindings live in `@org/ui-rhf` (section 13).

## 2. Tech stack and versions

| Tool        | Version                                | Notes                                                            |
| ----------- | -------------------------------------- | ---------------------------------------------------------------- |
| React       | 19 only                                | `ref` is a prop, no `forwardRef`                                 |
| Tailwind    | v4 (CSS-first)                         | consumers must use Tailwind v4                                   |
| Radix       | unified `radix-ui` package             | as in shadcn new-york-v4                                         |
| Build       | tsdown (Rolldown)                      | ESM only, `.d.ts` emitted                                        |
| Playground  | Storybook 10 (`@storybook/react-vite`) | addon-a11y, addon-docs, addon-vitest                             |
| Node / pnpm | Node 24 (`.nvmrc`), pnpm workspace     | `engines`: `^22.18 \|\| >=24.11`                                 |
| Tables      | `@tanstack/react-table` v9             | headless; DataTable owns a fixed feature set                     |
| Toasts      | `sonner` 2                             | wrapped as `Toaster`; `toast` re-exported                        |
| Charts      | `recharts` 3                           | dependency; curated parts re-exported; `react-is` ^19 dep        |
| Dates       | `react-day-picker` 10                  | Calendar inside DatePicker; locales carry translated ARIA labels |
| Monorepo    | Turborepo 2                            | task graph, cache, `--affected`                                  |

Pins and reasoning:

- **Node 24**: Changesets 3, Vitest 5 and tsdown 0.23 require Node 22.18+; Node 20 is EOL.
- **TypeScript `~5.9`**: typescript-eslint 8.x supports `typescript >=4.8.4 <6.1.0`, so 7.x is not usable yet.
- **ESLint `~9.39`**: `eslint-plugin-react@7.37.5` and `eslint-plugin-jsx-a11y@6.10.2` only declare ESLint `^9` peers. Do not move to ESLint 10 until they do.
- **`react-day-picker` ^10.0.2**: shadcn's registry still pins `^9.7`; the vendored Calendar uses only APIs kept in v10. Locales (`react-day-picker/locale/*`) carry translated ARIA labels. Do not add `date-fns` directly.
- **`recharts` ^3.10.1 + `react-is` ^19**: Recharts is a regular dependency (peer ranges accept React 19; `react-is` must match the React major). `@org/ui` re-exports the building blocks so apps share a single Recharts copy (Recharts 3 uses context/redux). shadcn's registry pins `recharts 3.8.0`.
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

packages/ui-rhf/
├── .storybook/            main.ts, preview.tsx, preview.css (aliases @org/ui to ui source)
├── src/
│   ├── index.ts           public entry: explicit named re-exports
│   ├── lib/               form-controller.ts (internal `useFormController`)
│   ├── components/        form-<name>.tsx
│   └── stories/           form.stories.tsx
├── tsconfig.json          typecheck, `paths` maps @org/ui to ui source
├── tsconfig.build.json    build, no `paths`
└── tsdown.config.ts
```

## 4. `primitives/` vs `components/`

- `primitives/` holds vendored shadcn code, kept close to upstream. Header:
  `// Based on shadcn/ui new-york-v4 <name>, synced YYYY-MM-DD`.
- Primitives use relative imports (`../lib/cn`), have `"use client"` removed, and are formatted with Prettier.
  Only lint-required or documented local edits are allowed (note them under the header).
- Primitives are internal and never exported from `index.ts`.
- Compound components with public parts (e.g. Table) wrap each primitive part in `components/<name>/`; primitives are still never re-exported directly.
- `components/` wraps primitives into the public, field-aware API.
- Components without Radix behaviour (Alert, Badge, Card, Breadcrumb) may be vendored directly into `components/<name>/<name>.tsx` with the header and a _Local edits_ note. Radix-backed parts are vendored into `primitives/` and wrapped.

## 5. Component API rules

- Named exports only; components are `function` declarations (no `React.FC`, no `forwardRef`, no `defaultProps`).
- Props are a `type` named `<Name>Props`, exported, and extend `React.ComponentProps<...>`.
- `ref` is a regular prop (React 19) and targets the focusable control (Chip: the root span;
  RadioGroup: the group root (focus moves to the checked radio); Autocomplete: the trigger).
- `className` targets the outermost element; inner parts get `<part>ClassName`
  (`inputClassName`, `triggerClassName`, `contentClassName`, `checkboxClassName`, `textareaClassName`, `groupClassName`, `itemClassName`,
  `switchClassName`).
- Unknown props go to the control.
- Third-party function APIs may be re-exported as-is (`toast`); consumers never import the underlying lib. Recharts building blocks are re-exported unchanged (curated list: `AreaChart`, `Area`, `BarChart`, `Bar`, `LineChart`, `Line`, `PieChart`, `Pie`, `XAxis`, `YAxis`, `CartesianGrid`, `LabelList`, `ReferenceLine`, `Label` as `ChartLabel`; no `Cell`); apps never import `recharts`.
- Calendar dates are ISO `YYYY-MM-DD` strings (`''` = empty), never `Date`.
- Money values are integer minor units (`number | null`); never floats.
- Support controlled and uncontrolled use: `value`/`defaultValue`/`on*Change`, `checked`/`defaultChecked`.
- RHF-readiness contract: always pass through `name`, `id`, `onBlur`, `disabled`, `required`
  (and `ref`) to the control.
- Boolean props have no `is` prefix (`loading`, `error`, `selected`).
- Variants use `cva`; export `<name>Variants` only when useful to consumers.
- Every part carries a `data-slot` attribute.
- Title parts of compound components (`AlertTitle`, `CardTitle`) render a `div` and accept `asChild` to render a heading. Convenience components with a `title` prop (EmptyState) use `titleAs`. `DialogTitle` is always a heading.
- Badge vs Chip: `Badge` is a static label (status, count, category; `asChild` only for a link). `Chip` is for interactive tokens (toggle via `onClick`/`selected`, removal via `onDelete`). Both share variant names and colours. Use Badge for anything non-interactive.
- Overlay parts (Popover, Tooltip, Dialog, Sheet, DropdownMenu): root parts render no DOM. `className`/`ref` on a `*Content` part target the portalled content element (the portal renders no DOM). Overlay parts are thin wrappers of primitive parts and keep upstream prop names and defaults. Radix-backed structural parts (Tabs, Avatar, Separator) are also thin wrappers keeping upstream prop names and defaults.

## 6. Field pattern

Form controls (TextField, AmountField, DatePicker, Textarea, Select, Autocomplete, Checkbox, RadioGroup, Switch) share: `label`, `helperText`, `error: boolean`.

- ids come from `useId` (`useFieldIds`), overridable by `id`.
- The label uses `htmlFor` with the control id.
- With `error`, the control gets `aria-invalid="true"` and the helper text is styled as destructive.
- With helper text, the control gets `aria-describedby` pointing to it (merged with a user value).
- `required` shows an `aria-hidden` `*` marker in the label and sets `required` on the control.
- Value-typed fields submit through a hidden input when `name` is set (`AmountField`: the integer minor units); the visible input has no `name`.
- Groups (RadioGroup) use `role="radiogroup"` labelled by `FieldGroupLabel` via `aria-labelledby`;
  `aria-invalid`/`aria-describedby` go on the group.

## 7. Accessibility checklist

- Every control is reachable and operable by keyboard (Tab, Space, Enter, arrows where applicable).
- Visible focus ring (`focus-visible:ring-[3px]`).
- Controls have an accessible name (label, `aria-label` or `aria-labelledby`).
- No axe violations: `pnpm check:stories` renders every story in headless Chromium (Vitest browser mode via `@storybook/addon-vitest`) and fails on any violation (`a11y.test = 'error'`). It is a smoke check of stories, not a unit-test suite: do not add `*.test.ts` files. Opting a story out (`a11y.test: 'todo'`/`'off'`) needs a comment with the reason.
- Scrollable regions without focusable content need a keyboard-focusable labelled container (Table `scrollLabel`).
- Alert has no implicit role: static alerts on page load get none; inserted urgent messages `role="alert"`, polite ones `role="status"` in an already-mounted region. EmptyState is not a live region.
- Toasts are polite and transient: no essential info, never the only path to an action. Toasts with actions use `duration: Infinity` + `closeButton` or last 10 s or more (WCAG 2.2.1); persistent or in-context errors use Alert.
- Loading uses `aria-busy` and blocks interaction.
- Spinner has `role="status"` + label; inside a control that already has `aria-busy` (Button) it is `aria-hidden`. Skeletons are `aria-hidden`; pair them with `aria-busy` on the container and a status text. Live regions (`role="status"`) stay mounted; change their text instead of mounting them with content.
- DatePicker: the trigger is a combobox opening a labelled dialog; focus moves to the selected day; arrows / PageUp / PageDown / Home / End / Enter / Escape work; pass a translated `locale`.
- Charts: `ChartContainer` requires `label` (and takes an optional `description`); every chart also needs an equivalent text alternative (a visible summary or a Table, which may be `sr-only`); never colour alone; tooltips are supplementary; keep `accessibilityLayer`.
- Never nest interactive elements (Chip uses sibling buttons).
- Tabs: label the tablist when ambiguous; panels stay focusable (do not remove `tabIndex`). `activationMode="manual"` when switching panels is expensive.
- Avatar: `label` gives it `role="img"` + name; without `label` it is decorative (`aria-hidden`); never rely on the image `alt`.
- Breadcrumb: `nav` landmark with a localised `aria-label`; current page is `BreadcrumbPage` (`aria-current="page"`, not a link); separators are `aria-hidden`; a collapsed ellipsis inside a menu trigger names it via `label`.
- Badges never carry meaning by colour alone. Count badges include context in sr-only text.
- Separators are decorative by default; use `decorative={false}` only between distinct content groups.
- Menus (`DropdownMenu`) are for actions/options, not navigation trees (the collapsed-breadcrumb menu of hidden ancestors is an allowed exception); icon-only menu triggers need `aria-label` (row actions: include the row name).
- Every dialog and sheet has a title (`DialogTitle` / `SheetTitle`, visually hidden if needed); destructive or irreversible confirmations use `ConfirmDialog` (`role="alertdialog"`).
- Tooltips are supplementary: no essential info only in a tooltip, icon-only triggers still need `aria-label`. Popover content (`role="dialog"`) needs `aria-label`/`aria-labelledby`.

## 8. Styling and theming

- Only theme token classes (`bg-primary`, `text-muted-foreground`, ...). No hex/oklch/raw colors outside `styles.css`.
- CSS variables keep shadcn names for compatibility with shadcn themes.
- Dark mode via the `.dark` class (`@custom-variant dark`).
- Merge classes with `cn` (clsx + tailwind-merge); consumer `className` comes last.
- `--chart-1..5` are a categorical palette, each at least 3:1 against `--background` in both themes; `ChartConfig` colours use tokens only (`var(--chart-N)`).
- Unchecked boundaries of checkbox/radio/switch use `border-muted-foreground` (3:1).
- Decorative animations (`animate-pulse`) use `motion-reduce:animate-none`; spinners keep spinning (essential progress). Sheet slide animations use `motion-reduce`; Recharts animations are `'auto'` (respect `prefers-reduced-motion`).
- Disabled fields dim the label and control only (opacity-50 on the label and on the control/its box, never on the field wrapper, and never twice); helper, error and counter text keep full contrast. Dimmed labels must stay associated with the disabled control (htmlFor, or aria-labelledby from a disabled/aria-disabled group) so axe treats them as inactive.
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
5. Add a changeset (`pnpm changeset`) and update the package README.
6. If the component is a form control, add a `Form<Name>` binding in `@org/ui-rhf` (section 13).
7. Run `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm build`, `pnpm check:package`, `pnpm check:stories`.

## 11. Versioning and changelog

- SemVer. Below 1.0 a minor may break: use `minor` for breaking changes, `patch` for fixes and compatible features, and never `major` until 1.0 is planned.
- Every PR that changes a published package adds a changeset (`pnpm changeset`); CI enforces it. Use `pnpm changeset --empty` for changes that need no release.
- `@org/ui` and `@org/ui-rhf` are a Changesets `fixed` group and always share a version. `workspace:^` becomes `^X.Y.Z` on publish.
- `CHANGELOG.md` is generated by `changeset version`. Do not hand-edit it except to polish wording in the Version Packages PR. Entries up to 0.1.0 were hand-written.
- Release flow: merging to `main` opens or updates a "chore(release): version packages" PR; merging that PR bumps versions and changelogs. Publishing (`pnpm release`) is manual until a registry is chosen. Tags are `<name>@<version>` (`pnpm changeset tag`).
- Removing or renaming an export or a prop is a breaking change.

## 12. Future

- Public AlertDialog parts, Drawer (drag-to-dismiss).
- Multi-currency AmountField (currency switcher), a `ChartDataTable` helper for the text alternative, and a locale provider for default strings.
- `--success`/`--warning`/`--info` tokens + matching Alert/Toast variants; public `Empty*` compound parts.
- Tooltip convenience prop, PopoverHeader/Title/Description; Autocomplete multi-select and option groups; others as needed.
- `AvatarBadge` (status needs a text alternative) and Tabs scroll buttons / overflow menu.
- Badge sizes and the upstream `ghost` / `link` variants.
- DatePicker: range selection, clear button, caption dropdowns, typed input.
- DataTable: per-column filters, shift-range selection, column pinning/resizing.

## 13. `@org/ui-rhf`

- **Dependency direction**: `@org/ui-rhf` depends on `@org/ui` (peer) and `react-hook-form` (peer, `^7.55.0`).
  `@org/ui` never depends on it. Peer range policy: the lowest version whose API we use; bump it only when a binding needs a newer API.
- **Naming**: one `Form<Component>` per control, a `function` declaration in `src/components/form-<name>.tsx`,
  props type `Form<Component>Props`, named exports only, no `'use client'` in source (the build adds the banner).
- **Generics**: `<TFieldValues, TName extends FieldPathByValue<TFieldValues, ValueType>, TTransformedValues>`.
  `name` is type-checked only when `control` is passed; inside `FormProvider` without `control` any path is accepted.
  The generics are kept even if `no-unnecessary-type-parameters` flags them (targeted `eslint-disable-next-line` with a reason).
- **Mapping**:

  | Binding            | Name value type                | Value prop | Change handler                                |
  | ------------------ | ------------------------------ | ---------- | --------------------------------------------- |
  | `FormTextField`    | `string \| null \| undefined`  | `value`    | `onChange(event)`                             |
  | `FormTextarea`     | `string \| null \| undefined`  | `value`    | `onChange(event)`                             |
  | `FormSelect`       | `string \| null \| undefined`  | `value`    | `onValueChange(value)`                        |
  | `FormRadioGroup`   | `string \| null \| undefined`  | `value`    | `onValueChange(value)`                        |
  | `FormAutocomplete` | `string \| null \| undefined`  | `value`    | `onValueChange(value)`                        |
  | `FormAmountField`  | `number \| null \| undefined`  | `value`    | `onValueChange(value)`                        |
  | `FormDatePicker`   | `string \| null \| undefined`  | `value`    | `onValueChange(value)`                        |
  | `FormCheckbox`     | `boolean \| null \| undefined` | `checked`  | `onCheckedChange(checked)`, stores `=== true` |
  | `FormSwitch`       | `boolean \| null \| undefined` | `checked`  | `onCheckedChange(checked)`                    |

- **Error and helper text**: `error` = `fieldState.invalid`; `helperText` = the error message when non-empty, otherwise the `helperText` prop.
- **Required**: `required` prop wins; otherwise derived from `rules.required` (`true`, a message, or `{ value: true }`).
- **Callbacks**: RHF handlers run first, then the consumer's `onChange` / `onValueChange` / `onCheckedChange` / `onBlur`.
  RHF-owned props (`name`, `value`/`checked`, `error`, `ref`, `disabled`) are not accepted from the consumer.
- **No `ref` prop**: RHF owns the ref for focus-on-error; consumers use `setFocus(name)`.
- **Typecheck and build**: `tsconfig.json` uses `paths` (`@org/ui` to ui source) so typecheck needs no ui build;
  `tsconfig.build.json` has no `paths`, so `@org/ui` stays external in the bundle.
- **Storybook**: `pnpm storybook:rhf` on port 6007; `@org/ui` is aliased to ui source.
- **Adding a binding**: 1) create `src/components/form-<name>.tsx` following an existing binding; 2) export it and its props type from `src/index.ts`; 3) add it to the `Examples/ReactHookForm` stories; 4) update the mapping table here, the README and a changeset; 5) run the checks from section 10.

## 14. Apps

- Apps live in `apps/*`, are `private`, are not versioned or released by Changesets and need no changeset (`pnpm changeset --empty` if CI asks for one).
- Apps import only public entry points: `@org/ui`, `@org/ui/utils`, `@org/ui/styles.css`, `@org/ui-rhf`. No deep imports into `src/` or `dist/`.
- No tsconfig `paths` to library source in apps. Next/Turbopack would bundle the source without the `'use client'` banner added by the build and break Server Component pages. Apps consume the built `dist` (typecheck, lint and dev depend on `^build`).
- Same ESLint rules as the libraries. Default exports are allowed only in Next file conventions (`page`, `layout`, `not-found`, `error`, …) and config files.
- Tailwind setup follows `packages/ui/AGENTS.md` ("Setup").
- Each app is deployed as its own Vercel project (see README).
