import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Switch } from './switch';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { label: 'Notifications' },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { helperText: 'Receive updates by email.' },
};

export const Small: Story = {
  args: { size: 'sm' },
};

export const Error: Story = {
  args: { error: true, helperText: 'This setting is required.' },
};

export const Required: Story = {
  args: { required: true },
};

export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true, helperText: 'Managed by your organization.' },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [checked, setChecked] = useState(false);
    return (
      <Switch
        {...args}
        checked={checked}
        onCheckedChange={setChecked}
        helperText={`Checked: ${String(checked)}`}
      />
    );
  },
};

export const Dark: Story = {
  globals: { theme: 'dark' },
  args: { helperText: 'Dark theme.' },
};
