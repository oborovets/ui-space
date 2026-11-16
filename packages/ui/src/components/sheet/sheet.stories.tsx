import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';
import { Select } from '../select';
import { TextField } from '../text-field';

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet';

const meta = {
  title: 'Components/Sheet',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function SideSheet({
  side,
  defaultOpen,
  showCloseButton,
  closeLabel,
  title = 'Edit profile',
  description = 'Make changes to your profile here.',
}: {
  side?: 'top' | 'right' | 'bottom' | 'left';
  defaultOpen?: boolean;
  showCloseButton?: boolean;
  closeLabel?: string;
  title?: string;
  description?: string;
}) {
  return (
    <Sheet defaultOpen={defaultOpen}>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent side={side} showCloseButton={showCloseButton} closeLabel={closeLabel}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 px-4">
          <TextField label="Name" defaultValue="Ada Lovelace" />
          <TextField label="Username" defaultValue="@ada" />
        </div>
        <SheetFooter>
          {showCloseButton === false ? (
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          ) : null}
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export const Right: Story = {
  tags: ['!autodocs'],
  render: function Render() {
    return <SideSheet side="right" defaultOpen />;
  },
};

export const LeftNavigation: Story = {
  tags: ['!autodocs'],
  render: function Render() {
    return (
      <Sheet defaultOpen>
        <SheetTrigger asChild>
          <Button variant="outline">Menu</Button>
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Navigation</SheetTitle>
            <SheetDescription>Go to another section.</SheetDescription>
          </SheetHeader>
          <nav aria-label="Main" className="grid gap-1 px-4">
            {['Overview', 'Transactions', 'Budgets', 'Settings'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-md px-3 py-2 text-sm hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                {item}
              </a>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    );
  },
};

export const Top: Story = {
  tags: ['!autodocs'],
  render: function Render() {
    return (
      <SideSheet
        side="top"
        defaultOpen
        title="Notifications"
        description="You have no new notifications."
      />
    );
  },
};

export const BottomForm: Story = {
  tags: ['!autodocs'],
  render: function Render() {
    return (
      <Sheet defaultOpen>
        <SheetTrigger asChild>
          <Button>Add transaction</Button>
        </SheetTrigger>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Add transaction</SheetTitle>
            <SheetDescription>Record an income or an expense.</SheetDescription>
          </SheetHeader>
          <div className="grid gap-4 px-4">
            <TextField label="Amount" inputMode="decimal" />
            <Select
              label="Category"
              placeholder="Pick a category"
              options={[
                { value: 'food', label: 'Food' },
                { value: 'transport', label: 'Transport' },
                { value: 'home', label: 'Home' },
              ]}
            />
          </div>
          <SheetFooter>
            <Button>Save</Button>
            <SheetClose asChild>
              <Button variant="outline">Cancel</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );
  },
};

export const WithoutCloseButton: Story = {
  render: function Render() {
    return <SideSheet showCloseButton={false} />;
  },
};

export const CustomCloseLabel: Story = {
  render: function Render() {
    return (
      <SideSheet closeLabel="Закрити" title="Профіль" description="Змініть дані профілю тут." />
    );
  },
};

export const LongContent: Story = {
  tags: ['!autodocs'],
  render: function Render() {
    return (
      <Sheet defaultOpen>
        <SheetTrigger asChild>
          <Button variant="outline">Terms</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Terms of service</SheetTitle>
            <SheetDescription>Scroll to read the whole text.</SheetDescription>
          </SheetHeader>
          <div className="grid gap-3 px-4 text-sm">
            {Array.from({ length: 30 }, (_, index) => (
              <p key={index}>
                Paragraph {index + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            ))}
          </div>
          <SheetFooter>
            <SheetClose asChild>
              <Button>Accept</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return <SideSheet defaultOpen />;
  },
};
