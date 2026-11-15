import type { Meta, StoryObj } from '@storybook/react-vite';
import { TagIcon } from 'lucide-react';
import { useState } from 'react';

import { Chip } from './chip';

const meta = {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
  args: { label: 'Chip' },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { icon: <TagIcon /> },
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Chip {...args} variant="default" label="default" />
      <Chip {...args} variant="secondary" label="secondary" />
      <Chip {...args} variant="outline" label="outline" />
      <Chip {...args} variant="destructive" label="destructive" />
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Chip {...args} size="sm" label="sm" />
      <Chip {...args} size="md" label="md" />
    </div>
  ),
};

export const ClickableSelected: Story = {
  render: function Render(args) {
    const [selected, setSelected] = useState(false);
    return (
      <Chip
        {...args}
        variant="secondary"
        label={selected ? 'Selected' : 'Not selected'}
        selected={selected}
        onClick={() => {
          setSelected((prev) => !prev);
        }}
      />
    );
  },
};

export const Deletable: Story = {
  render: function Render(args) {
    const [visible, setVisible] = useState(true);
    return visible ? (
      <Chip
        {...args}
        variant="secondary"
        label="Removable"
        onDelete={() => {
          setVisible(false);
        }}
      />
    ) : (
      <span className="text-sm text-muted-foreground">Removed</span>
    );
  },
};

export const ClickableAndDeletable: Story = {
  render: function Render(args) {
    const [selected, setSelected] = useState(false);
    return (
      <Chip
        {...args}
        variant="outline"
        label="Filter"
        selected={selected}
        onClick={() => {
          setSelected((prev) => !prev);
        }}
        onDelete={() => {
          setSelected(false);
        }}
        deleteLabel="Clear filter"
      />
    );
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    label: 'Disabled',
    onClick: () => undefined,
    onDelete: () => undefined,
  },
};
