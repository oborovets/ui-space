import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState } from 'react';

import { Button } from '../button';

import { Autocomplete } from './autocomplete';

const countries = [
  { value: 'ua', label: 'Ukraine' },
  { value: 'pl', label: 'Poland' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'es', label: 'Spain' },
  { value: 'it', label: 'Italy' },
  { value: 'se', label: 'Sweden' },
  { value: 'no', label: 'Norway' },
  { value: 'pt', label: 'Portugal' },
  { value: 'ie', label: 'Ireland' },
];

const meta = {
  title: 'Components/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
  args: { label: 'Country', placeholder: 'Pick a country', options: countries },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Autocomplete>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: { helperText: 'Where you live.' },
};

export const Error: Story = {
  args: { error: true, helperText: 'Please choose a country.' },
};

export const Required: Story = {
  args: { required: true },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'ua', helperText: 'This field is disabled.' },
};

export const DisabledOption: Story = {
  args: {
    options: countries.map((country) =>
      country.value === 'de' ? { ...country, disabled: true } : country,
    ),
  },
};

export const ControlledWithReset: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('pl');
    return (
      <div className="grid gap-3">
        <Autocomplete
          {...args}
          value={value}
          onValueChange={setValue}
          helperText={`Value: "${value}"`}
        />
        <Button
          variant="outline"
          onClick={() => {
            setValue('');
          }}
        >
          Reset
        </Button>
      </div>
    );
  },
};

export const CustomLabel: Story = {
  args: {
    label: 'Person',
    placeholder: 'Pick a person',
    options: [
      {
        value: 'ada',
        label: (
          <span className="flex flex-col">
            <strong>Ada Lovelace</strong>
            <span className="text-xs text-muted-foreground">ada@example.com</span>
          </span>
        ),
        textValue: 'Ada Lovelace',
      },
      {
        value: 'alan',
        label: (
          <span className="flex flex-col">
            <strong>Alan Turing</strong>
            <span className="text-xs text-muted-foreground">alan@example.com</span>
          </span>
        ),
        textValue: 'Alan Turing',
      },
    ],
  },
};

export const Keywords: Story = {
  args: {
    helperText: 'Try searching "deutschland" or "kyiv".',
    options: [
      { value: 'ua', label: 'Ukraine', keywords: ['kyiv', 'ukraina'] },
      { value: 'de', label: 'Germany', keywords: ['deutschland', 'berlin'] },
      { value: 'fr', label: 'France', keywords: ['paris'] },
    ],
  },
};

export const ManyOptions: Story = {
  args: {
    options: Array.from({ length: 200 }, (_, index) => ({
      value: `option-${String(index + 1)}`,
      label: `Option ${String(index + 1)}`,
    })),
  },
};

export const Async: Story = {
  render: function Render(args) {
    const [loading, setLoading] = useState(false);
    const [options, setOptions] = useState<typeof countries>([]);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    useEffect(
      () => () => {
        clearTimeout(timer.current);
      },
      [],
    );

    return (
      <Autocomplete
        {...args}
        shouldFilter={false}
        loading={loading}
        options={options}
        searchPlaceholder="Type to search..."
        onInputChange={(query) => {
          clearTimeout(timer.current);
          if (query === '') {
            setLoading(false);
            setOptions([]);
            return;
          }
          setLoading(true);
          timer.current = setTimeout(() => {
            setOptions(
              countries.filter((country) =>
                country.label.toLowerCase().includes(query.toLowerCase()),
              ),
            );
            setLoading(false);
          }, 600);
        }}
      />
    );
  },
};

export const Open: Story = {
  tags: ['!autodocs'],
  args: { defaultOpen: true },
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="h-80 w-80">
        <Story />
      </div>
    ),
  ],
};

export const Dark: Story = {
  globals: { theme: 'dark' },
  args: { defaultValue: 'ua', helperText: 'Dark theme.' },
};
