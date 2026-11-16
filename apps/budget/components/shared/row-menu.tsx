'use client';

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@org/ui';
import { EllipsisVertical } from 'lucide-react';
import type { Ref } from 'react';

export type RowMenuItem = {
  key: string;
  label: string;
  destructive?: boolean;
  onSelect: () => void;
};

export function RowMenu({
  label,
  items,
  triggerRef,
}: Readonly<{
  label: string;
  items: readonly RowMenuItem[];
  triggerRef?: Ref<HTMLButtonElement>;
}>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button ref={triggerRef} variant="ghost" size="icon" className="size-11" aria-label={label}>
          <EllipsisVertical aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {items.map((item) => (
          <DropdownMenuItem
            key={item.key}
            variant={item.destructive ? 'destructive' : 'default'}
            onSelect={item.onSelect}
          >
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
