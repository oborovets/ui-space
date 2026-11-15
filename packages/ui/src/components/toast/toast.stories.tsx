import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import type * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '../button';

import { Toaster, toast } from './toast';

function ToasterHost({ children }: { children: React.ReactNode }) {
  useEffect(
    () => () => {
      toast.dismiss();
    },
    [],
  );

  return (
    <div>
      {children}
      <Toaster />
    </div>
  );
}

const meta = {
  title: 'Components/Toast',
  tags: ['autodocs'],
  parameters: { layout: 'padded', docs: { story: { inline: false, iframeHeight: 360 } } },
  decorators: [
    (Story) => (
      <ToasterHost>
        <Story />
      </ToasterHost>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render() {
    return (
      <Button
        variant="outline"
        onClick={() => {
          toast('Event created', { description: 'Sunday, December 3 at 9:00 AM' });
        }}
      >
        Show toast
      </Button>
    );
  },
};

export const Types: Story = {
  render: function Render() {
    return (
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() => {
            toast.success('Saved');
          }}
        >
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast.info('New version available');
          }}
        >
          Info
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast.warning('Storage almost full');
          }}
        >
          Warning
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast.error('Could not save');
          }}
        >
          Error
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast.loading('Uploading…');
          }}
        >
          Loading
        </Button>
      </div>
    );
  },
};

export const WithAction: Story = {
  render: function Render() {
    return (
      <Button
        variant="outline"
        onClick={() => {
          toast('File deleted', {
            duration: 10000,
            action: {
              label: 'Undo',
              onClick: () => {
                toast.success('Restored');
              },
            },
          });
        }}
      >
        Delete file
      </Button>
    );
  },
};

export const Promise: Story = {
  render: function Render() {
    return (
      <Button
        variant="outline"
        onClick={() => {
          toast.promise(
            new globalThis.Promise<string>((resolve) => {
              setTimeout(() => {
                resolve('Report');
              }, 1500);
            }),
            {
              loading: 'Generating report…',
              success: (name) => `${name} is ready`,
              error: 'Could not generate the report',
            },
          );
        }}
      >
        Generate report
      </Button>
    );
  },
};

export const CloseButton: Story = {
  render: function Render() {
    return (
      <Button
        variant="outline"
        onClick={() => {
          toast('Connection lost', {
            description: 'Retrying in the background.',
            closeButton: true,
            duration: Infinity,
          });
        }}
      >
        Show persistent toast
      </Button>
    );
  },
};

function ShowToast() {
  return (
    <Button
      variant="outline"
      onClick={() => {
        toast('Event created', {
          description: 'Sunday at 9:00',
          duration: Infinity,
          closeButton: true,
          action: { label: 'Undo', onClick: () => undefined },
        });
      }}
    >
      Show toast
    </Button>
  );
}

async function showToastAndWait(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  await waitFor(async () => {
    await expect(canvasElement.querySelector('[data-sonner-toast]')).toBeNull();
  });
  await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }));
  const title = await canvas.findByText('Event created');
  await waitFor(async () => {
    await expect(title.closest('[data-sonner-toast]')).toHaveAttribute('data-mounted', 'true');
  });
  await new globalThis.Promise((resolve) => setTimeout(resolve, 500));
}

export const Visible: Story = {
  tags: ['!autodocs'],
  render: function Render() {
    return <ShowToast />;
  },
  play: async ({ canvasElement }) => {
    await showToastAndWait(canvasElement);
  },
};

export const VisibleDark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return <ShowToast />;
  },
  play: async ({ canvasElement }) => {
    await showToastAndWait(canvasElement);
  },
};
