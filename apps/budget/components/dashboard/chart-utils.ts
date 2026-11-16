import type { ChartColor } from '@/lib/colors';

/** `chart-3` -> `var(--chart-3)`. */
export function chartVar(color: ChartColor): string {
  return `var(--${color})`;
}
