import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button';

import { Select } from './select';

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry', disabled: true },
  { value: 'grape', label: 'Grape' },
];

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  args: { label: 'Fruit', placeholder: 'Pick a fruit', options: fruits },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Groups: Story = {
  args: {
    options: [
      { label: 'Fruits', options: fruits },
      {
        label: 'Vegetables',
        options: [
          { value: 'carrot', label: 'Carrot' },
          { value: 'leek', label: 'Leek' },
        ],
      },
    ],
  },
};

export const Error: Story = {
  args: { error: true, helperText: 'Please choose a fruit.' },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'apple', helperText: 'This field is disabled.' },
};

export const ControlledWithReset: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('banana');
    return (
      <div className="grid gap-3">
        <Select {...args} value={value} onValueChange={setValue} helperText={`Value: "${value}"`} />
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

export const ManyOptions: Story = {
  args: {
    options: Array.from({ length: 60 }, (_, index) => ({
      value: `option-${String(index + 1)}`,
      label: `Option ${String(index + 1)}`,
    })),
  },
};
