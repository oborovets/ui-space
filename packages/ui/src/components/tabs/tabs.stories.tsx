import type { Meta, StoryObj } from '@storybook/react-vite';
import { BellIcon, UserIcon } from 'lucide-react';
import { useState } from 'react';

import { Button } from '../button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../card';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

function Panel({ title }: { title: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Manage your {title.toLowerCase()} settings.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">Content for {title.toLowerCase()}.</p>
      </CardContent>
    </Card>
  );
}

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render() {
    return (
      <div className="w-96">
        <Tabs defaultValue="account">
          <TabsList aria-label="Settings">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Panel title="Account" />
          </TabsContent>
          <TabsContent value="password">
            <Panel title="Password" />
          </TabsContent>
          <TabsContent value="team">
            <Panel title="Team" />
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};

export const Controlled: Story = {
  render: function Render() {
    const [value, setValue] = useState('account');

    return (
      <div className="flex w-96 flex-col gap-3">
        <Button
          variant="outline"
          onClick={() => {
            setValue('team');
          }}
        >
          Go to Team
        </Button>
        <Tabs value={value} onValueChange={setValue}>
          <TabsList aria-label="Settings">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Panel title="Account" />
          </TabsContent>
          <TabsContent value="password">
            <Panel title="Password" />
          </TabsContent>
          <TabsContent value="team">
            <Panel title="Team" />
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};

export const Line: Story = {
  render: function Render() {
    return (
      <div className="w-96">
        <Tabs defaultValue="account">
          <TabsList aria-label="Settings" variant="line">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Panel title="Account" />
          </TabsContent>
          <TabsContent value="password">
            <Panel title="Password" />
          </TabsContent>
          <TabsContent value="team">
            <Panel title="Team" />
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};

export const Vertical: Story = {
  render: function Render() {
    return (
      <div className="w-[32rem]">
        <Tabs defaultValue="account" orientation="vertical">
          <TabsList aria-label="Settings">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Panel title="Account" />
          </TabsContent>
          <TabsContent value="password">
            <Panel title="Password" />
          </TabsContent>
          <TabsContent value="team">
            <Panel title="Team" />
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};

export const ManualActivation: Story = {
  render: function Render() {
    return (
      <div className="w-96">
        <Tabs defaultValue="account" activationMode="manual">
          <TabsList aria-label="Settings">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Panel title="Account" />
          </TabsContent>
          <TabsContent value="password">
            <Panel title="Password" />
          </TabsContent>
          <TabsContent value="team">
            <Panel title="Team" />
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};

export const DisabledTab: Story = {
  render: function Render() {
    return (
      <div className="w-96">
        <Tabs defaultValue="account">
          <TabsList aria-label="Settings">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password" disabled>
              Password
            </TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Panel title="Account" />
          </TabsContent>
          <TabsContent value="password">
            <Panel title="Password" />
          </TabsContent>
          <TabsContent value="team">
            <Panel title="Team" />
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};

export const WithIcons: Story = {
  render: function Render() {
    return (
      <div className="w-96">
        <Tabs defaultValue="profile">
          <TabsList aria-label="Account sections">
            <TabsTrigger value="profile">
              <UserIcon aria-hidden="true" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <BellIcon aria-hidden="true" />
              Notifications
            </TabsTrigger>
          </TabsList>
          <TabsContent value="profile">
            <Panel title="Profile" />
          </TabsContent>
          <TabsContent value="notifications">
            <Panel title="Notifications" />
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};

export const ManyTabs: Story = {
  render: function Render() {
    return (
      <div className="w-80">
        <Tabs defaultValue="t1">
          <TabsList aria-label="Sections" className="max-w-full justify-start overflow-x-auto">
            <TabsTrigger value="t1">Section 1</TabsTrigger>
            <TabsTrigger value="t2">Section 2</TabsTrigger>
            <TabsTrigger value="t3">Section 3</TabsTrigger>
            <TabsTrigger value="t4">Section 4</TabsTrigger>
            <TabsTrigger value="t5">Section 5</TabsTrigger>
            <TabsTrigger value="t6">Section 6</TabsTrigger>
            <TabsTrigger value="t7">Section 7</TabsTrigger>
            <TabsTrigger value="t8">Section 8</TabsTrigger>
            <TabsTrigger value="t9">Section 9</TabsTrigger>
            <TabsTrigger value="t10">Section 10</TabsTrigger>
            <TabsTrigger value="t11">Section 11</TabsTrigger>
            <TabsTrigger value="t12">Section 12</TabsTrigger>
          </TabsList>
          <TabsContent value="t1">
            <Panel title="Section 1" />
          </TabsContent>
          <TabsContent value="t2">
            <Panel title="Section 2" />
          </TabsContent>
          <TabsContent value="t3">
            <Panel title="Section 3" />
          </TabsContent>
          <TabsContent value="t4">
            <Panel title="Section 4" />
          </TabsContent>
          <TabsContent value="t5">
            <Panel title="Section 5" />
          </TabsContent>
          <TabsContent value="t6">
            <Panel title="Section 6" />
          </TabsContent>
          <TabsContent value="t7">
            <Panel title="Section 7" />
          </TabsContent>
          <TabsContent value="t8">
            <Panel title="Section 8" />
          </TabsContent>
          <TabsContent value="t9">
            <Panel title="Section 9" />
          </TabsContent>
          <TabsContent value="t10">
            <Panel title="Section 10" />
          </TabsContent>
          <TabsContent value="t11">
            <Panel title="Section 11" />
          </TabsContent>
          <TabsContent value="t12">
            <Panel title="Section 12" />
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return (
      <div className="flex w-96 flex-col gap-6">
        <Tabs defaultValue="account">
          <TabsList aria-label="Settings">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Panel title="Account" />
          </TabsContent>
          <TabsContent value="password">
            <Panel title="Password" />
          </TabsContent>
          <TabsContent value="team">
            <Panel title="Team" />
          </TabsContent>
        </Tabs>
        <Tabs defaultValue="account">
          <TabsList aria-label="Settings" variant="line">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Panel title="Account" />
          </TabsContent>
          <TabsContent value="password">
            <Panel title="Password" />
          </TabsContent>
          <TabsContent value="team">
            <Panel title="Team" />
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};
