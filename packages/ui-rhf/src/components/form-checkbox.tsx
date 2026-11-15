import { Checkbox } from '@org/ui';
import type { CheckboxProps } from '@org/ui';
import type { FieldPathByValue, FieldValues } from 'react-hook-form';

import { useFormController } from '../lib/form-controller';
import type { BooleanFieldValue, FormControllerProps } from '../lib/form-controller';

export type FormCheckboxProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, BooleanFieldValue> = FieldPathByValue<
    TFieldValues,
    BooleanFieldValue
  >,
  TTransformedValues = TFieldValues,
> = Omit<
  CheckboxProps,
  'name' | 'checked' | 'defaultChecked' | 'value' | 'error' | 'ref' | 'disabled'
> &
  FormControllerProps<TFieldValues, TName, TTransformedValues>;

/** `Checkbox` connected to react-hook-form. */
function FormCheckbox<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, BooleanFieldValue> = FieldPathByValue<
    TFieldValues,
    BooleanFieldValue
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
  onCheckedChange,
  onBlur,
  ...props
}: FormCheckboxProps<TFieldValues, TName, TTransformedValues>) {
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
    <Checkbox
      {...props}
      {...fieldProps}
      checked={field.value ?? false}
      onCheckedChange={(checked) => {
        field.onChange(checked === true);
        onCheckedChange?.(checked);
      }}
      onBlur={(event) => {
        field.onBlur();
        onBlur?.(event);
      }}
    />
  );
}

export { FormCheckbox };
