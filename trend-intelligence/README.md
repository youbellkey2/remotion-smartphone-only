# Youbellkey Lab — Trend Intelligence

This folder contains a GitHub Actions runner for the upstream
[Last30Days skill](https://github.com/mvanhorn/last30days-skill).

## What it does

- Runs the upstream Last30Days discovery engine in GitHub-hosted Ubuntu.
- Targets Youbellkey Lab topics: AI tools, open-source, coding agents, AI video,
  creator automation, and practical developer workflows.
- Uploads the engine output as a downloadable workflow artifact.
- Uses Python 3.12+ and does not require your laptop to stay on.

## Run it

1. Open the repository's **Actions** tab.
2. Select **Youbellkey Lab — Daily Trend Discovery**.
3. Choose **Run workflow**.
4. Download the `last30days-trend-report` artifact from the completed run.

It is also scheduled daily at 01:00 UTC (08:00 WIB).

## API keys

The workflow can run with the engine's available no-key/public-source coverage.
For optional providers, add only the credentials you actually have under
**Settings → Secrets and variables → Actions**. Supported optional variables
are passed through when present:

- `LAST30DAYS_API_KEY`
- `LAST30DAYS_API_BASE`

Do not put credentials in repository files or commit them. The upstream skill
may require additional provider-specific credentials for broader Reddit, X,
YouTube, or other source coverage; consult its current documentation.

## Important limitation

This workflow runs the upstream one-shot discovery mode and preserves its
output. It does not perform the full interactive three-leg host-judged protocol
(nomination review → deep research → angle finalization), because GitHub Actions
cannot make editorial judgments on its own without a configured model/API
or a human review step. Treat the report as a candidate-trend feed, not as
verified viral predictions.

Every candidate must still be checked against its primary source and tested
before making factual claims in a Reel.

## Upstream

- Repository: https://github.com/mvanhorn/last30days-skill
- License and setup instructions: see upstream repository.
