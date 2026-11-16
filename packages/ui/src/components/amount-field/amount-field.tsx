import { useMemo, useState } from 'react';
import type * as React from 'react';

import { cn } from '../../lib/cn';
import { useControllableState } from '../../lib/use-controllable-state';
import { useFieldIds } from '../field';
import { TextField } from '../text-field';
import type { TextFieldProps } from '../text-field';

import { formatMinor, getCurrencyInfo, getFractionDigits, parseToMinor } from './amount-format';

export type AmountFieldProps = Omit<
  TextFieldProps,
  | 'type'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'inputMode'
  | 'min'
  | 'max'
  | 'step'
  | 'startAdornment'
  | 'endAdornment'
> & {
  /** Integer minor units (kopiykas for UAH); null = empty. */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  /** ISO 4217 code, e.g. 'UAH'. Fraction digits and symbol come from Intl. */
  currency: string;
  /** BCP 47, default 'en-US' (deterministic for SSR). */
  locale?: string;
  /** Default false: '-' is rejected. */
  allowNegative?: boolean;
};

type Draft = { text: string; value: number | null };

/**
 * Money input. The value is an integer in minor units (`123456` = 1 234,56 ₴), never a float;
 * `null` means empty. While focused the field shows what the user typed (a `,` or `.` is the
 * decimal separator); on blur it is formatted for `locale`. With `name`, the integer string is
 * submitted through a hidden input (empty string when empty); the visible input has no name.
 * Pass `locale` explicitly for non-English UIs. `required` applies to the visible input.
 */
function AmountField({
  value,
  defaultValue,
  onValueChange,
  currency,
  locale = 'en-US',
  allowNegative = false,
  name,
  id,
  disabled,
  className,
  onFocus,
  onBlur,
  'aria-describedby': ariaDescribedBy,
  ...props
}: AmountFieldProps) {
  const { controlId } = useFieldIds(id);
  const [current, setCurrent] = useControllableState<number | null>({
    value,
    defaultValue: defaultValue ?? null,
    onChange: onValueChange,
  });
  const [draft, setDraft] = useState<Draft | null>(null);

  const digits = useMemo(() => getFractionDigits(locale, currency), [locale, currency]);
  const info = useMemo(() => getCurrencyInfo(locale, currency), [locale, currency]);

  const formatted =
    current === null ? '' : formatMinor(current, locale, digits, { grouping: true });
  const text = draft !== null && draft.value === current ? draft.text : formatted;

  function handleFocus(event: React.FocusEvent<HTMLInputElement>) {
    setDraft({
      text: current === null ? '' : formatMinor(current, locale, digits, { grouping: false }),
      value: current,
    });
    onFocus?.(event);
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const parsed = parseToMinor(event.target.value, digits, allowNegative);
    if (parsed === 'invalid') {
      return;
    }
    setDraft({ text: event.target.value, value: parsed });
    if (parsed !== current) {
      setCurrent(parsed);
    }
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    setDraft(null);
    onBlur?.(event);
  }

  const currencyId = `${controlId}-currency`;
  const adornment = (
    <span
      aria-hidden="true"
      data-slot="amount-field-currency"
      className="text-sm text-muted-foreground"
    >
      {info.symbol}
    </span>
  );

  return (
    <div data-slot="amount-field" className={cn('grid', className)}>
      <TextField
        {...props}
        id={controlId}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        disabled={disabled}
        value={text}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        startAdornment={info.position === 'start' ? adornment : undefined}
        endAdornment={info.position === 'end' ? adornment : undefined}
        aria-describedby={[currencyId, ariaDescribedBy].filter(Boolean).join(' ')}
      />
      <span id={currencyId} className="sr-only">
        {info.name}
      </span>
      {name !== undefined ? (
        <input
          type="hidden"
          name={name}
          value={current === null ? '' : String(current)}
          disabled={disabled}
        />
      ) : null}
    </div>
  );
}

export { AmountField };
