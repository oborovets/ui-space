import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Textarea } from './textarea';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: { label: 'Message', placeholder: 'Type your message' },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: { helperText: 'We will reply within two days.' },
};

export const Error: Story = {
  args: { error: true, helperText: 'Message is required.' },
};

export const Required: Story = {
  args: { required: true },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: 'Read-only content',
    helperText: 'This field is disabled.',
    showCount: true,
    maxLength: 200,
  },
};

export const WithCounter: Story = {
  args: { maxLength: 200, showCount: true, helperText: 'Keep it short.' },
};

export const FixedHeight: Story = {
  args: { autoResize: false, rows: 4 },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('Hello');
    return (
      <Textarea
        {...args}
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
        }}
        showCount
        helperText={`Value: "${value}"`}
      />
    );
  },
};

export const Dark: Story = {
  globals: { theme: 'dark' },
  args: { helperText: 'Dark theme.', showCount: true, maxLength: 100 },
};
