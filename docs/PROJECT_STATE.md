# PROJECT STATE — Remotion Smartphone Only

> **CURRENT AUTHORITATIVE CHECKPOINT — 2026-12-02**
> This section supersedes conflicting historical notes below. Earlier entries are retained as history and must not be read as current implementation state.
>
> - Active subtitle proof branch: `integration/subtitle-visual-proof`, based on `integration/director-audio-production`. Existing draft PR #1 and `main` are not modified by this proof batch.
> - Remotion 4 / React 19 / TypeScript; Main is 1080×1920, 30 FPS, 1,485 frames (49.5 seconds), including a 4-second closing card to cover the 48.98-second Gemini narration.
> - Gemini 3.8 Flash TTS is now the intended production narration path. The render workflow invokes the Gemini generator directly and must fail if Gemini fails; Edge remains a separate test/comparison provider.
> - Main reads `public/audio/narration/main-id.gemini.wav`. The generator's default voice is provisionally Algieba because the exact ID used in the earlier successful listening test was not recorded. Do not claim the user explicitly selected Algieba.
> - The render workflow now provisions FFmpeg 7.x, renders an unmastered MP4, runs two-pass EBU R128 loudnorm, verifies the encoded output, and uploads `remotion-video` as the mastered artifact. A pre-master artifact is retained for A/B.
> - Mastering target: -14 LUFS-I; processing true-peak target -2.5 dBTP; final encoded-file gate <= -1.0 dBTP; LRA target 7 LU. This is a technical starting point, not proof of subjective audio quality.
> - Director Intelligence methodology and reusable Treatment template are documented in `docs/DIRECTOR_WORKFLOW.md` and `docs/TREATMENT_TEMPLATE.md`. These are workflow specifications, not an autonomous multi-agent implementation.
> - Audio policy and mastering details: `docs/AUDIO_MASTERING.md`.
> - WhisperX 3.8.6 is part of the normal production render workflow. Every render generates word timings and SRT, writes a generated Remotion timing module, burns captions into Main, and uses merged speech intervals for voice-aware music ducking. Production Main remains phrase-level (single text card with fade/lift). On the isolated subtitle proof branch, the generated module additionally exports `wordTimings` for four native Remotion style-proof compositions; Main does not consume them yet. No candidate package was installed.
> - Alignment validation: 85/85 words (100% coverage), 15 caption groups. The opening product name “Remotion Smartphone Only” remains together.
> - Music ducking uses the same speech timeline for both music beds: 7-frame attack lead, 18-frame release, music reduced to 42% of its base level during speech; existing SFX ducking remains active.
> - Gemini narration duration is 48.98 seconds. Main is 1,485 frames / 49.5 seconds with a 4-second closing card and extended music bed. Ten visual smoke frames include the first subtitle and closing card.
> - Latest verified production baseline CI run `46901866779` on commit `1e55980e1855a377f2801e721c43c95e08cdf158` completed successfully. It passed Gemini generation, WhisperX alignment, TypeScript, visual smoke tests, Remotion render and FFmpeg mastering. Subtitle proof branch CI is pending; do not treat the baseline run as proof of the new compositions.
> - Final mastered MP4 measured **-14.52 LUFS-I, -1.96 dBTP, LRA 3.10 LU**. It passed the -14 LUFS ±0.8 tolerance and -1.0 dBTP true-peak gate.
> - Artifacts: mastered video `15610977703`; pre-master `15611601346`; WhisperX SRT/JSON `15611245995`; Gemini WAV `15610592157`; visual smoke frames `15611555848`. All are seven-day GitHub Actions artifacts.
> - Remaining quality gates: full-speed human listening on phone speakers, full visual review, confirm preferred Gemini voice ID (Algieba remains provisional), and user approval before merge.
> - No production voice was silently changed: Gemini becomes the current render path per the user's explicit decision; Edge source and generator remain preserved.
>

Last updated: 2026-12-02 (subtitle visual proof implementation)
Repository: https://github.com/youbellkey2/remotion-smartphone-only
Owner: Youbellkey2
Primary workflow: GitHub mobile app + ChatGPT on Android; GitHub Actions performs rendering.

