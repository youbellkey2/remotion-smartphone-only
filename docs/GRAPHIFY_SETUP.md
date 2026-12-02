# Graphify setup for this repository

Official upstream: https://github.com/Graphify-Labs/graphify
License: Apache-2.0
Official PyPI package: graphifyy (two y's)
CLI command: graphify

## Purpose
Graphify turns code and documentation into a queryable knowledge graph. Expected outputs include graphify-out/graph.json, graphify-out/graph.html and graphify-out/GRAPH_REPORT.md.

Graphify does not replace the conversation logbook. Also read docs/SESSION_LOGBOOK.md and docs/PROJECT_STATE.md to restore decisions and progress.

## Install on a supported computer
Requirements: Python 3.11.5–3.14 and uv. Check official upstream for current platform support.

The repository includes a GitHub Actions workflow at .github/workflows/graphify.yml. It installs Graphify in a temporary runner and registers the project-scoped Codex skill. It does not install Graphify on the Android phone.

```bash
uv tool install graphifyy
graphify install --project --platform codex
$graphify .  (run this inside Codex in the repository; this is the skill invocation, not a shell command)
```

Verify that graphify-out/graph.json, graphify-out/graph.html and graphify-out/GRAPH_REPORT.md exist.
For Codex, upstream may use $graphify as the invocation form.

## Current limitation
This repository is managed through GitHub on Android. Adding this guide and the project skill does not install the Python CLI, execute it, or generate a graph. Those steps require a compatible terminal/agent runtime. Current status is recorded in docs/PROJECT_STATE.md.

## Project skill
The project-scoped Codex skill is stored at .agents/skills/graphify/SKILL.md and is based on the official Graphify-Labs Codex skill. Refer to upstream for updates and required sidecar reference files.