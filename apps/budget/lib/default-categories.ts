import type { IconKey } from '@/lib/category-icon-keys';
import { CHART_COLORS } from '@/lib/colors';
import type { ChartColor } from '@/lib/colors';

export type TransactionType = 'income' | 'expense';

export type DefaultCategory = {
  key: string;
  type: TransactionType;
  icon: IconKey;
  color: ChartColor;
};

const TEMPLATE: readonly Omit<DefaultCategory, 'color'>[] = [
  { key: 'groceries', type: 'expense', icon: 'shopping-cart' },
  { key: 'dining', type: 'expense', icon: 'utensils' },
  { key: 'transport', type: 'expense', icon: 'bus' },
  { key: 'car', type: 'expense', icon: 'car' },
  { key: 'housing', type: 'expense', icon: 'house' },
  { key: 'communication', type: 'expense', icon: 'wifi' },
  { key: 'health', type: 'expense', icon: 'heart-pulse' },
  { key: 'clothing', type: 'expense', icon: 'shirt' },
  { key: 'kids', type: 'expense', icon: 'baby' },
  { key: 'education', type: 'expense', icon: 'graduation-cap' },
  { key: 'entertainment', type: 'expense', icon: 'film' },
  { key: 'gifts', type: 'expense', icon: 'gift' },
  { key: 'household', type: 'expense', icon: 'sofa' },
  { key: 'pets', type: 'expense', icon: 'paw-print' },
  { key: 'other_expense', type: 'expense', icon: 'circle-ellipsis' },
  { key: 'salary', type: 'income', icon: 'briefcase' },
  { key: 'side_income', type: 'income', icon: 'laptop' },
  { key: 'gifts_received', type: 'income', icon: 'gift' },
  { key: 'refunds', type: 'income', icon: 'undo-2' },
  { key: 'savings', type: 'income', icon: 'piggy-bank' },
  { key: 'other_income', type: 'income', icon: 'circle-ellipsis' },
];

export const DEFAULT_CATEGORIES: readonly DefaultCategory[] = TEMPLATE.map((item, index) => ({
  ...item,
  color: CHART_COLORS[index % CHART_COLORS.length] ?? 'chart-1',
}));
