import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button';

import { DatePicker, dateLocaleUk } from './date-picker';

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  args: { label: 'Date', placeholder: 'Pick a date' },
  decorators: [
    (Story) => (
      <div className="min-h-96 w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = {
  args: { defaultValue: '2026-11-16' },
};

export const Ukrainian: Story = {
  args: {
    label: 'Дата',
    placeholder: 'Оберіть дату',
    locale: dateLocaleUk,
    defaultValue: '2026-11-16',
    formatOptions: { dateStyle: 'long' },
  },
};

export const MinMax: Story = {
  args: {
    min: '2026-11-10',
    max: '2026-11-20',
    defaultValue: '2026-11-16',
    helperText: 'Choose a date between 10 and 20 November 2026.',
  },
};

export const WithHelperText: Story = {
  args: { helperText: 'The date of the transaction.' },
};

export const Error: Story = {
  args: { error: true, helperText: 'Pick a date.' },
};

export const Required: Story = {
  args: { required: true },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: '2026-11-16', helperText: 'This field is disabled.' },
};

export const Open: Story = {
  tags: ['!autodocs'],
  args: { defaultOpen: true, defaultValue: '2026-11-16' },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('2026-11-16');
    return (
      <div className="grid gap-3">
        <DatePicker {...args} value={value} onValueChange={setValue} />
        <p className="text-sm">Value: {value === '' ? '(empty)' : value}</p>
        <Button
          variant="outline"
          onClick={() => {
            setValue('');
          }}
        >
          Clear
        </Button>
      </div>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  args: { defaultOpen: true, defaultValue: '2026-11-16' },
};
