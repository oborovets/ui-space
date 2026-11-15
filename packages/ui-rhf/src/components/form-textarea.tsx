import { Textarea } from '@org/ui';
import type { TextareaProps } from '@org/ui';
import type { FieldPathByValue, FieldValues } from 'react-hook-form';

import { useFormController } from '../lib/form-controller';
import type { StringFieldValue, FormControllerProps } from '../lib/form-controller';

export type FormTextareaProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, StringFieldValue> = FieldPathByValue<
    TFieldValues,
    StringFieldValue
  >,
  TTransformedValues = TFieldValues,
> = Omit<TextareaProps, 'name' | 'value' | 'defaultValue' | 'error' | 'ref' | 'disabled'> &
  FormControllerProps<TFieldValues, TName, TTransformedValues>;

/** `Textarea` connected to react-hook-form. */
function FormTextarea<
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
}: FormTextareaProps<TFieldValues, TName, TTransformedValues>) {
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
    <Textarea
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

export { FormTextarea };
