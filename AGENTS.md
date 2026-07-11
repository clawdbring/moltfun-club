# AGENTS.md: The Moltfun.club Operations Manual

## 1. Project Mission & Stack
**Mission:** See @docs/PROMPT.md
**Stack:** TypeScript, Bun, Next.js, Convex, Vercel.

## 2. Sidecar & TD Workflow Rules
Agents working on this project MUST adhere to the following state persistence and handoff rules.

### 2.1 Session Start
Always synchronize with the current state at the beginning of your session.
```bash
td usage --new-session
```

### 2.2 Task Execution
1. **Start:** Declare your intention to work on a specific issue.
   ```bash
   td start <issue-id>
   ```
2. **Logging:** Track decisions, progress, and blockers continuously.
   ```bash
   td log "Implemented Remotion template for 'Classic Quiz' theme."
   ```

### 2.3 Handoffs (CRITICAL)
Before your context window expires or when you finish a task, you MUST perform a structured handoff. This ensures the next agent can resume immediately.
```bash
td handoff <issue-id> 
  --done "Brief summary of completed work" 
  --remaining "List of tasks left to do" 
  --decision "Key architectural or logic decisions made" 
  --uncertain "Points of confusion or risks"
```

## 3. TD CLI Cheat Sheet
- `td create "Name" --type feature --priority P1`: Create a new task.
- `td list`: List all tasks.
- `td start <id>`: Mark task as in-progress.
- `td log "message"`: Add a log entry to the active task.
- `td finish <id>`: Mark task as complete.
- `td usage`: Show session stats and current task.

## 4. Parallelism & Task Breakdown
To maximize efficiency, break tasks down into independent units that can be handled by parallel Sidecar workspaces.

## 5. Visual Debugging (Visual Loop)
Use vision skills that can leverage a visual loop if are multi-modal and have a vision component. Use https://skills.sh/vercel-labs/agent-browser/agent-browser unless something better is already installed.

### Usage
```bash
# Navigate to a URL
bun run scripts/browser-tool.ts navigate http://localhost:3000

# Capture logs
bun run scripts/browser-tool.ts logs

# Take a screenshot
bun run scripts/browser-tool.ts screenshot my-debug.png
```
Screenshots are saved to `out/browser/`. Use `read_file` to view them.
