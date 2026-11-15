import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '../badge';
import { Button } from '../button';
import { TextField } from '../text-field';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { className: 'w-80' },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render(args) {
    return (
      <Card {...args}>
        <CardHeader>
          <CardTitle>Project Alpha</CardTitle>
          <CardDescription>Updated 2 hours ago</CardDescription>
          <CardAction>
            <Button variant="outline" size="sm">
              Edit
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Track milestones and share progress with your team.</p>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button>Open</Button>
        </CardFooter>
      </Card>
    );
  },
};

export const TitleAsHeading: Story = {
  render: function Render(args) {
    return (
      <Card {...args}>
        <CardHeader>
          <CardTitle asChild>
            <h3>Team members</h3>
          </CardTitle>
          <CardDescription>People with access to this project.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm">12 members</p>
        </CardContent>
      </Card>
    );
  },
};

export const WithBadge: Story = {
  render: function Render(args) {
    return (
      <Card {...args}>
        <CardHeader>
          <CardTitle>Deployment</CardTitle>
          <CardDescription>Production environment</CardDescription>
          <CardAction>
            <Badge variant="secondary">Live</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Last deployed from the main branch.</p>
        </CardContent>
      </Card>
    );
  },
};

export const FormCard: Story = {
  render: function Render(args) {
    return (
      <Card {...args}>
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Enter your email to continue.</CardDescription>
        </CardHeader>
        <CardContent>
          <TextField label="Email" type="email" placeholder="you@example.com" />
        </CardContent>
        <CardFooter>
          <Button className="w-full">Continue</Button>
        </CardFooter>
      </Card>
    );
  },
};

export const Bordered: Story = {
  render: function Render(args) {
    return (
      <Card {...args}>
        <CardHeader className="border-b">
          <CardTitle>Invoice 1042</CardTitle>
          <CardDescription>Due on the 30th</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Total: 240.00</p>
        </CardContent>
        <CardFooter className="justify-end border-t">
          <Button size="sm">Pay now</Button>
        </CardFooter>
      </Card>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render(args) {
    return (
      <Card {...args}>
        <CardHeader>
          <CardTitle>Project Alpha</CardTitle>
          <CardDescription>Updated 2 hours ago</CardDescription>
          <CardAction>
            <Badge variant="secondary">Live</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Track milestones and share progress with your team.</p>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button>Open</Button>
        </CardFooter>
      </Card>
    );
  },
};
