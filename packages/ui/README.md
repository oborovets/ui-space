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
import { Button, Checkbox, Chip, Select, TextField } from '@org/ui';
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

Uncontrolled: `defaultChecked`. With `name`, Select and Checkbox submit in native forms.

## Utilities

`cn` (clsx + tailwind-merge) is exported from `@org/ui/utils`. It has no `'use client'` directive and is
safe to use in Server Components. The main entry (`@org/ui`) is a client bundle.

```ts
import { cn } from '@org/ui/utils';
```

## Development

See the [root README](../../README.md) and [SPEC.md](../../SPEC.md).
