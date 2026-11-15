// Based on shadcn/ui new-york-v4 spinner, synced 2026-11-15
// Local edits: cva sizes, `role="status"` + `label`, decorative mode via `aria-hidden`, `data-slot`/`data-size`.
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2Icon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../../lib/cn';

const spinnerVariants = cva('animate-spin', {
  variants: {
    size: {
      sm: 'size-3',
      default: 'size-4',
      lg: 'size-6',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

export type SpinnerProps = Omit<React.ComponentProps<'svg'>, 'children'> &
  VariantProps<typeof spinnerVariants> & {
    /** Accessible name (`role="status"`). Default 'Loading'. Ignored when `aria-hidden`. */
    label?: string;
  };

/**
 * Indeterminate progress indicator. It keeps spinning under `prefers-reduced-motion`
 * (essential progress). Pass `aria-hidden` when the surrounding control already announces
 * the busy state. `size={null}`: no size class, sized by the parent (used by Button).
 */
function Spinner({ className, size, label = 'Loading', ...props }: SpinnerProps) {
  const decorative = Boolean(props['aria-hidden']);

  return (
    <Loader2Icon
      data-slot="spinner"
      data-size={size ?? undefined}
      role={decorative ? undefined : 'status'}
      aria-label={decorative ? undefined : label}
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    />
  );
}

export { Spinner };
