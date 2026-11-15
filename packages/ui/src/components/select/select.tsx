import type * as React from 'react';

import { cn } from '../../lib/cn';
import {
  Select as SelectRoot,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../../primitives/select';
import { FieldHelperText, FieldLabel, useFieldIds } from '../field';

export type SelectOption = {
  /** Must not be an empty string; `""` is reserved for "no selection". */
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type SelectOptionGroup = {
  label: React.ReactNode;
  options: readonly SelectOption[];
};

export type SelectProps = {
  options: readonly (SelectOption | SelectOptionGroup)[];
  /**
   * Controlled value. Passing `""` clears the selection and shows the placeholder.
   * Option values must not be `""`.
   */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  name?: string;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: React.ReactNode;
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  /** Marks the field as invalid (`aria-invalid`) and colors the helper text. */
  error?: boolean;
  size?: 'sm' | 'default';
  /** Ref to the trigger button. */
  ref?: React.Ref<HTMLButtonElement>;
  onBlur?: React.FocusEventHandler<HTMLButtonElement>;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
};

function isOptionGroup(item: SelectOption | SelectOptionGroup): item is SelectOptionGroup {
  return 'options' in item;
}

function renderOption(option: SelectOption) {
  return (
    <SelectItem key={option.value} value={option.value} disabled={option.disabled}>
      {option.label}
    </SelectItem>
  );
}

/**
 * Single-select field. Option values must not be `""`. A controlled `value=""`
 * shows the placeholder, which is how a selection is reset.
 */
function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen,
  onOpenChange,
  name,
  id,
  required,
  disabled,
  placeholder,
  label,
  helperText,
  error = false,
  size = 'default',
  ref,
  onBlur,
  className,
  triggerClassName,
  contentClassName,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
}: SelectProps) {
  const { controlId, helperTextId } = useFieldIds(id);
  const hasHelperText = helperText !== undefined && helperText !== null && helperText !== '';

  return (
    <div
      data-slot="select-field"
      data-disabled={disabled ? 'true' : undefined}
      className={cn('grid gap-2', disabled && 'opacity-50', className)}
    >
      {label ? (
        <FieldLabel htmlFor={controlId} required={required}>
          {label}
        </FieldLabel>
      ) : null}
      <SelectRoot
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        name={name}
        required={required}
        disabled={disabled}
      >
        <SelectTrigger
          id={controlId}
          ref={ref}
          size={size}
          onBlur={onBlur}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-invalid={error || undefined}
          aria-describedby={hasHelperText ? helperTextId : undefined}
          className={cn('w-full', triggerClassName)}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className={contentClassName}>
          {options.map((item, index) =>
            isOptionGroup(item) ? (
              <SelectGroup key={`group-${String(index)}`}>
                <SelectLabel>{item.label}</SelectLabel>
                {item.options.map(renderOption)}
              </SelectGroup>
            ) : (
              renderOption(item)
            ),
          )}
        </SelectContent>
      </SelectRoot>
      <FieldHelperText id={helperTextId} error={error}>
        {helperText}
      </FieldHelperText>
    </div>
  );
}

export { Select };
