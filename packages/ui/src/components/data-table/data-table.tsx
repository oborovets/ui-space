import type { Header, OnChangeFn, RowData, TableOptions, Updater } from '@tanstack/react-table';
import { FlexRender, functionalUpdate, useTable } from '@tanstack/react-table';
import { useMemo } from 'react';
import type * as React from 'react';

import { cn } from '../../lib/cn';
import { useControllableState } from '../../lib/use-controllable-state';
import { Checkbox } from '../checkbox';
import { EmptyState } from '../empty-state';
import { Skeleton } from '../skeleton';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHeader,
  TableRow,
  type TableProps,
} from '../table';

import {
  dataTableFeatures,
  type DataTableColumnDef,
  type DataTableColumnVisibilityState,
  type DataTableFeatures,
  type DataTablePaginationState,
  type DataTableRowSelectionState,
  type DataTableSortingState,
} from './data-table-features';
import { defaultLabels, type DataTableLabels } from './data-table-labels';
import { DataTablePagination } from './data-table-pagination';
import { alignClassName, DataTableColumnHeader } from './data-table-sort-header';
import { DataTableToolbar } from './data-table-toolbar';

export type { DataTableLabels } from './data-table-labels';

export type DataTableToolbarContext<TData> = {
  /** Selected rows that are currently loaded (does not include rows of other server pages). */
  selectedRows: TData[];
  /** Ids of all selected rows, including rows of other server pages. */
  selectedRowIds: string[];
  clearSelection: () => void;
};

export type DataTableProps<TData extends RowData> = Omit<
  React.ComponentProps<'div'>,
  'children'
> & {
  /** Keep stable (module scope or `useMemo`); build with `createDataTableColumnHelper`. */
  columns: TableOptions<DataTableFeatures, TData>['columns'];
  /** Keep stable (state or `useMemo`); never derive it inline during render. */
  data: TData[];
  getRowId?: (row: TData, index: number) => string;
  /** Server mode: `data` is the current page, already sorted/filtered. Sets manual pagination, sorting and filtering. */
  manual?: boolean;
  /** Total rows on the server; required with `manual` (drives the page count). */
  rowCount?: number;
  /** Marks the table busy and blocks interaction with the rows and the pager. */
  loading?: boolean;
  /** Default true. */
  enableSorting?: boolean;
  /** Default false. Multi-sort is applied with Shift+click. */
  enableMultiSort?: boolean;
  sorting?: DataTableSortingState;
  defaultSorting?: DataTableSortingState;
  onSortingChange?: (sorting: DataTableSortingState) => void;
  /** Default true. `false` shows all rows without a pager. */
  enablePagination?: boolean;
  pagination?: DataTablePaginationState;
  /** Default `{ pageIndex: 0, pageSize: 10 }`. */
  defaultPagination?: DataTablePaginationState;
  onPaginationChange?: (pagination: DataTablePaginationState) => void;
  /** Default `[10, 20, 50, 100]`. */
  pageSizeOptions?: readonly number[];
  /** Default false. `true` prepends a checkbox column; a function decides per row. */
  enableRowSelection?: boolean | ((row: TData) => boolean);
  rowSelection?: DataTableRowSelectionState;
  defaultRowSelection?: DataTableRowSelectionState;
  onRowSelectionChange?: (rowSelection: DataTableRowSelectionState) => void;
  /** Accessible name of a row checkbox. Keep stable (module scope or `useCallback`). */
  selectRowLabel?: (row: TData) => string;
  /** Default false. `true` shows the "Columns" menu. */
  enableColumnVisibility?: boolean;
  columnVisibility?: DataTableColumnVisibilityState;
  defaultColumnVisibility?: DataTableColumnVisibilityState;
  onColumnVisibilityChange?: (columnVisibility: DataTableColumnVisibilityState) => void;
  /** Default false. `true` shows a search field. */
  enableGlobalFilter?: boolean;
  globalFilter?: string;
  defaultGlobalFilter?: string;
  onGlobalFilterChange?: (globalFilter: string) => void;
  /** Rendered at the right side of the toolbar. */
  toolbar?: (context: DataTableToolbarContext<TData>) => React.ReactNode;
  /** Shown instead of rows when there is nothing to display. */
  emptyState?: React.ReactNode;
  labels?: Partial<DataTableLabels>;
  caption?: React.ReactNode;
  /** Accessible name of the `<table>` (not of the root element). */
  'aria-label'?: string;
  density?: TableProps['density'];
  striped?: boolean;
  stickyHeader?: boolean;
  scrollLabel?: string;
  tableClassName?: string;
};

