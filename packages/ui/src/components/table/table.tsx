import type * as React from 'react';

import { cn } from '../../lib/cn';
import {
  TableBody as TableBodyPrimitive,
  TableCaption as TableCaptionPrimitive,
  TableCell as TableCellPrimitive,
  TableFooter as TableFooterPrimitive,
  TableHead as TableHeadPrimitive,
  TableHeader as TableHeaderPrimitive,
  TableRow as TableRowPrimitive,
} from '../../primitives/table';

export type TableProps = React.ComponentProps<'table'> & {
  /** Row height and cell padding. Default 'default'. */
  density?: 'default' | 'compact';
  /** Zebra stripes on body rows. */
  striped?: boolean;
  /** Header sticks to the top of the scroll container (give the container a max height via className). */
  stickyHeader?: boolean;
  /**
   * Accessible name for the scroll container. When set, the container becomes a focusable
   * labelled region (role="region", tabIndex=0) so keyboard users can scroll it. Set it for
   * tables that scroll (wide tables, stickyHeader with max height).
   */
  scrollLabel?: string;
  tableClassName?: string;
};

/** `className` targets the scroll container; `tableClassName`, `ref` and other props target the `<table>`. */
function Table({
  className,
  tableClassName,
  density = 'default',
  striped = false,
  stickyHeader = false,
  scrollLabel,
  ...props
}: TableProps) {
  return (
    <div
      data-slot="table-container"
      {...(scrollLabel === undefined
        ? {}
        : {
            role: 'region',
            'aria-label': scrollLabel,
            tabIndex: 0,
          })}
      className={cn(
        'relative w-full overflow-x-auto',
        scrollLabel !== undefined &&
          'rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
        className,
      )}
    >
      <table
        data-slot="table"
        data-density={density}
        data-striped={striped ? true : undefined}
        data-sticky-header={stickyHeader ? true : undefined}
        className={cn('w-full caption-bottom text-sm', tableClassName)}
        {...props}
      />
    </div>
  );
}

export type TableHeaderProps = React.ComponentProps<'thead'>;

function TableHeader({ className, ...props }: TableHeaderProps) {
  return (
    <TableHeaderPrimitive
      className={cn(
        'in-data-[sticky-header=true]:sticky in-data-[sticky-header=true]:top-0 in-data-[sticky-header=true]:z-10 in-data-[sticky-header=true]:bg-background in-data-[sticky-header=true]:shadow-[inset_0_-1px_0_var(--color-border)]',
        className,
      )}
      {...props}
    />
  );
}

export type TableBodyProps = React.ComponentProps<'tbody'>;

function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <TableBodyPrimitive
      className={cn('in-data-[striped=true]:[&>tr:nth-child(even)]:bg-muted/50', className)}
      {...props}
    />
  );
}

export type TableFooterProps = React.ComponentProps<'tfoot'>;

function TableFooter(props: TableFooterProps) {
  return <TableFooterPrimitive {...props} />;
}

export type TableRowProps = React.ComponentProps<'tr'>;

function TableRow(props: TableRowProps) {
  return <TableRowPrimitive {...props} />;
}

export type TableHeadProps = React.ComponentProps<'th'>;

function TableHead({ className, scope = 'col', ...props }: TableHeadProps) {
  return (
    <TableHeadPrimitive
      scope={scope}
      className={cn(
        'in-data-[density=compact]:h-8 in-data-[density=compact]:px-2 in-data-[density=compact]:text-xs',
        className,
      )}
      {...props}
    />
  );
}

export type TableCellProps = React.ComponentProps<'td'>;

function TableCell({ className, ...props }: TableCellProps) {
  return (
    <TableCellPrimitive className={cn('in-data-[density=compact]:py-1', className)} {...props} />
  );
}

export type TableCaptionProps = React.ComponentProps<'caption'>;

function TableCaption(props: TableCaptionProps) {
  return <TableCaptionPrimitive {...props} />;
}

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow };
