import type { Meta, StoryObj } from '@storybook/react-vite';
import { CheckIcon } from 'lucide-react';

import { Badge } from './badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Badge' },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: function Render() {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>
    );
  },
};

export const WithIcon: Story = {
  render: function Render() {
    return (
      <Badge variant="secondary">
        <CheckIcon aria-hidden="true" />
        Verified
      </Badge>
    );
  },
};

export const AsLink: Story = {
  render: function Render() {
    return (
      <Badge asChild>
        <a href="/changelog">What&apos;s new</a>
      </Badge>
    );
  },
};

export const Count: Story = {
  render: function Render() {
    return (
      <Badge>
        3<span className="sr-only"> unread messages</span>
      </Badge>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>
    );
  },
};
