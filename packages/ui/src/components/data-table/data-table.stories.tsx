import type { Meta, StoryObj } from '@storybook/react-vite';
import { EllipsisIcon, SearchIcon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

import { Button } from '../button';
import { ConfirmDialog } from '../confirm-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../dropdown-menu';
import { EmptyState } from '../empty-state';

import { DataTable } from './data-table';
import { createDataTableColumnHelper } from './data-table-features';
import type {
  DataTablePaginationState,
  DataTableRowSelectionState,
  DataTableSortingState,
} from './data-table-features';

type Payment = {
  id: string;
  name: string;
  email: string;
  status: 'paid' | 'pending' | 'failed' | 'refunded';
  amount: number;
  createdAt: string;
};

const statuses: Payment['status'][] = ['paid', 'pending', 'failed', 'refunded'];
const firstNames = ['Ada', 'Grace', 'Alan', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken'];
const lastNames = ['Lovelace', 'Hopper', 'Turing', 'Torvalds', 'Hamilton', 'Ritchie', 'Liskov'];

function createPayments(count: number): Payment[] {
  let seed = 42;
  function next() {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed;
  }

  return Array.from({ length: count }, (_, index) => {
    const first = firstNames[next() % firstNames.length] ?? 'Ada';
    const last = lastNames[next() % lastNames.length] ?? 'Lovelace';
    const day = (next() % 28) + 1;
    const month = (next() % 12) + 1;
    return {
      id: `PAY-${String(index + 1).padStart(3, '0')}`,
      name: `${first} ${last}`,
      email: `${first}.${last}${String(index + 1)}@example.com`.toLowerCase(),
      status: statuses[next() % statuses.length] ?? 'paid',
      amount: (next() % 99000) / 100 + 10,
      createdAt: `2025-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    };
  });
}

const payments = createPayments(57);
const noPayments: Payment[] = [];
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const h = createDataTableColumnHelper<Payment>();

const columns = h.columns([
  h.accessor('id', { header: 'ID' }),
  h.accessor('name', { header: 'Name' }),
  h.accessor('email', { header: 'Email' }),
  h.accessor('status', { header: 'Status' }),
  h.accessor('amount', {
    header: 'Amount',
    meta: { align: 'end', label: 'Amount' },
    cell: (info) => currency.format(info.getValue()),
  }),
  h.accessor('createdAt', { header: 'Created' }),
]);

const manyColumns = h.columns([
  h.accessor('id', { header: 'ID' }),
  h.accessor('name', { header: 'Name' }),
  h.accessor('email', { header: 'Email' }),
  h.accessor('status', { header: 'Status' }),
  h.accessor('amount', {
    header: 'Amount',
    meta: { align: 'end', label: 'Amount' },
    cell: (info) => currency.format(info.getValue()),
  }),
  h.accessor('createdAt', { header: 'Created' }),
  h.accessor((row) => row.name.split(' ')[0] ?? '', { id: 'firstName', header: 'First name' }),
  h.accessor((row) => row.name.split(' ')[1] ?? '', { id: 'lastName', header: 'Last name' }),
  h.accessor((row) => row.email.split('@')[1] ?? '', { id: 'domain', header: 'Domain' }),
  h.accessor((row) => Math.round(row.amount * 0.2), {
    id: 'tax',
    header: 'Tax',
    meta: { align: 'end' },
  }),
  h.accessor((row) => `REF-${row.id.slice(4)}`, { id: 'reference', header: 'Reference' }),
  h.accessor((row) => row.createdAt.slice(0, 4), { id: 'year', header: 'Year' }),
]);

type ServerResult = { rows: Payment[]; total: number };

function fetchPayments(
  sorting: DataTableSortingState,
  pagination: DataTablePaginationState,
  search: string,
): ServerResult {
  const query = search.trim().toLowerCase();
  const filtered = payments.filter(
    (payment) =>
      query === '' ||
      payment.name.toLowerCase().includes(query) ||
      payment.email.toLowerCase().includes(query),
  );
  const sort = sorting[0];
  const sorted = sort
    ? filtered.toSorted((a, b) => {
        const left = a[sort.id as keyof Payment];
        const right = b[sort.id as keyof Payment];
        const result =
          typeof left === 'number' && typeof right === 'number'
            ? left - right
            : String(left).localeCompare(String(right));
        return sort.desc ? -result : result;
      })
    : filtered;
  const start = pagination.pageIndex * pagination.pageSize;
  return { rows: sorted.slice(start, start + pagination.pageSize), total: sorted.length };
}

const meta = {
  title: 'Components/DataTable',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Client: Story = {
  render: function Render() {
    return (
      <DataTable
        columns={columns}
        data={payments}
        getRowId={(row) => row.id}
        caption="Payments"
        enableGlobalFilter
        enableColumnVisibility
        enableRowSelection
      />
    );
  },
};

export const BulkActions: Story = {
  render: function Render() {
    const [data, setData] = useState(payments);
    const [rowSelection, setRowSelection] = useState<DataTableRowSelectionState>({});

    return (
      <DataTable
        columns={columns}
        data={data}
        getRowId={(row) => row.id}
        aria-label="Payments"
        enableRowSelection
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
        toolbar={({ selectedRowIds, clearSelection }) => (
          <Button
            variant="destructive"
            size="sm"
            disabled={selectedRowIds.length === 0}
            onClick={() => {
              setData((current) => current.filter((row) => !selectedRowIds.includes(row.id)));
              clearSelection();
            }}
          >
            Delete ({selectedRowIds.length})
          </Button>
        )}
      />
    );
  },
};

function PaymentActions({
  payment,
  onDelete,
}: {
  payment: Payment;
  onDelete: () => Promise<void>;
}) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            ref={triggerRef}
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${payment.name}`}
          >
            <EllipsisIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>View details</DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => {
              void navigator.clipboard.writeText(payment.id).catch(() => undefined);
            }}
          >
            Copy ID
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => {
              setConfirmOpen(true);
            }}
          >
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        variant="destructive"
        title={`Delete ${payment.name}?`}
        description="This payment will be removed."
        confirmLabel="Delete"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          triggerRef.current?.focus();
        }}
        onConfirm={onDelete}
      />
    </>
  );
}

