import { DatePicker } from '@org/ui';
import type { DatePickerProps } from '@org/ui';
import type { FieldPathByValue, FieldValues } from 'react-hook-form';

import { useFormController } from '../lib/form-controller';
import type { StringFieldValue, FormControllerProps } from '../lib/form-controller';

export type FormDatePickerProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, StringFieldValue> = FieldPathByValue<
    TFieldValues,
    StringFieldValue
  >,
  TTransformedValues = TFieldValues,
> = Omit<DatePickerProps, 'name' | 'value' | 'defaultValue' | 'error' | 'ref' | 'disabled'> &
  FormControllerProps<TFieldValues, TName, TTransformedValues>;

/** `DatePicker` connected to react-hook-form. */
function FormDatePicker<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, StringFieldValue> = FieldPathByValue<
    TFieldValues,
    StringFieldValue
  >,
  TTransformedValues = TFieldValues,
>({
  name,
  control,
  rules,
  shouldUnregister,
  defaultValue,
  disabled,
  required,
  helperText,
  onValueChange,
  onBlur,
  ...props
}: FormDatePickerProps<TFieldValues, TName, TTransformedValues>) {
  const { field, fieldProps } = useFormController({
    name,
    control,
    rules,
    shouldUnregister,
    defaultValue,
    disabled,
    required,
    helperText,
  });

  return (
    <DatePicker
      {...props}
      {...fieldProps}
      value={field.value ?? ''}
      onValueChange={(value) => {
        field.onChange(value);
        onValueChange?.(value);
      }}
      onBlur={(event) => {
        field.onBlur();
        onBlur?.(event);
      }}
    />
  );
}

export { FormDatePicker };
