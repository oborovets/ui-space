import type { Column, ReactTable, RowData } from '@tanstack/react-table';
import { SearchIcon, Settings2Icon } from 'lucide-react';
import type * as React from 'react';

import { Button } from '../button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../dropdown-menu';
import { TextField } from '../text-field';

import type { DataTableFeatures } from './data-table-features';
import type { DataTableLabels } from './data-table-labels';

type DataTableToolbarProps<TData extends RowData> = {
  table: ReactTable<DataTableFeatures, TData>;
  labels: DataTableLabels;
  enableGlobalFilter: boolean;
  enableColumnVisibility: boolean;
  globalFilter: string;
  onGlobalFilterChange: (value: string) => void;
  children?: React.ReactNode;
};

function columnLabel<TData extends RowData>(column: Column<DataTableFeatures, TData>) {
  const { header, meta } = column.columnDef;
  return meta?.label ?? (typeof header === 'string' ? header : column.id);
}

export function DataTableToolbar<TData extends RowData>({
  table,
  labels,
  enableGlobalFilter,
  enableColumnVisibility,
  globalFilter,
  onGlobalFilterChange,
  children,
}: DataTableToolbarProps<TData>) {
  return (
    <div data-slot="data-table-toolbar" className="flex flex-wrap items-center gap-2">
      {enableGlobalFilter ? (
        <TextField
          type="search"
          aria-label={labels.search}
          placeholder={labels.searchPlaceholder}
          startAdornment={<SearchIcon />}
          className="max-w-xs"
          value={globalFilter}
          onChange={(event) => {
            onGlobalFilterChange(event.target.value);
          }}
        />
      ) : null}
      {enableColumnVisibility ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" startIcon={<Settings2Icon />}>
              {labels.columns}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel>{labels.toggleColumns}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {table
              .getAllLeafColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  checked={column.getIsVisible()}
                  onCheckedChange={(value) => {
                    column.toggleVisibility(value);
                  }}
                  onSelect={(event) => {
                    event.preventDefault();
                  }}
                >
                  {columnLabel(column)}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}
      {children === undefined || children === null ? null : (
        <div className="ml-auto flex items-center gap-2">{children}</div>
      )}
    </div>
  );
}