export const RowActions: Story = {
  render: function Render() {
    const [data, setData] = useState(payments);
    const rowColumns = useMemo(
      () =>
        h.columns([
          ...columns,
          h.display({
            id: 'actions',
            enableHiding: false,
            header: () => <span className="sr-only">Actions</span>,
            meta: { align: 'end', cellClassName: 'w-12' },
            cell: ({ row }) => (
              <PaymentActions
                payment={row.original}
                onDelete={async () => {
                  await new Promise<void>((resolve) => {
                    setTimeout(resolve, 600);
                  });
                  // After the row is removed focus falls to body: acceptable for a story.
                  setData((current) => current.filter((item) => item.id !== row.original.id));
                }}
              />
            ),
          }),
        ]),
      [],
    );

    return (
      <DataTable
        columns={rowColumns}
        data={data}
        getRowId={(row) => row.id}
        caption="Payments"
        enableColumnVisibility
      />
    );
  },
};

export const ServerMode: Story = {
  render: function Render() {
    const [sorting, setSorting] = useState<DataTableSortingState>([]);
    const [pagination, setPagination] = useState<DataTablePaginationState>({
      pageIndex: 0,
      pageSize: 10,
    });
    const [globalFilter, setGlobalFilter] = useState('');
    const [result, setResult] = useState<ServerResult & { key: string }>({
      key: '',
      rows: noPayments,
      total: 0,
    });

    const requestKey = JSON.stringify({ sorting, pagination, globalFilter });
    const loading = result.key !== requestKey;

    useEffect(() => {
      const timer = setTimeout(() => {
        setResult({ key: requestKey, ...fetchPayments(sorting, pagination, globalFilter) });
      }, 600);
      return () => {
        clearTimeout(timer);
      };
    }, [requestKey, sorting, pagination, globalFilter]);

    return (
      <DataTable
        columns={columns}
        data={result.rows}
        getRowId={(row) => row.id}
        aria-label="Payments"
        manual
        rowCount={result.total}
        loading={loading}
        enableGlobalFilter
        sorting={sorting}
        onSortingChange={setSorting}
        pagination={pagination}
        onPaginationChange={setPagination}
        globalFilter={globalFilter}
        onGlobalFilterChange={setGlobalFilter}
      />
    );
  },
};

export const Loading: Story = {
  render: function Render() {
    return <DataTable columns={columns} data={noPayments} aria-label="Payments" loading />;
  },
};

export const Empty: Story = {
  render: function Render() {
    return <DataTable columns={columns} data={noPayments} aria-label="Payments" />;
  },
};

export const CustomEmptyState: Story = {
  render: function Render() {
    return (
      <DataTable
        columns={columns}
        data={noPayments}
        aria-label="Payments"
        emptyState={
          <EmptyState
            size="sm"
            icon={<SearchIcon />}
            title="No payments"
            description="Try another search."
          >
            <Button size="sm" variant="outline">
              Clear search
            </Button>
          </EmptyState>
        }
      />
    );
  },
};

export const ManyColumns: Story = {
  render: function Render() {
    return (
      <div className="max-w-xl">
        <DataTable
          columns={manyColumns}
          data={payments}
          aria-label="Payments"
          scrollLabel="Payments"
          tableClassName="min-w-[64rem]"
        />
      </div>
    );
  },
};

export const CompactStriped: Story = {
  render: function Render() {
    return (
      <DataTable
        columns={columns}
        data={payments}
        aria-label="Payments"
        density="compact"
        striped
      />
    );
  },
};

export const CustomLabels: Story = {
  render: function Render() {
    return (
      <DataTable
        columns={columns}
        data={payments}
        getRowId={(row) => row.id}
        aria-label="Платежі"
        enableGlobalFilter
        enableColumnVisibility
        enableRowSelection
        labels={{
          search: 'Пошук',
          searchPlaceholder: 'Пошук...',
          columns: 'Стовпці',
          toggleColumns: 'Перемкнути стовпці',
          selectAll: 'Вибрати всі рядки на сторінці',
          selectRow: 'Вибрати рядок',
          pagination: 'Пагінація',
          rowsPerPage: 'Рядків на сторінці',
          firstPage: 'Перша сторінка',
          previousPage: 'Попередня сторінка',
          nextPage: 'Наступна сторінка',
          lastPage: 'Остання сторінка',
          pageInfo: (page, pageCount) => `Сторінка ${String(page)} з ${String(pageCount)}`,
          selectedCount: (selected, total) => `Вибрано ${String(selected)} з ${String(total)}.`,
          loading: 'Завантаження...',
          noResults: 'Нічого не знайдено.',
        }}
      />
    );
  },
};
