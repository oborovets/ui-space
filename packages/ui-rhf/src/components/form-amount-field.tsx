import { AmountField } from '@org/ui';
import type { AmountFieldProps } from '@org/ui';
import type { FieldPathByValue, FieldValues } from 'react-hook-form';

import { useFormController } from '../lib/form-controller';
import type { NumberFieldValue, FormControllerProps } from '../lib/form-controller';

export type FormAmountFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, NumberFieldValue> = FieldPathByValue<
    TFieldValues,
    NumberFieldValue
  >,
  TTransformedValues = TFieldValues,
> = Omit<AmountFieldProps, 'name' | 'value' | 'defaultValue' | 'error' | 'ref' | 'disabled'> &
  FormControllerProps<TFieldValues, TName, TTransformedValues>;

/** `AmountField` connected to react-hook-form. */
function FormAmountField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, NumberFieldValue> = FieldPathByValue<
    TFieldValues,
    NumberFieldValue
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
}: FormAmountFieldProps<TFieldValues, TName, TTransformedValues>) {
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
    <AmountField
      {...props}
      {...fieldProps}
      value={field.value ?? null}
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

export { FormAmountField };
