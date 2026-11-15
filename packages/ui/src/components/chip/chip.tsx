import { cva, type VariantProps } from 'class-variance-authority';
import { XIcon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../../lib/cn';

// Variant colours are mirrored by `badgeVariants` in `../badge/badge.tsx`; keep them in sync.
const chipVariants = cva(
  'inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent font-medium whitespace-nowrap transition-[color,box-shadow] outline-none has-[button:focus-visible]:border-ring has-[button:focus-visible]:ring-[3px] has-[button:focus-visible]:ring-ring/50 data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        destructive:
          'bg-destructive text-white has-[button:focus-visible]:ring-destructive/20 dark:bg-destructive/60 dark:has-[button:focus-visible]:ring-destructive/40',
        outline: 'border-border text-foreground',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs [&_svg]:size-3',
        md: 'px-3 py-1 text-sm [&_svg]:size-4',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
);

export type ChipProps = Omit<React.ComponentProps<'span'>, 'onClick'> &
  VariantProps<typeof chipVariants> & {
    label: React.ReactNode;
    icon?: React.ReactNode;
    /** Makes the label a toggle button (`aria-pressed` reflects `selected`). */
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    selected?: boolean;
    /** Renders a separate remove button. */
    onDelete?: React.MouseEventHandler<HTMLButtonElement>;
    /** Accessible name of the remove button. Defaults to "Remove". */
    deleteLabel?: string;
    disabled?: boolean;
  };

const interactiveClassName =
  'rounded-full outline-none transition-colors hover:bg-foreground/10 focus-visible:bg-foreground/10';

function Chip({
  className,
  variant = 'default',
  size = 'md',
  label,
  icon,
  onClick,
  selected = false,
  onDelete,
  deleteLabel = 'Remove',
  disabled = false,
  ...props
}: ChipProps) {
  return (
    <span
      data-slot="chip"
      data-variant={variant}
      data-size={size}
      data-selected={selected ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      className={cn(chipVariants({ variant, size }), selected && 'ring-2 ring-ring', className)}
      {...props}
    >
      {onClick ? (
        <button
          type="button"
          data-slot="chip-label"
          aria-pressed={selected}
          disabled={disabled}
          onClick={onClick}
          className={cn('inline-flex items-center gap-1', interactiveClassName, 'px-0.5')}
        >
          {icon}
          {label}
        </button>
      ) : (
        <span data-slot="chip-label" className="inline-flex items-center gap-1">
          {icon}
          {label}
        </span>
      )}
      {onDelete ? (
        <button
          type="button"
          data-slot="chip-delete"
          aria-label={deleteLabel}
          disabled={disabled}
          onClick={onDelete}
          className={cn('inline-flex items-center justify-center p-0.5', interactiveClassName)}
        >
          <XIcon aria-hidden="true" />
        </button>
      ) : null}
    </span>
  );
}

export { Chip, chipVariants };
