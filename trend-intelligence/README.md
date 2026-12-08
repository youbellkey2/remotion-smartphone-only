# Youbellkey Lab — Trend Intelligence

Daily pipeline: **Trend → Fact-check → Viral Score → Script → Storyboard**.

## What runs each day

1. **Trend discovery** — upstream Last30Days finds candidate conversations from configured public sources.
2. **Fact-check** — source links are checked for reachability and claims are compared with primary sources. URL reachability is not proof.
3. **Viral score** — 0–100 editorial priority: freshness (20), audience fit (20), visual demo (20), story tension (15), evidence (15), clarity (10). Not a view forecast.
4. **Script** — Indonesian 30–45 second short-form script, hook, voiceover and CTA.
5. **Storyboard** — practical visual beats with motion, on-screen text and assets to capture.

Runs daily at **08:00 WIB**. Manual run: GitHub Actions → **Youbellkey Lab — Daily Trend Discovery** → **Run workflow**.

## Enable model-assisted editorial

Configure an OpenAI-compatible Chat Completions API:

- **Settings → Secrets and variables → Actions → Secrets**
  - EDITORIAL_API_KEY — API key.
- **Variables**
  - EDITORIAL_MODEL — exact model ID supported by your provider.
  - EDITORIAL_API_BASE — optional; defaults to https://api.openai.com/v1.

The provider must support POST /chat/completions and JSON response mode. Keep keys in Actions Secrets, never in code. API usage may incur charges.

## Safe fallback without an API key

Discovery still runs and emits a draft structure, but every concept is marked **UNVERIFIED**, score 0 and **HOLD**. This is intentional: without a model it must not pretend to have fact-checked claims or evaluated virality.

With model-assisted mode, only concepts scoring at least 62/100 and marked PRODUCE are included. It may return fewer than three when evidence is weak; it will not pad the slate with weak ideas.

## Artifact

Download **youbellkey-daily-content-report** from the completed run. It includes raw discovery, daily-content-slate.md and daily-content-slate.json.

## Editorial guardrails

- Never invent tests, benchmarks, prices, release dates, licenses, features or compatibility.
- Distinguish official claims from independently verified facts.
- Security stories require authoritative sources and safe high-level framing.
- Human review remains required before publishing.