const defaultSorting: DataTableSortingState = [];
const defaultPagination: DataTablePaginationState = { pageIndex: 0, pageSize: 10 };
const defaultPageSizeOptions: readonly number[] = [10, 20, 50, 100];
const defaultRowSelection: DataTableRowSelectionState = {};
const defaultColumnVisibility: DataTableColumnVisibilityState = {};
const skeletonRowLimit = 5;

function getHeaderCheckedState(all: boolean, some: boolean) {
  if (all) {
    return true;
  }
  return some ? 'indeterminate' : false;
}

function createSelectColumn<TData extends RowData>(
  labels: Pick<DataTableLabels, 'selectAll' | 'selectRow'>,
  selectRowLabel: ((row: TData) => string) | undefined,
): DataTableColumnDef<TData> {
  return {
    id: 'select',
    enableSorting: false,
    enableHiding: false,
    enableGlobalFilter: false,
    meta: { headerClassName: 'w-10', cellClassName: 'w-10' },
    header: ({ table }) => (
      <Checkbox
        aria-label={labels.selectAll}
        checked={getHeaderCheckedState(
          table.getIsAllPageRowsSelected(),
          table.getIsSomePageRowsSelected(),
        )}
        onCheckedChange={(value) => {
          table.toggleAllPageRowsSelected(value === true);
        }}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={selectRowLabel?.(row.original) ?? labels.selectRow}
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(value) => {
          row.toggleSelected(value === true);
        }}
      />
    ),
  };
}

/**
 * Headless-powered data table (TanStack Table v9) with sorting, pagination, row selection,
 * column visibility and a global filter. Selection has no shift-range support.
 */
