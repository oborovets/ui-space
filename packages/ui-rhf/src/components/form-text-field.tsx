import { TextField } from '@org/ui';
import type { TextFieldProps } from '@org/ui';
import type { FieldPathByValue, FieldValues } from 'react-hook-form';

import { useFormController } from '../lib/form-controller';
import type { StringFieldValue, FormControllerProps } from '../lib/form-controller';

export type FormTextFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, StringFieldValue> = FieldPathByValue<
    TFieldValues,
    StringFieldValue
  >,
  TTransformedValues = TFieldValues,
> = Omit<TextFieldProps, 'name' | 'value' | 'defaultValue' | 'error' | 'ref' | 'disabled'> &
  FormControllerProps<TFieldValues, TName, TTransformedValues>;

/** `TextField` connected to react-hook-form. */
function FormTextField<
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
  onChange,
  onBlur,
  ...props
}: FormTextFieldProps<TFieldValues, TName, TTransformedValues>) {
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
    <TextField
      {...props}
      {...fieldProps}
      value={field.value ?? ''}
      onChange={(event) => {
        field.onChange(event);
        onChange?.(event);
      }}
      onBlur={(event) => {
        field.onBlur();
        onBlur?.(event);
      }}
    />
  );
}

export { FormTextField };
