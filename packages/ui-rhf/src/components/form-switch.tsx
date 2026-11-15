import { Switch } from '@org/ui';
import type { SwitchProps } from '@org/ui';
import type { FieldPathByValue, FieldValues } from 'react-hook-form';

import { useFormController } from '../lib/form-controller';
import type { BooleanFieldValue, FormControllerProps } from '../lib/form-controller';

export type FormSwitchProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPathByValue<TFieldValues, BooleanFieldValue> = FieldPathByValue<
    TFieldValues,
    BooleanFieldValue
  >,
  TTransformedValues = TFieldValues,
> = Omit<
  SwitchProps,
  'name' | 'checked' | 'defaultChecked' | 'value' | 'error' | 'ref' | 'disabled'
> &
  FormControllerProps<TFieldValues, TName, TTransformedValues>;

/** `Switch` connected to react-hook-form. */
function FormSwitch<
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
}: FormSwitchProps<TFieldValues, TName, TTransformedValues>) {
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
    <Switch
      {...props}
      {...fieldProps}
      checked={field.value ?? false}
      onCheckedChange={(checked) => {
        field.onChange(checked);
        onCheckedChange?.(checked);
      }}
      onBlur={(event) => {
        field.onBlur();
        onBlur?.(event);
      }}
    />
  );
}

export { FormSwitch };