## Latest subtitle checkpoint — 2026-12-02
- User feedback: overall video is reasonably good; subtitle visual quality is the main remaining concern before AI Director Intelligence work.
- Research completed for Capite, pycaps, remotion-captions-themes and ai-video-captions. See `docs/SUBTITLE_STYLE_RESEARCH.md` for architecture, license declarations, risks and next steps.
- Security blocker: inspected `vshukla7/remotion-captions-themes/src/index.ts` contains obfuscated remote-fetch + `new Function` execution behavior. Do not install/import/execute it.
- Recommended direction: build a native Remotion word-level caption renderer driven by existing WhisperX timings. Keep Gemini, WhisperX, audio ducking, mastering and production voice unchanged.
- No subtitle dependency or source code was added in this research stage.


## Subtitle visual proof implementation — 2026-12-02
- User approved implementation of an isolated subtitle proof and asked that the visual direction take inspiration from the reviewed templates in Capite, pycaps, remotion-captions-themes and ai-video-captions, while timing, animation and color are independently optimized for this project.
- Work is isolated on `integration/subtitle-visual-proof`, branched from `integration/director-audio-production`. PR #1 remains unchanged; `main` is not targeted.
- Added a `wordTimings` export to the WhisperX-generated TypeScript contract: word text, start/end frame, phrase group index and alignment score. The source JSON, SRT, `captionCues` and `speechSegments` remain available and keep their existing roles.
- Added `src/CaptionStyleProof.tsx` with four native Remotion proof styles: Clean Kinetic, Karaoke Sweep, Pop Focus and Editorial Minimal. They consume the same WhisperX timing source.
- Registered four isolated compositions in `src/Root.tsx` and added them to visual smoke rendering. Production `CaptionTrack`, Main composition, Gemini TTS, WhisperX alignment model/method, audio ducking and FFmpeg mastering are not changed.
- No new dependencies, Docker, Playwright, second renderer, faster-whisper or external runtime code were added.
- Validation status: code has been committed to the proof branch; a fresh GitHub Actions run and visual inspection of rendered proof artifacts are still required. No style is approved for production until the user reviews the output.

## Purpose
Create high-quality vertical motion-graphic videos using Remotion, managed as much as possible from a smartphone. Priorities: visual storytelling, kinetic typography, illustrations, smartphone/device mockups, smooth animation, natural Indonesian narration/TTS and good audio.

## Technical baseline
- Remotion 4, React 19, TypeScript.
- Composition ID Main; 1080x1920 (9:16), 30 FPS.
- Entry src/index.ts; root composition src/Root.tsx.
- Commands: npm run typecheck; npm run render.
- GitHub Actions: .github/workflows/render.yml; runs on push to main and workflow_dispatch.
- Output out/video.mp4; uploaded as artifact remotion-video.
- Node.js 20; workflow currently uses npm install.

## Verified history
- Starter pipeline successfully installed dependencies, type-checked, rendered MP4 and uploaded artifact.
- Last known successful run: #5, ID 46842204152, commit 3f2157354c299468275bf9d48408d4ecc3a10215.
- Artifact ID 15585176706, name remotion-video. It is a ZIP; extract to access video.mp4.
- User confirmed they successfully opened the test video.
- Later visual proof commit: 5651e541c0857c2d8fb0317735e08c5ead550c3a. GitHub Actions run 46856354779 completed successfully: typecheck, MP4 render and artifact upload all passed. Artifact remotion-video ID 15590931992 (1,091,830 bytes; not expired at verification). The 15-second proof uses custom hand-built kinetic typography, vector/shape accents, a smartphone UI mockup, touch feedback and animated bars. It is not an Opus integration and has not yet been visually inspected frame-by-frame here.

