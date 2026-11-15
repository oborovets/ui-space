import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button';

import { ConfirmDialog } from './confirm-dialog';

const meta = {
  title: 'Components/ConfirmDialog',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

export const Default: Story = {
  render: function Render() {
    return (
      <ConfirmDialog
        trigger={<Button variant="outline">Publish</Button>}
        title="Publish changes?"
        description="Your changes will be visible to everyone."
        confirmLabel="Publish"
        onConfirm={() => undefined}
      />
    );
  },
};

export const Destructive: Story = {
  tags: ['!autodocs'],
  render: function Render() {
    return (
      <ConfirmDialog
        defaultOpen
        trigger={<Button variant="destructive">Delete project</Button>}
        variant="destructive"
        title="Delete project?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => undefined}
      />
    );
  },
};

export const AsyncSuccess: Story = {
  render: function Render() {
    return (
      <ConfirmDialog
        trigger={<Button variant="outline">Archive</Button>}
        title="Archive project?"
        description="Confirm resolves after one second."
        confirmLabel="Archive"
        onConfirm={() => wait(1000)}
      />
    );
  },
};

export const AsyncError: Story = {
  render: function Render() {
    const [error, setError] = useState<string>();
    return (
      <ConfirmDialog
        trigger={<Button variant="outline">Archive</Button>}
        title="Archive project?"
        description="Confirm fails after one second and the dialog stays open."
        confirmLabel="Archive"
        onOpenChange={() => {
          setError(undefined);
        }}
        onConfirm={async () => {
          setError(undefined);
          try {
            await wait(1000);
            throw new Error('Server unavailable. Try again.');
          } catch (caught) {
            setError(caught instanceof Error ? caught.message : 'Something went wrong.');
            throw caught;
          }
        }}
      >
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </ConfirmDialog>
    );
  },
};

export const Controlled: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button
          variant="outline"
          onClick={() => {
            setOpen(true);
          }}
        >
          Open from outside
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          title="Controlled dialog"
          description={`open = ${String(open)}`}
          onConfirm={() => undefined}
        />
      </>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return (
      <ConfirmDialog
        defaultOpen
        variant="destructive"
        title="Delete project?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => undefined}
      />
    );
  },
};
