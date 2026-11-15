// Based on shadcn/ui new-york-v4 empty, synced 2026-11-15
// Local edits: compound parts collapsed into one convenience component, `titleAs`, `size`,
// decorative media wrapper (`aria-hidden`), no title colour class.
import type * as React from 'react';

import { cn } from '../../lib/cn';

export type EmptyStateProps = Omit<React.ComponentProps<'div'>, 'title'> & {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Decorative icon (wrapper is aria-hidden). */
  icon?: React.ReactNode;
  /** Element for the title. Default 'div'; use a heading when it heads a page section. */
  titleAs?: 'div' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** Default 'default'; 'sm' for tables, cards and popovers. */
  size?: 'default' | 'sm';
  /** Actions (buttons, links), rendered below the text. */
  children?: React.ReactNode;
};

/** Placeholder for "nothing to show". Not a live region. */
function EmptyState({
  title,
  description,
  icon,
  titleAs: Title = 'div',
  size = 'default',
  className,
  children,
  ...props
}: EmptyStateProps) {
  const small = size === 'sm';

  return (
    <div
      data-slot="empty-state"
      data-size={size}
      className={cn(
        'flex min-w-0 flex-1 flex-col items-center justify-center rounded-lg border-dashed text-center text-balance',
        small ? 'gap-4 p-4' : 'gap-6 p-6 md:p-12',
        className,
      )}
      {...props}
    >
      <div data-slot="empty-state-header" className="flex max-w-sm flex-col items-center gap-2">
        {icon ? (
          <div
            data-slot="empty-state-media"
            aria-hidden="true"
            className={cn(
              'mb-2 flex shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0',
              small
                ? "size-8 [&_svg:not([class*='size-'])]:size-4"
                : "size-10 [&_svg:not([class*='size-'])]:size-6",
            )}
          >
            {icon}
          </div>
        ) : null}
        <Title
          data-slot="empty-state-title"
          className={small ? 'text-sm font-medium' : 'text-lg font-medium tracking-tight'}
        >
          {title}
        </Title>
        {description ? (
          <div
            data-slot="empty-state-description"
            className="text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary"
          >
            {description}
          </div>
        ) : null}
      </div>
      {children ? (
        <div
          data-slot="empty-state-content"
          className="flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

export { EmptyState };
