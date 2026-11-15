import type { Meta, StoryObj } from '@storybook/react-vite';
import { BoldIcon, ItalicIcon, PlusIcon, UnderlineIcon } from 'lucide-react';

import { Button } from '../button';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';

const meta = {
  title: 'Components/Tooltip',
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function AddToLibrary({ defaultOpen }: { defaultOpen?: boolean }) {
  return (
    <Tooltip defaultOpen={defaultOpen}>
      <TooltipTrigger asChild>
        <Button size="icon" variant="outline" aria-label="Add to library">
          <PlusIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Add to library</TooltipContent>
    </Tooltip>
  );
}

export const Default: Story = {
  render: function Render() {
    return <AddToLibrary />;
  },
};

export const Open: Story = {
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="h-32 pt-12">
        <Story />
      </div>
    ),
  ],
  render: function Render() {
    return <AddToLibrary defaultOpen />;
  },
};

export const Sides: Story = {
  render: function Render() {
    return (
      <div className="flex gap-3">
        {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline">{side}</Button>
            </TooltipTrigger>
            <TooltipContent side={side}>Tooltip on the {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    );
  },
};

export const SharedProvider: Story = {
  render: function Render() {
    return (
      <TooltipProvider>
        <div className="flex gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline" aria-label="Bold">
                <BoldIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Bold</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline" aria-label="Italic">
                <ItalicIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Italic</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline" aria-label="Underline">
                <UnderlineIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Underline</TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="h-32 pt-12">
        <Story />
      </div>
    ),
  ],
  render: function Render() {
    return <AddToLibrary defaultOpen />;
  },
};
