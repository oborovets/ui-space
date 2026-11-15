import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';
import { TextField } from '../text-field';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog';

const meta = {
  title: 'Components/Dialog',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function EditProfile({
  defaultOpen,
  showCloseButton,
  closeLabel,
}: {
  defaultOpen?: boolean;
  showCloseButton?: boolean;
  closeLabel?: string;
}) {
  return (
    <Dialog defaultOpen={defaultOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Edit profile</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={showCloseButton} closeLabel={closeLabel}>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here.</DialogDescription>
        </DialogHeader>
        <TextField label="Name" defaultValue="Ada Lovelace" />
        <TextField label="Username" defaultValue="@ada" />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export const Default: Story = {
  render: function Render() {
    return <EditProfile />;
  },
};

export const Open: Story = {
  tags: ['!autodocs'],
  render: function Render() {
    return <EditProfile defaultOpen />;
  },
};

export const LongContent: Story = {
  tags: ['!autodocs'],
  render: function Render() {
    return (
      <Dialog defaultOpen>
        <DialogTrigger asChild>
          <Button variant="outline">Terms</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Terms of service</DialogTitle>
            <DialogDescription>Scroll to read the whole text.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 text-sm">
            {Array.from({ length: 30 }, (_, index) => (
              <p key={index}>
                Paragraph {index + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            ))}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button>Accept</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  },
};

export const WithoutCloseButton: Story = {
  render: function Render() {
    return <EditProfile showCloseButton={false} />;
  },
};

export const HiddenTitle: Story = {
  render: function Render() {
    return (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Open</Button>
        </DialogTrigger>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle className="sr-only">Quick note</DialogTitle>
          <TextField label="Note" />
        </DialogContent>
      </Dialog>
    );
  },
};

export const CustomCloseLabel: Story = {
  render: function Render() {
    return <EditProfile closeLabel="Zavrit" />;
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return <EditProfile defaultOpen />;
  },
};
