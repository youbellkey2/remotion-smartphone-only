import {interpolate} from "remotion";
import {speechSegments} from "./generated/whisperx-timings";

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

/**
 * Reduce the music bed while WhisperX detects speech.
 * frame is local to the audio-bed sequence; offset maps it to Main's global timeline.
 */
export const getVoiceDuckFactor = (
  frame: number,
  offset = 0,
  duckTo = 0.42,
): number => {
  let level = 1;
  for (const segment of speechSegments) {
    const start = segment.startFrame - offset;
    const end = segment.endFrame - offset;
    const factor = interpolate(
      frame,
      [start - 7, start, end, end + 18],
      [1, duckTo, duckTo, 1],
      clamp,
    );
    level = Math.min(level, factor);
  }
  return level;
};
