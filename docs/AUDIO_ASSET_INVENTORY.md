# Audio asset inventory

All bundled audio in this project is selected from upstream repositories with per-source CC0 1.0 declarations. Audio is stored locally under `public/audio/` and rendered with `@remotion/media`; the video does not depend on external audio URLs at render time.

## Sound effects — Kenney Interface Sounds

Source repository: https://github.com/hipdiscovery/Free-Sound-Effects  
Original collection: https://kenney.nl/assets/interface-sounds  
Repository's source/license review: https://github.com/hipdiscovery/Free-Sound-Effects/blob/master/docs/SOURCES.md  
License: CC0-1.0 (public-domain dedication; commercial use and redistribution permitted).

| Local file | Original source file | Intended use |
|---|---|---|
| `audio/sfx/click.ogg` | `click_001.ogg` | Intro tap |
| `audio/sfx/glass-chime.ogg` | `glass_004.ogg` | Icon reveal / bright accent |
| `audio/sfx/open.ogg` | `open_001.ogg` | Device / illustration transition |
| `audio/sfx/drop.ogg` | `drop_002.ogg` | Character entrance |
| `audio/sfx/confirm.ogg` | `confirmation_001.ogg` | Finale confirmation |

Creator: Kenney. Attribution is not required under CC0; credit is retained here for provenance.

## Background music — selected CC0 loops

Source repository: https://github.com/S3M1TR4SH/asset-library  
Repository license inventory: https://github.com/S3M1TR4SH/asset-library/blob/main/LICENSES.md  
Repository catalog: https://github.com/S3M1TR4SH/asset-library/blob/main/catalog.json

| Local file | Original title | Creator | License | Use |
|---|---|---|---|---|
| `audio/music/spacy-loop.ogg` | Spacy Loop | ElectronicFreaker | CC0-1.0 | Main tech showcase bed |
| `audio/music/peaceful-days.ogg` | Peaceful Days | Juhani Junkala | CC0-1.0 | Alternative calm narration bed |

Original source pages:
- https://opengameart.org/content/spacyloop
- https://opengameart.org/content/jrpg-pack-4-calm

## Integration and audio mix

- Runtime: `@remotion/media@4.0.532`, aligned with Remotion 4.0.532.
- Audio files are local assets referenced with `staticFile()`; no remote runtime dependency.
- Main showcase uses Spacy Loop as a seamless loop with a 1.2-second fade-in and fade-out; target bed volume is 0.20.
- Five one-shot SFX are placed at scene transitions, with conservative individual volumes (0.38–0.44).
- The second music track is bundled as an alternative, not mixed simultaneously.
- Type checking and a full MP4 render are required after integration. Render success confirms technical decoding/export, not subjective mix quality.
- CC0 does not prevent a platform's automated Content ID matching. No repository can guarantee zero claims; retain this provenance record and the source pages.

No AI-generated music has been added. No complete third-party collection has been mirrored.


## Ducking update — 2026-12-02
- Main music volume is now ducked to 42% of its normal bed level around each of the five one-shot SFX cues.
- Each duck envelope begins 5 frames before its cue and recovers over 24 frames, using a clamped interpolation curve.
- This is SFX-aware ducking only. Voice-over/TTS ducking is intentionally not implemented because narration is postponed.
- The new envelope still requires a fresh render and listening QA; code-level volume curves do not prove perceptual balance.


## Full Main soundtrack — 2026-12-02
- Main now continues the Spacy Loop bed through the appended Opus sequence, not just the original asset showcase.
- The Opus section adds five one-shot SFX cues and ducks its music bed to 42% around each cue. The original showcase has the same ducking strategy around its own five cues.
- The standalone OpusProof composition remains intentionally silent; the combined Main composition contains the full audio bed.
- No voice-over or TTS is included. Voice-aware ducking will be implemented only after the user resumes the postponed TTS phase.


## Final mix status — 2026-12-02
- Music ducks to 42% around five SFX cues in both the AssetShowcase and Opus portions of Main.
- Current source bed levels are 0.90 for both the original showcase and the Opus segment, retaining the 42% duck envelope.
- Final rendered Main measures -24.4 LUFS integrated and -7.6 dBFS true peak (45.504 seconds, H.264 + AAC stereo at 48 kHz).
- Subjective listening QA is not complete. TTS/narration and voice ducking remain postponed by user request.


## Edge TTS narration mix — 2026-12-02
- Main includes a generated Indonesian neural voice-over from Edge TTS; source text and generation details are recorded in `docs/TTS_INTEGRATION.md`.
- The voice-over is generated at render time and is not treated as a CC0 music/SFX asset. Do not apply the CC0 declarations above to the generated speech.
- Both Main music beds were reduced from 0.90 to 0.22 to prioritize intelligibility. Existing SFX-aware ducking remains active.
- The generated voice-over, word-timing JSON and phrase-grouped SRT are uploaded separately as the `edge-tts-narration` GitHub Actions artifact.
- Subjective listening and final mix adjustment remain pending; the reduced music level is a technical starting point, not a completed mastering decision.
