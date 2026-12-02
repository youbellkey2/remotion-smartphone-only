import {spawnSync} from "node:child_process";
import {mkdir, stat} from "node:fs/promises";
import {dirname, resolve} from "node:path";

const input = resolve(process.argv[2] || "out/video.mp4");
const output = resolve(process.argv[3] || "out/video-mastered.mp4");
const TARGET_I = -14;
const TARGET_TP = -2.5;
const TARGET_LRA = 7;
const FINAL_TP_LIMIT = -1.0;

function run(command, args, label) {
  const result = spawnSync(command, args, {encoding: "utf8", maxBuffer: 32 * 1024 * 1024});
  const combined = `${result.stdout || ""}\n${result.stderr || ""}`;
  if (result.error) throw new Error(`${label}: ${result.error.message}`);
  if (result.status !== 0) {
    throw new Error(`${label} failed (exit ${result.status}).\n${combined.slice(-5000)}`);
  }
  return combined;
}

function parseLoudnorm(log, label) {
  const matches = [...log.matchAll(/\{\s*"input_i"[\s\S]*?\}/g)];
  if (!matches.length) throw new Error(`${label}: FFmpeg loudnorm JSON measurement was not found.`);
  const report = JSON.parse(matches[matches.length - 1][0]);
  const keys = ["input_i", "input_tp", "input_lra", "input_thresh", "target_offset"];
  for (const key of keys) {
    if (!Number.isFinite(Number(report[key]))) {
      throw new Error(`${label}: invalid or missing loudnorm field ${key}.`);
    }
  }
  return Object.fromEntries(keys.map((key) => [key, Number(report[key])]));
}

const inputInfo = await stat(input).catch(() => null);
if (!inputInfo || inputInfo.size < 10000) throw new Error(`Input MP4 is missing or suspiciously small: ${input}`);
await mkdir(dirname(output), {recursive: true});

const version = run("ffmpeg", ["-version"], "FFmpeg version check");
if (!/ffmpeg version 7\./i.test(version)) {
  throw new Error("This mastering workflow requires FFmpeg 7.x or newer; verify the Actions setup step.");
}

const filter = `loudnorm=I=${TARGET_I}:TP=${TARGET_TP}:LRA=${TARGET_LRA}:print_format=json`;
console.log("Pass 1/2: measuring EBU R128 integrated loudness and true peak...");
const analysisLog = run("ffmpeg", [
  "-hide_banner", "-nostats", "-i", input,
  "-map", "0:a:0", "-af", filter, "-f", "null", "-"
], "FFmpeg loudness analysis");
const measured = parseLoudnorm(analysisLog, "Pass 1");
console.log(`Measured input: ${measured.input_i.toFixed(2)} LUFS-I, ${measured.input_tp.toFixed(2)} dBTP, LRA ${measured.input_lra.toFixed(2)} LU`);

const secondPassFilter = [
  `loudnorm=I=${TARGET_I}`,
  `TP=${TARGET_TP}`,
  `LRA=${TARGET_LRA}`,
  `measured_I=${measured.input_i}`,
  `measured_TP=${measured.input_tp}`,
  `measured_LRA=${measured.input_lra}`,
  `measured_thresh=${measured.input_thresh}`,
  `offset=${measured.target_offset}`,
  "linear=false",
  "print_format=summary"
].join(":");

console.log("Pass 2/2: applying measured two-pass loudnorm and AAC delivery encoding...");
const masteringLog = run("ffmpeg", [
  "-y", "-hide_banner", "-i", input,
  "-map", "0:v:0", "-map", "0:a:0",
  "-map_metadata", "0",
  "-c:v", "copy",
  "-af", secondPassFilter,
  "-ar", "48000",
  "-c:a", "aac", "-b:a", "192k",
  "-movflags", "+faststart",
  output
], "FFmpeg mastering pass");
console.log(masteringLog.split("\n").filter((line) => /Normalization Type|Output Integrated Loudness|Output True Peak|Output LRA|Target Offset/i.test(line)).join("\n"));

const outputInfo = await stat(output).catch(() => null);
if (!outputInfo || outputInfo.size < 10000) throw new Error("Mastered MP4 was not created correctly.");

const probeLog = run("ffprobe", [
  "-v", "error", "-show_entries", "stream=codec_type,codec_name,sample_rate,channels,width,height",
  "-show_entries", "format=duration,size", "-of", "json", output
], "FFprobe output validation");
const probe = JSON.parse(probeLog);
const video = (probe.streams || []).find((stream) => stream.codec_type === "video");
const audio = (probe.streams || []).find((stream) => stream.codec_type === "audio");
if (!video || !audio) throw new Error("Mastered output must contain both video and audio streams.");
if (audio.codec_name !== "aac" || Number(audio.sample_rate) !== 48000) {
  throw new Error("Mastered audio must be AAC at 48 kHz.");
}

console.log("Verifying the encoded delivery file with a fresh loudnorm measurement...");
const finalLog = run("ffmpeg", [
  "-hide_banner", "-nostats", "-i", output,
  "-map", "0:a:0", "-af", filter, "-f", "null", "-"
], "Final loudness verification");
const final = parseLoudnorm(finalLog, "Final verification");
console.log(`Final measurement: ${final.input_i.toFixed(2)} LUFS-I, ${final.input_tp.toFixed(2)} dBTP, LRA ${final.input_lra.toFixed(2)} LU`);

if (Math.abs(final.input_i - TARGET_I) > 0.8) {
  throw new Error(`Integrated loudness is outside tolerance: target ${TARGET_I} LUFS, measured ${final.input_i.toFixed(2)} LUFS.`);
}
if (final.input_tp > FINAL_TP_LIMIT) {
  throw new Error(`True peak exceeds safety gate: measured ${final.input_tp.toFixed(2)} dBTP; limit ${FINAL_TP_LIMIT} dBTP.`);
}
console.log(`PASS mastered video: ${output} (${outputInfo.size} bytes)`);
