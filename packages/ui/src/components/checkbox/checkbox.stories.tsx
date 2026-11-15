import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Checkbox } from './checkbox';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { label: 'Accept terms' },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { helperText: 'You can change this later.' },
};

export const Indeterminate: Story = {
  render: function Render() {
    const [items, setItems] = useState({ a: true, b: false });
    const checkedCount = Number(items.a) + Number(items.b);
    let parent: boolean | 'indeterminate' = 'indeterminate';
    if (checkedCount === 2) parent = true;
    if (checkedCount === 0) parent = false;

    return (
      <div className="grid gap-2">
        <Checkbox
          label="Select all"
          checked={parent}
          onCheckedChange={(next) => {
            setItems({ a: next === true, b: next === true });
          }}
        />
        <div className="grid gap-2 pl-6">
          <Checkbox
            label="First"
            checked={items.a}
            onCheckedChange={(next) => {
              setItems((prev) => ({ ...prev, a: next === true }));
            }}
          />
          <Checkbox
            label="Second"
            checked={items.b}
            onCheckedChange={(next) => {
              setItems((prev) => ({ ...prev, b: next === true }));
            }}
          />
        </div>
      </div>
    );
  },
};

export const Error: Story = {
  args: { error: true, helperText: 'You must accept the terms.' },
};

export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true, helperText: 'This option is locked.' },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [checked, setChecked] = useState(false);
    return (
      <Checkbox
        {...args}
        checked={checked}
        onCheckedChange={(next) => {
          setChecked(next === true);
        }}
        helperText={`Checked: ${String(checked)}`}
      />
    );
  },
};