function DataTable<TData extends RowData>({
  columns,
  data,
  getRowId,
  manual = false,
  rowCount,
  loading = false,
  enableSorting = true,
  enableMultiSort = false,
  sorting: sortingProp,
  defaultSorting: defaultSortingProp = defaultSorting,
  onSortingChange,
  enablePagination = true,
  pagination: paginationProp,
  defaultPagination: defaultPaginationProp = defaultPagination,
  onPaginationChange,
  pageSizeOptions = defaultPageSizeOptions,
  enableRowSelection = false,
  rowSelection: rowSelectionProp,
  defaultRowSelection: defaultRowSelectionProp = defaultRowSelection,
  onRowSelectionChange,
  selectRowLabel,
  enableColumnVisibility = false,
  columnVisibility: columnVisibilityProp,
  defaultColumnVisibility: defaultColumnVisibilityProp = defaultColumnVisibility,
  onColumnVisibilityChange,
  enableGlobalFilter = false,
  globalFilter: globalFilterProp,
  defaultGlobalFilter = '',
  onGlobalFilterChange,
  toolbar,
  emptyState,
  labels: labelsProp,
  caption,
  'aria-label': ariaLabel,
  density,
  striped,
  stickyHeader,
  scrollLabel,
  tableClassName,
  className,
  ...props
}: DataTableProps<TData>) {
  const labels = { ...defaultLabels, ...labelsProp };

  const [sorting, setSorting] = useControllableState({
    value: sortingProp,
    defaultValue: defaultSortingProp,
    onChange: onSortingChange,
  });
  const [pagination, setPagination] = useControllableState({
    value: paginationProp,
    defaultValue: defaultPaginationProp,
    onChange: onPaginationChange,
  });
  const [rowSelection, setRowSelection] = useControllableState({
    value: rowSelectionProp,
    defaultValue: defaultRowSelectionProp,
    onChange: onRowSelectionChange,
  });
  const [columnVisibility, setColumnVisibility] = useControllableState({
    value: columnVisibilityProp,
    defaultValue: defaultColumnVisibilityProp,
    onChange: onColumnVisibilityChange,
  });
  const [globalFilter, setGlobalFilter] = useControllableState({
    value: globalFilterProp,
    defaultValue: defaultGlobalFilter,
    onChange: onGlobalFilterChange,
  });

  const selectionEnabled = enableRowSelection !== false;
  const { selectAll, selectRow } = labels;
  const allColumns = useMemo(
    () =>
      selectionEnabled
        ? [createSelectColumn<TData>({ selectAll, selectRow }, selectRowLabel), ...columns]
        : columns,
    [columns, selectionEnabled, selectAll, selectRow, selectRowLabel],
  );

  function resetPageIndex() {
    if (pagination.pageIndex !== 0) {
      setPagination({ ...pagination, pageIndex: 0 });
    }
  }

  const handleSortingChange: OnChangeFn<DataTableSortingState> = (updater) => {
    setSorting(functionalUpdate(updater, sorting));
    if (manual) {
      resetPageIndex();
    }
  };
  const handlePaginationChange: OnChangeFn<DataTablePaginationState> = (updater) => {
    setPagination(functionalUpdate(updater, pagination));
  };
  const handleRowSelectionChange: OnChangeFn<DataTableRowSelectionState> = (updater) => {
    setRowSelection(functionalUpdate(updater, rowSelection));
  };
  const handleColumnVisibilityChange: OnChangeFn<DataTableColumnVisibilityState> = (updater) => {
    setColumnVisibility(functionalUpdate(updater, columnVisibility));
  };
  const handleGlobalFilterChange = (value: string) => {
    setGlobalFilter(value);
    resetPageIndex();
  };

  const table = useTable({
    features: dataTableFeatures,
    columns: allColumns,
    data,
    getRowId,
    rowCount: manual ? rowCount : undefined,
    manualPagination: manual || !enablePagination,
    manualSorting: manual,
    manualFiltering: manual,
    enableSorting,
    enableMultiSort,
    globalFilterFn: 'includesString',
    enableRowSelection:
      typeof enableRowSelection === 'function'
        ? (row) => enableRowSelection(row.original)
        : enableRowSelection,
    enableSubRowSelection: false,
    state: { sorting, pagination, rowSelection, columnVisibility, globalFilter },
    onSortingChange: handleSortingChange,
    onPaginationChange: handlePaginationChange,
    onRowSelectionChange: handleRowSelectionChange,
    onColumnVisibilityChange: handleColumnVisibilityChange,
    onGlobalFilterChange: (updater: Updater<unknown>) => {
      const next = functionalUpdate(updater, globalFilter);
      handleGlobalFilterChange(typeof next === 'string' ? next : '');
    },
  });

  const rows = table.getRowModel().rows;
  const visibleColumnCount = table.getVisibleLeafColumns().length;
  const selectedRowIds = Object.keys(rowSelection).filter((id) => rowSelection[id]);
  const showToolbar = enableGlobalFilter || enableColumnVisibility || toolbar !== undefined;
  const showSkeleton = loading && rows.length === 0;

  return (
    <div data-slot="data-table" className={cn('grid gap-4', className)} {...props}>
      {showToolbar ? (
        <DataTableToolbar
          table={table}
          labels={labels}
          enableGlobalFilter={enableGlobalFilter}
          enableColumnVisibility={enableColumnVisibility}
          globalFilter={globalFilter}
          onGlobalFilterChange={handleGlobalFilterChange}
        >
          {toolbar?.({
            selectedRows: table.getSelectedRowModel().rows.map((row) => row.original),
            selectedRowIds,
            clearSelection: () => {
              table.resetRowSelection(true);
            },
          })}
        </DataTableToolbar>
      ) : null}
      <Table
        aria-label={ariaLabel}
        aria-busy={loading ? true : undefined}
        density={density}
        striped={striped}
        stickyHeader={stickyHeader}
        scrollLabel={scrollLabel}
        tableClassName={tableClassName}
      >
        {caption === undefined || caption === null ? null : <TableCaption>{caption}</TableCaption>}
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header: Header<DataTableFeatures, TData>) =>
                header.isPlaceholder ? null : (
                  <DataTableColumnHeader key={header.id} header={header} loading={loading} />
                ),
              )}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody
          inert={loading && rows.length > 0 ? true : undefined}
          className={loading && rows.length > 0 ? 'pointer-events-none opacity-60' : undefined}
        >
          {showSkeleton
            ? Array.from(
                { length: Math.min(pagination.pageSize, skeletonRowLimit) },
                (_, rowIndex) => (
                  <TableRow key={rowIndex} aria-hidden="true">
                    {table.getVisibleLeafColumns().map((column) => (
                      <TableCell key={column.id}>
                        <Skeleton className="h-4" />
                      </TableCell>
                    ))}
                  </TableRow>
                ),
              )
            : null}
          {!loading && rows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={visibleColumnCount}
                className="h-24 text-center text-muted-foreground"
              >
                {emptyState ?? <EmptyState size="sm" title={labels.noResults} />}
              </TableCell>
            </TableRow>
          ) : null}
          {rows.map((row) => (
            <TableRow key={row.id} data-state={row.getIsSelected() ? 'selected' : undefined}>
              {row.getVisibleCells().map((cell) => {
                const meta = cell.column.columnDef.meta;
                return (
                  <TableCell
                    key={cell.id}
                    className={cn(alignClassName(meta?.align), meta?.cellClassName)}
                  >
                    <FlexRender cell={cell} />
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <span role="status" className="sr-only">
        {showSkeleton ? labels.loading : null}
      </span>
      {enablePagination ? (
        <DataTablePagination
          table={table}
          labels={labels}
          pageSizeOptions={pageSizeOptions}
          loading={loading}
          selectedCount={selectionEnabled ? selectedRowIds.length : undefined}
          totalCount={manual ? (rowCount ?? 0) : table.getFilteredRowModel().rows.length}
        />
      ) : null}
    </div>
  );
}

export { DataTable };
