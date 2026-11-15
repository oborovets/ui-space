import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';
import { TextField } from '../text-field';

import { Popover, PopoverContent, PopoverTrigger } from './popover';

const meta = {
  title: 'Components/Popover',
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function DimensionsPopover({ defaultOpen }: { defaultOpen?: boolean }) {
  return (
    <Popover defaultOpen={defaultOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">Dimensions</Button>
      </PopoverTrigger>
      <PopoverContent aria-labelledby="popover-dimensions-title" className="grid gap-3">
        <h2 id="popover-dimensions-title" className="text-sm font-medium">
          Dimensions
        </h2>
        <TextField label="Width" defaultValue="100%" />
        <TextField label="Height" defaultValue="25px" />
      </PopoverContent>
    </Popover>
  );
}

export const Default: Story = {
  render: function Render() {
    return <DimensionsPopover />;
  },
};

export const Open: Story = {
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="h-96">
        <Story />
      </div>
    ),
  ],
  render: function Render() {
    return <DimensionsPopover defaultOpen />;
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="h-96">
        <Story />
      </div>
    ),
  ],
  render: function Render() {
    return <DimensionsPopover defaultOpen />;
  },
};
