---
'@org/ui': patch
---

Disabled fields (`TextField`, `Textarea`, `Select`, `Autocomplete`, `Checkbox`, `Switch`, `RadioGroup`) now dim only the label and control; helper, error and counter text keep full contrast (fixes an axe color-contrast violation). `TextField` input text is no longer dimmed twice. No API change.
