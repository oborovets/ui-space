# @org/ui — guide for coding agents

Compact rules for writing app code with `@org/ui` and `@org/ui-rhf`. Read this instead of
`dist/*.d.ts`. Full examples per component are in `README.md` next to this file; open it only
for the component you are using.

## Hard rules

- Build UI only from `@org/ui` (and `@org/ui-rhf` for forms). Do not add shadcn components,
  and do not import `radix-ui`, `sonner`, `cmdk`, `@tanstack/react-table`, `recharts`, `react-day-picker` or `date-fns` directly.
- Style with theme token classes (`bg-primary`, `text-muted-foreground`, `border-border`, …), never raw colours.
  Never put `text-muted-foreground` on `bg-muted` (contrast 4.34:1, fails AA).
- Merge classes with `cn` from `@org/ui/utils` (safe in Server Components).
- `@org/ui` and `@org/ui-rhf` are client bundles (`'use client'`). They can be rendered from Server
  Components, but pass only serialisable props (no functions) from server code.
- React 19: `ref` is a normal prop. No `forwardRef`.

## Setup (once per app)

```css
/* app/globals.css */
@import 'tailwindcss';
@import '@org/ui/styles.css';

@layer base {
  *,
  ::before,
  ::after {
    border-color: var(--color-border);
  }
}
```

- Dark mode: `dark` class on `<html>`. Theme: redefine CSS variables (shadcn names) after the import.
- Mount `<Toaster />` once in the root layout, inside `<body>`.
- Optional: `<TooltipProvider>` at the root to share tooltip delay.

## Catalog

Props shared by form controls: `label`, `helperText`, `error: boolean`, `required`, `disabled`, `name`, `id`.
Native `<form>` submission works with `name`. `className` targets the outer element; inner parts use
`<part>ClassName` (`inputClassName`, `triggerClassName`, `contentClassName`, …).

