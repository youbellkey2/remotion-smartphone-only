# Audio Mixing and Mastering

Last updated: 2026-12-02.

## Decision

Adopt the audio delivery method documented by Lemo Opuscar while keeping the Remotion renderer. Lemo's `TECHNIQUE.md` and `core/README.md` explicitly describe mix balancing, ducking, two-pass FFmpeg `loudnorm`, true-peak control and final measurement. Therefore a separate paid mastering service is not required for this stage.

References:
- Lemo technique: https://github.com/lemomo-ai/lemo-opuscar/blob/main/TECHNIQUE.md
- Lemo core commands and mux behavior: https://github.com/lemomo-ai/lemo-opuscar/blob/main/core/README.md
- FFmpeg loudnorm documentation: https://ffmpeg.org/ffmpeg-filters.html#loudnorm
- Optional MIT reference implementation: https://github.com/slhck/ffmpeg-normalize

## Current pipeline

1. Remotion renders the full picture and audio mix to `out/video.mp4`.
2. FFmpeg 7.x is installed in GitHub Actions.
3. Pass 1 measures integrated loudness, true peak, loudness range, threshold and target offset.
4. Pass 2 applies measured EBU R128 loudnorm values; video is stream-copied and audio is encoded as AAC 48 kHz / 192 kbit/s.
5. The encoded file is measured again. The workflow fails if integrated loudness differs from -14 LUFS by more than 0.8 LU or true peak exceeds -1.0 dBTP.
6. `out/video-mastered.mp4` is uploaded as the canonical `remotion-video` artifact. The pre-master render is retained separately for A/B review.

Configured targets:
- Integrated loudness: -14 LUFS.
- FFmpeg true-peak target during mastering: -2.5 dBTP.
- Final encoded-file safety gate: <= -1.0 dBTP.
- Loudness range target: 7 LU.

The -2.5 dBTP processing target leaves additional headroom for AAC encoding while avoiding excessive loudness loss from dynamic peak control. The first longer Gemini render demonstrated that AAC encoding can create a substantial true-peak overshoot even when the pre-encode mix is below 0 dBTP. The final encoded result is therefore measured again and must pass the -1.0 dBTP gate.

## Mixing versus mastering

Mastering is not a replacement for a balanced mix. The source mix still needs:
- narration clearly in front of music;
- music selected for the story rather than used as generic filler;
- event-tied SFX with controlled transients;
- ambience only where it adds a believable space;
- music ducking around speech and important SFX;
- no clipping or unnecessarily aggressive compression.

The current Remotion mix has both SFX-aware ducking and WhisperX speech-aware music ducking. The speech activity intervals use a 7-frame attack lead and 18-frame release tail, with the music reduced to 42% of its base level during speech. Human listening on phone speakers is still required to confirm the balance.

## Implementation

- Script: `scripts/master-audio.mjs`.
- Workflow: `.github/workflows/render.yml`.
- Input: `out/video.mp4`.
- Output: `out/video-mastered.mp4`.
- No extra npm or Python package is added.
- Requires FFmpeg 7.x+ and FFprobe.
- The workflow preserves the pre-master file for comparison.

## Limitations and next improvements

- Loudnorm changes loudness and enforces a peak ceiling; it does not perform corrective EQ, de-essing, multiband compression, stereo repair or creative mastering.
- It cannot decide whether the music is emotionally appropriate or whether the TTS sounds natural.
- It cannot replace voice-aware ducking, ambience design, stem-level balancing or human A/B listening.
- Do not chase a louder LUFS number if the result damages dynamics or intelligibility.
- If the final AAC true peak gate fails, inspect the source mix and revise the processing ceiling; do not silently disable the gate.

## Remaining audio QA

- WhisperX speech-aware ducking and SFX ducking are now implemented in both music beds.
- The next required step is human listening of the complete mastered video on phone speakers and headphones.
- Review narration intelligibility, music balance during speech pauses, SFX transients and the final fade.
- Consider a detailed audio QC report with stream metadata and a loudness-matched A/B reference workflow after the listening review.
- Do not add EQ, de-essing or multiband compression unless listening identifies a specific problem that warrants it.


## Latest validated production render — 2026-12-02

GitHub Actions run: https://github.com/youbellkey2/remotion-smartphone-only/actions/runs/46893499186

- Commit: `1d4877dd01b4f1dc588a4654ca56094f3371c4f0`.
- FFmpeg: 7.0.2-static.
- Pre-master mix measurement: -15.86 LUFS-I, -1.22 dBTP, LRA 3.00 LU.
- Final AAC MP4 measurement: **-14.52 LUFS-I, -1.96 dBTP, LRA 3.10 LU**.
- Both final acceptance gates passed: integrated loudness is within ±0.8 LU of -14 LUFS and true peak is below -1.0 dBTP.
- Mastered artifact: `remotion-video`, ID `15610977703`. Pre-master artifact: `remotion-video-pre-master`, ID `15611601346`. Artifacts expire after seven days.

### Why the processing ceiling is -2.5 dBTP

Two earlier iterations were rejected by the final encoded-file checks:
- A -1.5 dBTP linear-target attempt produced +0.49 dBTP after AAC encoding and failed the true-peak gate.
- A -3.5 dBTP dynamic attempt produced -15.09 LUFS-I and -2.93 dBTP, passing peak but failing the loudness tolerance.

The validated -2.5 dBTP dynamic setting produced -14.52 LUFS-I and -1.96 dBTP after AAC encoding. This is an empirically tested project setting, not a universal platform specification. Keep the final encoded-file measurement and gate enabled.

### Integrated speech-aware mixing

- WhisperX speech segments now drive music ducking in both the AssetShowcase and Opus beds.
- Attack begins 7 frames before detected speech; recovery completes 18 frames after a speech segment.
- Music is reduced to 42% of its base level during speech. Existing SFX ducking is multiplied with speech ducking.
- The mastered result passed the loudness and true-peak gates, but subjective listening remains mandatory.
