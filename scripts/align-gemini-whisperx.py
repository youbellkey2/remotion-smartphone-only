import argparse
import json
import re
from pathlib import Path

import torch
import whisperx

MODEL_DEFAULT = "cahya/wav2vec2-large-xlsr-indonesian"


def srt_timestamp(seconds: float) -> str:
    milliseconds = max(0, round(seconds * 1000))
    hours, remainder = divmod(milliseconds, 3_600_000)
    minutes, remainder = divmod(remainder, 60_000)
    seconds_part, milliseconds = divmod(remainder, 1000)
    return f"{hours:02}:{minutes:02}:{seconds_part:02},{milliseconds:03}"


def make_caption_groups(words, max_chars=48, max_words=7, max_duration=4.2, min_hold=1.8):
    groups = []
    current = []

    def flush():
        nonlocal current
        if current:
            groups.append(current)
            current = []

    for word in words:
        token = str(word.get("word", "")).strip()
        start, end = word.get("start"), word.get("end")
        if not token or not isinstance(start, (int, float)) or not isinstance(end, (int, float)) or end <= start:
            continue

        candidate = current + [word]
        candidate_text = " ".join(str(item.get("word", "")).strip() for item in candidate)
        candidate_duration = float(candidate[-1]["end"]) - float(candidate[0]["start"])
        if current and (
            len(candidate_text) > max_chars
            or len(candidate) > max_words
            or candidate_duration > max_duration
        ):
            flush()
            candidate = [word]
            candidate_text = token
            candidate_duration = float(end) - float(start)

        current.append(word)
        if re.search(r"[.!?][\"'”’)]*$", token) and candidate_duration >= min_hold:
            flush()

    flush()
    return groups


