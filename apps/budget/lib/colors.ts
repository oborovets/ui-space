export const CHART_COLORS = ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5'] as const;

export type ChartColor = (typeof CHART_COLORS)[number];

export const dotClass: Record<ChartColor, string> = {
  'chart-1': 'bg-chart-1',
  'chart-2': 'bg-chart-2',
  'chart-3': 'bg-chart-3',
  'chart-4': 'bg-chart-4',
  'chart-5': 'bg-chart-5',
};

export const ringClass: Record<ChartColor, string> = {
  'chart-1': 'ring-chart-1',
  'chart-2': 'ring-chart-2',
  'chart-3': 'ring-chart-3',
  'chart-4': 'ring-chart-4',
  'chart-5': 'ring-chart-5',
};

export const textClass: Record<ChartColor, string> = {
  'chart-1': 'text-chart-1',
  'chart-2': 'text-chart-2',
  'chart-3': 'text-chart-3',
  'chart-4': 'text-chart-4',
  'chart-5': 'text-chart-5',
};

export function parseChartColor(value: string): ChartColor {
  return CHART_COLORS.find((color) => color === value) ?? 'chart-1';
}
