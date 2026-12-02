# Graphify — setup, execution and output status

Official upstream: https://github.com/Graphify-Labs/graphify  
Package: `graphifyy` (two y characters)  
CLI: `graphify`  
License: Apache-2.0

## What it does
Graphify builds a navigable knowledge graph from a code/document corpus. Normal outputs include:
- `graphify-out/graph.json` — graph data.
- `graphify-out/graph.html` — interactive visualization.
- `graphify-out/GRAPH_REPORT.md` — analysis report.

This graph is separate from the continuity records. Read `docs/SESSION_LOGBOOK.md` for decisions/history and `docs/PROJECT_STATE.md` for implementation status.

## Install and invoke
Requires a supported Python environment (upstream currently specifies Python 3.11.5–3.14) and `uv`. Check upstream for current platform requirements.

```bash
uv tool install graphifyy
graphify install --project --platform codex
```

Then, from Codex in the repository, invoke the Graphify skill using upstream syntax (commonly `$graphify .`). This is an agent skill invocation, not a shell command. Follow its staged extraction, graph construction, analysis and export steps.

## GitHub Actions workflow scope
`.github/workflows/graphify.yml` installs the CLI in a temporary GitHub Actions runner and registers the project-scoped Codex skill. The runner is ephemeral. This workflow does NOT run semantic graph-building and does NOT install Graphify persistently on the user's Android device.

## Current status — 2026-12-02
- Project skill: present at `.agents/skills/graphify/SKILL.md`.
- Setup guide: present.
- Skill-registration workflow previously succeeded: run `46854607138`.
- Actual knowledge graph: NOT YET BUILT / NOT VERIFIED.
- `graphify-out/graph.json`, `graphify-out/graph.html`, and `graphify-out/GRAPH_REPORT.md`: absent at last repository inspection.
- `graphify-out/README.md` is a status note only, not a Graphify-generated graph or report.

## Completion checklist
- [ ] Run the Graphify skill in a supported coding-agent environment at the repository root.
- [ ] Confirm `graphify-out/graph.json` exists and contains nodes and edges.
- [ ] Confirm `graphify-out/graph.html` opens in a browser.
- [ ] Read `graphify-out/GRAPH_REPORT.md`; check communities, key nodes, surprising connections and token/cost notes.
- [ ] Record actual generation date, repository commit and warnings in this guide and the project logbook.

Never report Graphify as completed based only on CLI installation or skill registration.

## References
- Skill: `.agents/skills/graphify/SKILL.md`
- Workflow: `.github/workflows/graphify.yml`
- Logbook: `docs/SESSION_LOGBOOK.md`
- Project state: `docs/PROJECT_STATE.md`
- Upstream: https://github.com/Graphify-Labs/graphify
