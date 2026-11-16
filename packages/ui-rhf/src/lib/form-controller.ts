import type { ReactNode } from 'react';
import { useController } from 'react-hook-form';
import type {
  ControllerRenderProps,
  FieldPath,
  FieldValues,
  RefCallBack,
  UseControllerProps,
} from 'react-hook-form';

export type FormControllerProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> = Pick<
  UseControllerProps<TFieldValues, TName, TTransformedValues>,
  'name' | 'control' | 'rules' | 'shouldUnregister' | 'defaultValue' | 'disabled'
>;

export type StringFieldValue = string | null | undefined;
export type NumberFieldValue = number | null | undefined;
export type BooleanFieldValue = boolean | null | undefined;

type UseFormControllerResult<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  field: ControllerRenderProps<TFieldValues, TName>;
  fieldProps: {
    name: string;
    ref: RefCallBack;
    disabled: boolean | undefined;
    required: boolean | undefined;
    error: boolean;
    helperText: ReactNode;
  };
};

function isRequiredRule(rule: unknown): boolean {
  if (typeof rule === 'object' && rule !== null && 'value' in rule) {
    return rule.value === true;
  }
  return Boolean(rule);
}

/** Connects a field to react-hook-form and derives the props shared by every binding. */
function useFormController<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
  TTransformedValues,
>({
  name,
  control,
  rules,
  shouldUnregister,
  defaultValue,
  disabled,
  required,
  helperText,
}: FormControllerProps<TFieldValues, TName, TTransformedValues> & {
  required?: boolean;
  helperText?: ReactNode;
}): UseFormControllerResult<TFieldValues, TName> {
  const { field, fieldState } = useController({
    name,
    control,
    rules,
    shouldUnregister,
    defaultValue,
    disabled,
  });
  const message = fieldState.error?.message;

  return {
    field,
    fieldProps: {
      name: field.name,
      ref: field.ref,
      disabled: field.disabled ?? disabled,
      required: required ?? isRequiredRule(rules?.required),
      error: fieldState.invalid,
      helperText: message === undefined || message === '' ? helperText : message,
    },
  };
}

export { useFormController };
