export type LimitLevel = 'ok' | 'warning' | 'exceeded';

export type LimitCrossing = {
  scope: 'total' | 'category';
  categoryId: string | null;
  level: 'warning' | 'exceeded';
  percent: number;
};

export function getLimitLevel(spent: number, limit: number): LimitLevel {
  if (spent >= limit) return 'exceeded';
  if (spent * 5 >= limit * 4) return 'warning';
  return 'ok';
}

const RANK: Record<LimitLevel, number> = { ok: 0, warning: 1, exceeded: 2 };

export function levelRank(level: LimitLevel): number {
  return RANK[level];
}
