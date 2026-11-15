import type { Meta, StoryObj } from '@storybook/react-vite';

import { Separator } from './separator';

const meta = {
  title: 'Components/Separator',
  component: Separator,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: function Render() {
    return (
      <div className="w-80 text-sm">
        <p>Account</p>
        <Separator className="my-3" />
        <p>Billing</p>
      </div>
    );
  },
};

export const Vertical: Story = {
  render: function Render() {
    return (
      <div className="flex h-5 items-center gap-3 text-sm">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
        <Separator orientation="vertical" />
        <span>Releases</span>
      </div>
    );
  },
};

export const Semantic: Story = {
  render: function Render() {
    return (
      <div className="w-80 text-sm">
        <p>Personal details</p>
        <Separator decorative={false} className="my-3" />
        <p>Notification settings</p>
      </div>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return (
      <div className="w-80 text-sm">
        <p>Account</p>
        <Separator className="my-3" />
        <div className="flex h-5 items-center gap-3">
          <span>Docs</span>
          <Separator orientation="vertical" />
          <span>Source</span>
        </div>
      </div>
    );
  },
};
