import type { ReactTable, RowData } from '@tanstack/react-table';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from 'lucide-react';
import { useId } from 'react';

import { Button } from '../button';
import { Select } from '../select';

import type { DataTableFeatures } from './data-table-features';
import type { DataTableLabels } from './data-table-labels';

type DataTablePaginationProps<TData extends RowData> = {
  table: ReactTable<DataTableFeatures, TData>;
  labels: DataTableLabels;
  pageSizeOptions: readonly number[];
  loading: boolean;
  /** Number of selected rows; `undefined` hides the selection summary. */
  selectedCount: number | undefined;
  totalCount: number;
};

export function DataTablePagination<TData extends RowData>({
  table,
  labels,
  pageSizeOptions,
  loading,
  selectedCount,
  totalCount,
}: DataTablePaginationProps<TData>) {
  const pageSizeLabelId = useId();
  const { pageIndex, pageSize } = table.state.pagination;
  const sizes = pageSizeOptions.includes(pageSize)
    ? pageSizeOptions
    : [...pageSizeOptions, pageSize].sort((a, b) => a - b);

  return (
    <nav
      data-slot="data-table-pagination"
      aria-label={labels.pagination}
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm"
    >
      <div className="text-muted-foreground">
        {selectedCount === undefined ? null : labels.selectedCount(selectedCount, totalCount)}
      </div>
      <div className="ml-auto flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="flex items-center gap-2">
          <span id={pageSizeLabelId}>{labels.rowsPerPage}</span>
          <Select
            size="sm"
            aria-labelledby={pageSizeLabelId}
            options={sizes.map((size) => ({ value: String(size), label: String(size) }))}
            value={String(pageSize)}
            onValueChange={(value) => {
              table.setPageSize(Number(value));
            }}
          />
        </div>
        <span aria-live="polite" aria-atomic="true">
          {labels.pageInfo(pageIndex + 1, Math.max(1, table.getPageCount()))}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label={labels.firstPage}
            disabled={loading || !table.getCanPreviousPage()}
            onClick={() => {
              table.firstPage();
            }}
          >
            <ChevronsLeftIcon aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label={labels.previousPage}
            disabled={loading || !table.getCanPreviousPage()}
            onClick={() => {
              table.previousPage();
            }}
          >
            <ChevronLeftIcon aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label={labels.nextPage}
            disabled={loading || !table.getCanNextPage()}
            onClick={() => {
              table.nextPage();
            }}
          >
            <ChevronRightIcon aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label={labels.lastPage}
            disabled={loading || !table.getCanNextPage()}
            onClick={() => {
              table.lastPage();
            }}
          >
            <ChevronsRightIcon aria-hidden="true" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
