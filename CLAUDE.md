# Project

TypeScript + Next.js / React. No automated tests in this project.

## Agent workflow

The main session is the orchestrator. Subagents cannot call each other, so the
main session passes results between them.

1. **Trivial change** (typo, one-line fix, rename): do it directly, no agents.
2. **Anything bigger:**
   1. Call `planner` with the user's request verbatim plus any context from the
      conversation. It returns a spec.
   2. If the spec has *Open questions*, ask the user before continuing.
   3. Call `developer` with the full spec (paste it, don't summarize).
   4. Check the developer's report against the spec's acceptance criteria. If
      something is missing, send `developer` a focused follow-up.
   5. Once the criteria are met and typecheck/lint pass, commit (see
      *Commits*). The main session commits — never the `developer` agent.
3. For quick codebase lookups during conversation, use the built-in `Explore`
   agent — no custom research agent is needed.

## Task log (required for every non-trivial task)

The main session keeps the log — it is the only one that sees every stage.
No separate agent for this.

- One file per task: `docs/tasks/YYYY-MM-DD-<short-slug>.md`, created from
  `docs/tasks/_template.md` right after the planner returns.
- Append a short entry **after each stage** (planned, questions answered,
  implemented, follow-up fix, done). 2–5 bullets, not the full agent output.
- Update the `Status` line at the top every time.
- Keep `docs/tasks/INDEX.md` as one line per task:
  `- [ ] YYYY-MM-DD <title> — <status>` (tick when done).
- Trivial changes done directly: one line in `INDEX.md` only, no task file.

## Commits

- Never commit to `main`/`master`. Before the first commit of a task, create a
  branch: `<type>/<task-slug>` (e.g. `feat/revenue-chart`).
- One commit per finished task (or per logical step of a large task). Stage
  only files the task touched — `git add <paths>`, never `git add -A`.
- Never `git push`, rebase, reset or force anything unless the user asks.
- Message format (Conventional Commits):

  ```
  <type>(<scope>): <imperative summary, max 72 chars>

  - What changed, with key file paths (2–5 bullets)

  Task: docs/tasks/<date>-<slug>.md
  ```

  Types: `feat`, `fix`, `refactor`, `style`, `chore`, `docs`.
- Trivial changes: a one-line message is fine, body optional.
- After committing, add the short hash to the task log's *Done* entry.

## Commands

<!-- fill in once the project exists -->
- dev: `npm run dev`
- typecheck: `npx tsc --noEmit --pretty false 2>&1 | head -50`
- lint: `npm run lint`
