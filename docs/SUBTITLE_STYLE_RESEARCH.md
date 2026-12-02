# Subtitle Style Research & Safe Integration Plan

Date: 2026-12-02  
Status: research complete; no subtitle package installed and no production code changed.

## Executive decision

Keep Gemini TTS, WhisperX 3.8.6, the existing generated timing artifacts, Remotion 4 and the FFmpeg mastering stage. Improve the visual layer first. Do not replace the alignment engine or add a second transcription pipeline.

The safest target architecture is a native Remotion caption renderer that consumes the existing WhisperX word timings. Add reusable theme presets and word-level animation in React/Remotion, while keeping SRT/JSON as independent machine-readable outputs. This avoids introducing Python/browser/FFmpeg captioning stacks into the production render.

## Existing project checkpoint

- Production narration: Gemini 3.8 Flash; Edge remains a separate comparison provider.
- Alignment: WhisperX 3.8.6, Indonesian model `cahya/wav2vec2-large-xlsr-indonesian`.
- Latest validated alignment: 85/85 words, 100% coverage; 15 grouped SRT captions.
- The workflow generates word-level JSON and a TypeScript timing module.
- Current `src/CaptionTrack.tsx` consumes `captionCues` with `startFrame`, `endFrame`, and whole-cue `text`; it renders a single dark translucent card with a short fade/lift.
- Therefore the current visual component does not yet animate/highlight individual words, despite word timings being available upstream.
- Existing CI validation remains the baseline: run 46893499186, commit 1d4877dd01b4f1dc588a4654ca56094f3371c4f0. This research did not alter that code.

## Candidate review

### 1. vshukla7/remotion-captions-themes

Repository: https://github.com/vshukla7/remotion-captions-themes  
Declared license: MIT. Package version in inspected package.json: 1.0.8.

Potential value:
- Remotion-native React component and word-level caption data model.
- Theme concepts include kinetic typography, karaoke/highlight, pop-style and relation-based layout.
- Its architecture is the closest match to our current stack and could inform our own renderer.

Critical security finding:
- The inspected `src/index.ts` contains an obfuscated IIFE after its normal exports.
- The payload decodes strings at runtime, contacts an external Ethereum explorer/API and public Ethereum RPC, retrieves transaction input, then executes returned text with `new Function(...)`.
- This is unrelated to caption rendering and is an unacceptable remote-code-execution/supply-chain risk.
- Its package.json also declares React/React DOM peer dependencies at ^18 while this project uses React 19; compatibility is not established.
- MIT licensing does not make this runtime behavior safe.

Decision: DO NOT install, import, execute, or copy this package. Treat the visual ideas as inspiration only. Reconsider only after a complete independent audit and upstream remediation; the preferred path is to implement equivalent effects natively.

### 2. francozanardi/pycaps

Repository: https://github.com/francozanardi/pycaps  
Declared license: MIT. Inspected version: 0.3.0; project explicitly classifies itself as Alpha.

Potential value:
- CSS-based word-state styling, reusable templates and effects such as fade, pop, slide and typewriting.
- Useful reference for separating caption data/state from style rules.

Integration costs/risks:
- Separate Python toolchain and FFmpeg requirement.
- Default CSS renderer uses Playwright and requires Chromium installation; alternate renderer has visual feature limitations.
- Optional dependency sets include Whisper/faster-whisper and browser/UI packages.
- The project is alpha and would add another rendering path beside Remotion.

Decision: do not add it to production dependencies. Use its CSS/template concepts as design references. A standalone visual experiment may be considered later, but must not become a second production renderer.

### 3. muneebkhan08/Capite

Repository: https://github.com/muneebkhan08/Capite  
Declared license: MIT.

Potential value:
- 27 caption-style concepts, seven motion-typography approaches and a clear separation between shared style configuration, word timing and rendering.
- Its architecture documentation explains word-by-word events, grouping, line layout and ASS animation.

Integration costs/risks:
- It is a standalone Next.js + Python/Flask + faster-whisper + pysubs2 + FFmpeg/libass application.
- Its own transcription and burn-in pipeline duplicates services already provided by WhisperX and Remotion.
- Importing the app would introduce a large unrelated stack and a second source of truth for timing/layout.

Decision: use as a style/UX reference only. Do not integrate its app or transcription pipeline. Any future reuse of individual source code requires file-level license/provenance review and adaptation rather than importing the application.

### 4. nicolaigaina/ai-video-captions

Repository: https://github.com/nicolaigaina/ai-video-captions  
Declared license: MIT.

Potential value:
- Six social-caption style concepts, word-level animation, script-aware font fallback and shared JSON style configuration.
- The shared style configuration is a useful pattern for keeping preview and render values consistent.

Integration costs/risks:
- Separate Next.js + Flask + faster-whisper + pysubs2 + FFmpeg application.
- Repeats transcription and subtitle burn-in rather than consuming our existing WhisperX timing output directly.
- Docker/full-stack deployment is unnecessary for a Remotion component.

