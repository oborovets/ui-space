import { useState } from 'react';

type ControllableStateParams<T> = {
  value: T | undefined;
  defaultValue: T;
  onChange?: (value: T) => void;
};

/**
 * Controlled when `value !== undefined`, otherwise keeps internal state.
 * The setter always calls `onChange`.
 */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: ControllableStateParams<T>): [T, (next: T) => void] {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;

  function setValue(next: T) {
    if (!isControlled) {
      setInternal(next);
    }
    onChange?.(next);
  }

  return [isControlled ? value : internal, setValue];
}
