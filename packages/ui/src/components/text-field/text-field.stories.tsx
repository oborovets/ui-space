import type { Meta, StoryObj } from '@storybook/react-vite';
import { MailIcon, SearchIcon } from 'lucide-react';
import { useState } from 'react';

import { TextField } from './text-field';

const meta = {
  title: 'Components/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'Email', placeholder: 'you@example.com' },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: { helperText: 'We will never share your email.' },
};

export const Error: Story = {
  args: { error: true, helperText: 'Enter a valid email address.', defaultValue: 'nope' },
};

export const Required: Story = {
  args: { required: true },
};

export const Adornments: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    startAdornment: <SearchIcon />,
    endAdornment: <MailIcon />,
  },
};

export const Disabled: Story = {
  args: { disabled: true, helperText: 'This field is disabled.' },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('hello');
    return (
      <TextField
        {...args}
        label="Controlled"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
        }}
        helperText={`Length: ${String(value.length)}`}
      />
    );
  },
};
