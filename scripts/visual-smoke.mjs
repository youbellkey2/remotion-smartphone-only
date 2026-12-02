import {execFileSync} from "node:child_process";
import {mkdir, readFile, stat} from "node:fs/promises";
import {createHash} from "node:crypto";
import {join} from "node:path";

const outputDir = "out/visual-smoke";
await mkdir(outputDir, {recursive: true});

const cases = [
  {composition: "Main", frame: 350, name: "main-illustration"},
  {composition: "Main", frame: 650, name: "main-finale"},
  {composition: "Main", frame: 950, name: "main-opus-diagram"},
  {composition: "Main", frame: 1140, name: "main-opus-counter"},
  {composition: "Main", frame: 1240, name: "main-opus-sms"},
  {composition: "Main", frame: 50, name: "main-subtitle-first"},
  {composition: "Main", frame: 1425, name: "main-outro"},
  {composition: "OpusProof", frame: 230, name: "opus-diagram"},
  {composition: "OpusProof", frame: 420, name: "opus-counter"},
  {composition: "OpusProof", frame: 520, name: "opus-sms"},
  ...await (async () => {
    try {
      const report = JSON.parse(await readFile("public/captions/main-id.gemini.words.json", "utf8"));
      const firstWords = Array.isArray(report.words) ? report.words.slice(0, 3) : [];
      const frames = firstWords.map((word) => Math.round(((word.start + word.end) / 2) * 30));
      const proofFrames = frames.length ? frames : [40];
      return ["CaptionCleanProof", "CaptionKaraokeProof", "CaptionPopProof", "CaptionEditorialProof"]
        .flatMap((composition) => proofFrames.map((frame, index) => ({
          composition,
          frame,
          name: `${composition.toLowerCase()}-${index + 1}`,
        })));
    } catch {
      return ["CaptionCleanProof", "CaptionKaraokeProof", "CaptionPopProof", "CaptionEditorialProof"]
        .map((composition) => ({composition, frame: 40, name: composition.toLowerCase()}));
    }
  })(),
];

const hashes = new Set();
for (const test of cases) {
  const output = join(outputDir, `${test.name}.png`);
  execFileSync("npx", [
    "remotion", "still", "src/index.ts", test.composition, output,
    `--frame=${test.frame}`,
  ], {stdio: "inherit"});

  const [png, info] = await Promise.all([readFile(output), stat(output)]);
  if (png.toString("hex", 0, 8) !== "89504e470d0a1a0a") {
    throw new Error(`Invalid PNG output: ${output}`);
  }
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width !== 1080 || height !== 1920) {
    throw new Error(`Unexpected dimensions for ${output}: ${width}x${height}`);
  }
  if (info.size < 8000) {
    throw new Error(`Rendered frame is suspiciously small: ${output} (${info.size} bytes)`);
  }
  const hash = createHash("sha256").update(png).digest("hex");
  hashes.add(hash);
  console.log(`PASS ${test.composition}@${test.frame}: ${width}x${height}, ${info.size} bytes, sha256 ${hash.slice(0, 12)}`);
}
// Main embeds OpusProof, so the paired Main/OpusProof frames are expected to match.
if (hashes.size < 5) {
  throw new Error(`Expected at least 5 distinct visual frames, found ${hashes.size}.`);
}
console.log(`Visual smoke tests passed: ${cases.length} frames.`);
