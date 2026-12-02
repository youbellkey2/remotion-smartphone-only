# Director Intelligence — Remotion Smartphone Only

Status: workflow specification; no autonomous agent or external orchestration service is claimed.
Last updated: 2026-12-02.

## Purpose

Turn a topic into a directed short-form film, then translate the approved production plan into deterministic Remotion code. Lemo Opuscar is the directing-method reference; Remotion remains the rendering engine.

Reference documents:
- Lemo `DIRECTOR.md`: https://github.com/lemomo-ai/lemo-opuscar/blob/main/DIRECTOR.md
- Lemo `TECHNIQUE.md`: https://github.com/lemomo-ai/lemo-opuscar/blob/main/TECHNIQUE.md
- Lemo `AGENTS.md`: https://github.com/lemomo-ai/lemo-opuscar/blob/main/AGENTS.md

## Roles

### 1. Director
Owns the audience experience: purpose, hook, emotional arc, pacing, framing, camera grammar, sound concept, transitions and final quality decisions. The Director must explain why each shot exists.

### 2. Screenwriter / Story editor
Owns factual accuracy, narrative clarity, spoken Indonesian, concise wording, hook, payoff, retention beats and subtitle readability. It challenges weak claims and removes repetition.

### 3. Remotion programmer
Owns deterministic implementation: components, frame timing, interpolation, camera transforms, asset loading, audio cue placement, subtitle rendering, type safety and render reliability. It does not silently rewrite the approved story.

### 4. QA reviewer
Checks visual continuity, readable typography, safe areas, timing, audio intelligibility, SFX placement, loudness, black frames, render errors and platform delivery. Automated checks support but do not replace human viewing/listening.

The user remains final approver for creative direction and production voice decisions.

## Production sequence

1. Brief: topic, audience, platform, language, duration and any non-negotiable facts/assets.
2. Research: verify factual claims; collect one or two visual/storytelling benchmarks. References teach grammar only; do not copy shots, logos, characters, designs or music.
3. Treatment first: write three possible structures, choose one with reasons, then define logline, arc, beat sheet, shot list, cue map and sound plan.
4. Style frames: render real Remotion frames for the visual direction. Inspect at phone size before expanding.
5. Storyboard approval: only stop for approval when the user asked for storyboard approval or a consequential creative choice is unresolved.
6. Implementation: translate each shot into Remotion scenes/sequences and use the approved frame/time plan as the source of truth.
7. Audio: generate Gemini narration, align it with WhisperX when the alignment stage is complete, place music/ambience/SFX against the same timeline, mix and master.
8. QA: render contact sheets and key-action frame strips; inspect subtitles and audio; fix one consolidated round; rerender and verify.
9. Delivery: mastered MP4, subtitle file when available, treatment, credits/asset provenance and concise QA report.

## Director's rules

- Hook immediately: show a question, conflict, surprising image or useful promise in the opening seconds. No slow logo-only intro.
- One main idea, one narrative progression and one clear payoff.
- Each scene changes knowledge, emotion or action. Remove decorative shots that do not serve the story.
- Vary shot scale and camera movement. Every camera move needs a subject and motivation.
- Use anticipation, action and follow-through; avoid arbitrary motion.
- Alternate dense/faster beats with calmer readable moments. Leave breathing room.
- Design transitions as part of the visual language, not a random collection of effects.
- Give every visible action an appropriate sound when it improves the experience.
- Sound layers: narration, music, ambience and event-tied foley/SFX. Preserve dialogue intelligibility.
- Plan silence and sound bridges where useful; do not fill every second with sound.
- Subtitles must not cover the subject or essential UI. Reading duration must be checked.
- Use a consistent palette, type hierarchy, lighting and motion grammar.
- Never claim an image, sound, font, voice or footage is licensed without provenance.

## Timeline contract

The treatment owns seconds/beats; Remotion uses frames. At 30 FPS:

`frame = round(seconds × 30)`

All visual events, narration cues, subtitles, music changes and SFX must be convertible from the same timeline. Avoid independent guessed timings in separate components.

Suggested event record:
- `id`: stable cue identifier
- `timeSec`: intended timeline time
- `frame`: rounded Remotion frame
- `type`: shot, camera, narration, subtitle, music, ambience or sfx
- `asset`: optional local asset reference
- `intent`: what the audience should perceive
- `durationSec`: optional duration

No timeline generator or schema validator is implemented yet; this is the design contract for the next implementation stage.

## Quality gates

- Story: hook, clarity, factual accuracy, payoff, no filler.
- Visual: 9:16 safe area, readable hierarchy, purposeful composition, clear subject, consistent motion, no clipping or blank frames.
- Timing: no important beat rushed; subtitle holds long enough; cuts and sound cues align.
- Audio: narration intelligible on phone speakers; no clipping; music supports rather than competes; SFX not startling; mastered file measured.
- Technical: TypeScript, visual smoke tests, full render, final MP4 probe and artifact checks all pass.
- Human review: watch the complete video at full speed with sound. A passing CI run is not aesthetic approval.

## Out of scope for this first specification

- Replacing Remotion with Lemo's Canvas/WebGL renderer.
- Automatically generating all film assets without human review.
- Automatically selecting paid providers or spending API credits without authorization.
- Claiming platform monetization or virality from technical checks.
- Copying the complete Lemo library or importing its private style assets.

## Next implementation

Create a reusable treatment/timeline schema and one small proof film that exercises Director → Screenwriter → Programmer → QA. Do not build a multi-agent system; role separation is a review method, not a requirement for multiple autonomous agents.
