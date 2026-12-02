# Graphify project guide

- Official tool: https://github.com/Graphify-Labs/graphify
- Project skill: `.agents/skills/graphify/SKILL.md`
- Setup and execution: `docs/GRAPHIFY_SETUP.md`
- Conversation decisions: `docs/SESSION_LOGBOOK.md`
- Current implementation state: `docs/PROJECT_STATE.md`
- Expected generated files: `graphify-out/graph.json`, `graphify-out/graph.html`, `graphify-out/GRAPH_REPORT.md`.

## Status — 2026-12-02
The project-scoped Codex skill is registered, but the actual repository knowledge graph has NOT yet been generated or verified. The GitHub Actions workflow installs/registers the skill in an ephemeral runner; it does not build the graph. Run the Graphify skill in a supported coding-agent environment to create the outputs. Do not treat `graphify-out/README.md` as generated graph data.
