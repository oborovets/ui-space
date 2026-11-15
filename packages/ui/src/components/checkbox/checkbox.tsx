import type { Checkbox as CheckboxPrimitive } from 'radix-ui';
import type * as React from 'react';

import { cn } from '../../lib/cn';
import { Checkbox as CheckboxRoot } from '../../primitives/checkbox';
import { FieldHelperText, FieldLabel, useFieldIds } from '../field';

export type CheckboxProps = Omit<
  React.ComponentProps<typeof CheckboxPrimitive.Root>,
  'children'
> & {
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  /** Marks the field as invalid (`aria-invalid`) and colors the helper text. */
  error?: boolean;
  checkboxClassName?: string;
};

/** `checked` / `defaultChecked` accept `boolean | 'indeterminate'`. */
function Checkbox({
  className,
  checkboxClassName,
  label,
  helperText,
  error = false,
  id,
  required,
  disabled,
  'aria-describedby': ariaDescribedBy,
  ...props
}: CheckboxProps) {
  const { controlId, helperTextId } = useFieldIds(id);
  const hasHelperText = helperText !== undefined && helperText !== null && helperText !== '';
  const describedBy = [hasHelperText ? helperTextId : undefined, ariaDescribedBy]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      data-slot="checkbox-field"
      data-disabled={disabled ? 'true' : undefined}
      className={cn('flex items-start gap-2', disabled && 'opacity-50', className)}
    >
      <CheckboxRoot
        id={controlId}
        required={required}
        disabled={disabled}
        aria-invalid={error || undefined}
        aria-describedby={describedBy || undefined}
        className={cn('mt-px disabled:opacity-100', checkboxClassName)}
        {...props}
      />
      <div className="grid gap-1">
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

export { Checkbox };
