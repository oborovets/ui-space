import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from './button';
import { Checkbox } from './checkbox';
import { Select } from './select';
import { TextField } from './text-field';

const meta = {
  title: 'Examples/NativeForm',
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const NativeForm: Story = {
  render: function Render() {
    const [submitted, setSubmitted] = useState<Record<string, string> | null>(null);

    return (
      <form
        className="grid w-80 gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          const entries = Array.from(new FormData(event.currentTarget).entries());
          setSubmitted(
            Object.fromEntries(
              entries.map(([key, value]) => [key, typeof value === 'string' ? value : value.name]),
            ),
          );
        }}
      >
        <TextField name="email" label="Email" type="email" required />
        <Select
          name="fruit"
          label="Fruit"
          placeholder="Pick a fruit"
          defaultValue="apple"
          options={[
            { value: 'apple', label: 'Apple' },
            { value: 'banana', label: 'Banana' },
          ]}
        />
        <Checkbox name="terms" value="yes" label="Accept terms" defaultChecked />
        <Button type="submit">Submit</Button>
        <pre data-testid="submitted" className="rounded-md bg-muted p-3 text-xs">
          {submitted ? JSON.stringify(submitted, null, 2) : 'Nothing submitted yet'}
        </pre>
      </form>
    );
  },
};