Decision: reference its style configuration and QA concepts only. Do not deploy Docker or add its Python/Next.js stack to this project.

## Recommended implementation architecture

1. Preserve WhisperX as the only production word-alignment source.
2. Extend the generated TypeScript timing contract to expose individual words: text, startFrame, endFrame, punctuation/group metadata as needed. Do not re-transcribe.
3. Replace the current single-card renderer with a native Remotion component using `useCurrentFrame`, interpolations and measured text layout.
4. Create a small curated theme system rather than importing a full caption application. Initial styles to prototype:
   - Clean Kinetic: phrase remains readable; active word gets controlled scale/color emphasis.
   - Karaoke Sweep: active word fill/highlight follows exact word timing.
   - Pop Focus: active word enters with a restrained spring/pop; avoid constant bouncing.
   - Editorial Minimal: premium typography, strong outline/shadow and subtle motion for calmer scenes.
5. Keep captions within tested vertical safe areas; dynamically measure/wrap lines and avoid covering the main visual or phone UI.
6. Maintain Indonesian punctuation, spacing and multi-word proper names. Never split “Remotion Smartphone Only” across awkward line breaks.
7. Keep SRT export and word JSON intact. Visual theme must not alter transcript text or audio.
8. Add deterministic visual tests for word transitions, long/short words, punctuation, two-line captions, safe area, first/last word, zero-duration/overlapping cues and empty timing fallback.
9. Render a short A/B proof using the same narration and exact word timings. Compare readability and visual quality on a smartphone before choosing a production theme.
10. Do not merge PR #1 or change the production voice as part of this subtitle-only stage.

## Safe integration boundaries

- No new transcription engine.
- No additional Python, Docker, Playwright, browser or FFmpeg subtitle-burn pipeline.
- No remote runtime code, eval/new Function payloads, analytics or external calls in caption rendering.
- No unpinned dependencies. Prefer no new runtime dependency unless a measurable need is demonstrated.
- Keep all changes on `integration/director-audio-production`; do not modify `main`.
- Preserve existing audio mastering, music ducking, Gemini TTS and voice choice.
- Audit exact upstream files and licenses before any code is copied.

## Next session tasks

1. Re-read `docs/PROJECT_STATE.md`, `docs/SESSION_LOGBOOK.md`, this document and `docs/WHISPERX_INTEGRATION.md`.
2. Verify current branch/head, PR #1 status, latest CI run and current files; do not assume this checkpoint is unchanged.
3. Inspect the WhisperX JSON generator and generated TypeScript contract to determine whether all word-level timing data is retained and how it maps to frames.
4. Design a native Remotion word-level caption data contract and theme API before editing.
5. Build only a small isolated caption proof composition; leave Main's production caption track unchanged until visual approval.
6. Render 3–4 distinct style frames/clips with identical script/timings and inspect at phone size.
7. Run typecheck, visual tests and a full proof render. Document actual results and limitations.
8. Ask the user to choose/approve a visual direction before replacing production captions.

No dependency was installed and no source code from these four repositories was copied into the project during this research.


## Implementation checkpoint — isolated visual proof (2026-12-02)

User approval: proceed with an isolated proof. Visual references may be drawn from the template concepts in all four reviewed repositories; the project should independently tune word timing, motion, color, hierarchy and readability rather than copy templates blindly.

Implemented on branch `integration/subtitle-visual-proof`:
- Extended the WhisperX TypeScript output with per-word frame timings and phrase-group metadata. Existing JSON, SRT, `captionCues` and `speechSegments` remain intact.
- Added native Remotion proof compositions:
  1. Clean Kinetic — readable phrase with restrained active-word scale/color emphasis.
  2. Karaoke Sweep — high-contrast active-word highlight and progress treatment.
  3. Pop Focus — spring-based active-word entrance and expressive accent.
  4. Editorial Minimal — quieter typography, underline and subtle emphasis.
- Added the four proof compositions to visual smoke rendering.
- Production `CaptionTrack` and Main remain unchanged. This is an isolated visual experiment, not a production subtitle switch.
- No dependencies or upstream source files were copied. The unsafe `remotion-captions-themes` package remains prohibited.

Pending gates:
1. Run GitHub Actions on this branch and confirm generated word timings, typecheck and visual smoke renders pass.
2. Inspect all four rendered proof frames/clips at actual smartphone scale and across multiple word transitions.
3. Check punctuation, line wrapping, long words, phrase boundaries, safe areas and low-confidence/missing timing behavior.
4. Adjust style details based on rendered evidence, then ask the user to select/approve the production direction.
5. Only after approval, plan a separate production integration that replaces the phrase-level renderer without changing Gemini, WhisperX alignment, audio ducking, mastering or Main duration.

Do not treat any proof theme as approved until the user has inspected the rendered result.
