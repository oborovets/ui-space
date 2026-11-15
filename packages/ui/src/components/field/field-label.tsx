import type * as React from 'react';

import { cn } from '../../lib/cn';
import { Label } from '../../primitives/label';

export type FieldLabelProps = React.ComponentProps<typeof Label> & {
  required?: boolean;
  disabled?: boolean;
};

export function FieldLabel({ className, children, required, disabled, ...props }: FieldLabelProps) {
  return (
    <Label
      data-slot="field-label"
      data-disabled={disabled ? 'true' : undefined}
      className={cn(disabled && 'pointer-events-none opacity-50', className)}
      {...props}
    >
      {children}
      {required ? (
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      ) : null}
    </Label>
  );
}
