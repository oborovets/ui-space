import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleAlertIcon, InfoIcon } from 'lucide-react';
import { useState } from 'react';

import { Button } from '../button';

import { Alert, AlertDescription, AlertTitle } from './alert';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render() {
    return (
      <Alert>
        <InfoIcon />
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
      </Alert>
    );
  },
};

export const Destructive: Story = {
  render: function Render() {
    return (
      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Error: payment failed</AlertTitle>
        <AlertDescription>Check your card details and try again.</AlertDescription>
      </Alert>
    );
  },
};

export const WithoutIcon: Story = {
  render: function Render() {
    return (
      <Alert>
        <AlertTitle>Scheduled maintenance</AlertTitle>
        <AlertDescription>The service is unavailable on Sunday from 2:00 to 3:00.</AlertDescription>
      </Alert>
    );
  },
};

export const TitleAsHeading: Story = {
  render: function Render() {
    return (
      <Alert>
        <InfoIcon />
        <AlertTitle asChild>
          <h2>New version available</h2>
        </AlertTitle>
        <AlertDescription>Reload the page to get the latest changes.</AlertDescription>
      </Alert>
    );
  },
};

export const Live: Story = {
  render: function Render() {
    const [failed, setFailed] = useState(false);

    return (
      <div className="grid gap-4">
        <div>
          <Button
            variant="outline"
            onClick={() => {
              setFailed((value) => !value);
            }}
          >
            Toggle error
          </Button>
        </div>
        <div>
          {failed ? (
            <Alert variant="destructive" role="alert">
              <CircleAlertIcon />
              <AlertTitle>Error: could not save</AlertTitle>
              <AlertDescription>Try again in a few minutes.</AlertDescription>
            </Alert>
          ) : null}
        </div>
      </div>
    );
  },
};

export const WithAction: Story = {
  render: function Render() {
    return (
      <Alert>
        <InfoIcon />
        <AlertTitle>Update available</AlertTitle>
        <AlertDescription>
          <p>A new version is ready to install.</p>
          <Button size="sm" variant="outline">
            Install now
          </Button>
        </AlertDescription>
      </Alert>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return (
      <div className="grid gap-4">
        <Alert>
          <InfoIcon />
          <AlertTitle>Heads up</AlertTitle>
          <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>Error: payment failed</AlertTitle>
          <AlertDescription>Check your card details and try again.</AlertDescription>
        </Alert>
      </div>
    );
  },
};
