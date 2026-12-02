# Opus Motion Library — Integration Review

Date: 2026-12-02
Repository: https://github.com/youbellkey2/remotion-smartphone-only
Candidate: https://github.com/GovinduSasanka/opus-motion-library

## Verified upstream facts

- Public repository, default branch `main`, package version `1.2.0`.
- Repository license and package license both report MIT; retain the copyright and permission notice when copying substantial source.
- Package engine requirement: Node.js >=20.
- Package peer dependencies target React 19 and Remotion 4 (`^4.0.532`) but list a broad set of optional integrations, including Three.js / React Three Fiber and several Remotion packages.
- README currently advertises 616 motions, 97 transitions, 148 styles and 33 recipes. The package description still says 605 motions / 147 styles, so counts vary between metadata and README. Do not treat the marketing count as a guarantee of project-compatible components.
- The upstream documented Remotion integration is `node cli/mgl.mjs add <ids> --to <host-src>`: it copies each selected motion and its transitive local source imports, creates a reduced local registry and reports the exact external npm dependencies. It does not require installing the entire library as a runtime dependency.
- The package entrypoint approach is not the preferred path for this repo because it exposes a broad peer-dependency surface.

## Candidate motion shortlist

| Candidate | Purpose in this project | Notes |
|---|---|---|
| `mask-rise-title` | Editorial kinetic chapter/title reveals | Suitable for Indonesian chapter headings; set all text and palette props explicitly |
| `number-counter` | Animated figures and progress | Useful for durations, steps and metrics; provide explicit keyframes and hide default readouts |
| `line-draw-on` | Drawn vector diagrams / icons | Strong fit for process explanations; custom paths should replace demo defaults |
| `sms-thread` | Phone-like messaging UI scene | Potentially better than a browser window for smartphone tutorials; inspect defaults and props before use |
| `app-store-preview` recipe | 9:16 multi-scene phone/app presentation | Uses layered scenes, transitions, UI and counter motions; requires review of every recipe layer before adoption |

The existing hand-built phone in `src/Root.tsx` remains useful and should not be replaced merely to use a library component. The upstream `browser-mockup` is a browser/desktop website presentation, not a realistic smartphone mockup.

## Integration decision

**Do not add `opus-motion-library` as a normal package dependency yet.** Prefer selective source-copy integration using the upstream `mgl add` CLI, which is designed for existing Remotion projects and can reveal the actual external dependencies for the selected motion set.

Before modifying `src/Root.tsx`:
1. Run `mgl add` in a clean temporary copy for `mask-rise-title`, `number-counter`, `line-draw-on` and `sms-thread` (or the smallest set required by the approved storyboard).
2. Record copied source count, external dependency install line, copied public assets and resulting TypeScript requirements.
3. Check package-version alignment with this repository's Remotion 4 / React 19 versions.
4. Import one motion at a time, render a short portrait proof and inspect still frames before adopting more.
5. Keep the existing render workflow working; do not import Three.js / React Three Fiber unless a selected motion actually requires them.

## Current status

- Upstream API, package metadata, license, integration guide, example Remotion project, sample recipes and representative motion source inspected.
- No Opus dependency installed in this repository.
- No Opus source copied into this repository.
- No Opus motion rendered or visually validated in this repository.
- This review is research only; it is not an integration completion claim.

## Next action

Run the upstream `mgl add` dependency/source dry-run in an isolated GitHub Actions job or equivalent Node 20 environment, then decide the minimal install set from its actual output.
