import type { Switch as SwitchPrimitive } from 'radix-ui';
import type * as React from 'react';

import { cn } from '../../lib/cn';
import { Switch as SwitchRoot } from '../../primitives/switch';
import { FieldHelperText, FieldLabel, useFieldIds } from '../field';

export type SwitchProps = Omit<React.ComponentProps<typeof SwitchPrimitive.Root>, 'children'> & {
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  /** Marks the field as invalid (`aria-invalid`) and colors the helper text. */
  error?: boolean;
  size?: 'sm' | 'default';
  switchClassName?: string;
};

function Switch({
  className,
  switchClassName,
  label,
  helperText,
  error = false,
  size = 'default',
  id,
  required,
  disabled,
  'aria-describedby': ariaDescribedBy,
  ...props
}: SwitchProps) {
  const { controlId, helperTextId } = useFieldIds(id);
  const hasHelperText = helperText !== undefined && helperText !== null && helperText !== '';
  const describedBy = [hasHelperText ? helperTextId : undefined, ariaDescribedBy]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      data-slot="switch-field"
      data-disabled={disabled ? 'true' : undefined}
      className={cn('flex items-start gap-2', disabled && 'opacity-50', className)}
    >
      <SwitchRoot
        id={controlId}
        size={size}
        required={required}
        disabled={disabled}
        aria-invalid={error || undefined}
        aria-describedby={describedBy || undefined}
        className={cn('disabled:opacity-100', switchClassName)}
        {...props}
      />
      <div className={cn('grid gap-1', size === 'default' && 'pt-0.5')}>
        {label ? (
          <FieldLabel htmlFor={controlId} required={required} disabled={disabled}>
            {label}
          </FieldLabel>
        ) : null}
        <FieldHelperText id={helperTextId} error={error}>
          {helperText}
        </FieldHelperText>
      </div>
    </div>
  );
}

export { Switch };
