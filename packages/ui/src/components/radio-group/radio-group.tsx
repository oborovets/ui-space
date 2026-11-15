import type { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import type * as React from 'react';

import { cn } from '../../lib/cn';
import { RadioGroup as RadioGroupRoot, RadioGroupItem } from '../../primitives/radio-group';
import { FieldGroupLabel, FieldHelperText, FieldLabel, useFieldIds } from '../field';

export type RadioGroupOption = {
  /** Must not be an empty string. */
  value: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
};

export type RadioGroupProps = Omit<
  React.ComponentProps<typeof RadioGroupPrimitive.Root>,
  'children' | 'orientation'
> & {
  options: readonly RadioGroupOption[];
  /** Layout only; arrow keys work in both directions. Default 'vertical'. */
  orientation?: 'vertical' | 'horizontal';
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  /** Marks the group as invalid (`aria-invalid`) and colors the helper text. */
  error?: boolean;
  groupClassName?: string;
  itemClassName?: string;
};

/** `ref` points to the group root; focusing it moves focus to the checked (or first enabled) radio. */
function RadioGroup({
  options,
  orientation = 'vertical',
  className,
  groupClassName,
  itemClassName,
  label,
  helperText,
  error = false,
  id,
  ref,
  required,
  disabled,
  onBlur,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  ...props
}: RadioGroupProps) {
  const { controlId, helperTextId, labelId } = useFieldIds(id);
  const hasHelperText = helperText !== undefined && helperText !== null && helperText !== '';
  const describedBy = [hasHelperText ? helperTextId : undefined, ariaDescribedBy]
    .filter(Boolean)
    .join(' ');

  function handleBlur(event: React.FocusEvent<HTMLDivElement>) {
    if (
      !(event.relatedTarget instanceof Node) ||
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      onBlur?.(event);
    }
  }

  return (
    <div
      data-slot="radio-group-field"
      data-disabled={disabled ? 'true' : undefined}
      className={cn('grid gap-2', disabled && 'opacity-50', className)}
    >
      {label ? (
        <FieldGroupLabel id={labelId} required={required}>
          {label}
        </FieldGroupLabel>
      ) : null}
      <RadioGroupRoot
        {...props}
        id={controlId}
        ref={ref}
        required={required}
        disabled={disabled}
        onBlur={handleBlur}
        aria-labelledby={ariaLabelledBy ?? (label ? labelId : undefined)}
        aria-describedby={describedBy || undefined}
        aria-invalid={error || undefined}
        data-orientation={orientation}
        className={cn(
          'group/radio-group',
          orientation === 'horizontal' ? 'flex flex-wrap gap-x-6 gap-y-3' : 'grid gap-3',
          groupClassName,
        )}
      >
        {options.map((option, index) => {
          const itemId = `${controlId}-option-${String(index)}`;
          const descId = `${itemId}-description`;
          const hasDescription =
            option.description !== undefined &&
            option.description !== null &&
            option.description !== '';

          return (
            <div
              key={option.value}
              data-slot="radio-group-option"
              className="flex items-start gap-2"
            >
              <RadioGroupItem
                id={itemId}
                value={option.value}
                disabled={option.disabled}
                aria-describedby={hasDescription ? descId : undefined}
                className={cn(
                  'mt-px group-aria-invalid/radio-group:border-destructive',
                  disabled && 'disabled:opacity-100',
                  itemClassName,
                )}
              />
              <div className="grid gap-1">
                <FieldLabel htmlFor={itemId} disabled={option.disabled}>
                  {option.label}
                </FieldLabel>
                <FieldHelperText id={descId}>{option.description}</FieldHelperText>
              </div>
            </div>
          );
        })}
      </RadioGroupRoot>
      <FieldHelperText id={helperTextId} error={error}>
        {helperText}
      </FieldHelperText>
    </div>
  );
}

export { RadioGroup };