def main():
    parser = argparse.ArgumentParser(description="Forced-align Gemini Indonesian narration with WhisperX.")
    parser.add_argument("--audio", required=True)
    parser.add_argument("--transcript", required=True)
    parser.add_argument("--out-dir", required=True)
    parser.add_argument("--align-model", default=MODEL_DEFAULT)
    args = parser.parse_args()

    audio_path = Path(args.audio)
    transcript_path = Path(args.transcript)
    output_dir = Path(args.out_dir)
    if not audio_path.is_file() or audio_path.stat().st_size < 4096:
        raise SystemExit(f"Audio file missing or too small: {audio_path}")

    transcript = transcript_path.read_text(encoding="utf-8").strip()
    if not transcript:
        raise SystemExit("Narration transcript is empty.")

    output_dir.mkdir(parents=True, exist_ok=True)
    torch.set_num_threads(2)

    print(f"Loading Gemini WAV: {audio_path}")
    audio = whisperx.load_audio(str(audio_path))
    duration = len(audio) / 16000
    if duration <= 0:
        raise SystemExit("Audio duration is invalid.")

    print(f"Loading Indonesian alignment model: {args.align_model}")
    align_model, metadata = whisperx.load_align_model(
        language_code="id",
        device="cpu",
        model_name=args.align_model,
    )

    # The known TTS source is the reference transcript; WhisperX performs forced alignment,
    # not a replacement transcription. This avoids silently changing the approved script.
    segments = [{"start": 0.0, "end": duration, "text": transcript}]
    aligned = whisperx.align(
        segments,
        align_model,
        metadata,
        audio,
        "cpu",
        return_char_alignments=False,
    )

    all_words = []
    for segment in aligned.get("segments", []):
        for word in segment.get("words", []):
            if isinstance(word.get("start"), (int, float)) and isinstance(word.get("end"), (int, float)):
                all_words.append({
                    "word": str(word.get("word", "")).strip(),
                    "start": round(float(word["start"]), 3),
                    "end": round(float(word["end"]), 3),
                    "score": float(word["score"]) if word.get("score") is not None else None,
                })

    previous_start = -1.0
    for word in all_words:
        if word["start"] < previous_start or word["end"] <= word["start"] or word["end"] > duration + 0.1:
            raise SystemExit(f"Invalid/non-monotonic WhisperX word timing: {word}")
        previous_start = word["start"]

    expected_words = len(transcript.split())
    coverage = len(all_words) / max(1, expected_words)
    clean_segments = [
        {
            "start": round(float(segment["start"]), 3),
            "end": round(float(segment["end"]), 3),
            "text": str(segment.get("text", "")),
        }
        for segment in aligned.get("segments", [])
    ]
    report = {
        "engine": "WhisperX",
        "whisperx_version": "3.8.6",
        "language": "id",
        "alignment_model": args.align_model,
        "audio_file": audio_path.name,
        "audio_duration_seconds": round(duration, 3),
        "expected_word_count": expected_words,
        "aligned_word_count": len(all_words),
        "alignment_coverage": round(coverage, 4),
        "transcript": transcript,
        "words": all_words,
        "segments": clean_segments,
    }

    json_path = output_dir / "main-id.gemini.words.json"
    json_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    if coverage < 0.80:
        raise SystemExit(
            f"WhisperX alignment coverage too low: {len(all_words)}/{expected_words} "
            f"({coverage:.1%}). JSON report was saved for inspection."
        )

    groups = make_caption_groups(all_words)
    srt_lines = []
    caption_cues = []
    for index, group in enumerate(groups, start=1):
        start = float(group[0]["start"])
        end = float(group[-1]["end"])
        if index < len(groups):
            next_start = float(groups[index][0]["start"])
            extended_end = min(max(end, start + 1.8), max(end, next_start - 0.05))
        else:
            extended_end = max(end, min(duration, start + 1.8))
        caption = " ".join(str(item["word"]).strip() for item in group)
        caption_cues.append({
            "startFrame": max(0, round(start * 30)),
            "endFrame": max(1, round(extended_end * 30)),
            "text": caption,
        })
        srt_lines.extend([
            str(index),
            f"{srt_timestamp(start)} --> {srt_timestamp(extended_end)}",
            caption,
            "",
        ])

    srt_path = output_dir / "main-id.gemini.srt"
    srt_path.write_text("\n".join(srt_lines), encoding="utf-8")

    speech_intervals = []
    for word in all_words:
        start, end = float(word["start"]), float(word["end"])
        if speech_intervals and start - speech_intervals[-1]["end"] <= 0.45:
            speech_intervals[-1]["end"] = max(speech_intervals[-1]["end"], end)
        else:
            speech_intervals.append({"start": start, "end": end})

    speech_segments = [
        {
            "startFrame": max(0, round((segment["start"] - 0.12) * 30)),
            "endFrame": min(round(duration * 30), round((segment["end"] + 0.20) * 30)),
        }
        for segment in speech_intervals
    ]
    report["speech_segment_count"] = len(speech_segments)
    json_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    word_timings = []
    for group_index, group in enumerate(groups):
        for word in group:
            start_frame = max(0, round(float(word["start"]) * 30))
            end_frame = max(start_frame + 1, round(float(word["end"]) * 30))
            word_timings.append({
                "word": str(word["word"]).strip(),
                "startFrame": start_frame,
                "endFrame": end_frame,
                "groupIndex": group_index,
                "score": word.get("score"),
            })

    module_text = (
        "// Generated by scripts/align-gemini-whisperx.py. Do not edit by hand.\n"
        + "export const captionCues = "
        + json.dumps(caption_cues, ensure_ascii=False, indent=2)
        + " as const;\n\n"
        + "export const speechSegments = "
        + json.dumps(speech_segments, ensure_ascii=False, indent=2)
        + " as const;\n\n"
        + "export const wordTimings = "
        + json.dumps(word_timings, ensure_ascii=False, indent=2)
        + " as const;\n"
    )
    module_path = output_dir / "whisperx-timings.ts"
    module_path.write_text(module_text, encoding="utf-8")

    print(f"PASS WhisperX alignment: {len(all_words)}/{expected_words} words ({coverage:.1%})")
    print(f"PASS SRT captions: {len(groups)} groups")
    print(f"JSON: {json_path}")
    print(f"SRT: {srt_path}")


if __name__ == "__main__":
    main()
