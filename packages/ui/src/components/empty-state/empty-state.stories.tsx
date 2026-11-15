import type { Meta, StoryObj } from '@storybook/react-vite';
import { FolderIcon } from 'lucide-react';

import { Button } from '../button';

import { EmptyState } from './empty-state';

const meta = {
  title: 'Components/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { title: 'No projects yet' },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render(args) {
    return (
      <EmptyState
        {...args}
        icon={<FolderIcon />}
        description="You have not created any projects yet. Get started by creating your first one."
      >
        <div className="flex gap-2">
          <Button>Create project</Button>
          <Button variant="outline">Import project</Button>
        </div>
      </EmptyState>
    );
  },
};

export const Small: Story = {
  render: function Render(args) {
    return (
      <EmptyState
        {...args}
        size="sm"
        icon={<FolderIcon />}
        description="Create your first project."
      >
        <Button size="sm">Create project</Button>
      </EmptyState>
    );
  },
};

export const TitleOnly: Story = {
  args: { title: 'No results.' },
};

export const AsHeading: Story = {
  args: { titleAs: 'h2', description: 'Projects you create will appear here.' },
};

export const Bordered: Story = {
  args: {
    className: 'border',
    icon: <FolderIcon />,
    description: 'Projects you create will appear here.',
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render(args) {
    return (
      <EmptyState
        {...args}
        icon={<FolderIcon />}
        description="Projects you create will appear here."
      >
        <Button>Create project</Button>
      </EmptyState>
    );
  },
};
