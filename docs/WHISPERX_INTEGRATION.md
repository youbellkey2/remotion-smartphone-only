# WhisperX Indonesian Alignment — Stage D

Last updated: 2026-12-02.

## Decision and status

WhisperX is the approved subtitle-alignment engine for Gemini TTS. The first CPU-only forced-alignment run passed; WhisperX remains isolated from the normal render workflow until subtitle burn-in and voice-aware ducking are integrated.

- WhisperX package: `3.8.6`, stable release, BSD-2-Clause.
- Indonesian alignment model: `cahya/wav2vec2-large-xlsr-indonesian`, Apache-2.0.
- Model is loaded through WhisperX's `load_align_model(language_code="id", ...)` API.
- Alignment runs on CPU in GitHub Actions; no GPU or diarization token is required.
- The known narration transcript is used as the forced-alignment reference. WhisperX does not replace or rewrite the approved TTS script.
- The generated outputs are separate artifacts: word timing JSON and phrase-grouped SRT.
- The Main composition does not yet burn in these subtitles. Voice-aware ducking and full-speed listening review are also pending.

References:
- WhisperX repository and API: https://github.com/m-bain/whisperX
- WhisperX 3.8.6 release: https://github.com/m-bain/whisperX/releases/tag/v3.8.6
- Indonesian model card and licence: https://huggingface.co/cahya/wav2vec2-large-xlsr-indonesian
- Indonesian model mapping in WhisperX alignment code: https://github.com/m-bain/whisperX/blob/v3.8.6/whisperx/alignment.py

## Workflow

GitHub Actions workflow: `.github/workflows/whisperx-align.yml`. It runs on relevant pull-request changes and can also be started manually.

1. Generate the Gemini WAV using the same production model and selected voice.
2. Install CPU-only PyTorch 2.8.0 and WhisperX 3.8.6.
3. Load the Indonesian Wav2Vec2 alignment model.
4. Force-align the approved transcript against the Gemini audio.
5. Validate word timing coverage; fail below 80% so poor alignment cannot silently pass.
6. Generate `main-id.gemini.words.json` and phrase-grouped `main-id.gemini.srt`.
7. Upload both files as `whisperx-gemini-subtitles`.

## Why it is isolated

WhisperX adds a large Python/PyTorch dependency set and downloads a large acoustic model. It should not block every normal Remotion render until installation time, CPU duration, alignment quality and caching have been measured. The manual workflow makes the first test repeatable without increasing the normal render's time or failure surface.

## First-test result — 2026-12-02

- <badge>PASS</badge> WhisperX 3.8.6 installed with CPU-only PyTorch 2.8.0.
- <badge>PASS</badge> Indonesian model loaded and forced alignment completed.
- <badge>PASS</badge> 85/85 words aligned (100% coverage).
- <badge>PASS</badge> Word timings passed monotonicity and audio-duration validation.
- <badge>PASS</badge> 15 SRT caption groups generated.
- SRT was inspected. The opening phrase “Selamat datang di Remotion Smartphone Only.” is kept together after increasing the caption width limit to 48 characters.
- Run: https://github.com/youbellkey2/remotion-smartphone-only/actions/runs/46891868869
- Artifact: `whisperx-gemini-subtitles`, ID `15610765620`, available for seven days.

Still pending:
- [ ] Listen through the complete audio while following every SRT caption.
- [ ] Review pronunciation and English technical terms.
- [ ] Compare a second Gemini voice before locking a production voice.
- [ ] Burn styled subtitles into Remotion and validate safe-area/read duration.
- [ ] Use speech segments for voice-aware music ducking.

## Next integration after acceptance

- Burn styled subtitles into Remotion using the aligned word timing JSON.
- Use speech segments to implement voice-aware music ducking with attack/release ramps.
- Add subtitle safe-area and read-duration tests.
- Keep SRT as a separate downloadable artifact even when captions are burned into the video.
