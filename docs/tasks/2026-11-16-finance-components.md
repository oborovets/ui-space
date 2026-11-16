# Library wave 5: Chart, DatePicker, AmountField, Sheet

**Status:** done
**Request:** Components needed by the family budget app: charts for the analytics dashboard, date picker, UAH amount input, Sheet for mobile navigation/forms.

---

## 2026-11-16 — Planned (planner)
- Sheet (vendored, closeLabel, 4 sides), AmountField (integer minor units, Intl formatting, hidden input), DatePicker (react-day-picker 10, ISO `YYYY-MM-DD` strings, uk/en locales re-exported), Chart (recharts 3.10 dependency, curated re-exports, required `label`, new `--chart-1..5` tokens ≥3:1).
- ui-rhf: FormAmountField, FormDatePicker, BudgetTransaction story.
- Open questions: none (user asked to decide technical questions; planner decided all).
- Committed as one task commit (developer implements all four in one run).

## 2026-11-16 — Implemented (developer)
- Sheet (8 stories), AmountField + FormAmountField (10), DatePicker + FormDatePicker (11), Chart + `--chart-1..5` (9); docs, both SKILLs, 4 patch changesets.
- Deviations: derived `dateLocaleEnUS` with full-date day labels (axe label-content-name-mismatch); targeted eslint-disables for Calendar autoFocus and deprecated legend prop; sr-only chart table `overflow-visible`.
- Checks: typecheck, lint, format, build, check:package pass; check:stories ui 220/220, ui-rhf 5/5, no a11y opt-outs. Main session re-ran typecheck/lint/format/build.

## 2026-11-16 — Done
- Acceptance criteria met: yes
- Commit: 6a26e2d
