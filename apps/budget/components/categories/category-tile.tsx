import { cn } from '@org/ui/utils';

import { CategoryIcon } from '@/components/categories/category-icon';
import { dotClass, tileClass } from '@/lib/colors';
import type { ChartColor } from '@/lib/colors';
import { getInitials } from '@/lib/format';

type TileBadge = { name: string; color: ChartColor };

/**
 * Category icon on a soft tinted tile. An optional member badge sits on the
 * bottom-right corner; it is decorative (the member name must be in the text).
 */
export function CategoryTile({
  icon,
  color,
  badge,
}: Readonly<{ icon: string | null; color: ChartColor; badge?: TileBadge }>) {
  return (
    <span className="relative shrink-0">
      <span className={cn('flex size-10 items-center justify-center rounded-xl', tileClass[color])}>
        <CategoryIcon icon={icon} className="size-5" />
      </span>
      {badge ? (
        <span
          aria-hidden="true"
          className={cn(
            'absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full text-[10px] font-medium text-background ring-2 ring-background',
            dotClass[badge.color],
          )}
        >
          {getInitials(badge.name).slice(0, 1)}
        </span>
      ) : null}
    </span>
  );
}
