import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './table';

type Invoice = { id: string; status: string; method: string; amount: number };

const invoices: Invoice[] = [
  { id: 'INV001', status: 'Paid', method: 'Credit Card', amount: 250 },
  { id: 'INV002', status: 'Pending', method: 'PayPal', amount: 150 },
  { id: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: 350 },
  { id: 'INV004', status: 'Paid', method: 'Credit Card', amount: 450 },
  { id: 'INV005', status: 'Paid', method: 'PayPal', amount: 550 },
];

const statuses = ['Paid', 'Pending', 'Unpaid'];
const methods = ['Credit Card', 'PayPal', 'Bank Transfer'];

const manyInvoices: Invoice[] = Array.from({ length: 30 }, (_, index) => ({
  id: `INV${String(index + 1).padStart(3, '0')}`,
  status: statuses[index % 3] ?? 'Paid',
  method: methods[index % 3] ?? 'Credit Card',
  amount: 100 + index * 10,
}));

const total = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);

const wideColumns = Array.from({ length: 12 }, (_, index) => `Column ${String(index + 1)}`);

function formatAmount(amount: number) {
  return `$${amount.toFixed(2)}`;
}

function InvoiceHead() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>Invoice</TableHead>
        <TableHead>Status</TableHead>
        <TableHead>Method</TableHead>
        <TableHead className="text-right">Amount</TableHead>
      </TableRow>
    </TableHeader>
  );
}

function InvoiceRows({ rows = invoices }: { rows?: Invoice[] }) {
  return (
    <TableBody>
      {rows.map((invoice) => (
        <TableRow key={invoice.id}>
          <TableCell className="font-medium">{invoice.id}</TableCell>
          <TableCell>{invoice.status}</TableCell>
          <TableCell>{invoice.method}</TableCell>
          <TableCell className="text-right">{formatAmount(invoice.amount)}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
}

const meta = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Table>
      <TableCaption>A list of recent invoices.</TableCaption>
      <InvoiceHead />
      <InvoiceRows />
    </Table>
  ),
};

export const AriaLabel: Story = {
  render: () => (
    <Table aria-label="Recent invoices">
      <InvoiceHead />
      <InvoiceRows />
    </Table>
  ),
};

export const FooterTotals: Story = {
  render: () => (
    <Table>
      <TableCaption>Invoices with totals.</TableCaption>
      <InvoiceHead />
      <InvoiceRows />
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">{formatAmount(total)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};

export const Compact: Story = {
  render: () => (
    <Table density="compact">
      <TableCaption>Compact invoices.</TableCaption>
      <InvoiceHead />
      <InvoiceRows />
    </Table>
  ),
};

export const Striped: Story = {
  render: () => (
    <Table striped>
      <TableCaption>Striped invoices.</TableCaption>
      <InvoiceHead />
      <InvoiceRows />
    </Table>
  ),
};

export const Empty: Story = {
  render: () => (
    <Table>
      <TableCaption>Invoices (none yet).</TableCaption>
      <InvoiceHead />
      <TableBody>
        <TableRow>
          <TableCell colSpan={4} className="text-center text-muted-foreground">
            No invoices.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

export const WideScrollable: Story = {
  render: () => (
    <div className="max-w-md">
      <Table scrollLabel="Invoices">
        <TableCaption>Wide table that scrolls horizontally.</TableCaption>
        <TableHeader>
          <TableRow>
            {wideColumns.map((column) => (
              <TableHead key={column} className="whitespace-nowrap">
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              {wideColumns.map((column) => (
                <TableCell key={column} className="whitespace-nowrap">
                  {invoice.id} / {column}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
};

export const StickyHeader: Story = {
  render: () => (
    <Table stickyHeader scrollLabel="Invoices" className="max-h-72">
      <TableCaption>Header stays visible while scrolling.</TableCaption>
      <InvoiceHead />
      <InvoiceRows rows={manyInvoices} />
    </Table>
  ),
};

export const RowHeaders: Story = {
  render: () => (
    <Table>
      <TableCaption>Invoices with row headers.</TableCaption>
      <InvoiceHead />
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableHead scope="row">{invoice.id}</TableHead>
            <TableCell>{invoice.status}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell className="text-right">{formatAmount(invoice.amount)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};
