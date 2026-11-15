import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from './avatar';

const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="gray"/><circle cx="20" cy="15" r="7" fill="white"/><rect x="8" y="26" width="24" height="14" rx="7" fill="white"/></svg>';
const imageSrc = `data:image/svg+xml,${encodeURIComponent(svg)}`;

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render() {
    return (
      <Avatar label="Jane Doe">
        <AvatarImage src={imageSrc} />
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    );
  },
};

export const Fallback: Story = {
  render: function Render() {
    return (
      <Avatar label="Jane Doe">
        <AvatarImage src="/missing-avatar.png" />
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    );
  },
};

export const Sizes: Story = {
  render: function Render() {
    return (
      <div className="flex items-center gap-3">
        <Avatar size="sm" label="Small avatar">
          <AvatarFallback>S</AvatarFallback>
        </Avatar>
        <Avatar label="Default avatar">
          <AvatarFallback>D</AvatarFallback>
        </Avatar>
        <Avatar size="lg" label="Large avatar">
          <AvatarFallback>L</AvatarFallback>
        </Avatar>
      </div>
    );
  },
};

export const Decorative: Story = {
  render: function Render() {
    return (
      <div className="flex items-center gap-2 text-sm">
        <Avatar>
          <AvatarImage src={imageSrc} />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <span>Jane Doe</span>
      </div>
    );
  },
};

export const Group: Story = {
  render: function Render() {
    return (
      <AvatarGroup>
        <Avatar label="Jane Doe">
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <Avatar label="Sam Lee">
          <AvatarFallback>SL</AvatarFallback>
        </Avatar>
        <Avatar label="Ana Ruiz">
          <AvatarFallback>AR</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>
          +3<span className="sr-only"> more people</span>
        </AvatarGroupCount>
      </AvatarGroup>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return (
      <div className="flex items-center gap-4">
        <Avatar label="Jane Doe">
          <AvatarImage src={imageSrc} />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <Avatar label="Sam Lee">
          <AvatarFallback>SL</AvatarFallback>
        </Avatar>
        <AvatarGroup>
          <Avatar label="Ana Ruiz">
            <AvatarFallback>AR</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>
            +3<span className="sr-only"> more people</span>
          </AvatarGroupCount>
        </AvatarGroup>
      </div>
    );
  },
};
