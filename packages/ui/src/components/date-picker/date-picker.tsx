import { CalendarIcon } from 'lucide-react';
import type * as React from 'react';
import type { DayPicker } from 'react-day-picker';
import { enUS } from 'react-day-picker/locale/en-US';

import { cn } from '../../lib/cn';
import { useControllableState } from '../../lib/use-controllable-state';
import { Popover, PopoverContent, PopoverTrigger } from '../../primitives/popover';
import { FieldHelperText, FieldLabel, useFieldIds } from '../field';

import { Calendar } from './calendar';
import { parseIsoDate, toIsoDate } from './iso-date';

export { uk as dateLocaleUk } from 'react-day-picker/locale/uk';

export type DatePickerLocale = NonNullable<React.ComponentProps<typeof DayPicker>['locale']>;

const dayLabelFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'full' });

/**
 * English locale. Same as `react-day-picker/locale/en-US` except that day buttons are named
 * "Sunday, November 1, 2026" instead of "…1st…", so the visible day number is part of the
 * accessible name (WCAG 2.5.3 Label in Name).
 */
export const dateLocaleEnUS: DatePickerLocale = {
  ...enUS,
  labels: {
    ...enUS.labels,
    labelDayButton: (date, modifiers) => {
      let label = dayLabelFormat.format(date);
      if (modifiers.today) {
        label = `Today, ${label}`;
      }
      if (modifiers.selected) {
        label = `${label}, selected`;
      }
      return label;
    },
  },
};

export type DatePickerProps = {
  /** 'YYYY-MM-DD'; '' = no date. Invalid strings show the placeholder. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Inclusive lower bound, 'YYYY-MM-DD'. */
  min?: string;
  /** Inclusive upper bound, 'YYYY-MM-DD'. */
  max?: string;
  /** Default `dateLocaleEnUS`. Sets month/weekday names, week start and calendar ARIA labels. */
  locale?: DatePickerLocale;
  /** Trigger text format. Default `{ dateStyle: 'medium' }`. */
  formatOptions?: Intl.DateTimeFormatOptions;
  placeholder?: React.ReactNode;
  name?: string;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  /** Marks the field as invalid (`aria-invalid`) and colors the helper text. */
  error?: boolean;
  size?: 'sm' | 'default';
  /** Ref to the trigger button. */
  ref?: React.Ref<HTMLButtonElement>;
  /** Fires when the trigger loses focus, including when the popover opens (same as Autocomplete). */
  onBlur?: React.FocusEventHandler<HTMLButtonElement>;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
};

const triggerClasses =
  "flex w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground";

function ignoreChange() {
  // Value is controlled by the popover; the native input only takes part in form submission.
}

function clampDate(date: Date, min: Date | undefined, max: Date | undefined): Date {
  if (min && date < min) {
    return min;
  }
  if (max && date > max) {
    return max;
  }
  return date;
}

/**
 * Date field: a combobox trigger that opens a labelled calendar dialog. The value is an ISO
 * `'YYYY-MM-DD'` string (`''` = no date), never a `Date`; `min` / `max` use the same format. A
 * native form submits the string as-is through a hidden input. Pass a translated `locale`
 * (`dateLocaleUk`, `dateLocaleEnUS`) for month names, week start and calendar ARIA labels.
 * `onBlur` works like `Autocomplete`: it also fires when the popover opens and focus moves into it.
 */
function DatePicker({
  value,
  defaultValue = '',
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  min,
  max,
  locale = dateLocaleEnUS,
  formatOptions = { dateStyle: 'medium' },
  placeholder,
  name,
  id,
  required,
  disabled,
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
}: DatePickerProps) {
  const { controlId, helperTextId, labelId } = useFieldIds(id);
  const hasHelperText = helperText !== undefined && helperText !== null && helperText !== '';
  const [selectedValue, setSelectedValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const selected = parseIsoDate(selectedValue);
  const minDate = min === undefined ? undefined : parseIsoDate(min);
  const maxDate = max === undefined ? undefined : parseIsoDate(max);
  const defaultMonth = selected ?? clampDate(new Date(), minDate, maxDate);
  const disabledDays = [
    ...(minDate ? [{ before: minDate }] : []),
    ...(maxDate ? [{ after: maxDate }] : []),
  ];
  const text = selected
    ? new Intl.DateTimeFormat(locale.code ?? 'en-US', formatOptions).format(selected)
    : undefined;

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      setOpen(true);
    }
  }

  return (
    <div
      data-slot="date-picker-field"
      data-disabled={disabled ? 'true' : undefined}
      className={cn('grid gap-2', className)}
    >
      {label ? (
        <FieldLabel id={labelId} htmlFor={controlId} required={required} disabled={disabled}>
          {label}
        </FieldLabel>
      ) : null}
      <Popover open={open} onOpenChange={setOpen}>
        <div className="relative">
          <PopoverTrigger
            id={controlId}
            ref={ref}
            role="combobox"
            disabled={disabled}
            onBlur={onBlur}
            onKeyDown={handleKeyDown}
            aria-required={required ? true : undefined}
            aria-invalid={error || undefined}
            aria-describedby={hasHelperText ? helperTextId : undefined}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            data-slot="date-picker-trigger"
            data-size={size}
            data-placeholder={selected ? undefined : ''}
            className={cn(triggerClasses, triggerClassName)}
          >
            <span data-slot="date-picker-value" className="truncate">
              {text ?? placeholder}
            </span>
            <CalendarIcon className="size-4 opacity-50" />
          </PopoverTrigger>
          {name !== undefined ? (
            <input
              aria-hidden="true"
              tabIndex={-1}
              autoComplete="off"
              name={name}
              value={selectedValue}
              required={required}
              disabled={disabled}
              onChange={ignoreChange}
              onFocus={() => {
                document.getElementById(controlId)?.focus();
              }}
              className="pointer-events-none absolute bottom-0 left-0 h-px w-full opacity-0"
            />
          ) : null}
        </div>
        <PopoverContent
          align="start"
          aria-labelledby={label ? labelId : ariaLabelledBy}
          aria-label={label ? undefined : ariaLabel}
          className={cn('w-auto p-0', contentClassName)}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
          }}
        >
          <Calendar
            mode="single"
            required
            selected={selected}
            onSelect={(date) => {
              setSelectedValue(toIsoDate(date));
              setOpen(false);
            }}
            locale={locale}
            defaultMonth={defaultMonth}
            startMonth={minDate}
            endMonth={maxDate}
            disabled={disabledDays}
            // Moves focus to the selected (or today's) day when the popover opens.
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
          />
        </PopoverContent>
      </Popover>
      <FieldHelperText id={helperTextId} error={error}>
        {helperText}
      </FieldHelperText>
    </div>
  );
}

export { DatePicker };
