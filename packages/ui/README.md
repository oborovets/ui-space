# @org/ui

React 19 component library built on shadcn/ui (Radix, Tailwind v4, cva).

## Install

```bash
pnpm add @org/ui react react-dom tailwindcss
```

Peer dependencies: `react` ^19, `react-dom` ^19, `tailwindcss` ^4. Consumers must use Tailwind v4.

## Setup

In your global stylesheet (for example Next.js `app/globals.css`):

```css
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

`styles.css` provides the theme tokens and tells Tailwind to scan the library's `dist` files. It ships no global
base styles, so add the `border-color` base rule yourself: Tailwind v4 borders default to `currentColor`, and
components such as `Card` rely on the theme border colour.

Dark mode: add the `dark` class to `<html>` (or any ancestor). Override tokens by redefining the
CSS variables after the import:

```css
:root {
  --primary: oklch(0.55 0.2 260);
}
```

## Usage

```tsx
import {
  Alert,
  AlertDescription,
  AlertTitle,
  AmountField,
  Area,
  AreaChart,
  Autocomplete,
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  Badge,
  Bar,
  BarChart,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CartesianGrid,
  ChartContainer,
  ChartLabel,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  Checkbox,
  Chip,
  ConfirmDialog,
  DatePicker,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  EmptyState,
  LabelList,
  Line,
  LineChart,
  Pie,
  PieChart,
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
  RadioGroup,
  ReferenceLine,
  Select,
  Separator,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  Spinner,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TextField,
  Toaster,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  XAxis,
  YAxis,
} from '@org/ui';
```

### Button

```tsx
<Button variant="outline" startIcon={<MailIcon />} loading={saving} onClick={save}>
  Save
</Button>

<Button asChild>
  <a href="/docs">Docs</a>
</Button>
```

### Chip

```tsx
<Chip label="React" selected={on} onClick={toggle} onDelete={remove} deleteLabel="Remove React" />
```

### Avatar

```tsx
<Avatar label="Jane Doe">
  <AvatarImage src="/jane.png" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

<Avatar><AvatarFallback>JD</AvatarFallback></Avatar> <span>Jane Doe</span>
```

- With `label` the avatar is `role="img"` named by it. Without `label` it is decorative (`aria-hidden`); use that when the name is visible next to it. `AvatarImage` `alt` defaults to `''`.
- `size`: `sm`, `default`, `lg`. `AvatarGroup` overlaps avatars; add sr-only context in `AvatarGroupCount` (`+3<span className="sr-only"> more people</span>`).

### Badge

```tsx
<Badge variant="secondary">Draft</Badge>
<Badge>3<span className="sr-only"> unread messages</span></Badge>
<Badge asChild><a href="/changelog">What's new</a></Badge>
```

- `Badge` is a static label (status, count, category); `asChild` only to render it as a link. Use `Chip` for tokens that toggle or can be removed.
- Variants: `default`, `secondary`, `destructive`, `outline` (same colours as `Chip`). Never rely on colour alone; add context in sr-only text for counts.

### Breadcrumb

```tsx
<Breadcrumb aria-label="Breadcrumb">
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink asChild>
        <Link href="/projects">Projects</Link>
      </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Alpha</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

- `Breadcrumb` renders a `nav` labelled "breadcrumb"; pass a localised `aria-label`. The current page is `BreadcrumbPage` (`aria-current="page"`, not a link).
- `BreadcrumbLink asChild` renders your router link (for example `next/link`).
- Collapsed trail: put `<BreadcrumbEllipsis label="Show hidden pages" />` inside a `DropdownMenuTrigger` listing the hidden ancestors as links.

### Spinner

```tsx
<Spinner />
<Spinner size="lg" label="Saving" />
<span role="status"><Spinner aria-hidden /> Loading results…</span>
```

- Has `role="status"` and an accessible name (`label`, default "Loading"). Sizes: `sm`, default, `lg`.
- Pass `aria-hidden` when the surrounding control or text already announces the state (`Button` does this).
- Keeps spinning under `prefers-reduced-motion` (essential progress).

