import { daysBetween, isIsoDate, isIsoMonth, monthOf, monthRange } from '@/lib/dates';

export type Period =
  | { kind: 'month'; month: string; from: string; to: string }
  | { kind: 'range'; from: string; to: string };

export type PeriodParams = { month?: string; from?: string; to?: string };

const MAX_RANGE_DAYS = 366;

export function hasPeriodParams(params: PeriodParams): boolean {
  return Boolean(params.month ?? params.from ?? params.to);
}

export function parsePeriod(params: PeriodParams, today: string): Period {
  const { month, from, to } = params;
  if (month && isIsoMonth(month)) return { kind: 'month', month, ...monthRange(month) };
  if (
    from &&
    to &&
    isIsoDate(from) &&
    isIsoDate(to) &&
    from <= to &&
    daysBetween(from, to) <= MAX_RANGE_DAYS
  ) {
    return { kind: 'range', from, to };
  }
  const current = monthOf(today);
  return { kind: 'month', month: current, ...monthRange(current) };
}

export function periodToSearchParams(period: Period): URLSearchParams {
  const params = new URLSearchParams();
  if (period.kind === 'month') {
    params.set('month', period.month);
  } else {
    params.set('from', period.from);
    params.set('to', period.to);
  }
  return params;
}
