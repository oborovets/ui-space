import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../../lib/cn';
import { useControllableState } from '../../lib/use-controllable-state';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
} from '../../primitives/command';
import { Popover, PopoverContent, PopoverTrigger } from '../../primitives/popover';
import { FieldHelperText, FieldLabel, useFieldIds } from '../field';
import type { SelectOption } from '../select';

export type AutocompleteOption = SelectOption & {
  /** Text used for filtering. Required when `label` is not a string. */
  textValue?: string;
  /** Extra search terms. */
  keywords?: readonly string[];
};

export type AutocompleteProps = {
  options: readonly AutocompleteOption[];
  /** Controlled value; "" = no selection. Option values must not be "". */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Search text (controlled). Resets to "" when the popover closes. */
  inputValue?: string;
  onInputChange?: (inputValue: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Custom match; default: case-insensitive substring on textValue/string label/value + keywords. */
  filter?: (option: AutocompleteOption, inputValue: string) => boolean;
  /** Default true. Set false when `options` are already filtered (async search). */
  shouldFilter?: boolean;
  loading?: boolean;
  /** Default 'Loading...'. */
  loadingText?: string;
  placeholder?: React.ReactNode;
  /** Default 'Search...'. */
  searchPlaceholder?: string;
  /** Default 'No results found.'. */
  emptyText?: React.ReactNode;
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
  /** Fires when the trigger loses focus, including when the popover opens (same as Select). */
  onBlur?: React.FocusEventHandler<HTMLButtonElement>;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
};

const triggerClasses =
  "flex w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground";

function defaultFilter(option: AutocompleteOption, inputValue: string): boolean {
  const query = inputValue.trim().toLocaleLowerCase();
  if (query === '') {
    return true;
  }
  const haystack = [
    option.textValue ?? (typeof option.label === 'string' ? option.label : option.value),
    ...(option.keywords ?? []),
  ];
  return haystack.some((text) => text.toLocaleLowerCase().includes(query));
}

function ignoreChange() {
  // Value is controlled by the popover; the native input only takes part in form submission.
}

/**
 * Searchable single-select field. Option values must not be `""`; a controlled
 * `value=""` shows the placeholder. A selected value that is not in `options`
 * also shows the placeholder, so with async search keep the selected option in
 * `options`. Filtering is done here (default: substring match); pass
 * `shouldFilter={false}` when `options` are already filtered.
 */
function Autocomplete({
  options,
  value,
  defaultValue = '',
  onValueChange,
  inputValue: inputValueProp,
  onInputChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  filter,
  shouldFilter = true,
  loading = false,
  loadingText = 'Loading...',
  placeholder,
  searchPlaceholder = 'Search...',
  emptyText = 'No results found.',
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
}: AutocompleteProps) {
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
  const [inputValue, setInputValue] = useControllableState({
    value: inputValueProp,
    defaultValue: '',
    onChange: onInputChange,
  });

  const selected = options.find((option) => option.value === selectedValue);
  const matcher = filter ?? defaultFilter;
  const visible = shouldFilter ? options.filter((option) => matcher(option, inputValue)) : options;
  const commandLabel = typeof label === 'string' ? label : (ariaLabel ?? searchPlaceholder);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setInputValue('');
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      handleOpenChange(true);
    }
  }

  return (
    <div
      data-slot="autocomplete-field"
      data-disabled={disabled ? 'true' : undefined}
      className={cn('grid gap-2', disabled && 'opacity-50', className)}
    >
      {label ? (
        <FieldLabel id={labelId} htmlFor={controlId} required={required}>
          {label}
        </FieldLabel>
      ) : null}
      <Popover open={open} onOpenChange={handleOpenChange}>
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
            data-slot="autocomplete-trigger"
            data-size={size}
            data-placeholder={selected ? undefined : ''}
            className={cn(triggerClasses, triggerClassName)}
          >
            <span data-slot="autocomplete-value" className="truncate">
              {selected?.label ?? placeholder}
            </span>
            <ChevronsUpDownIcon className="size-4 opacity-50" />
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
          className={cn('w-(--radix-popover-trigger-width) p-0', contentClassName)}
        >
          <Command
            shouldFilter={false}
            loop
            label={commandLabel}
            defaultValue={selectedValue === '' ? undefined : selectedValue}
          >
            <CommandInput
              placeholder={searchPlaceholder}
              value={inputValue}
              onValueChange={setInputValue}
            />
            <CommandList aria-busy={loading || undefined}>
              {loading ? (
                <CommandLoading label={loadingText}>{loadingText}</CommandLoading>
              ) : (
                <CommandEmpty>{emptyText}</CommandEmpty>
              )}
              <CommandGroup>
                {visible.map((option) => {
                  const isSelected = option.value === selectedValue;
                  return (
                    <CommandItem
                      key={option.value}
                      value={option.value}
                      disabled={option.disabled}
                      data-checked={isSelected || undefined}
                      onSelect={() => {
                        setSelectedValue(option.value);
                        handleOpenChange(false);
                      }}
                    >
                      {option.label}
                      <CheckIcon
                        className={cn('ml-auto', isSelected ? 'opacity-100' : 'opacity-0')}
                      />
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <FieldHelperText id={helperTextId} error={error}>
        {helperText}
      </FieldHelperText>
    </div>
  );
}

export { Autocomplete };
