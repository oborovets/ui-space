import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button';

import { AmountField } from './amount-field';

const meta = {
  title: 'Components/AmountField',
  component: AmountField,
  tags: ['autodocs'],
  args: { label: 'Сума', currency: 'UAH', locale: 'uk-UA' },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AmountField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = {
  args: { defaultValue: 123456, helperText: 'Shows 1 234,56 ₴' },
};

export const EnglishLocale: Story = {
  args: { label: 'Amount', locale: 'en-US', defaultValue: 123456, helperText: 'Shows ₴1,234.56' },
};

export const WithHelperText: Story = {
  args: { helperText: 'Enter the amount in hryvnias, e.g. 1234,50.' },
};

export const Error: Story = {
  args: { error: true, helperText: 'Amount must be greater than 0.', defaultValue: 0 },
};

export const Required: Story = {
  args: { required: true },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 50000, helperText: 'This field is disabled.' },
};

export const AllowNegative: Story = {
  args: { allowNegative: true, defaultValue: -2550, helperText: 'Negative amounts are allowed.' },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState<number | null>(150000);
    return (
      <div className="grid gap-3">
        <AmountField {...args} value={value} onValueChange={setValue} />
        <p className="text-sm">Minor units: {String(value)}</p>
        <Button
          variant="outline"
          onClick={() => {
            setValue(null);
          }}
        >
          Reset
        </Button>
      </div>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  args: { defaultValue: 123456 },
};
