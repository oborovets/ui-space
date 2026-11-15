# Form fields wave 1: Textarea, RadioGroup, Switch, Autocomplete

**Status:** done
**Request:** Implement the next wave of @org/ui components as proposed: Textarea, RadioGroup, Switch and Autocomplete/Combobox, completing the form-field set before `@org/ui-rhf`.

---

## 2026-11-15 — Planned (planner)
- Goal: Textarea (auto-resize via field-sizing, showCount), RadioGroup (options, descriptions, layout-only orientation, ref → group root), Switch (sm/default), Autocomplete (single select on cmdk + Popover, own filtering, async/loading, hidden input for native submit).
- New dep: `cmdk@^1.1.1`; vendored primitives textarea, radio-group, switch, popover, command (internal); shared `useControllableState`, `FieldGroupLabel`.
- A11y: unchecked Checkbox/Radio/Switch border → `border-muted-foreground` (WCAG 1.4.11), recorded in CHANGELOG `### Changed`.
- Open questions: none.

## 2026-11-15 — Implemented (developer)
- Added primitives textarea/radio-group/switch/popover/command, `useControllableState`, `FieldGroupLabel`, components Textarea/RadioGroup/Switch/Autocomplete + stories; exports, NativeForm, CHANGELOG, README, SPEC updated; `cmdk@^1.1.1`.
- Deviations: `{...props}` before explicit props in RadioGroup; lint-driven `x ? true : undefined` instead of `||`; Async story clears options on empty query.
- tsc: pass · lint: pass · format: pass · build, check:package, build-storybook: pass (per developer).

## 2026-11-15 — Follow-up fix (main session)
- Switch error border lost to `data-[state=unchecked]:border-muted-foreground` → added `aria-invalid:data-[state=unchecked]:border-destructive` in `primitives/switch.tsx`.
- Browser check: NativeForm submits all 7 fields; Autocomplete ArrowDown opens, focus to search, filter "ukr", Enter selects + focus back to trigger, popover = trigger width, dark Open story readable; RadioGroup ref focus lands on checked radio, labelled by "Plan".
- Not verified: per-story a11y addon panel, Firefox behaviour.

## 2026-11-15 — Done
- Acceptance criteria met except per-story a11y panel / Firefox (not verified).
- Commit: 2ba10d5 on `feat/ui-form-fields`.
