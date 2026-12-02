# TTS Integration — Gemini production, Edge test provider

Last updated: 2026-12-02

## Current authoritative decision

- **Gemini 3.8 Flash TTS is the current production narration provider for this project and for ongoing production tests.**
- Production render calls `npm run tts:generate:gemini` directly. It does not silently fall back to Edge.
- Edge TTS remains preserved as a separate comparison/test provider and can still be invoked through `npm run tts:generate` (the dispatcher) or `TTS_PROVIDER=edge`.
- The existing Gemini generator, API key handling, retry policy and SHA-256 cache are retained.
- Current generator default voice is `Algieba`. The exact voice used in the earlier successful listening test was not recorded, so Algieba is a provisional workflow default, not a claim that the user explicitly selected it. Set repository variable `GEMINI_TTS_VOICE` only after confirming the preferred voice.
- The production workflow requires GitHub Actions secret `GEMINI_API_KEY`. The secret value is never readable through the repository connector and must never be logged or committed.
- Gemini output: `public/audio/narration/main-id.gemini.wav`, 24 kHz, mono, signed 16-bit PCM.
- WhisperX is the approved subtitle-alignment direction, but Indonesian forced alignment, generated SRT, and word-level timing validation remain a separate pending stage. Do not claim WhisperX is already running.

## Production render path

1. Restore the Gemini WAV cache.
2. Generate narration directly with Gemini Flash TTS.
3. Validate RIFF/WAVE signature and nontrivial output size.
4. Render Remotion Main using the Gemini WAV path.
5. Master the complete audio mix after rendering using FFmpeg two-pass loudnorm.
6. Upload the Gemini WAV, pre-master MP4 and mastered MP4 as separate artifacts.

The production render workflow must not use the Edge dispatcher or Edge SRT as a substitute for Gemini audio. If Gemini fails, the workflow must fail visibly; this prevents an Edge fallback from being mistaken for a Gemini production render.

## Gemini generator configuration

- Script: `scripts/generate-gemini-narration.mjs`.
- Model default: `gemini-3.8-flash-tts`.
- Voice default: `Algieba` (provisional until exact audition voice is confirmed).
- Optional environment overrides: `GEMINI_TTS_MODEL`, `GEMINI_TTS_VOICE`, `GEMINI_TTS_STYLE`.
- API credential: `GEMINI_API_KEY` only.
- Cache: `out/tts-cache/gemini`; cache key covers transcript, model, voice, style, format and generator version.
- No additional runtime npm dependency is required.

## Edge TTS — retained comparison provider

The original Edge generator is preserved at `scripts/generate-edge-narration.mjs`. It uses pinned `node-edge-tts@1.2.12`, with Indonesian voices `id-ID-GadisNeural` and `id-ID-ArdiNeural`, and produces MP3, word-boundary JSON and phrase-grouped SRT. It is not the current production render provider.

Run an Edge comparison separately:

```bash
TTS_PROVIDER=edge npm run tts:generate
```

## Historical implementation notes

- Gemini Stage C introduced `scripts/generate-gemini-narration.mjs`, `npm run tts:generate:gemini`, a manual Actions workflow, bounded retries, sanitized errors and SHA-256 cache.
- Provider dispatcher retains `TTS_PROVIDER=edge|gemini` and explicit `TTS_FALLBACK=edge|none`. The production render workflow deliberately bypasses the dispatcher and invokes Gemini directly.
- The user listened to a Gemini result and judged its quality good. The exact voice ID was not recorded in that checkpoint.
- No Gemini word timestamps are assumed. WhisperX alignment must be implemented and tested separately before SRT/word-level synchronization is claimed.

## Local commands

```bash
npm ci
npm run tts:generate:gemini
npm run typecheck
npm run visual:test
npm run render
```

For local Gemini generation, export `GEMINI_API_KEY` in the shell environment. Never place it in a committed `.env` file.
