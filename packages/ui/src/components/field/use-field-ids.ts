import { useId } from 'react';

type FieldIds = {
  controlId: string;
  helperTextId: string;
  labelId: string;
};

export function useFieldIds(id?: string): FieldIds {
  const generatedId = useId();
  const controlId = id ?? generatedId;

  return {
    controlId,
    helperTextId: `${controlId}-helper`,
    labelId: `${controlId}-label`,
  };
}