### Alert

```tsx
<Alert variant="destructive" role="alert">
  <CircleAlertIcon />
  <AlertTitle>Error: payment failed</AlertTitle>
  <AlertDescription>Check your card details and try again.</AlertDescription>
</Alert>
```

- Variants: `default`, `destructive`. There is no default `role`: a static alert present on page load needs none.
- For a message inserted after load use `role="alert"` (urgent) or `role="status"` (polite). The live region must
  already be mounted, so toggle the `Alert` inside a wrapper that stays in the DOM.
- Icons are decorative (`aria-hidden`). The title must state the meaning (for example "Error: …"), not rely on colour.
- `AlertTitle asChild` renders your own element, for example a heading.

### EmptyState

```tsx
<EmptyState icon={<FolderIcon />} title="No projects yet" description="Create your first project.">
  <Button>Create project</Button>
</EmptyState>
```

- `titleAs` sets the title element (default `div`, or `h2` to `h6` when it heads a section).
- `size="sm"` is for tables, cards and popovers. It is not a live region.

### Toast

```tsx
// once, e.g. in the Next.js root layout (inside <body>)
<Toaster />;

// anywhere in client code
import { toast } from '@org/ui';

toast('Event created', { description: 'Sunday at 9:00' });
toast.promise(save(), { loading: 'Saving…', success: 'Saved', error: 'Could not save' });
```

- Mount `<Toaster />` once; call `toast` from client code only. `sonner` is a dependency of `@org/ui`.
- The theme follows the `.dark` class on `<html>`. With any other mechanism pass `theme="light" | "dark" | "system"`.
- Localise with `containerAriaLabel` and `toastOptions.closeButtonAriaLabel`. Alt+T focuses the toasts.
- Toasts are polite and transient: never put essential information in a toast, and never make it the only path to an action.
- A toast with an action needs `duration: Infinity` plus `closeButton`, or a duration of 10 s or more (WCAG 2.2.1).
- Persistent or in-context errors belong in an `Alert`. Avoid `richColors`.

### Card

```tsx
<Card className="w-80">
  <CardHeader>
    <CardTitle asChild>
      <h3>Project Alpha</h3>
    </CardTitle>
    <CardDescription>Updated 2 hours ago</CardDescription>
    <CardAction>
      <Button variant="outline" size="sm">
        Edit
      </Button>
    </CardAction>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>…</CardFooter>
</Card>
```

- `CardTitle` renders a `div`; pass `asChild` to render a heading element.
- For a divider add `className="border-b"` to `CardHeader` or `className="border-t"` to `CardFooter`.

### Separator

```tsx
<Separator className="my-4" />
<Separator orientation="vertical" decorative={false} />
```

- Decorative by default (`role="none"`). Pass `decorative={false}` for a semantic `role="separator"` between distinct content groups.

### Skeleton

```tsx
<div aria-busy="true">
  <span role="status" className="sr-only">
    Loading profile
  </span>
  <Skeleton className="size-12 rounded-full" />
</div>
```

- Always `aria-hidden`: pair it with `aria-busy` on the loading container and a status text.
- The pulse animation is disabled under `prefers-reduced-motion`.

### TextField

```tsx
<TextField label="Email" type="email" required helperText="We never share it." error={invalid} />
```

### Select

```tsx
const [fruit, setFruit] = useState('');

<Select
  label="Fruit"
  placeholder="Pick a fruit"
  value={fruit}
  onValueChange={setFruit}
  options={[
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
  ]}
/>;
```

Option `value` must not be `""`. A controlled `value=""` shows the placeholder, which is how you reset
the selection. Groups: `{ label: 'Fruits', options: [...] }`.

### Checkbox

```tsx
const [accepted, setAccepted] = useState<boolean | 'indeterminate'>(false);

<Checkbox label="Accept terms" checked={accepted} onCheckedChange={setAccepted} />;
```

Uncontrolled: `defaultChecked`.

### AmountField

