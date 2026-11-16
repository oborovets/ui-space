import { Avatar, AvatarFallback } from '@org/ui';
import { cn } from '@org/ui/utils';

import { dotClass, ringClass } from '@/lib/colors';
import type { ChartColor } from '@/lib/colors';
import { getInitials } from '@/lib/format';

export function MemberAvatar({
  name,
  color,
  size,
}: Readonly<{ name: string; color: ChartColor; size?: 'sm' | 'default' | 'lg' }>) {
  return (
    <Avatar size={size} className={cn('ring-2 ring-offset-2', ringClass[color])}>
      <AvatarFallback className={cn('text-white', dotClass[color])}>
        {getInitials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
