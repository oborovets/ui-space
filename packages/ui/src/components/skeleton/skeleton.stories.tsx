import type { Meta, StoryObj } from '@storybook/react-vite';

import { Skeleton } from './skeleton';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

function ProfileSkeleton() {
  return (
    <div aria-busy="true" className="flex items-center gap-4">
      <span role="status" className="sr-only">
        Loading profile
      </span>
      <Skeleton className="size-12 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-4 w-64" />
        <Skeleton className="h-4 w-48" />
      </div>
    </div>
  );
}

export const Card: Story = {
  render: function Render() {
    return <ProfileSkeleton />;
  },
};

export const TextLines: Story = {
  render: function Render() {
    return (
      <div aria-busy="true" className="grid max-w-sm gap-2">
        <span role="status" className="sr-only">
          Loading text
        </span>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return <ProfileSkeleton />;
  },
};
