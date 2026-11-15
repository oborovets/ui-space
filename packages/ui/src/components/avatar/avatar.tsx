import type * as React from 'react';

import { cn } from '../../lib/cn';
import {
  Avatar as AvatarPrimitive,
  AvatarFallback as AvatarFallbackPrimitive,
  AvatarGroup as AvatarGroupPrimitive,
  AvatarGroupCount as AvatarGroupCountPrimitive,
  AvatarImage as AvatarImagePrimitive,
} from '../../primitives/avatar';

export type AvatarProps = React.ComponentProps<typeof AvatarPrimitive> & {
  /**
   * Person's name. Makes the avatar role="img" with this name; omit when the name is visible
   * next to it (avatar becomes aria-hidden).
   */
  label?: string;
};
export type AvatarImageProps = React.ComponentProps<typeof AvatarImagePrimitive>;
export type AvatarFallbackProps = React.ComponentProps<typeof AvatarFallbackPrimitive>;
export type AvatarGroupProps = React.ComponentProps<typeof AvatarGroupPrimitive>;
export type AvatarGroupCountProps = React.ComponentProps<typeof AvatarGroupCountPrimitive>;

function Avatar({ label, ...props }: AvatarProps) {
  const named =
    label !== undefined ||
    props['aria-label'] !== undefined ||
    props['aria-labelledby'] !== undefined;

  return (
    <AvatarPrimitive
      role={named ? 'img' : undefined}
      aria-label={label}
      aria-hidden={named ? undefined : true}
      {...props}
    />
  );
}

/** `alt` defaults to `''`: the name comes from the `Avatar` `label`. */
function AvatarImage({ alt = '', ...props }: AvatarImageProps) {
  return <AvatarImagePrimitive alt={alt} {...props} />;
}

/** Uses `text-foreground` (upstream `text-muted-foreground` on `bg-muted` is below 4.5:1). */
function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return <AvatarFallbackPrimitive className={cn('text-foreground', className)} {...props} />;
}

function AvatarGroup(props: AvatarGroupProps) {
  return <AvatarGroupPrimitive {...props} />;
}

/**
 * Add context in sr-only text, e.g. `+3<span className="sr-only"> more people</span>`. Uses
 * `text-foreground` (upstream `text-muted-foreground` on `bg-muted` is below 4.5:1).
 */
function AvatarGroupCount({ className, ...props }: AvatarGroupCountProps) {
  return <AvatarGroupCountPrimitive className={cn('text-foreground', className)} {...props} />;
}

export { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage };
