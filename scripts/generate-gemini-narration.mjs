import {createHash} from "node:crypto";
import {copyFile, mkdir, readFile, rename, rm, stat, writeFile} from "node:fs/promises";
import {dirname, resolve} from "node:path";

const API_URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
const GENERATOR_VERSION = "1";
const inputPath = resolve("scripts/tts/main-id.txt");
const outputPath = resolve("public/audio/narration/main-id.gemini.wav");
const cacheDir = resolve("out/tts-cache/gemini");
const model = process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts";
const voice = process.env.GEMINI_TTS_VOICE || "Algieba";
const style = process.env.GEMINI_TTS_STYLE ||
  "Natural Indonesian narration by a mature male voice. Warm, calm, confident and professional. Use conversational pacing, expressive but restrained intonation, clear pronunciation and natural pauses. Avoid a stiff newsreader delivery.";
const apiKey = process.env.GEMINI_API_KEY;

function fail(message) {
  throw new Error(message);
}

function validateWav(buffer) {
  if (buffer.length < 4096) fail("Gemini returned an audio file that is too small.");
  if (buffer.toString("ascii", 0, 4) !== "RIFF" || buffer.toString("ascii", 8, 12) !== "WAVE") {
    fail("Gemini response is not a valid RIFF/WAVE file.");
  }

  let offset = 12;
  let format = null;
  let dataSize = 0;
  while (offset + 8 <= buffer.length) {
    const chunkId = buffer.toString("ascii", offset, offset + 4);
    const chunkSize = buffer.readUInt32LE(offset + 4);
    const chunkStart = offset + 8;
    if (chunkStart + chunkSize > buffer.length) fail("WAV contains a truncated chunk.");

    if (chunkId === "fmt " && chunkSize >= 16) {
      format = {
        encoding: buffer.readUInt16LE(chunkStart),
        channels: buffer.readUInt16LE(chunkStart + 2),
        sampleRate: buffer.readUInt32LE(chunkStart + 4),
        bitsPerSample: buffer.readUInt16LE(chunkStart + 14),
      };
    }
    if (chunkId === "data") dataSize = chunkSize;
    offset = chunkStart + chunkSize + (chunkSize % 2);
  }

  if (!format || dataSize === 0) fail("WAV is missing its format or audio data chunk.");
  if (format.encoding !== 1 || format.channels !== 1 || format.sampleRate !== 24000 || format.bitsPerSample !== 16) {
    fail("Unexpected WAV format; expected 24 kHz, mono, 16-bit PCM.");
  }
  return {bytes: buffer.length, dataBytes: dataSize, ...format};
}

function extractAudio(payload) {
  if (typeof payload?.output_audio?.data === "string") return payload.output_audio.data;
  const blocks = (payload?.steps || [])
    .filter((step) => step?.type === "model_output")
    .flatMap((step) => Array.isArray(step.content) ? step.content : []);
  const audio = [...blocks].reverse().find((block) => block?.type === "audio" && typeof block.data === "string");
  return audio?.data || null;
}

async function requestAudio(text) {
  const requestBody = {
    model,
    input: [{
      type: "user_input",
      content: [{
        type: "text",
        text,
        annotations: [{type: "speech_metadata", style}],
      }],
    }],
    response_format: {type: "audio", mime_type: "audio/wav", sample_rate: 24000},
    generation_config: {speech_config: [{voice}]},
  };

  const retryable = new Set([429, 500, 502, 503, 504]);
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    let response;
    try {
      response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify(requestBody),
        signal: AbortSignal.timeout(120000),
      });
    } catch (error) {
      if (attempt === 3) fail(`Gemini network request failed after 3 attempts: ${error.name || "network error"}.`);
      await new Promise((resolveDelay) => setTimeout(resolveDelay, 1000 * (2 ** (attempt - 1))));
      continue;
    }

    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      const rawMessage = payload?.error?.message || `HTTP ${response.status}`;
      const safeMessage = String(rawMessage).replaceAll(apiKey, "[REDACTED]").slice(0, 350);
      if (retryable.has(response.status) && attempt < 3) {
        await new Promise((resolveDelay) => setTimeout(resolveDelay, 1000 * (2 ** (attempt - 1))));
        continue;
      }
      fail(`Gemini API request failed (${response.status}): ${safeMessage}`);
    }

    if (payload?.status && payload.status !== "completed") {
      fail(`Gemini interaction ended with status: ${String(payload.status).slice(0, 80)}.`);
    }
    const encoded = extractAudio(payload);
    if (!encoded) fail("Gemini response completed but contained no audio block.");
    return Buffer.from(encoded, "base64");
  }
  fail("Gemini API request failed after the retry limit.");
}

if (!apiKey) {
  fail("GEMINI_API_KEY is missing. Add it to GitHub Actions Secrets or the local environment; do not place it in source files.");
}

const text = (await readFile(inputPath, "utf8")).trim();
if (!text) fail(`Narration source is empty: ${inputPath}`);
if (text.length > 10000) fail("Narration source exceeds the configured 10,000-character safety limit.");

const cacheKey = createHash("sha256").update(JSON.stringify({
  text, model, voice, style, format: "audio/wav;24000;mono;pcm16", generatorVersion: GENERATOR_VERSION,
})).digest("hex");
const cachePath = resolve(cacheDir, `${cacheKey}.wav`);
const cacheMetadataPath = resolve(cacheDir, `${cacheKey}.json`);
await mkdir(cacheDir, {recursive: true});
await mkdir(dirname(outputPath), {recursive: true});

let audioInfo;
let cacheHit = false;
try {
  const cached = await readFile(cachePath);
  audioInfo = validateWav(cached);
  cacheHit = true;
} catch {
  await rm(cachePath, {force: true});
  await rm(cacheMetadataPath, {force: true});
}

if (!cacheHit) {
  console.log(`Requesting Gemini TTS: model=${model}; voice=${voice}`);
  const audio = await requestAudio(text);
  audioInfo = validateWav(audio);
  const temporaryPath = `${cachePath}.tmp`;
  await writeFile(temporaryPath, audio, {flag: "w"});
  await rename(temporaryPath, cachePath);
  await writeFile(cacheMetadataPath, JSON.stringify({
    cacheKey, model, voice, style, format: "WAV 24 kHz mono PCM 16-bit",
    generatorVersion: GENERATOR_VERSION, bytes: audioInfo.bytes,
  }, null, 2) + "\n", "utf8");
}

await copyFile(cachePath, outputPath);
const outputInfo = await stat(outputPath);
if (outputInfo.size !== audioInfo.bytes) fail("Copied WAV size does not match the validated cache entry.");

console.log(`PASS: ${outputPath} (${outputInfo.size} bytes)`);
console.log(`Audio: ${audioInfo.sampleRate} Hz, ${audioInfo.channels} channel, ${audioInfo.bitsPerSample}-bit PCM`);
console.log(`Cache: ${cacheHit ? "HIT" : "MISS"} (${cacheKey.slice(0, 12)})`);
console.log("API credential value was not logged.");
