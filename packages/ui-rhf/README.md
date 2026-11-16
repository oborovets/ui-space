# @org/ui-rhf

[react-hook-form](https://react-hook-form.com) bindings for the form controls of `@org/ui`.
Each binding is built on `useController`; with `control`, TypeScript checks the `name` prop
against your form values.

## Install

```bash
pnpm add @org/ui-rhf @org/ui react-hook-form
```

Peer dependencies: `@org/ui`, `react` ^19, `react-dom` ^19, `react-hook-form` ^7.55.
Set up the `@org/ui` styles as described in its README (Tailwind v4 + `@org/ui/styles.css`).

## Usage

With `control`:

```tsx
import { Button } from '@org/ui';
import { FormSelect, FormTextField } from '@org/ui-rhf';
import { useForm } from 'react-hook-form';

type Values = { email: string; country: string };

function SignUp() {
  const { control, handleSubmit } = useForm<Values>({ defaultValues: { email: '', country: '' } });

  return (
    <form noValidate onSubmit={(event) => void handleSubmit(console.log)(event)}>
      <FormTextField control={control} name="email" label="Email" type="email" />
      <FormSelect
        control={control}
        name="country"
        label="Country"
        options={[{ value: 'de', label: 'Germany' }]}
        rules={{ required: 'Pick a country' }}
      />
      <Button type="submit">Submit</Button>
    </form>
  );
}
```

With `FormProvider` (no `control`; the field must be rendered inside the provider):

```tsx
const methods = useForm<Values>({ defaultValues: { email: '', country: '' } });

<FormProvider {...methods}>
  <FormTextField name="email" label="Email" />
</FormProvider>;
```

With a Zod resolver, pass the input and output types so transformed values are typed:

```tsx
const { control } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
  resolver: zodResolver(schema),
});
```

## Components

| Component          | Wraps          | Name value type                | Form value                    |
| ------------------ | -------------- | ------------------------------ | ----------------------------- |
| `FormTextField`    | `TextField`    | `string \| null \| undefined`  | `value` / `onChange(event)`   |
| `FormTextarea`     | `Textarea`     | `string \| null \| undefined`  | `value` / `onChange(event)`   |
| `FormSelect`       | `Select`       | `string \| null \| undefined`  | `value` / `onValueChange`     |
| `FormRadioGroup`   | `RadioGroup`   | `string \| null \| undefined`  | `value` / `onValueChange`     |
| `FormAutocomplete` | `Autocomplete` | `string \| null \| undefined`  | `value` / `onValueChange`     |
| `FormAmountField`  | `AmountField`  | `number \| null \| undefined`  | `value` / `onValueChange`     |
| `FormDatePicker`   | `DatePicker`   | `string \| null \| undefined`  | `value` / `onValueChange`     |
| `FormCheckbox`     | `Checkbox`     | `boolean \| null \| undefined` | `checked` / `onCheckedChange` |
| `FormSwitch`       | `Switch`       | `boolean \| null \| undefined` | `checked` / `onCheckedChange` |

Every component accepts the props of the wrapped component plus `name`, `control`, `rules`,
`shouldUnregister`, `defaultValue` and `disabled` from `useController`. `value`, `checked`,
`error` and `ref` are owned by react-hook-form. The error message replaces `helperText`
while the field is invalid. `onChange`, `onValueChange`, `onCheckedChange` and `onBlur` run
after react-hook-form's handlers. `FormCheckbox` always stores a boolean (`indeterminate` is stored as `false`).

## Notes

- **Type-checked `name`**: only with `control`. Inside `FormProvider` without `control`, the form type is unknown and any path is accepted.
- **Money**: `FormAmountField` stores integer minor units (`number | null`); use `z.number().int()` in the schema (`null` fails with the `z.number` message).
- **Dates**: `FormDatePicker` stores an ISO `'YYYY-MM-DD'` string (`''` when empty); validate it with `z.iso.date()`.
- **Numbers**: bind a string field and convert in the schema, for example `z.string().min(1).transform(Number).pipe(z.number().min(18))`. `z.coerce.number()` alone has input type `unknown`, which does not fit a string field.
- **`required`**: the `*` marker comes from the `required` prop, or from `rules.required` (`true`, a message or `{ value: true }`). With a schema resolver, set the `required` prop yourself.
- **`noValidate`**: put `noValidate` on the `<form>` so the browser does not show its own messages for `required` controls.
- **Touched state**: `Select` and `Autocomplete` fire `onBlur` when the popover opens, so they become touched on open.
- **`disabled`**: a disabled field is omitted from the submitted values (react-hook-form 7.46+). A form-level `useForm({ disabled })` does the same for every field.
- **`ref`**: there is no `ref` prop; react-hook-form owns the ref to focus the first invalid field on submit. Use `setFocus(name)` to focus a field manually.
- **Client components**: every export is a client component (the bundle starts with `'use client'`).
