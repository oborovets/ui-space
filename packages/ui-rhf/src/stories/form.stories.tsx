import { zodResolver } from '@hookform/resolvers/zod';
import { Button, dateLocaleUk } from '@org/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { z } from 'zod';

import {
  FormAmountField,
  FormAutocomplete,
  FormCheckbox,
  FormDatePicker,
  FormRadioGroup,
  FormSelect,
  FormSwitch,
  FormTextField,
  FormTextarea,
} from '../index';

const meta = {
  title: 'Examples/ReactHookForm',
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const countries = [
  { value: 'us', label: 'United States' },
  { value: 'de', label: 'Germany' },
  { value: 'ua', label: 'Ukraine' },
];
const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
];
const cities = [
  { value: 'berlin', label: 'Berlin' },
  { value: 'kyiv', label: 'Kyiv' },
  { value: 'austin', label: 'Austin' },
];

const schema = z.object({
  email: z.email('Enter a valid email'),
  age: z
    .string()
    .min(1, 'Age is required')
    .transform(Number)
    .pipe(
      z
        .number('Age must be a number')
        .int('Age must be a whole number')
        .min(18, 'You must be 18 or older'),
    ),
  amount: z.number('Enter an amount').int().min(1, 'Amount must be greater than 0'),
  date: z.iso.date('Pick a date'),
  bio: z.string().max(200),
  country: z.string().min(1, 'Pick a country'),
  plan: z.enum(['free', 'pro'], { error: 'Choose a plan' }),
  city: z.string().min(1, 'Pick a city'),
  terms: z.boolean().refine(Boolean, 'You must accept the terms'),
  newsletter: z.boolean(),
});

type SchemaInput = z.input<typeof schema>;
type SchemaOutput = z.output<typeof schema>;

const schemaDefaults: Partial<SchemaInput> = {
  email: '',
  age: '',
  date: '',
  bio: '',
  country: '',
  city: '',
  terms: false,
  newsletter: false,
};

function Output({ value }: { value: unknown }) {
  if (value === null) return null;
  return (
    <pre className="overflow-auto rounded-md bg-muted p-3 text-xs">
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}

export const ZodSchema: Story = {
  render: function Render() {
    const [submitted, setSubmitted] = useState<SchemaOutput | null>(null);
    const { control, handleSubmit, reset } = useForm<SchemaInput, unknown, SchemaOutput>({
      resolver: zodResolver(schema),
      mode: 'onTouched',
      defaultValues: schemaDefaults,
    });

    return (
      <form
        noValidate
        className="grid w-80 gap-4"
        onSubmit={(event) => {
          void handleSubmit(setSubmitted)(event);
        }}
      >
        <FormTextField control={control} name="email" label="Email" type="email" required />
        <FormTextField control={control} name="age" label="Age" type="number" required />
        <FormAmountField
          control={control}
          name="amount"
          label="Amount"
          currency="UAH"
          locale="uk-UA"
          required
        />
        <FormDatePicker
          control={control}
          name="date"
          label="Date"
          placeholder="Pick a date"
          required
        />
        <FormTextarea control={control} name="bio" label="Bio" maxLength={200} showCount />
        <FormSelect
          control={control}
          name="country"
          label="Country"
          placeholder="Pick a country"
          options={countries}
          required
        />
        <FormRadioGroup control={control} name="plan" label="Plan" options={plans} required />
        <FormAutocomplete
          control={control}
          name="city"
          label="City"
          placeholder="Pick a city"
          options={cities}
          required
        />
        <FormCheckbox control={control} name="terms" label="Accept terms" required />
        <FormSwitch control={control} name="newsletter" label="Newsletter" />
        <div className="flex gap-2">
          <Button type="submit">Submit</Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              reset();
              setSubmitted(null);
            }}
          >
            Reset
          </Button>
        </div>
        <Output value={submitted} />
      </form>
    );
  },
};

type RulesValues = {
  email: string;
  amount: number | null;
  date: string;
  bio: string;
  country: string;
  plan: string;
  city: string;
  terms: boolean;
  newsletter: boolean;
};

