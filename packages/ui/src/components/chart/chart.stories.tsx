import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../table';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ChartContainer,
  ChartLabel,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  LabelList,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from './index';
import type { ChartConfig } from './index';

const meta = {
  title: 'Components/Chart',
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const expenses = [
  { category: 'food', amount: 12400, fill: 'var(--color-food)' },
  { category: 'transport', amount: 4300, fill: 'var(--color-transport)' },
  { category: 'home', amount: 9800, fill: 'var(--color-home)' },
  { category: 'fun', amount: 3100, fill: 'var(--color-fun)' },
];
const expensesTotal = expenses.reduce((sum, item) => sum + item.amount, 0);

const expensesConfig = {
  amount: { label: 'Amount' },
  food: { label: 'Food', color: 'var(--chart-1)' },
  transport: { label: 'Transport', color: 'var(--chart-2)' },
  home: { label: 'Home', color: 'var(--chart-3)' },
  fun: { label: 'Fun', color: 'var(--chart-4)' },
} satisfies ChartConfig;

const months = [
  { month: 'Jun', income: 42000, expense: 31000, balance: 11000 },
  { month: 'Jul', income: 45000, expense: 36500, balance: 19500 },
  { month: 'Aug', income: 43000, expense: 39800, balance: 22700 },
  { month: 'Sep', income: 47000, expense: 33200, balance: 36500 },
  { month: 'Oct', income: 46000, expense: 41000, balance: 41500 },
  { month: 'Nov', income: 48500, expense: 29600, balance: 60400 },
];

const incomeExpenseConfig = {
  income: { label: 'Income', color: 'var(--chart-2)' },
  expense: { label: 'Expense', color: 'var(--chart-5)' },
} satisfies ChartConfig;

const balanceConfig = {
  balance: { label: 'Balance', color: 'var(--chart-1)' },
} satisfies ChartConfig;

const members = [
  { member: 'Olena', spent: 15200 },
  { member: 'Andrii', spent: 11800 },
  { member: 'Sofiia', spent: 5400 },
  { member: 'Max', spent: 2300 },
];

const membersConfig = {
  spent: { label: 'Spent', color: 'var(--chart-1)' },
} satisfies ChartConfig;

type CentreViewBox = { cx: number; cy: number };

function isCentre(viewBox: unknown): viewBox is CentreViewBox {
  return typeof viewBox === 'object' && viewBox !== null && 'cx' in viewBox && 'cy' in viewBox;
}

function Summary({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 text-sm text-muted-foreground">{children}</p>;
}

function DonutChart() {
  return (
    <>
      <ChartContainer
        config={expensesConfig}
        label="Expenses by category"
        description="Donut chart of this month's expenses split into food, transport, home and fun."
        className="mx-auto aspect-square w-full max-w-[280px]"
      >
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="category" />} />
          <Pie data={expenses} dataKey="amount" nameKey="category" innerRadius={60} strokeWidth={4}>
            <ChartLabel
              content={({ viewBox }) =>
                isCentre(viewBox) ? (
                  <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                    <tspan
                      x={viewBox.cx}
                      y={viewBox.cy}
                      className="fill-foreground text-2xl font-bold"
                    >
                      {expensesTotal.toLocaleString('en-US')}
                    </tspan>
                    <tspan x={viewBox.cx} y={viewBox.cy + 22} className="fill-muted-foreground">
                      UAH total
                    </tspan>
                  </text>
                ) : null
              }
            />
          </Pie>
          <ChartLegend content={<ChartLegendContent nameKey="category" />} />
        </PieChart>
      </ChartContainer>
      <Summary>
        Food 12,400, home 9,800, transport 4,300, fun 3,100. Total{' '}
        {expensesTotal.toLocaleString('en-US')} UAH.
      </Summary>
    </>
  );
}

function IncomeExpenseBars() {
  return (
    <>
      <ChartContainer
        config={incomeExpenseConfig}
        label="Income vs expense"
        description="Grouped bars of monthly income and expense for the last six months."
      >
        <BarChart data={months}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="income" fill="var(--color-income)" radius={4} />
          <Bar dataKey="expense" fill="var(--color-expense)" radius={4} />
        </BarChart>
      </ChartContainer>
      <Summary>Income exceeded expense in all six months; November: 48,500 vs 29,600 UAH.</Summary>
    </>
  );
}

export const Donut: Story = {
  render: function Render() {
    return <DonutChart />;
  },
};

export const IncomeVsExpense: Story = {
  render: function Render() {
    return <IncomeExpenseBars />;
  },
};

export const ByFamilyMember: Story = {
  render: function Render() {
    return (
      <>
        <ChartContainer
          config={membersConfig}
          label="Spending by family member"
          description="Horizontal bars of this month's spending per person."
        >
          <BarChart data={members} layout="vertical" margin={{ right: 48 }}>
            <XAxis type="number" hide />
            <YAxis dataKey="member" type="category" tickLine={false} axisLine={false} width={64} />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="spent" fill="var(--color-spent)" radius={4}>
              <LabelList
                dataKey="spent"
                position="right"
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
        <Summary>Olena 15,200, Andrii 11,800, Sofiia 5,400, Max 2,300 UAH.</Summary>
      </>
    );
  },
};

export const BalanceLine: Story = {
  render: function Render() {
    return (
      <>
        <ChartContainer
          config={balanceConfig}
          label="Balance over time"
          description="Line chart of the account balance from June to November."
        >
          <LineChart data={months} margin={{ left: 12, right: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              dataKey="balance"
              type="monotone"
              stroke="var(--color-balance)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
        <Summary>The balance grew from 11,000 UAH in June to 60,400 UAH in November.</Summary>
      </>
    );
  },
};

export const BalanceArea: Story = {
  render: function Render() {
    return (
      <>
        <ChartContainer
          config={balanceConfig}
          label="Balance over time"
          description="Area chart of the account balance from June to November."
        >
          <AreaChart data={months} margin={{ left: 12, right: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="balance"
              type="monotone"
              fill="var(--color-balance)"
              fillOpacity={0.2}
              stroke="var(--color-balance)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
        <Summary>The balance grew from 11,000 UAH in June to 60,400 UAH in November.</Summary>
      </>
    );
  },
};

export const TooltipVisible: Story = {
  tags: ['!autodocs'],
  render: function Render() {
    return (
      <>
        <ChartContainer
          config={incomeExpenseConfig}
          label="Income vs expense"
          description="Grouped bars with the August tooltip shown."
        >
          <BarChart data={months}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip defaultIndex={2} content={<ChartTooltipContent />} />
            <Bar dataKey="income" fill="var(--color-income)" radius={4} />
            <Bar dataKey="expense" fill="var(--color-expense)" radius={4} />
          </BarChart>
        </ChartContainer>
        <Summary>
          August: income 43,000 UAH, expense 39,800 UAH. Tooltips are supplementary.
        </Summary>
      </>
    );
  },
};

export const WithDataTable: Story = {
  render: function Render() {
    return (
      <>
        <ChartContainer
          config={incomeExpenseConfig}
          label="Income vs expense"
          aria-describedby="income-expense-table"
        >
          <BarChart data={months}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="income" fill="var(--color-income)" radius={4} />
            <Bar dataKey="expense" fill="var(--color-expense)" radius={4} />
          </BarChart>
        </ChartContainer>
        <div className="sr-only">
          <Table id="income-expense-table" className="overflow-visible">
            <TableCaption>Monthly income and expense, UAH</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Month</TableHead>
                <TableHead>Income</TableHead>
                <TableHead>Expense</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {months.map((item) => (
                <TableRow key={item.month}>
                  <TableCell>{item.month}</TableCell>
                  <TableCell>{item.income}</TableCell>
                  <TableCell>{item.expense}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </>
    );
  },
};

const ukMonths = [
  { date: new Date(2026, 5, 1), income: 4200000, expense: 3100000 },
  { date: new Date(2026, 6, 1), income: 4500000, expense: 3650000 },
  { date: new Date(2026, 7, 1), income: 4300000, expense: 3980000 },
  { date: new Date(2026, 8, 1), income: 4700000, expense: 3320000 },
  { date: new Date(2026, 9, 1), income: 4600000, expense: 4100000 },
  { date: new Date(2026, 10, 1), income: 4850000, expense: 2960000 },
].map((item) => ({ ...item, month: item.date.getTime() }));

const ukConfig = {
  income: { label: 'Дохід', color: 'var(--chart-2)' },
  expense: { label: 'Витрати', color: 'var(--chart-5)' },
} satisfies ChartConfig;

const ukMonthFormat = new Intl.DateTimeFormat('uk', { month: 'short' });
const ukCurrencyFormat = new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH' });

export const UkrainianFormatting: Story = {
  render: function Render() {
    return (
      <>
        <ChartContainer
          config={ukConfig}
          label="Доходи та витрати"
          description="Стовпчики доходів і витрат по місяцях."
        >
          <BarChart data={ukMonths}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value: number) => ukMonthFormat.format(value)}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(_, payload) => {
                    const entry: unknown = payload[0]?.payload;
                    return typeof entry === 'object' &&
                      entry !== null &&
                      'month' in entry &&
                      typeof entry.month === 'number'
                      ? ukMonthFormat.format(entry.month)
                      : null;
                  }}
                  valueFormatter={(value) => ukCurrencyFormat.format(Number(value) / 100)}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="income" fill="var(--color-income)" radius={4} />
            <Bar dataKey="expense" fill="var(--color-expense)" radius={4} />
          </BarChart>
        </ChartContainer>
        <Summary>
          Листопад: дохід {ukCurrencyFormat.format(48500)}, витрати {ukCurrencyFormat.format(29600)}
          .
        </Summary>
      </>
    );
  },
};

export const Dark: Story = {
  tags: ['!autodocs'],
  globals: { theme: 'dark' },
  render: function Render() {
    return (
      <div className="grid gap-6">
        <DonutChart />
        <IncomeExpenseBars />
      </div>
    );
  },
};
