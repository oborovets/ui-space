import { useState } from 'react';
import type * as React from 'react';

import { cn } from '../../lib/cn';
import { Textarea as TextareaRoot } from '../../primitives/textarea';
import { FieldHelperText, FieldLabel, useFieldIds } from '../field';

export type TextareaProps = React.ComponentProps<'textarea'> & {
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  /** Marks the field as invalid (`aria-invalid`) and colors the helper text. */
  error?: boolean;
  /** Grow with content via CSS `field-sizing: content` (Chromium, Safari). Default `true`. Set `false` to use `rows`. */
  autoResize?: boolean;
  /** Show a character counter: `12/200` with `maxLength`, otherwise `12`. */
  showCount?: boolean;
  textareaClassName?: string;
};

function Textarea({
  className,
  textareaClassName,
  label,
  helperText,
  error = false,
  autoResize = true,
  showCount = false,
  id,
  ref,
  required,
  disabled,
  value,
  defaultValue,
  maxLength,
  onChange,
  'aria-describedby': ariaDescribedBy,
  ...props
}: TextareaProps) {
  const { controlId, helperTextId } = useFieldIds(id);
  const counterId = `${controlId}-count`;
  const hasHelperText = helperText !== undefined && helperText !== null && helperText !== '';
  const [uncontrolledLength, setUncontrolledLength] = useState(
    () => String(defaultValue ?? '').length,
  );
  const length = value === undefined ? uncontrolledLength : String(value).length;
  const describedBy = [
    hasHelperText ? helperTextId : undefined,
    showCount ? counterId : undefined,
    ariaDescribedBy,
  ]
    .filter(Boolean)
    .join(' ');

  function handleChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    setUncontrolledLength(event.target.value.length);
    onChange?.(event);
  }

  return (
    <div
      data-slot="textarea-field"
      data-disabled={disabled ? 'true' : undefined}
      className={cn('grid gap-2', disabled && 'opacity-50', className)}
    >
      {label ? (
        <FieldLabel htmlFor={controlId} required={required}>
          {label}
        </FieldLabel>
      ) : null}
      <TextareaRoot
        {...props}
        id={controlId}
        ref={ref}
        required={required}
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        aria-invalid={error || undefined}
        aria-describedby={describedBy || undefined}
        className={cn(!autoResize && 'field-sizing-fixed', textareaClassName)}
        onChange={handleChange}
      />
      {hasHelperText || showCount ? (
        <div className="flex items-start justify-between gap-2">
          <FieldHelperText id={helperTextId} error={error}>
            {helperText}
          </FieldHelperText>
          {showCount ? (
            <p
              id={counterId}
              data-slot="textarea-count"
              className="ml-auto shrink-0 text-sm text-muted-foreground tabular-nums"
            >
              {maxLength === undefined ? String(length) : `${String(length)}/${String(maxLength)}`}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export { Textarea };