Money input. The value is an integer in minor units (`123456` = 1 234,56 UAH), never a float;
`null` means empty.

```tsx
<AmountField
  label="Сума"
  currency="UAH"
  locale="uk-UA"
  value={amount}
  onValueChange={setAmount} // number | null, minor units
  required
/>
```

- `currency` is an ISO 4217 code; the symbol, its position (`₴` after the number in `uk-UA`, before it in
  `en-US`) and the fraction digits come from `Intl`.
- `locale` defaults to `'en-US'` (deterministic for SSR); pass your UI locale explicitly.
- While typing, `,` or `.` is the decimal separator and spaces are ignored: `1234,5` and `1234.5` both give
  `123450`. Text that is not an amount is ignored; on blur the value is formatted for `locale`.
- `allowNegative` (default `false`) accepts a leading `-`.
- With `name`, a native form submits the integer string (`"12345"`, empty string when empty) through a hidden
  input; the visible input has no name. `required` applies to the visible input.
- The currency is announced through a visually hidden description (`aria-describedby`); the symbol is decorative.
- `inputMode="decimal"` shows a numeric keypad on mobile. Do not use `TextField type="number"` for money.

### DatePicker

```tsx
import { DatePicker, dateLocaleUk } from '@org/ui';

<DatePicker
  label="Дата"
  placeholder="Оберіть дату"
  locale={dateLocaleUk}
  value={date} // 'YYYY-MM-DD' or ''
  onValueChange={setDate}
  min="2026-01-01"
  max="2026-12-31"
/>;
```

- The value is an ISO `'YYYY-MM-DD'` string (`''` = no date), never a `Date`; `min` and `max` are inclusive
  and use the same format. With `name`, a native form submits the string as-is.
- `locale` defaults to `dateLocaleEnUS`; pass `dateLocaleUk` (both exported from `@org/ui`) for Ukrainian. It
  sets month and weekday names, the week start (Monday for `uk`) and the translated calendar ARIA labels.
- `formatOptions` (default `{ dateStyle: 'medium' }`) controls the trigger text; `placeholder` is shown when
  empty or when the value is not a valid date.
- The trigger is a combobox that opens a labelled calendar dialog. Focus moves to the selected day; arrows,
  PageUp / PageDown, Home / End, Enter and Escape work. Selecting a day closes the popover.
- `onBlur` fires when the trigger loses focus, including when the popover opens (same as Autocomplete).
- `open` / `defaultOpen` / `onOpenChange` control the popover; `size`, `triggerClassName` and
  `contentClassName` style it.

### Textarea

```tsx
<Textarea label="Message" maxLength={200} showCount helperText="Keep it short." />
```

Grows with its content by default using CSS `field-sizing: content` (Chromium and Safari; Firefox
ignores it and uses `rows`). Pass `autoResize={false}` for a fixed height controlled by `rows`.

### RadioGroup

```tsx
<RadioGroup
  label="Plan"
  orientation="horizontal"
  value={plan}
  onValueChange={setPlan}
  options={[
    { value: 'free', label: 'Free', description: 'For personal projects.' },
    { value: 'pro', label: 'Pro' },
  ]}
/>
```

Option `value` must not be `""`. `ref` points to the group root; calling `.focus()` on it focuses the
checked radio (or the first enabled one). `orientation` only affects layout; arrow keys work in both
directions.

### Switch

```tsx
<Switch label="Newsletter" size="sm" checked={on} onCheckedChange={setOn} />
```

### Tabs

```tsx
<Tabs defaultValue="account">
  <TabsList aria-label="Settings">
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">…</TabsContent>
  <TabsContent value="password">…</TabsContent>
</Tabs>
```

- Controlled with `value` / `onValueChange`; `orientation="vertical"`, `activationMode="manual"` and `TabsList variant="line"` are supported.
- Label the tablist (`aria-label`) when the page has several or no visible heading names it. Panels stay focusable.
- Many tabs: no built-in scroll buttons; pass `className="max-w-full justify-start overflow-x-auto"` to `TabsList`.

