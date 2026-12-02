# PROJECT STATE — Remotion Smartphone Only

Last updated: 2026-12-02
Repository: https://github.com/youbellkey2/remotion-smartphone-only
Owner: Youbellkey2
Primary workflow: GitHub mobile app + ChatGPT on Android; GitHub Actions performs rendering.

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
- IMPORTANT: test video is only a static starter card ('Ideas in motion.'). It does NOT yet contain meaningful animated typography, illustrations, smartphone mockups or rich transitions.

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
1. Inspect Opus Motion Library catalogue and integration docs; select a small compatible subset.
2. Upgrade starter composition with kinetic typography, vector shapes, purposeful illustrations, realistic smartphone mockup, touch interactions and transitions.
3. Add Indonesian narration/TTS and music only after selecting a provider/workflow; do not assume API keys or paid services.
4. Stabilize dependencies; add package-lock.json and use npm ci.
5. Render a short visual proof; inspect file size, duration, frame quality and audio before calling it complete.
6. Only then create the longer storyboard/video.

## Working rules
- User mainly operates from Android; provide mobile-friendly GitHub steps.
- Never claim installation, rendering, inspection or testing unless a tool result confirms it.
- Preserve the working pipeline and avoid unnecessary dependency bloat.
- Clearly report commit status, Actions result and artifact location.
- Ask one concise clarification only if a major creative choice is genuinely ambiguous.