| Component              | Use for                               | Key props                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`               | actions                               | `variant`: default, secondary, outline, ghost, link, destructive · `size`: xs, sm, default, lg, icon, icon-xs, icon-sm, icon-lg · `loading`, `startIcon`, `endIcon`, `asChild` (links: `<Button asChild><Link/></Button>`)                                                                                                                                             |
| `Chip`                 | interactive tokens (toggle / remove)  | `label`, `icon`, `selected`, `onClick`, `onDelete` + `deleteLabel` · `variant` like Badge · `size`: sm, md                                                                                                                                                                                                                                                             |
| `Badge`                | static label: status, count, category | `variant`: default, secondary, destructive, outline · `asChild` only for a link                                                                                                                                                                                                                                                                                        |
| `TextField`            | text input                            | `type`, `startAdornment`, `endAdornment`                                                                                                                                                                                                                                                                                                                               |
| `AmountField`          | money input                           | `currency` (ISO 4217), `locale`, `value`/`defaultValue`/`onValueChange` as integer minor units (`number \| null`), `allowNegative`; submits the integer via hidden input                                                                                                                                                                                               |
| `DatePicker`           | date field (calendar popover)         | `value`/`defaultValue`/`onValueChange` as ISO `'YYYY-MM-DD'` (`''` = empty), `min`, `max`, `locale` (`dateLocaleUk`, `dateLocaleEnUS`), `formatOptions`, `placeholder`; submits the ISO string                                                                                                                                                                         |
| `Chart`                | trends / breakdowns                   | `ChartContainer` (`config`, `label` required, `description`) + re-exported `BarChart`, `Bar`, `LineChart`, `Line`, `AreaChart`, `Area`, `PieChart`, `Pie`, `XAxis`, `YAxis`, `CartesianGrid`, `LabelList`, `ReferenceLine`, `ChartLabel`, `ChartTooltip` + `ChartTooltipContent` (`valueFormatter`), `ChartLegend` + `ChartLegendContent`; colours `var(--chart-1..5)` |
| `Textarea`             | multiline                             | `showCount` + `maxLength`, `autoResize` (default true), `rows`                                                                                                                                                                                                                                                                                                         |
| `Select`               | pick one from a short list            | `options` (`{value,label}` or groups `{label, options}`), `value`/`onValueChange`, `placeholder`, `size`. `value` never `""`; `value=""` resets                                                                                                                                                                                                                        |
| `Autocomplete`         | searchable single select              | `options` (+ `keywords`, `textValue`), `onInputChange`, `shouldFilter={false}` + `loading` for async                                                                                                                                                                                                                                                                   |
| `Checkbox`             | boolean / indeterminate               | `checked`/`onCheckedChange` (`boolean \| 'indeterminate'`)                                                                                                                                                                                                                                                                                                             |
| `RadioGroup`           | pick one, all visible                 | `options` (+ `description`), `orientation`                                                                                                                                                                                                                                                                                                                             |
| `Switch`               | on/off setting                        | `checked`/`onCheckedChange`, `size`                                                                                                                                                                                                                                                                                                                                    |
| `Table` + parts        | static tabular data                   | `density`, `striped`, `stickyHeader`, `scrollLabel`, `tableClassName`. Needs `TableCaption` or `aria-label`                                                                                                                                                                                                                                                            |
| `DataTable`            | sort / paginate / select / search     | `columns` via `createDataTableColumnHelper<T>()` (stable reference), `data`, `getRowId`, `caption`, `enable*`, `manual` + `rowCount` for server mode, `toolbar`, `labels`                                                                                                                                                                                              |
| `Dialog` + parts       | modal content                         | `DialogTitle` required (`sr-only` if hidden); no description → `aria-describedby={undefined}` on content                                                                                                                                                                                                                                                               |
| `Sheet` + parts        | side panel / mobile bottom sheet      | `side`: top, right, bottom, left · `SheetTitle` required · `closeLabel`                                                                                                                                                                                                                                                                                                |
| `ConfirmDialog`        | destructive / irreversible confirm    | `title`, `description`, `confirmLabel`, `variant="destructive"`, `onConfirm` (may return a promise), `trigger`                                                                                                                                                                                                                                                         |
| `DropdownMenu` + parts | actions menu                          | `DropdownMenuItem variant="destructive"`, `onSelect`. Not for site navigation                                                                                                                                                                                                                                                                                          |
| `Popover` + parts      | non-modal panel                       | `PopoverContent` needs `aria-label`/`aria-labelledby`                                                                                                                                                                                                                                                                                                                  |
| `Tooltip` + parts      | supplementary hint                    | never essential info; icon buttons still need `aria-label`                                                                                                                                                                                                                                                                                                             |
| `Tabs` + parts         | switch views in place                 | `defaultValue`/`value`, `TabsList aria-label`, `TabsList variant="line"`, `orientation`                                                                                                                                                                                                                                                                                |
| `Breadcrumb` + parts   | location trail                        | localised `aria-label`; current = `BreadcrumbPage`; `BreadcrumbLink asChild` for router links                                                                                                                                                                                                                                                                          |
| `Card` + parts         | grouped content                       | `CardTitle asChild` → `<h3>`; `CardAction` for a header button                                                                                                                                                                                                                                                                                                         |
| `Alert` + parts        | inline message                        | `variant`: default, destructive. No implicit role (see below). `AlertTitle asChild` for a heading                                                                                                                                                                                                                                                                      |
| `EmptyState`           | nothing to show                       | `icon`, `title`, `titleAs` (h2–h6), `description`, `children` (actions), `size="sm"`                                                                                                                                                                                                                                                                                   |
| `Toaster` / `toast`    | transient notice                      | `toast('…', { description })`, `toast.promise(…)`                                                                                                                                                                                                                                                                                                                      |
| `Avatar` + parts       | person / entity image                 | `label` → named image; no `label` → decorative. `size`: sm, default, lg. `AvatarGroup`, `AvatarGroupCount`                                                                                                                                                                                                                                                             |
| `Separator`            | divider                               | `orientation`, `decorative={false}` only between distinct groups                                                                                                                                                                                                                                                                                                       |
| `Spinner`              | progress indicator                    | `label` (default "Loading"), `size`; `aria-hidden` inside an already-announced control                                                                                                                                                                                                                                                                                 |
| `Skeleton`             | loading placeholder                   | always `aria-hidden`; parent gets `aria-busy` + an sr-only status text                                                                                                                                                                                                                                                                                                 |

## Choosing

- Static label → `Badge`; clickable/removable token → `Chip`.
- Mobile form or side navigation → `Sheet` (`side="bottom"` / `"left"`); centred modal → `Dialog`.
- Date → `DatePicker`.
- Trends/breakdowns → `Chart`; always pair with a text alternative (visible summary or `sr-only` `Table`).
- Money → `AmountField` (minor units), never `TextField type="number"`.
- Short list → `Select`; long or searchable → `Autocomplete`; ≤ 5 visible options → `RadioGroup`.
- Setting applied immediately → `Switch`; consent / form value → `Checkbox`.
- Simple listing → `Table` parts; sorting, paging or selection → `DataTable`.
- Delete / irreversible → `ConfirmDialog`, never a plain `Dialog` or `window.confirm`.
- Error that must stay visible → `Alert`; confirmation of something done → `toast`.
- No data → `EmptyState` (inside DataTable pass it to `emptyState`).

## Accessibility rules that affect app code

- Icon-only buttons and menu triggers need `aria-label` (row actions: include the row name).
- Headings: use `asChild` on `CardTitle` / `AlertTitle` and `titleAs` on `EmptyState` to keep the outline correct.
- Alerts inserted after load: wrap in an always-mounted `role="status"` (polite) or `role="alert"` (urgent)
  container and toggle the content inside it. Static alerts need no role.
- Toasts: never the only place for information or for an action. With an action use
  `duration: Infinity` + `closeButton`, or a duration ≥ 10 s.
- Loading regions: `aria-busy="true"` on the container.
- Translate built-in strings: `closeLabel` (Dialog, Sheet), `deleteLabel` (Chip), `labels` (DataTable),
  `label` (Spinner, BreadcrumbEllipsis), `containerAriaLabel` and `toastOptions.closeButtonAriaLabel` (Toaster),
  `searchPlaceholder`, `emptyText`, `loadingText` (Autocomplete), `confirmLabel`, `cancelLabel` (ConfirmDialog),
  `aria-label` (Breadcrumb), `locale` (DatePicker, AmountField), `label` and `valueFormatter` (Chart).
- Opening a dialog from a menu item: render the dialog outside `DropdownMenuContent`, control it with state set
  in `onSelect`, return focus to the trigger in `onCloseAutoFocus`.

## Forms with `@org/ui-rhf`

`FormTextField`, `FormAmountField`, `FormDatePicker`, `FormTextarea`, `FormSelect`, `FormRadioGroup`, `FormAutocomplete`, `FormCheckbox`, `FormSwitch`.
Each takes the wrapped component's props plus `control`, `name`, `rules`, `defaultValue`, `shouldUnregister`, `disabled`.

```tsx
const { control, handleSubmit } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>(
  {
    resolver: zodResolver(schema),
    defaultValues: { email: '', message: '' },
  },
);

<form noValidate onSubmit={(e) => void handleSubmit(onSubmit)(e)}>
  <FormTextField control={control} name="email" label="Email" type="email" required />
  <FormTextarea control={control} name="message" label="Message" />
  <Button type="submit" loading={isSubmitting}>
    Send
  </Button>
</form>;
```

- Pass `control` so `name` is type-checked (inside `FormProvider` without it, any path is accepted).
- The error message replaces `helperText` automatically; do not pass `error`, `value`, `checked` or `ref`.
- `required` marker: comes from `rules.required`; with a schema resolver set the `required` prop yourself.
- Always `noValidate` on the `<form>`. Focus a field with `setFocus(name)`.
- Numbers: bind a string and convert in the schema (`z.string().transform(Number).pipe(z.number())`). Money: `FormAmountField` with `z.number().int()` (integer minor units, `null` when empty).