### Table

Composable parts: `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`,
`TableCaption`.

```tsx
<Table density="compact" striped stickyHeader scrollLabel="Invoices" className="max-h-72">
  <TableCaption>Recent invoices</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV-001</TableCell>
      <TableCell>Paid</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

- `density`: `'default'` or `'compact'` (row height and cell padding).
- `striped`: zebra stripes on body rows.
- `stickyHeader`: the header sticks to the top of the scroll container; give the container a max height with
  `className="max-h-…"`.
- `scrollLabel`: accessible name for the scroll container. When set, it becomes a focusable labelled region so
  keyboard users can scroll it. Set it for tables that scroll (wide tables, `stickyHeader` with a max height).
- Every table needs a `TableCaption` or an `aria-label`. `TableHead` defaults to `scope="col"`; use
  `scope="row"` for row headers.
- `className` targets the scroll container; `tableClassName` targets the `<table>` (unlike shadcn).

### DataTable

Sortable, paginated table built on TanStack Table v9 with a fixed feature set: sorting, pagination, row
selection, column visibility and a global (search) filter. It is built from the `Table` parts.

```tsx
import { DataTable, createDataTableColumnHelper } from '@org/ui';

type Person = { id: string; name: string; age: number };

// Module scope: `columns` and `data` must be stable (module constants, state or `useMemo`).
const h = createDataTableColumnHelper<Person>();
const columns = h.columns([
  h.accessor('name', { header: 'Name' }),
  h.accessor('age', { header: 'Age', meta: { align: 'end' } }),
]);

<DataTable
  columns={columns}
  data={people}
  getRowId={(row) => row.id}
  caption="People"
  enableGlobalFilter
  enableColumnVisibility
  enableRowSelection
/>;
```

- Every table needs a `caption` or an `aria-label` (the label goes to the `<table>`, not to the root element).
- Sorting is on by default and cycles ascending, descending, none. `enableMultiSort` allows Shift+click multi-sort.
- Pagination is on by default (`pageSizeOptions` default `[10, 20, 50, 100]`); `enablePagination={false}` shows all rows.
- `sorting`, `pagination`, `rowSelection`, `columnVisibility` and `globalFilter` are each controlled
  (`value` + `on…Change`) or uncontrolled (`default…`). Callbacks receive values, not updaters.
- Column `meta`: `label` (name in the column menu), `align` (`'start' | 'center' | 'end'`), `headerClassName`,
  `cellClassName`.
- `loading` marks the table busy (`aria-busy`), dims and disables the rows and the pager, and shows skeleton rows
  (`Skeleton`) when there are no rows yet. The default empty message renders an
  `EmptyState`; pass your own `EmptyState` to `emptyState` for an icon or actions.
- `density`, `striped`, `stickyHeader`, `scrollLabel` and `tableClassName` are passed to `Table`.

**Server mode.** Set `manual`, pass `rowCount` and control `pagination`, `sorting` and `globalFilter`. `data` is the
current page, already sorted and filtered by the server. Put all three states in your fetch key, debounce the search
on your side, and note that the page index resets to 0 when sorting or the search text changes.

```tsx
<DataTable
  columns={columns}
  data={page.rows}
  manual
  rowCount={page.total}
  loading={isFetching}
  sorting={sorting}
  onSortingChange={setSorting}
  pagination={pagination}
  onPaginationChange={setPagination}
  globalFilter={search}
  onGlobalFilterChange={setSearch}
  enableGlobalFilter
  aria-label="People"
