// Based on shadcn/ui new-york-v4 skeleton, synced 2026-11-15
// Local edits: `aria-hidden` by default, `motion-reduce:animate-none`, `bg-accent` kept as upstream.
import type * as React from 'react';

import { cn } from '../../lib/cn';

export type SkeletonProps = React.ComponentProps<'div'>;

/**
 * Decorative loading placeholder (`aria-hidden`). Mark the loading container with `aria-busy`
 * and provide a status text (for example a `role="status"` sr-only span that stays mounted).
 */
function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn('animate-pulse rounded-md bg-accent motion-reduce:animate-none', className)}
      {...props}
    />
  );
}

export { Skeleton };
