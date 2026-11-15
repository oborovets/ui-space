import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRightIcon, MailIcon } from 'lucide-react';

import { Button } from './button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Button' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const variants = ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'] as const;
const sizes = ['xs', 'sm', 'default', 'lg'] as const;

export const Default: Story = {};

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {sizes.map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
      <Button {...args} size="icon" aria-label="Mail">
        <MailIcon />
      </Button>
      <Button {...args} size="icon-sm" aria-label="Mail small">
        <MailIcon />
      </Button>
    </div>
  ),
};

export const WithIcons: Story = {
  args: { startIcon: <MailIcon />, endIcon: <ArrowRightIcon />, children: 'Send' },
};

export const Loading: Story = {
  args: { loading: true, children: 'Saving' },
};

export const AsChildLink: Story = {
  args: { asChild: true, startIcon: <ArrowRightIcon /> },
  render: (args) => (
    <Button {...args}>
      <a href="https://example.com">Link styled as button</a>
    </Button>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};
