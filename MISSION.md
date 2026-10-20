# Mission: Understand the pi agent harness well enough to build my own

## Why
I want to build my own agent harness. pi (github.com/earendil-works/pi) is a small, well-layered, production harness, so I am learning it from the ground up as a reference design: what each layer does, where the code lives, and why it is built that way.

## Success looks like
- I can draw pi's layer stack from memory (pi-ai -> pi-agent-core -> pi-coding-agent -> modes/TUI) and say what each layer owns.
- I can trace one user prompt end to end through the code: provider stream, agent loop, tool execution, session persistence, rendering.
- I can write a minimal harness of my own (provider stream + agent loop + 4 tools + JSONL session) using pi's patterns.
- I can explain the non-obvious design choices (event streams, AgentMessage vs Message, steering queues, session trees, compaction, extensions) and decide which ones to copy.

## Constraints
- Comfortable with agent concepts and a heavy Claude Code user; new to pi.
- TypeScript and Node idioms need explaining as they appear.
- Source of truth is the checked-out repo at ~/pi/pi (commit 26293e74f, 2026-10-20).

## Out of scope
- Contributing PRs to pi itself (repo conventions, release process).
- Per-provider quirks (each of the ~40 providers in packages/ai/src/providers) beyond one worked example.
- The experimental side packages (durable, chord, env) until the core path is understood.
