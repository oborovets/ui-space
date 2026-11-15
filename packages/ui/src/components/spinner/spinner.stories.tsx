import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';

import { Spinner } from './spinner';

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: function Render() {
    return (
      <div className="flex items-center gap-4">
        <Spinner size="sm" label="Loading small" />
        <Spinner label="Loading default" />
        <Spinner size="lg" label="Loading large" />
      </div>
    );
  },
};

export const CustomLabel: Story = {
  args: { label: 'Saving' },
};

export const Decorative: Story = {
  render: function Render() {
    return (
      <span role="status" className="inline-flex items-center gap-2 text-sm">
        <Spinner aria-hidden /> Loading results…
      </span>
    );
  },
};

export const InButton: Story = {
  render: function Render() {
    return <Button loading>Saving</Button>;
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return (
      <div className="flex items-center gap-4">
        <Spinner />
        <Button loading>Saving</Button>
      </div>
    );
  },
};