export const WithRules: Story = {
  render: function Render() {
    const [submitted, setSubmitted] = useState<RulesValues | null>(null);
    const { control, handleSubmit } = useForm<RulesValues>({
      mode: 'onTouched',
      defaultValues: {
        email: '',
        amount: null,
        date: '',
        bio: '',
        country: '',
        city: '',
        terms: false,
        newsletter: false,
      },
    });

    return (
      <form
        noValidate
        className="grid w-80 gap-4"
        onSubmit={(event) => {
          void handleSubmit(setSubmitted)(event);
        }}
      >
        <FormTextField
          control={control}
          name="email"
          label="Email"
          type="email"
          rules={{ required: 'Email is required' }}
        />
        <FormAmountField
          control={control}
          name="amount"
          label="Amount"
          currency="UAH"
          locale="uk-UA"
          rules={{ required: 'Enter an amount' }}
        />
        <FormDatePicker
          control={control}
          name="date"
          label="Date"
          placeholder="Pick a date"
          rules={{ required: 'Pick a date' }}
        />
        <FormTextarea
          control={control}
          name="bio"
          label="Bio"
          rules={{ required: 'Bio is required' }}
        />
        <FormSelect
          control={control}
          name="country"
          label="Country"
          placeholder="Pick a country"
          options={countries}
          rules={{ required: 'Pick a country' }}
        />
        <FormRadioGroup
          control={control}
          name="plan"
          label="Plan"
          options={plans}
          rules={{ required: 'Choose a plan' }}
        />
        <FormAutocomplete
          control={control}
          name="city"
          label="City"
          placeholder="Pick a city"
          options={cities}
          rules={{ required: 'Pick a city' }}
        />
        <FormCheckbox
          control={control}
          name="terms"
          label="Accept terms"
          rules={{ required: 'You must accept the terms' }}
        />
        <FormSwitch control={control} name="newsletter" label="Newsletter" />
        <Button type="submit">Submit</Button>
        <Output value={submitted} />
      </form>
    );
  },
};

type ProviderValues = { name: string; country: string; terms: boolean };

export const WithFormProvider: Story = {
  render: function Render() {
    const [submitted, setSubmitted] = useState<ProviderValues | null>(null);
    const methods = useForm<ProviderValues>({
      mode: 'onTouched',
      defaultValues: { name: '', country: '', terms: false },
    });

    return (
      <FormProvider {...methods}>
        <form
          noValidate
          className="grid w-80 gap-4"
          onSubmit={(event) => {
            void methods.handleSubmit(setSubmitted)(event);
          }}
        >
          <FormTextField name="name" label="Name" rules={{ required: 'Name is required' }} />
          <FormSelect
            name="country"
            label="Country"
            placeholder="Pick a country"
            options={countries}
            rules={{ required: 'Pick a country' }}
          />
          <FormCheckbox name="terms" label="Accept terms" />
          <Button type="submit">Submit</Button>
          <Output value={submitted} />
        </form>
      </FormProvider>
    );
  },
};

type DisabledValues = { name: string; email: string; country: string; newsletter: boolean };

export const Disabled: Story = {
  render: function Render() {
    const [submitted, setSubmitted] = useState<Partial<DisabledValues> | null>(null);
    const { control, handleSubmit } = useForm<DisabledValues>({
      defaultValues: { name: 'Ada', email: 'ada@example.com', country: 'ua', newsletter: true },
    });

    return (
      <form
        noValidate
        className="grid w-80 gap-4"
        onSubmit={(event) => {
          void handleSubmit(setSubmitted)(event);
        }}
      >
        <FormTextField control={control} name="name" label="Name" />
        <FormTextField control={control} name="email" label="Email" disabled />
        <FormSelect control={control} name="country" label="Country" options={countries} disabled />
        <FormSwitch control={control} name="newsletter" label="Newsletter" />
        <p className="text-sm text-muted-foreground">
          Disabled fields (Email, Country) are omitted from the submitted values.
        </p>
        <Button type="submit">Submit</Button>
        <Output value={submitted} />
      </form>
    );
  },
};

const categories = [
  { value: 'food', label: 'Продукти' },
  { value: 'transport', label: 'Транспорт' },
  { value: 'home', label: 'Дім' },
];

type BudgetValues = { amount: number | null; date: string; category: string; note: string };

export const BudgetTransaction: Story = {
  render: function Render() {
    const [submitted, setSubmitted] = useState<BudgetValues | null>(null);
    const { control, handleSubmit } = useForm<BudgetValues>({
      mode: 'onTouched',
      defaultValues: { amount: null, date: '', category: '', note: '' },
    });

    return (
      <form
        noValidate
        className="grid w-80 gap-4"
        onSubmit={(event) => {
          void handleSubmit(setSubmitted)(event);
        }}
      >
        <FormAmountField
          control={control}
          name="amount"
          label="Сума"
          currency="UAH"
          locale="uk-UA"
          rules={{ required: 'Введіть суму' }}
        />
        <FormDatePicker
          control={control}
          name="date"
          label="Дата"
          placeholder="Оберіть дату"
          locale={dateLocaleUk}
          rules={{ required: 'Оберіть дату' }}
        />
        <FormSelect
          control={control}
          name="category"
          label="Категорія"
          placeholder="Оберіть категорію"
          options={categories}
          rules={{ required: 'Оберіть категорію' }}
        />
        <FormTextField control={control} name="note" label="Нотатка" />
        <Button type="submit">Зберегти</Button>
        <Output value={submitted} />
      </form>
    );
  },
};
