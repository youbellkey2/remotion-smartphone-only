const provider = (process.env.TTS_PROVIDER || "edge").toLowerCase();
const fallback = (process.env.TTS_FALLBACK || "edge").toLowerCase();

if (provider === "edge") {
  await import("./generate-edge-narration.mjs");
} else if (provider === "gemini") {
  try {
    await import("./generate-gemini-narration.mjs");
  } catch (error) {
    if (fallback !== "edge") throw error;
    console.warn("Gemini TTS failed; using the configured Edge TTS fallback. The Gemini error is reported below.");
    console.warn(error instanceof Error ? error.message : "Unknown Gemini TTS failure.");
    await import("./generate-edge-narration.mjs");
  }
} else {
  throw new Error(`Unsupported TTS_PROVIDER "${provider}". Use "edge" or "gemini".`);
}
