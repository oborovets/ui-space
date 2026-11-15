import { Autocomplete } from '@org/ui';
import type { AutocompleteProps } from '@org/ui';
import type { FieldPathByValue, FieldValues } from 'react-hook-form';

import { useFormController } from '../lib/form-controller';
import type { StringFieldValue, FormControllerProps } from '../lib/form-controller';

export type FormAutocompleteProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, StringFieldValue> = FieldPathByValue<
    TFieldValues,
    StringFieldValue
  >,
  TTransformedValues = TFieldValues,
> = Omit<AutocompleteProps, 'name' | 'value' | 'defaultValue' | 'error' | 'ref' | 'disabled'> &
  FormControllerProps<TFieldValues, TName, TTransformedValues>;

/** `Autocomplete` connected to react-hook-form. */
function FormAutocomplete<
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
}: FormAutocompleteProps<TFieldValues, TName, TTransformedValues>) {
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
    <Autocomplete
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

export { FormAutocomplete };
