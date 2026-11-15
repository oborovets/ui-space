import type * as React from 'react';

import { cn } from '../../lib/cn';
import { Input } from '../../primitives/input';
import { FieldHelperText, FieldLabel, useFieldIds } from '../field';

export type TextFieldProps = React.ComponentProps<'input'> & {
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  /** Marks the field as invalid (`aria-invalid`) and colors the helper text. */
  error?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  /** Class name for the input box (border, adornments and input). */
  inputClassName?: string;
};

function TextField({
  className,
  inputClassName,
  label,
  helperText,
  error = false,
  startAdornment,
  endAdornment,
  id,
  ref,
  required,
  disabled,
  'aria-describedby': ariaDescribedBy,
  ...props
}: TextFieldProps) {
  const { controlId, helperTextId } = useFieldIds(id);
  const hasHelperText = helperText !== undefined && helperText !== null && helperText !== '';
  const describedBy = [hasHelperText ? helperTextId : undefined, ariaDescribedBy]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      data-slot="text-field"
      data-disabled={disabled ? 'true' : undefined}
      className={cn('grid gap-2', className)}
    >
      {label ? (
        <FieldLabel htmlFor={controlId} required={required} disabled={disabled}>
          {label}
        </FieldLabel>
      ) : null}
      <div
        data-slot="text-field-box"
        className={cn(
          'flex h-9 w-full items-center gap-2 rounded-md border border-input px-3 shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-destructive/20 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50 dark:bg-input/30 dark:has-[[aria-invalid=true]]:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4 [&_svg:not([class*="text-"])]:text-muted-foreground',
          inputClassName,
        )}
      >
        {startAdornment}
        <Input
          id={controlId}
          ref={ref}
          required={required}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={describedBy || undefined}
          className="h-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 disabled:opacity-100 dark:bg-transparent"
          {...props}
        />
        {endAdornment}
      </div>
      <FieldHelperText id={helperTextId} error={error}>
        {helperText}
      </FieldHelperText>
    </div>
  );
}

export { TextField };
