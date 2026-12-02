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

The current Remotion mix has SFX-aware ducking. Voice-aware ducking based on WhisperX speech segments is not yet implemented. The existing fixed music bed level remains a temporary mix control; human listening on phone speakers is required.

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

## Future audio stage

After WhisperX alignment is implemented:
1. Use speech segments to duck music around actual narration, with attack/release ramps.
2. Preserve SFX ducking and avoid overlapping envelopes causing abrupt level jumps.
3. Generate an audio QC report with input/output LUFS-I, LRA, true peak, duration and stream metadata.
4. Add an optional reference A/B workflow; loudness-match references before judging tone.
5. Keep the final full-speed listening check mandatory.
