# Youbellkey Trend Intelligence

A dedicated GitHub Actions deployment template for the upstream
[mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill).

## Purpose

Discover fresh internet trends for **Youbellkey Lab**:

- AI tools and AI agents
- Open-source coding and developer workflows
- Local models and free/low-cost AI
- AI video, motion graphics, and creator automation
- New GitHub projects with unusual momentum
- Useful technology that has a strong visual demo or a clear audience problem

This template uses the upstream Last30Days engine. It does not reimplement its research logic.

## Important: deploy as a separate repository

The GitHub connection used to prepare this template can create files in an existing repository but cannot create a new GitHub repository. These files are staged here so they can be moved into a new repository named:

`youbellkey-trend-intelligence`

Create that empty repository under the `youbellkey2` account, then copy the contents of this folder to its root. The workflow must end up at:

`.github/workflows/last30days.yml`

Do not leave it nested under `trend-intelligence-template/` in the new repository.

## What the workflow does

- Runs daily at 06:30 UTC (13:30 WIB).
- Can also be started manually from the Actions tab.
- Uses the upstream one-shot discovery mode for a domain-scoped sweep.
- Stores a Markdown report as a GitHub Actions artifact for 14 days.
- Adds a short report excerpt to the Actions run summary.
- Uses only free/keyless sources by default; optional credentials can expand coverage.

The scheduled run is intentionally once per day initially. Discovery can enrich multiple nominated topics and may take several minutes; increase cadence only after observing actual runtime and source quality.

## Setup

1. Create the new public or private repository `youbellkey-trend-intelligence`.
2. Copy this folder's contents to the repository root, preserving hidden files.
3. In repository Settings → Secrets and variables → Actions, add only the credentials you already have:
   - `SCRAPECREATORS_API_KEY` — optional social-platform coverage.
   - `X_BEARER_TOKEN` — optional official X API access.
   - `XAI_API_KEY` — optional X/reasoning backend, depending on upstream configuration.
   - `BRAVE_API_KEY` — optional web search.
   - `OPENAI_API_KEY` or `OPENROUTER_API_KEY` — optional reasoning/reranking.
   - `PERPLEXITY_API_KEY` — optional Perplexity research.
   - `BSKY_HANDLE` and `BSKY_APP_PASSWORD` — optional Bluesky.
4. Open Actions → **Last30Days Trend Discovery** → Run workflow.
5. Download the `youBellkey-trend-report` artifact from the run.

Secrets are optional. Never put API keys directly in workflow files, reports, or commits.

## What this does not claim

The discovery run is a trend-finding aid, not a guarantee of virality. GitHub stars, Reddit upvotes, and social engagement are signals, not proof that an Instagram Reel will perform well. Review evidence, freshness, relevance to Indonesian audiences, and whether a claim can be demonstrated before publishing.

The scheduled workflow uses Last30Days' one-shot discovery mode. The full three-stage host-judged protocol described in the upstream skill requires an interactive agent to read nominations, judge every candidate, and write evidence-grounded content angles. A GitHub Actions runner alone does not perform that model-led judgment step.
