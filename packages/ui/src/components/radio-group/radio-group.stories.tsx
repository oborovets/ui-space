import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';

import { Button } from '../button';

import { RadioGroup } from './radio-group';

const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'team', label: 'Team' },
];

const meta = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: { label: 'Plan', options: plans },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultValue: 'pro' },
};

export const WithDescriptions: Story = {
  args: {
    options: [
      { value: 'free', label: 'Free', description: 'For personal projects.' },
      { value: 'pro', label: 'Pro', description: 'For professionals.' },
      { value: 'team', label: 'Team', description: 'For growing teams.' },
    ],
  },
};

export const Horizontal: Story = {
  args: { orientation: 'horizontal' },
};

export const Error: Story = {
  args: { error: true, helperText: 'Please choose a plan.' },
};

export const Required: Story = {
  args: { required: true },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'pro', helperText: 'Plan changes are locked.' },
};

export const DisabledOption: Story = {
  args: {
    options: [
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro', disabled: true },
      { value: 'team', label: 'Team' },
    ],
  },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('pro');
    return (
      <RadioGroup
        {...args}
        value={value}
        onValueChange={setValue}
        helperText={`Value: "${value}"`}
      />
    );
  },
};

export const FocusViaRef: Story = {
  render: function Render(args) {
    const ref = useRef<HTMLDivElement>(null);
    return (
      <div className="grid gap-3">
        <RadioGroup {...args} ref={ref} defaultValue="pro" />
        <Button
          variant="outline"
          onClick={() => {
            ref.current?.focus();
          }}
        >
          Focus group
        </Button>
      </div>
    );
  },
};

export const Dark: Story = {
  globals: { theme: 'dark' },
  args: { defaultValue: 'pro', helperText: 'Dark theme.' },
};