## Asset research and selected direction
Primary candidate: https://github.com/GovinduSasanka/opus-motion-library
- GitHub reports MIT license; repository description advertises 615+ reusable Remotion/React motions and 148 styles (titles, charts, lower thirds, transitions, UI, 3D, social, maps).
- Package requires Node >=20 and declares Remotion/React peer dependencies. Inspect component API, dependencies, package size and compatibility before integration. Prefer selective imports.
Supporting candidates:
- Lucide icons: https://github.com/lucide-icons/lucide (ISC).
- unDraw illustrations: https://github.com/undraw/undraw (verify current asset/license conditions before use).
- Open Peeps: https://github.com/pmndrs/open-peeps (verify current asset/license conditions before use).
- Consider Remotion SVG, Google Fonts, transitions, Lottie and Three.js where appropriate.
- Build a dedicated React/SVG smartphone mockup: device frame, app screen, status bar, touch pointer, tap feedback, scroll/zoom and screen transitions.

## Graphify status
Official tool: https://github.com/Graphify-Labs/graphify
- Official package name: graphifyy (two y's); CLI command: graphify.
- Official upstream license: Apache-2.0; upstream default branch observed: v8.
- Basic setup: uv tool install graphifyy; then graphify install. Project-level Codex setup documented as graphify install --project --platform codex.
- Graphify can produce graphify-out/graph.json, graphify-out/graph.html and graphify-out/GRAPH_REPORT.md.
- IMPORTANT: Graphify CLI has NOT been executed or verified in this project environment. Adding a skill file to GitHub is not the same as installing its Python CLI or generating graphify-out.
- The project-scoped Codex skill is registered by .github/workflows/graphify.yml using graphify install --project --platform codex. The initial manual copy of the upstream skill is present; the workflow may generate/update its required sidecar references.
- The GitHub Actions workflow can install the CLI in its temporary runner and register the project skill. This is not a persistent installation on the user's Android device. To build the graph, invoke the skill from a supported coding agent in the repository: $graphify . (Codex syntax). The CLI itself is not the graph-build command.
- Verify the workflow result and generated .agents/skills/graphify files. Verify graphify-out outputs separately before claiming a graph exists.

## Next work
1. Run an isolated Node 20 dry-run of Opus CLI `mgl add` for a minimal motion shortlist; inspect exact copied files, dependencies and assets before importing anything. See docs/OPUS_INTEGRATION_REVIEW.md.
2. Upgrade starter composition with kinetic typography, vector shapes, purposeful illustrations, realistic smartphone mockup, touch interactions and transitions.
3. Add Indonesian narration/TTS and music only after selecting a provider/workflow; do not assume API keys or paid services.
4. Stabilize dependencies; add package-lock.json and use npm ci.
5. Inspect the existing 15-second proof's visual frames and audio; then render a short Opus-based proof only after dependency/source validation.
6. Only then create the longer storyboard/video.

## Working rules
- User mainly operates from Android; provide mobile-friendly GitHub steps.
- Never claim installation, rendering, inspection or testing unless a tool result confirms it.
- Preserve the working pipeline and avoid unnecessary dependency bloat.
- Clearly report commit status, Actions result and artifact location.
- Ask one concise clarification only if a major creative choice is genuinely ambiguous.\n\n## Latest repository verification (2026-12-02)\n- Latest render run checked: 46856354779, success, commit 5651e541c0857c2d8fb0317735e08c5ead550c3a.\n- Latest Graphify install run checked: 46854607138, success; this registered the project skill only.\n- Render workflow uses Node 20, `npm install`, `npm run typecheck`, `npm run render`, and uploads `out/video.mp4` as `remotion-video`. No `package-lock.json` exists in the repository tree; npm install remains in use.\n- No `graphify-out/` directory or generated graph outputs are present.\n- Opus review: see docs/OPUS_INTEGRATION_REVIEW.md. No Opus source/dependency has been added.\n

## Latest visual asset integration (2026-12-02)
- Opus Motion Library: four selected source components are present in `src/opus-motion`; integration workflow 46857299043 succeeded. The Opus proof composition is retained as `OpusProof`.
- Opus render verification: run 46857612745 succeeded; artifact `remotion-video` ID 15592061721 (2,038,651 bytes), 1080x1920, 30 FPS, 21.5 seconds. Selected frames were inspected. Motion is present, but the diagram section is sparse and the number-counter section does not communicate its final value clearly; treat this as a technical proof, not final-quality footage.
- Lucide React 0.468.0 added as a pinned dependency. Only selected named icons are imported; official library license is ISC.
- One official Open Peeps SVG was downloaded from the official site's linked CDN asset and committed as `public/assets/open-peeps.svg`. The official site identifies Open Peeps by Pablo Stanley as CC0. It is used in `src/AssetShowcase.tsx`.
- New composition `Main`: `AssetShowcase`, 720 frames (24 seconds), 1080x1920 at 30 FPS. It demonstrates Lucide icons, an original Remotion-built device illustration, and an Open Peeps character scene. `OpusProof` and `ManualProof` remain available as separate compositions.
- Asset integration workflow 46859059622 succeeded: pinned Lucide installation, Open Peeps SVG download, and TypeScript check all passed; package-lock and selected asset were committed.
- Render run 46859059620 failed because it checked out the commit before the Open Peeps SVG was committed; the missing local asset caused a 404. This is an obsolete intermediate run, not a failure of the final repository state. Latest render run 46859179107 checks out the asset-containing commit; typecheck passed and MP4 rendering was still in progress at last verification. Verify its final result and artifact before claiming render success.
- unDraw: `public/assets/undraw/README.md` documents the manual single-asset workflow. No unDraw SVG is in the repository yet. Download one illustration manually from https://undraw.co using its own Download SVG control, then place it at `public/assets/undraw/smartphone.svg`. The current scene clearly uses an original vector device placeholder, not unDraw artwork.
- License inventory: `docs/ASSET_INVENTORY.md`.

## Current next steps
1. Verify render run 46859059620 and inspect the rendered artifact frames.
2. Refine the counter and diagram in `OpusProof`; improve scene pacing and visual density in `AssetShowcase` based on rendered frame inspection.
3. Add the selected unDraw SVG manually through its official download control; do not automate scraping or mirror its collection.
4. Add Indonesian narration/TTS only after selecting a provider and workflow; do not assume API keys or paid services.


## Audio integration — 2026-12-02
- SFX source repository: `hipdiscovery/Free-Sound-Effects`, a curated 100-file Kenney Interface Sounds collection with recorded CC0 source/license review. Selected five effects copied into `public/audio/sfx`.
- Music source repository: `S3M1TR4SH/asset-library`, curated audio entries with a dedicated `LICENSES.md`; selected two human-made CC0 loop tracks copied into `public/audio/music`: Spacy Loop (ElectronicFreaker) and Peaceful Days (Juhani Junkala).
- Added `@remotion/media@4.0.532`, aligned with the project's Remotion version.
- Audio integration workflow 46862791776 succeeded: downloaded and verified seven OGG containers, typecheck passed, package-lock and assets committed.
- Main `AssetShowcase` now includes a local looping music bed (fade in/out; target volume 0.20) and five timed SFX cues (volume 0.38–0.44). Audio is loaded with `staticFile()`, not remote URLs.
- Alternative track Peaceful Days is included but not mixed in the demo.
- Audio provenance and usage notes: `docs/AUDIO_ASSET_INVENTORY.md`.
- Technical render and decoding validation is pending. A successful render verifies pipeline integration, not subjective audio quality or immunity from Content ID claims.


## Current verified state — 2026-12-02 (supersedes older pending-status notes)

### Visual system
- Current `Main`: `AssetShowcase`, 720 frames / 24 seconds / 1080x1920 / 30 FPS.
- `src/opus-motion` contains four selectively copied Opus components: `mask-rise-title`, `number-counter`, `line-draw-on`, `sms-thread`. Their integration passed; `OpusProof` remains available.
- `ManualProof` remains available as a separate 15-second custom motion composition.
- Lucide React `0.468.0` is installed. One Open Peeps SVG is committed at `public/assets/open-peeps.svg`.
- unDraw is NOT integrated; only the manual download instructions/slot at `public/assets/undraw/README.md` exist.
- Inventory: `docs/ASSET_INVENTORY.md`.

### Audio system
- `@remotion/media@4.0.532` is installed, aligned with Remotion 4.0.532.
- Seven local OGG assets are committed: five SFX under `public/audio/sfx`, two music tracks under `public/audio/music`.
- Main showcase uses Spacy Loop as the looping background bed and five timed SFX cues. Peaceful Days is bundled as an alternative, not played simultaneously.
- Source, creator, per-track CC0 evidence, local paths and mix settings: `docs/AUDIO_ASSET_INVENTORY.md`. Do not generalize the music repository's license to all files; only selected tracks are recorded as CC0.

### Latest verified render
- The FFmpeg PATH check was removed because the hosted runner did not provide system `ffmpeg` / `ffprobe`. The render workflow validates local OGG signatures/sizes with Node before running Remotion.
- Latest run `46863758645`, commit `5504888b06f348076d818f625ce0e54b10c1cbe6`, completed successfully. Job `143399562826`: dependency install, seven-file OGG check, TypeScript typecheck, MP4 render and artifact upload all succeeded.
- Artifact `remotion-video`, ID `15595286206`, ZIP size 2,973,872 bytes; expires 2026-12-09 at time of verification.
- This confirms technical render/export only. Subjective audio quality/listening QA remains pending; no Content ID guarantee is possible.

### Graphify
- Present: `.agents/skills/graphify/SKILL.md`, `.github/workflows/graphify.yml`, `docs/GRAPHIFY_SETUP.md`.
- The workflow registers the project-scoped Codex skill in a temporary runner; it does not execute graph extraction.
- Generated `graphify-out/graph.json`, `graphify-out/graph.html`, and `graphify-out/GRAPH_REPORT.md` are NOT present yet. A README/status note in `graphify-out/` is not a generated graph.
- Latest verified skill-registration run: `46854607138`. Do not confuse successful skill setup with graph generation.
- To generate the actual graph, run the official Graphify skill from Codex or another supported coding-agent environment in the repository, then inspect all three outputs.

### Current priorities
1. User listens to artifact `15595286206` and evaluates music/SFX balance; adjust and rerender if needed.
2. Generate and inspect Graphify outputs from a supported agent runtime.
3. Keep unDraw manual/optional.
4. Discuss Indonesian TTS only after audio integration is accepted, following the user's requested sequence.

### Operating rules
- Preserve the smartphone-first workflow and working render pipeline.
- Report verified facts separately from pending QA. CI render success is not subjective quality assurance.
- Do not claim Graphify has generated a graph until graph.json, graph.html and GRAPH_REPORT.md exist and have been checked.


## Latest audit update — 2026-12-02 (supersedes earlier workflow/package-lock notes)
- Render workflow now uses `npm ci`; `package-lock.json` is present and its root dependency declarations exactly match `package.json`.
- Verification run `46870831969` on commit `84e14e157b19c057b9c1f549c3e5884ec7fccfd8` succeeded: npm ci, seven OGG file checks, TypeScript typecheck, Remotion render and artifact upload. Artifact `remotion-video` ID `15596774907`, 2,973,218 bytes, expires 2026-12-09.
- Main render inspected from artifact `15595286206`: 1080x1920, 30 FPS, 24 seconds, H.264 + AAC stereo. Objective audio scan: approximately -27.9 LUFS integrated and -7.8 dBFS true peak. This is a quiet mix; subjective listening and adjustment remain pending. No narration/TTS is present.
- OpusProof artifact `15592061721` inspected: line-draw diagram has low visual density and bottom caption placement is too low / partially clipped in sampled frames; number-counter final value needs a clearer, stronger hold. This remains a technical proof, not finished production footage.
- Opus components are in the separate `OpusProof` composition. The default `Main` composition remains `AssetShowcase`; it does not yet use Opus motion components.
- unDraw is not integrated. The illustration scene uses original vector artwork as a clearly documented placeholder.
- Graphify remains NOT BUILT. Its three expected outputs are still absent.
- Next priorities: (1) improve OpusProof diagram/counter layout, (2) decide whether Opus motions should be incorporated into Main or retained as a component demo, (3) add Indonesian narration/TTS after choosing a provider, (4) listen to and tune the audio mix, (5) optionally add the manually downloaded unDraw illustration, (6) resume Graphify in a capable coding-agent runtime.


## Implementation batch — Opus, audio ducking, visual checks (2026-12-02)
- Opus Motion: the four selected local components remain source-copied (mask-rise-title, line-draw-on, number-counter, sms-thread). `Main` now appends the Opus sequence after the existing 24-second asset showcase; total Main duration is 1,365 frames / 45.5 seconds. `OpusProof` remains available independently.
- Opus visual refinement: replaced the sparse line-draw rectangle/stripes with a three-stage input → composition → render flow diagram, explicit stroke groups/highlights and a shorter caption; revised the counter label to `KOMPONEN OPUS` and adjusted its size/label hierarchy. These source changes are committed but await CI render and visual inspection.
- Audio ducking: the music bed now dips to 42% of its normal level around each of the five SFX cues, with a 5-frame lead-in and 24-frame recovery. This is SFX-aware ducking only; no voice ducking is implemented because TTS/narration is intentionally postponed.
- Automated visual checks: added `npm run visual:test` to render six representative PNG frames from Main and OpusProof, validate PNG signatures, 1080x1920 dimensions, minimum file size and distinct frame hashes. This is a render/visual smoke test, NOT a pixel-diff regression suite and cannot judge aesthetic quality.
- unDraw: still blocked on the individual official SVG download. The repo has no official `smartphone.svg` file, and the connected GitHub API provides text-file writes rather than an interactive browser download. The existing original vector remains a placeholder; no fake unDraw attribution was added.
- TTS remains postponed as requested. Graphify remains pending and was not attempted in this batch.
- Verification status at the time of this log entry: code and workflow commits have been pushed; CI outcome and new render artifacts must be checked before declaring the batch technically complete. Subjective audio listening and visual review are still required.


## Follow-up — full Main audio coverage (2026-12-02)
- The main composition now combines the 720-frame asset showcase and 645-frame Opus sequence: 1,365 frames total (45.5 seconds at 30 FPS).
- Added a separate local music bed and five restrained SFX cues to the Opus segment. The Opus music bed also ducks to 42% around its cues with short attack/recovery ramps. The first segment retains its own SFX-aware ducking.
- The standalone `OpusProof` remains a silent visual proof; the combined `Main` now has continuous music/SFX across both sections. TTS/voice ducking is still postponed.
- Visual smoke script covers six keyframes: two from the original showcase, two from Opus inside Main, and two from standalone OpusProof. It checks successful PNG render, signature, dimensions, nontrivial file size and distinct hashes; it is not pixel-diff regression or an aesthetic score.
- Current CI run to verify this batch: 46872341470, commit 5656e4c55798e9372a071b476880a0db369b4324. Do not mark the batch validated until this run completes and its visual-frame/video artifacts are inspected.


## Final implementation status — 2026-12-02
- Main now combines the 24-second asset showcase and the 21.5-second Opus Motion sequence: 45.5 seconds total at 1080x1920 / 30 FPS.
- The four Opus components are included in Main: mask-rise-title, line-draw-on, number-counter and sms-thread. The line diagram is a three-stage flow with labels (INPUT / KOMPOSISI / OUTPUT); the caption was shortened after visual inspection to prevent clipping. The number-counter final value is included in automated keyframe coverage.
- Visual inspection of rendered PNGs confirmed the diagram labels/caption are visible, the counter holds at 4, and the SMS mockup fits within the phone frame. The original vector phone art is clearly labelled as a project placeholder, not an unDraw asset.
- Automated visual smoke suite now renders eight frames across Main and standalone OpusProof. It checks PNG signature, 1080x1920 dimensions, nontrivial size and at least five distinct frame hashes; paired frames are expected to match because Main embeds OpusProof. This is not pixel-diff regression and cannot judge animation smoothness or aesthetics.
- Audio: music ducking is applied around five SFX cues in each half. Earlier render measured `-29.3 LUFS` integrated and `-7.9 dBFS` true peak, so music levels were raised again to `0.55` (showcase) and `0.45` (Opus) while retaining ducking at 42%. The final render must be measured again; no subjective listening QA has been completed.
- TTS/narration is intentionally postponed. Voice ducking is not implemented.
- unDraw is the only user-input blocker: the individual official SVG must be downloaded manually from unDraw and added to `public/assets/undraw/`. I cannot perform that official interactive download from the available GitHub file/API-only access, and I will not fabricate or relabel original vector art as unDraw.
- Latest final CI run is recorded by the run linked in this update's GitHub history; verify its success and inspect the final video/visual artifacts before marking the render fully accepted.


## Final verification — 2026-12-02
- Latest source commit `deafdfaa60571d11cd88de3750e57f0bf9300a60` passed GitHub Actions run `46874408363`: npm ci, audio asset checks, TypeScript, eight-frame visual smoke tests, visual artifact upload, 45.504-second MP4 render and video artifact upload all succeeded.
- Final MP4: 1080x1920, 30 FPS, H.264 + AAC stereo 48 kHz, 45.504 seconds, 6,141,640 bytes.
- FFmpeg EBU R128 scan of the final MP4: -24.4 LUFS integrated, -7.6 dBFS true peak, LRA 9.2 LU. This is materially louder than the earlier -29.3 LUFS render and retains peak headroom. Subjective listening remains a human/device QA step.
- Final source music bed is 0.90 for both halves of Main, with 42% ducking around five SFX cues in each half. TTS and voice ducking remain postponed.
- Visual smoke tests cover eight frames (showcase, Opus diagram, final counter, SMS; plus standalone proof counterparts) and passed. They are render smoke checks, not pixel-diff or motion-quality regression tests.
- unDraw remains the only blocked integration: official individual SVG download must be performed manually by the user and supplied in `public/assets/undraw/`. Existing vector artwork is clearly marked as original placeholder.


## Edge TTS integration — 2026-12-02 (supersedes earlier TTS-postponed notes)
- Selected and integrated the pinned Node wrapper/CLI `node-edge-tts@1.2.12` through `npx`; no API key or Python runtime is required. The npm script is `npm run tts:generate`; Remotion's locked dependency tree remains unchanged.
- Default Indonesian voice: `id-ID-GadisNeural`; alternative: `id-ID-ArdiNeural`. Voice, rate, pitch and volume can be overridden with environment variables.
- Narration source: `scripts/tts/main-id.txt`; generator: `scripts/generate-narration.mjs`.
- Generator outputs MP3, word-boundary JSON and phrase-grouped SRT under `public/audio/narration/`.
- The `Main` composition now includes the generated narration. Music bed levels were reduced from 0.90 to 0.22 to create headroom for speech; existing SFX ducking remains.
- The render workflow generates TTS before typecheck/visual tests/render, validates MP3 and subtitle outputs, and uploads an `edge-tts-narration` artifact separately from the final video.
- Full usage and service limitations: `docs/TTS_INTEGRATION.md`.
- IMPORTANT: The source integration is committed, but the new TTS-enabled GitHub Actions render has NOT yet been observed or verified in this session. No generated MP3, subtitle file, or new rendered video is claimed as complete until the workflow succeeds. Subjective voice/pronunciation/mix listening QA is also pending.
- Edge TTS is a community wrapper over Microsoft's online service, not an official API with an SLA. It requires network access and may be affected by upstream changes or rate limits.


## TTS provider evaluation — documentation-only checkpoint (2026-12-02)
- Existing Edge TTS integration remains in the repository. User confirms it generates audio, but reports unsatisfactory naturalness: robotic delivery, flat intonation, pronunciation, and pacing/pauses.
- Narrator preference for future tests: Indonesian male voice.
- Provider research identifies Gemini 3.8 Flash TTS as the leading quality-first candidate and Gemini 3.8 Flash-Lite as a lower-cost alternative. ElevenLabs and Google Cloud Chirp 3 HD remain secondary candidates.
- Suggested Gemini voice audition shortlist: Algieba, Charon, Achird. No sample has been generated and no voice/provider has been finalized.
- User reports adding a Gemini API key to GitHub Actions repository secrets. Expected secret name is `GEMINI_API_KEY`; secret presence/name cannot be independently verified through the available GitHub connector, and the secret value is not accessible.
- SECURITY: never commit or print the key. Use GitHub Actions Secrets and pass it to the process through an environment variable only.
- SCOPE: current checkpoint is documentation-only at the user's explicit request. No Gemini API calls, source-code changes, workflow changes, dependency changes, audio generation, subtitle alignment, or renders were performed.
- Edge TTS remains the current integrated provider; Gemini is only a researched candidate. A future provider switch requires a separate user instruction and a controlled voice audition.
- Gemini word-level subtitle timing is an unresolved design item; do not claim timing parity with Edge TTS without a verified alignment method.
- Full notes: `docs/TTS_INTEGRATION.md` and `docs/SESSION_LOGBOOK.md`.


## Gemini TTS implementation — Stage C started (2026-12-02)
- User approved Gemini 3.8 Flash TTS for testing and selected WhisperX for the later subtitle-alignment evaluation.
- Added isolated generator `scripts/generate-gemini-narration.mjs` and npm command `npm run tts:generate:gemini`. Uses Node.js native fetch; no new dependency.
- Added manual workflow `.github/workflows/gemini-tts-check.yml` with Algieba/Charon/Achird selection, a non-printing `GEMINI_API_KEY` availability check, Actions cache and WAV artifact upload.
- Gemini generator targets `gemini-3.8-flash-tts` through `POST /v1beta/interactions`; writes separate `main-id.gemini.wav`, validates RIFF/WAVE and 24 kHz mono 16-bit PCM, uses bounded retries and SHA-256 cache.
- Existing Edge TTS generator and production workflow are unchanged. No fallback orchestration or production provider switch has been implemented yet.
- No Gemini API call has been made in this implementation step. Secret presence is not independently verified; the manual workflow must be run to test it.
- WhisperX / subtitle alignment is not implemented. No Gemini subtitles or word timestamps are claimed.
- Commit: `292486307c2175bb92b37aab46480fc27fdfec86`. Render workflow run `46884097789` was queued at last check; verify its final conclusion before claiming CI success.


## TTS provider dispatcher — 2026-12-02
- Preserved the existing Edge implementation as `scripts/generate-edge-narration.mjs`; `scripts/generate-narration.mjs` now dispatches by `TTS_PROVIDER` (default `edge`, optional `gemini`).
- `TTS_FALLBACK=edge` is the default fallback for the dispatcher; `TTS_FALLBACK=none` disables fallback. The manual Gemini validation workflow invokes the Gemini generator directly and therefore reports Gemini failures rather than masking them.
- The render workflow does not set `TTS_PROVIDER`; Edge remains production provider. Gemini output remains isolated WAV pending subtitle alignment, listening approval and later Remotion integration.

## TTS progress checkpoint — 2026-12-02
- User listened to the Gemini TTS result and confirmed that the quality is good/satisfactory.
- Treat this as positive subjective listening QA for the tested output only. The exact voice ID is not documented here, so no specific Gemini voice is marked as selected.
- Latest main commit: `e84839c90cf6b8e2855504c4c34209717221288e` (provider dispatcher and fallback refinement).
- Latest CI run: #115 / `46884409709`, completed successfully. It validated the default Edge narration path, Gemini generator syntax, typecheck, visual smoke tests, MP4 render and artifact upload. It did not call Gemini's live API.
- Production remains on Edge TTS by default. Gemini remains separate and must not be promoted into the Main composition until the user explicitly approves a production voice/provider change.
- WhisperX subtitle alignment (Stage D) remains pending. No Gemini SRT/word-level timings are claimed.
- Next checkpoint: record the exact Gemini voice ID if/when confirmed; then proceed with WhisperX alignment only when explicitly requested. Keep existing Edge audio/subtitle path intact meanwhile.
