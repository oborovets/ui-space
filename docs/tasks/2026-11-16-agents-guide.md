# Agent usage guide for @org/ui

**Status:** done
**Request:** Explain to Claude in a new consumer project how to use the library without burning tokens.

---

## 2026-11-16 — Planned (main session)
- Docs-only task written directly by the main session (no planner/developer: content comes from SPEC and READMEs).
- Files: `packages/ui/AGENTS.md`, `packages/ui/agent-skill/SKILL.md`, `packages/ui/package.json` (`files`), `packages/ui/README.md`.

## 2026-11-16 — Implemented
- `AGENTS.md`: hard rules, setup, catalog table with key props, "choosing" guide, a11y rules for app code, ui-rhf forms.
- `agent-skill/SKILL.md`: thin skill that points to `node_modules/@org/ui/AGENTS.md`, README only as fallback.
- Both shipped via `files`; README section "Using with coding agents"; patch changeset.

## 2026-11-16 — Done
- Acceptance criteria met: yes
- Commit: 913321b