/>
```

**Selection.** `enableRowSelection` (or a per-row predicate) prepends a checkbox column. Pass `getRowId` so the
selection survives re-fetches, and `selectRowLabel` (stable reference) for row-specific checkbox names. The
`toolbar` render prop receives `{ selectedRows, selectedRowIds, clearSelection }`; `selectedRows` only contains
loaded rows, while `selectedRowIds` also spans other server pages.

**Row actions.** Add a display column with a labelled icon button and a `DropdownMenu`:

```tsx
h.display({
  id: 'actions',
  enableHiding: false,
  header: () => <span className="sr-only">Actions</span>,
  meta: { align: 'end', cellClassName: 'w-12' },
  cell: ({ row }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${row.original.name}`}>
          <EllipsisIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>View details</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
});
```

The Columns control is a dropdown menu with a checkbox item per hideable column.

**Labels.** `labels` overrides any of the English strings (`search`, `columns`, `selectAll`, `pageInfo`,
`selectedCount`, `noResults`, …); the function labels receive numbers, e.g. `pageInfo: (page, count) => …`.

Known limits: no shift-range selection, no per-column filter UI, no column resizing or pinning.

### Chart

Charts are [Recharts](https://recharts.org) 3 wrapped the shadcn way. Apps never import `recharts`: the
building blocks are re-exported from `@org/ui` (one Recharts copy for the whole app).

Setup: nothing besides `@org/ui/styles.css`, which defines the categorical palette `--chart-1` to
`--chart-5` (each at least 3:1 against `--background` in light and dark). Reference colours only through
the tokens: `config` colours are `var(--chart-N)`, series use `var(--color-<key>)`.

```tsx
const config = {
  income: { label: 'Income', color: 'var(--chart-2)' },
  expense: { label: 'Expense', color: 'var(--chart-5)' },
} satisfies ChartConfig;

<ChartContainer
  config={config}
  label="Income vs expense"
  description="Monthly totals, last six months"
>
  <BarChart data={data}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <ChartLegend content={<ChartLegendContent />} />
    <Bar dataKey="income" fill="var(--color-income)" radius={4} />
    <Bar dataKey="expense" fill="var(--color-expense)" radius={4} />
  </BarChart>
</ChartContainer>;
```

- `ChartContainer` takes `config` (labels and colours per series key), a required `label` (the chart's
  accessible name, set as the SVG `title`) and an optional `description` (SVG `desc`). It needs exactly one
  chart as its child and sizes itself with `className` (default `aspect-video`).
- `ChartTooltipContent` formats values with `valueFormatter` (default `toLocaleString()`); `ChartTooltip`
  and `ChartLegend` are the Recharts `Tooltip` and `Legend`.
- Per-slice colours go in the data: `{ category: 'food', amount: 12400, fill: 'var(--color-food)' }`.
- Charts animate unless the user prefers reduced motion; never pass `isAnimationActive={true}`.

Budget recipes (all use the same `ChartContainer`):

- Expenses by category (donut): `PieChart` with `<Pie data dataKey nameKey innerRadius={60}>`, a total in the
  middle via `<ChartLabel content={...} />` and `<ChartLegend content={<ChartLegendContent nameKey="category" />} />`.
- Income vs expense by month: `BarChart` with two `Bar`s (grouped).
- Spending by family member: `BarChart layout="vertical"` with `XAxis type="number" hide`, `YAxis type="category"`
  and a `LabelList` for the values.
- Balance over time: `LineChart` with one `Line`, or `AreaChart` with one `Area` (`fillOpacity={0.2}`).
- Ukrainian formatting: `tickFormatter={(value) => new Intl.DateTimeFormat('uk', { month: 'short' }).format(value)}` and
  `valueFormatter={(value) => new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH' }).format(Number(value) / 100)}`.

Accessibility rule: a chart is never the only way to get the data. Always add an equivalent text alternative
next to it: a visible summary, or a `Table` (it may be `sr-only`, with a `TableCaption`, linked through
`aria-describedby` on the container). Never encode meaning by colour alone (keep the legend with labels),
and treat tooltips as supplementary. The SVG keeps Recharts' `accessibilityLayer` (focusable, arrow keys).

Re-exported from `@org/ui`: `AreaChart`, `Area`, `BarChart`, `Bar`, `LineChart`, `Line`, `PieChart`, `Pie`,
`XAxis`, `YAxis`, `CartesianGrid`, `LabelList`, `ReferenceLine`, `ChartLabel` (Recharts `Label`),
`ChartTooltip`, `ChartLegend`, plus `ChartContainer`, `ChartTooltipContent`, `ChartLegendContent` and the
`ChartConfig` type. `Cell` is not exported (deprecated).

### Autocomplete

```tsx
<Autocomplete
  label="Country"
  placeholder="Pick a country"
  value={country}
  onValueChange={setCountry}
  options={[
    { value: 'ua', label: 'Ukraine', keywords: ['kyiv'] },
    { value: 'pl', label: 'Poland' },
  ]}
/>
```

Searchable single select. Filtering is a case-insensitive substring match on `textValue` (or the
string `label`, or `value`) plus `keywords`. Options with a non-string `label` need `textValue`.
For async search pass `shouldFilter={false}`, update `options` from `onInputChange` and set
`loading`; keep the selected option in `options` so its label stays visible. A controlled
`value=""` shows the placeholder.

### DropdownMenu

```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuLabel>My account</DropdownMenuLabel>
    <DropdownMenuItem onSelect={save}>Save</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

Parts: `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuGroup`,
`DropdownMenuLabel`, `DropdownMenuItem` (`inset`, `variant: 'default' | 'destructive'`),
`DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`,
`DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubTrigger`,
`DropdownMenuSubContent`.

- Menus are for actions and options, not navigation trees. Icon-only triggers need `aria-label`.
- Selecting an item closes the menu; call `onSelect={(e) => e.preventDefault()}` to keep it open
  (useful for checkbox items).
- For links use `<DropdownMenuItem asChild><a href="...">...</a></DropdownMenuItem>`.
- To open a dialog from an item, see "Opening a dialog from a menu item" under ConfirmDialog.

### Popover

```tsx
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Dimensions</Button>
  </PopoverTrigger>
  <PopoverContent aria-labelledby="dims-title" align="start" side="bottom">
    <h2 id="dims-title">Dimensions</h2>
    ...
  </PopoverContent>
</Popover>
```

`PopoverContent` renders `role="dialog"`: always label it with `aria-label` or `aria-labelledby`
(e.g. a heading inside). Position it with `align` (`start | center | end`) and `side`. Use
`PopoverAnchor` to anchor the content to another element than the trigger. `className` and `ref`
on `PopoverContent` target the portalled content element.

### Tooltip

```tsx
<Tooltip>
  <TooltipTrigger asChild>
    <Button size="icon" variant="outline" aria-label="Add to library">
      <PlusIcon />
    </Button>
  </TooltipTrigger>
  <TooltipContent>Add to library</TooltipContent>
</Tooltip>
```

Works standalone, no provider needed. Optionally wrap an app root or a toolbar in
`TooltipProvider` to share the open delay (`delayDuration`, default 300 ms).

Caveats:

- Tooltips are supplementary: never the only place for essential information.
- Icon-only buttons still need `aria-label` (the tooltip then acts as a description).
- Tooltips do not appear on touch devices.
- Do not put tooltips on disabled controls (they receive no pointer events); explain in visible text instead.

### Dialog

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Edit profile</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>Make changes to your profile here.</DialogDescription>
    </DialogHeader>
    ...
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Cancel</Button>
      </DialogClose>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

Parts: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`,
`DialogDescription`, `DialogClose`.

- `DialogTitle` is always required; hide it visually with `className="sr-only"`.
- Without a `DialogDescription` pass `aria-describedby={undefined}` to `DialogContent`.
- `showCloseButton` (default `true`) toggles the built-in close button; `closeLabel` (default
  `'Close'`) is its accessible name, so translate it.
- Widen the dialog via `className` on `DialogContent` (e.g. `sm:max-w-2xl`).
- Long content scrolls inside the dialog (max height is the viewport minus 2rem).

### Sheet

A modal panel that slides in from an edge: a side panel (`right`, `left`), a top banner or a mobile
bottom sheet.

```tsx
<Sheet>
  <SheetTrigger asChild>
    <Button>Add transaction</Button>
  </SheetTrigger>
  <SheetContent side="bottom">
    <SheetHeader>
      <SheetTitle>Add transaction</SheetTitle>
      <SheetDescription>Record an income or an expense.</SheetDescription>
    </SheetHeader>
    <div className="grid gap-4 px-4">
      <TextField label="Amount" inputMode="decimal" />
      <Select label="Category" options={categories} />
    </div>
    <SheetFooter>
      <Button>Save</Button>
      <SheetClose asChild>
        <Button variant="outline">Cancel</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>
```

Parts: `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle`,
`SheetDescription`, `SheetClose`.

- `side` on `SheetContent`: `'top' | 'right' | 'bottom' | 'left'` (default `'right'`).
- `SheetTitle` is always required; hide it visually with `className="sr-only"`. Without a
  `SheetDescription` pass `aria-describedby={undefined}` to `SheetContent`.
- `showCloseButton` (default `true`) toggles the built-in close button; `closeLabel` (default
  `'Close'`) is its accessible name, so translate it.
- Tall content scrolls inside the sheet; the bottom sheet respects the iOS safe area.
- The slide animation is disabled under `prefers-reduced-motion`.
- Use `Dialog` for a centred modal and `Sheet` for mobile forms and navigation.

### ConfirmDialog

```tsx
<ConfirmDialog
  trigger={<Button variant="destructive">Delete</Button>}
  variant="destructive"
  title="Delete project?"
  description="This action cannot be undone."
  confirmLabel="Delete"
  onConfirm={() => deleteProject()}
>
  {error ? <p role="alert">{error}</p> : null}
</ConfirmDialog>
```

An alert dialog (`role="alertdialog"`) for destructive or irreversible confirmations; Cancel is
focused first. `onConfirm` may be sync (closes the dialog) or return a promise: Confirm shows a
loading state and the dialog cannot be dismissed meanwhile; on resolve it closes, on reject it stays
open and focus returns to Confirm. Rejections are caught and not rethrown, so show the error
yourself, e.g. through `children` (rendered between header and footer). Control it with
`open`/`onOpenChange` or `defaultOpen`; `trigger` is optional. Unknown props (`className`, `ref`,
`onCloseAutoFocus`, `size`) go to the content element.

#### Opening a dialog from a menu item

Render the `Dialog`/`ConfirmDialog` outside the menu content, controlled by state, and set that
state from the item's `onSelect`. Return focus to the menu trigger explicitly:

```tsx
<ConfirmDialog
  open={open}
  onOpenChange={setOpen}
  onCloseAutoFocus={(e) => {
    e.preventDefault();
    triggerRef.current?.focus();
  }}
  ...
/>
```

Nesting the dialog inside the menu content unmounts it when the menu closes, and modal menus can
leave `pointer-events: none` on the body.

## Native forms

With `name`, TextField, AmountField, DatePicker, Textarea, Select, Autocomplete, Checkbox, RadioGroup and Switch all submit in
native forms (and honor `required`). `AmountField` submits integer minor units and `DatePicker` an ISO `YYYY-MM-DD` string.

## Utilities

`cn` (clsx + tailwind-merge) is exported from `@org/ui/utils`. It has no `'use client'` directive and is
safe to use in Server Components. The main entry (`@org/ui`) is a client bundle.

```ts
import { cn } from '@org/ui/utils';
```

## Using with coding agents

The package ships `AGENTS.md`, a compact guide for coding agents (component catalog, how to choose,
accessibility rules, forms). For Claude Code, copy the bundled skill into your app so the guide is loaded
only for UI work:

```bash
mkdir -p .claude/skills && cp -R node_modules/@org/ui/agent-skill .claude/skills/org-ui
```

Then add one line to the app's `CLAUDE.md`: `UI: only @org/ui and @org/ui-rhf; see the org-ui skill.`
Other agents can be pointed at `node_modules/@org/ui/AGENTS.md` directly.

## Development

See the [root README](../../README.md) and [SPEC.md](../../SPEC.md).
