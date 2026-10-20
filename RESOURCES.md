# pi Agent Harness Resources

## Knowledge

- [Source: the pi monorepo (local checkout ~/pi/pi)](https://github.com/earendil-works/pi)
  The primary source. Every lesson cites file:line here. Use for: everything; code beats prose.
- [Doc: How Pi Works (packages/coding-agent/docs/how-pi-works.md)](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/how-pi-works.md)
  One-page official overview of loop, context, sessions, interfaces, extensions. Use for: the big picture before any deep dive.
- [Doc: pi-ai README (packages/ai/README.md)](https://github.com/earendil-works/pi/blob/main/packages/ai/README.md)
  Unified provider API, stream event protocol, tools, cross-provider handoff. Use for: lessons on the provider layer.
- [Doc: pi-agent-core README (packages/agent/README.md)](https://github.com/earendil-works/pi/blob/main/packages/agent/README.md)
  Agent class, event sequence diagrams, tool hooks, steering/follow-up. Use for: lessons on the agent loop.
- [Article: "What I learned building an opinionated and minimal coding agent" - Mario Zechner, 2025-11-30](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)
  The author's own design rationale: four layers, <1000-token system prompt, four tools, no sub-agents. Note: the repo has since grown (MCP and codemode now exist as optional extensions). Use for: the "why" behind design choices.
- [Docs site: pi.dev](https://pi.dev/docs/latest)
  User-facing docs (extensions, skills, sessions, RPC, SDK). Use for: how features look from the outside.
- [Talk: Mario Zechner on pi at AI Engineer](https://ai.engineer/talks/RjfbvDXpFls-pi-coding-agent)
  Author talk. Use for: motivation and philosophy, when you want it in video form.

## Wisdom (Communities)

- [pi Discord](https://discord.com/invite/3cU7Bz4UPx)
  The official community linked from the README. Use for: design questions, showing your own harness, extension help.

## Gaps

- No independent, deep architecture write-up of the current (2026) codebase; third-party blog posts lag the code. Rely on source + in-repo docs.
