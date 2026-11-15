import { RadioGroup } from '@org/ui';
import type { RadioGroupProps } from '@org/ui';
import type { FieldPathByValue, FieldValues } from 'react-hook-form';

import { useFormController } from '../lib/form-controller';
import type { StringFieldValue, FormControllerProps } from '../lib/form-controller';

export type FormRadioGroupProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, StringFieldValue> = FieldPathByValue<
    TFieldValues,
    StringFieldValue
  >,
  TTransformedValues = TFieldValues,
> = Omit<RadioGroupProps, 'name' | 'value' | 'defaultValue' | 'error' | 'ref' | 'disabled'> &
  FormControllerProps<TFieldValues, TName, TTransformedValues>;

/** `RadioGroup` connected to react-hook-form. */
function FormRadioGroup<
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
}: FormRadioGroupProps<TFieldValues, TName, TTransformedValues>) {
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
    <RadioGroup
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

export { FormRadioGroup };
