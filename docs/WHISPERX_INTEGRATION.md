# WhisperX Indonesian Alignment — Stage D

Last updated: 2026-12-02.

## Decision and status

WhisperX is the approved subtitle-alignment engine for Gemini TTS. The first CPU-only forced-alignment run passed, and the production render workflow now runs alignment before Remotion rendering. Generated caption cues are burned into Main and speech intervals drive music ducking. Integrated CI run 46893499186 passed.

- WhisperX package: `3.8.6`, stable release, BSD-2-Clause.
- Indonesian alignment model: `cahya/wav2vec2-large-xlsr-indonesian`, Apache-2.0.
- Model is loaded through WhisperX's `load_align_model(language_code="id", ...)` API.
- Alignment runs on CPU in GitHub Actions; no GPU or diarization token is required.
- The known narration transcript is used as the forced-alignment reference. WhisperX does not replace or rewrite the approved TTS script.
- The generated outputs are separate artifacts: word timing JSON and phrase-grouped SRT. On the isolated subtitle proof branch, the generated TypeScript module also exports individual word timings in frame units for native Remotion styling.
- Main renders styled captions from generated WhisperX cues. Voice-aware ducking is active in both music beds. Full-speed listening and subtitle safe-area review remain pending.

References:
- WhisperX repository and API: https://github.com/m-bain/whisperX
- WhisperX 3.8.6 release: https://github.com/m-bain/whisperX/releases/tag/v3.8.6
- Indonesian model card and licence: https://huggingface.co/cahya/wav2vec2-large-xlsr-indonesian
- Indonesian model mapping in WhisperX alignment code: https://github.com/m-bain/whisperX/blob/v3.8.6/whisperx/alignment.py

## Workflow

Production alignment runs inside `.github/workflows/render.yml`. The separate `.github/workflows/whisperx-align.yml` workflow remains manual for auditioning alternative Gemini voices.

1. Generate the Gemini WAV using the same production model and selected voice.
2. Install CPU-only PyTorch 2.8.0 and WhisperX 3.8.6.
3. Load the Indonesian Wav2Vec2 alignment model.
4. Force-align the approved transcript against the Gemini audio.
5. Validate word timing coverage; fail below 80% so poor alignment cannot silently pass.
6. Generate `main-id.gemini.words.json` and phrase-grouped `main-id.gemini.srt`.
7. Upload both files as `whisperx-gemini-subtitles`.

## Why it is isolated

WhisperX adds a large Python/PyTorch dependency set and downloads a large acoustic model. CPU installation, model loading, caching and first alignment quality have been measured. It is now part of the production render so captions and speech-aware ducking always use the same Gemini take. The model and pip caches reduce repeated installation/download cost.

## Validation result — 2026-12-02

- [x] WhisperX 3.8.6 installed with CPU-only PyTorch 2.8.0.
- [x] Indonesian model loaded and forced alignment completed.
- [x] 85/85 words aligned (100% coverage).
- [x] Word timings passed monotonicity and audio-duration validation.
- [x] 15 SRT caption groups generated.
- SRT was inspected. The opening phrase “Selamat datang di Remotion Smartphone Only.” is kept together after increasing the caption width limit to 48 characters.
- Initial alignment run: https://github.com/youbellkey2/remotion-smartphone-only/actions/runs/46891868869
- Integrated production render: https://github.com/youbellkey2/remotion-smartphone-only/actions/runs/46893499186
- Latest integrated artifact: `whisperx-gemini-subtitles`, ID `15611245995`, available for seven days.

## Current visual subtitle status and next stage

- [x] WhisperX word-level alignment and SRT generation are integrated in production CI.
- [x] Generated timing module feeds the current phrase-level Remotion caption track and speech-aware music ducking.
- [x] Current production caption card is burned into Main.
- [x] Export individual word timings into the generated TypeScript module on the isolated proof branch.
- [ ] Approve and integrate an individual-word visual style into production Main.
- [ ] Improve typographic hierarchy, layout, safe-area behavior and style variation.
- [ ] Review every caption transition at full speed on a phone.

Important distinction: WhisperX alignment is complete. The remaining work is the visual presentation layer, not a replacement transcription/alignment engine. Production `src/CaptionTrack.tsx` still consumes phrase-level `captionCues`. The isolated `integration/subtitle-visual-proof` branch adds a `wordTimings` TypeScript export and four proof compositions; production Main does not consume this new export yet.

The candidate repository review and security decisions are documented in [Subtitle Style Research](SUBTITLE_STYLE_RESEARCH.md). No candidate package has been installed. In particular, do not install/import/execute `vshukla7/remotion-captions-themes`: its inspected entry point contains obfuscated remote-fetch and dynamic code-execution behavior.

## Next integration after acceptance

- Inspect the full WhisperX word JSON and generated TypeScript timing contract.
- Build an isolated native Remotion word-level caption proof with several controlled theme presets.
- Preserve SRT/JSON exports and use the same WhisperX timing source.
- Add visual tests for timing, punctuation, wrapping, safe areas and first/last word.
- Compare rendered styles at phone size; replace Main only after user approval.
- Do not add another ASR, Python/Playwright, Docker or FFmpeg subtitle-rendering stack.
- Keep audio ducking, Gemini TTS, mastering and production voice unchanged.

## Production integration validation

- Integrated render run: https://github.com/youbellkey2/remotion-smartphone-only/actions/runs/46893499186
- WhisperX aligned 85/85 words (100% coverage) and generated 15 caption groups.
- The generated TypeScript timing module feeds both the Remotion caption track and voice-aware music ducking.
- Main burns captions at the lower safe area with a dark translucent background, 38 px typography and short fade transitions.
- The same speech intervals reduce music to 42% of its base volume, with a 7-frame lead-in and 18-frame release.
- Visual smoke frames for the opening caption and closing card passed.
- Subtitle and timing artifact: `whisperx-gemini-subtitles`, ID `15611245995`.
- Remaining: human review of all captions against the full video, phone-speaker listening, and a second voice comparison.


## Isolated word-level visual proof — 2026-12-02

- Branch: `integration/subtitle-visual-proof` (based on `integration/director-audio-production`).
- The alignment script now serializes each grouped word as `word`, `startFrame`, `endFrame`, `groupIndex` and optional `score`. Frame values use the existing 30 FPS project timebase.
- The existing `captionCues` and `speechSegments` exports are retained unchanged. The JSON report and SRT generation remain unchanged; no second alignment pass is introduced.
- Four native Remotion proof compositions consume the same `wordTimings`: Clean Kinetic, Karaoke Sweep, Pop Focus and Editorial Minimal.
- Production Main and `src/CaptionTrack.tsx` remain unchanged. The proof is not yet accepted for production.
- A fresh Actions run is required to verify the generated timing contract, TypeScript build and visual smoke frames. Human inspection at phone size remains the approval gate.
