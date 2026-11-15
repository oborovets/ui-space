import type * as React from 'react';

import { cn } from '../../lib/cn';

export type FieldHelperTextProps = React.ComponentProps<'p'> & {
  error?: boolean;
};

export function FieldHelperText({ className, children, error, ...props }: FieldHelperTextProps) {
  if (children === undefined || children === null || children === false || children === '') {
    return null;
  }

  return (
    <p
      data-slot="field-helper-text"
      className={cn('text-sm text-muted-foreground', error && 'text-destructive', className)}
      {...props}
    >
      {children}
    </p>
  );
}
