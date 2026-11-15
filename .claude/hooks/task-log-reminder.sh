#!/bin/bash
# PostToolUse hook: after the planner or developer subagent finishes,
# remind the main session to update the task log in docs/tasks/.
agent=$(jq -r '.tool_input.subagent_type // empty')

case "$agent" in
  planner|developer) ;;
  *) exit 0 ;;
esac

jq -n --arg a "$agent" '{
  hookSpecificOutput: {
    hookEventName: "PostToolUse",
    additionalContext: ("The \($a) agent just finished. Before doing anything else, update the task log per CLAUDE.md: append a short timestamped entry for this stage to docs/tasks/<date>-<slug>.md (create it from docs/tasks/_template.md if this is a new task), update its Status line, and update the task line in docs/tasks/INDEX.md." + (if $a == "developer" then " If the acceptance criteria are met, commit per the Commits section of CLAUDE.md and record the commit hash in the log." else "" end))
  }
}'
