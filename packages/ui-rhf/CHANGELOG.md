# @org/ui-rhf

## 0.1.1

### Patch Changes

- 0a6320f: Add `AmountField` (money input; integer minor units, currency symbol and fraction digits from `Intl`) and `FormAmountField`.
- 0a6320f: Add `DatePicker` (ISO `YYYY-MM-DD` value, `min` / `max`, translated `locale`; adds `react-day-picker` as a dependency) and `FormDatePicker`. Also exports `dateLocaleEnUS` and `dateLocaleUk`.
- Updated dependencies [059db65]
- Updated dependencies [450a3a3]
- Updated dependencies [0a6320f]
- Updated dependencies [d30a1c0]
- Updated dependencies [96d4583]
- Updated dependencies [79831cb]
- Updated dependencies [d4ede24]
- Updated dependencies [a19cfc2]
- Updated dependencies [218f283]
- Updated dependencies [0a6320f]
- Updated dependencies [0a6320f]
- Updated dependencies [3e81040]
- Updated dependencies [b56e20d]
- Updated dependencies [53274b9]
- Updated dependencies [0a6320f]
- Updated dependencies [d9bdbf2]
- Updated dependencies [c862cec]
- Updated dependencies [24f46a7]
- Updated dependencies [3eefccc]
  - @org/ui@0.1.1

## 0.1.0

Initial release (2026-11-15).

### Added

- `@org/ui-rhf` package: react-hook-form bindings for `@org/ui`.
- `FormTextField`, `FormTextarea`, `FormSelect`, `FormRadioGroup`, `FormAutocomplete`, `FormCheckbox` and `FormSwitch`, built on `useController` with a type-checked `name`.
- `FormControllerProps` type.
- Storybook with Zod, `rules`, `FormProvider` and disabled examples.
