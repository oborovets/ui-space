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
```

`styles.css` provides the theme tokens and tells Tailwind to scan the library's `dist` files.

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
  Autocomplete,
  Button,
  Checkbox,
  Chip,
  RadioGroup,
  Select,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  TextField,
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

## Native forms

With `name`, TextField, Textarea, Select, Autocomplete, Checkbox, RadioGroup and Switch all submit in
native forms (and honor `required`).

## Utilities

`cn` (clsx + tailwind-merge) is exported from `@org/ui/utils`. It has no `'use client'` directive and is
safe to use in Server Components. The main entry (`@org/ui`) is a client bundle.

```ts
import { cn } from '@org/ui/utils';
```

## Development

See the [root README](../../README.md) and [SPEC.md](../../SPEC.md).
