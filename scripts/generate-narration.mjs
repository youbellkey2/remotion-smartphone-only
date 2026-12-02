import {execFileSync} from "node:child_process";
import {mkdir, readFile, stat} from "node:fs/promises";
import {dirname, resolve} from "node:path";

const inputPath = resolve("scripts/tts/main-id.txt");
const outputPath = resolve("public/audio/narration/main-id.mp3");
const voice = process.env.TTS_VOICE || "id-ID-GadisNeural";
const rate = process.env.TTS_RATE || "+0%";
const pitch = process.env.TTS_PITCH || "default";
const volume = process.env.TTS_VOLUME || "default";

const text = (await readFile(inputPath, "utf8")).trim();
if (!text) throw new Error(`Narration source is empty: ${inputPath}`);

await mkdir(dirname(outputPath), {recursive: true});

const args = [
  "--yes",
  "node-edge-tts@1.2.12",
  "--text", text,
  "--filepath", outputPath,
  "--voice", voice,
  "--lang", "id-ID",
  "--outputFormat", "audio-24khz-96kbitrate-mono-mp3",
  "--pitch", pitch,
  "--rate", rate,
  "--volume", volume,
  "--saveSubtitles",
  "--timeout", "60000",
];

console.log(`Generating Indonesian narration with ${voice}...`);
execFileSync("npx", args, {stdio: "inherit"});

const audio = await readFile(outputPath);
const info = await stat(outputPath);
if (info.size < 4096) throw new Error(`Generated MP3 is suspiciously small: ${info.size} bytes`);
const hasMp3Header = audio.subarray(0, 3).toString("ascii") === "ID3"
  || (audio[0] === 0xff && (audio[1] & 0xe0) === 0xe0);
if (!hasMp3Header) throw new Error("Generated file does not have a recognizable MP3 header.");

const subtitlePath = `${outputPath}.json`;
const subtitles = JSON.parse(await readFile(subtitlePath, "utf8"));
if (!Array.isArray(subtitles) || subtitles.length === 0) {
  throw new Error("Word-boundary subtitle metadata is missing or empty.");
}
for (const cue of subtitles) {
  if (typeof cue.part !== "string" || !Number.isFinite(cue.start) || !Number.isFinite(cue.end) || cue.end < cue.start) {
    throw new Error("Invalid word-boundary subtitle cue.");
  }
}


const toSrtTime = (milliseconds) => {
  const ms = Math.max(0, Math.floor(milliseconds));
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const fraction = ms % 1000;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")},${String(fraction).padStart(3, "0")}`;
};

const captionGroups = [];
let currentGroup = [];
for (let index = 0; index < subtitles.length; index += 1) {
  const cue = subtitles[index];
  currentGroup.push(cue);
  const phraseEnds = /[.!?…,:;]$/.test(cue.part.trim());
  if (currentGroup.length >= 6 || phraseEnds || index === subtitles.length - 1) {
    captionGroups.push(currentGroup);
    currentGroup = [];
  }
}
const srt = captionGroups.map((group, index) => {
  const text = group.map((cue) => cue.part).join("").trim();
  return `${index + 1}\n${toSrtTime(group[0].start)} --> ${toSrtTime(group[group.length - 1].end)}\n${text}`;
}).join("\n\n") + "\n";
const srtPath = resolve("public/audio/narration/main-id.srt");
await (await import("node:fs/promises")).writeFile(srtPath, srt, "utf8");

console.log(`PASS: ${outputPath} (${info.size} bytes)`);
console.log(`PASS: ${srtPath} (${captionGroups.length} subtitle cues)`);
console.log(`PASS: ${subtitlePath} (${subtitles.length} word-boundary cues)`);
console.log(`Voice: ${voice}; rate: ${rate}; pitch: ${pitch}; volume: ${volume}`);
