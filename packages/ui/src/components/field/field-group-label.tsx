import type * as React from 'react';

import { cn } from '../../lib/cn';

export type FieldGroupLabelProps = React.ComponentProps<'span'> & {
  required?: boolean;
  disabled?: boolean;
};

/** Label for a group of controls (not a `<label>`); reference it via `aria-labelledby`. */
export function FieldGroupLabel({
  className,
  children,
  required,
  disabled,
  ...props
}: FieldGroupLabelProps) {
  return (
    <span
      data-slot="field-group-label"
      data-disabled={disabled ? 'true' : undefined}
      className={cn(
        'flex items-center gap-2 text-sm leading-none font-medium select-none',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      {...props}
    >
      {children}
      {required ? (
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      ) : null}
    </span>
  );
}
