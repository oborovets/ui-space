// Based on shadcn/ui new-york-v4 breadcrumb, synced 2026-11-16
// Local edits: `Breadcrumb` keeps `aria-label="breadcrumb"` but props are spread after it
// (localisable); `BreadcrumbLink` gets a focus ring; `BreadcrumbPage` drops `role="link"` and
// `aria-disabled` (keeps `aria-current="page"`); `BreadcrumbEllipsis` drops the root
// `role="presentation"`/`aria-hidden` (icon is `aria-hidden`) and takes sr-only text from `label`.
import { MoreHorizontal, ChevronRight } from 'lucide-react';
import { Slot } from 'radix-ui';
import type * as React from 'react';

import { cn } from '../../lib/cn';

export type BreadcrumbProps = React.ComponentProps<'nav'>;
export type BreadcrumbListProps = React.ComponentProps<'ol'>;
export type BreadcrumbItemProps = React.ComponentProps<'li'>;
export type BreadcrumbLinkProps = React.ComponentProps<'a'> & {
  /** Render the single child (e.g. a router link) instead of an `<a>`. */
  asChild?: boolean;
};
export type BreadcrumbPageProps = React.ComponentProps<'span'>;
export type BreadcrumbSeparatorProps = React.ComponentProps<'li'>;
export type BreadcrumbEllipsisProps = React.ComponentProps<'span'> & {
  /** Screen-reader text. Default "More". */
  label?: string;
};

/** Pass a localised `aria-label` (default "breadcrumb"). */
function Breadcrumb(props: BreadcrumbProps) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}

function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        'flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground sm:gap-2.5',
        className,
      )}
      {...props}
    />
  );
}

function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn('inline-flex items-center gap-1.5', className)}
      {...props}
    />
  );
}

function BreadcrumbLink({ asChild, className, ...props }: BreadcrumbLinkProps) {
  const Comp = asChild ? Slot.Root : 'a';

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        'rounded-sm transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50',
        className,
      )}
      {...props}
    />
  );
}

function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn('font-normal text-foreground', className)}
      {...props}
    />
  );
}

function BreadcrumbSeparator({ children, className, ...props }: BreadcrumbSeparatorProps) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn('[&>svg]:size-3.5', className)}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  );
}

function BreadcrumbEllipsis({ className, label = 'More', ...props }: BreadcrumbEllipsisProps) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      className={cn('flex size-9 items-center justify-center', className)}
      {...props}
    >
      <MoreHorizontal className="size-4" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
