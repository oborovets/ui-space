import type { Header, RowData } from '@tanstack/react-table';
import { FlexRender } from '@tanstack/react-table';
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from 'lucide-react';

import { cn } from '../../lib/cn';
import { Button } from '../button';
import { TableHead } from '../table';

import type { DataTableColumnMeta, DataTableFeatures } from './data-table-features';

export function alignClassName(align: DataTableColumnMeta['align']) {
  if (align === 'end') {
    return 'text-right';
  }
  return align === 'center' ? 'text-center' : undefined;
}

function getAriaSort(sorted: false | 'asc' | 'desc') {
  if (!sorted) {
    return undefined;
  }
  return sorted === 'asc' ? 'ascending' : 'descending';
}

function SortIcon({ sorted }: { sorted: false | 'asc' | 'desc' }) {
  if (sorted === 'asc') {
    return <ArrowUpIcon />;
  }
  return sorted === 'desc' ? <ArrowDownIcon /> : <ChevronsUpDownIcon />;
}

type DataTableColumnHeaderProps<TData extends RowData> = {
  header: Header<DataTableFeatures, TData>;
  loading: boolean;
};

export function DataTableColumnHeader<TData extends RowData>({
  header,
  loading,
}: DataTableColumnHeaderProps<TData>) {
  const { column } = header;
  const meta = column.columnDef.meta;
  const canSort = column.getCanSort();
  const sorted = column.getIsSorted();
  const content = <FlexRender header={header} />;

  return (
    <TableHead
      data-slot="data-table-column-header"
      colSpan={header.colSpan}
      aria-sort={canSort ? getAriaSort(sorted) : undefined}
      className={cn(alignClassName(meta?.align), meta?.headerClassName)}
    >
      {canSort ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={loading}
          className={meta?.align === 'end' ? '-mr-2' : '-ml-2'}
          onClick={column.getToggleSortingHandler()}
          endIcon={<SortIcon sorted={sorted} />}
        >
          {content}
        </Button>
      ) : (
        content
      )}
    </TableHead>
  );
}
