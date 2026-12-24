#!/usr/bin/env python3
"""
Silence-based audio slicer for Chathurangam unified ML+EN voice dataset.

Uses only the Python standard library so it works immediately with no extra deps.

Expected input layout (drop raw 16-bit PCM WAV files inside):
    chess_voice_dataset/raw/<speaker_id>/<LABEL>.wav
For example:
    chess_voice_dataset/raw/spk01/PIECE_KNIGHT_ml.wav   # 3-5 reps with ~0.8s pauses
    chess_voice_dataset/raw/spk01/PIECE_KNIGHT_en.wav
    chess_voice_dataset/raw/spk01/CMD_SETTINGS_ml.wav

Output:
    chess_voice_dataset/sliced/<LABEL>/<speaker_id>_<lang>_<idx>.wav
    chess_voice_dataset/manifest.jsonl   # ready for Whisper/IndicWhisper/Wav2Vec2 fine-tuning
"""

from __future__ import annotations

import argparse
import json
import math
import struct
import wave
from pathlib import Path


def read_wav_mono_pcm16(path: Path) -> tuple[list[int], int]:
    with wave.open(str(path), "rb") as wf:
        channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        rate = wf.getframerate()
        nframes = wf.getnframes()
        raw = wf.readframes(nframes)

    if sampwidth != 2:
        raise ValueError(f"{path}: expected 16-bit PCM WAV (got {sampwidth * 8}-bit)")

    samples = struct.unpack(f"<{nframes * channels}h", raw)
    if channels == 1:
        mono = list(samples)
    else:
        mono = [
            sum(samples[i : i + channels]) // channels
            for i in range(0, len(samples), channels)
        ]
    return mono, rate


def write_wav_mono_pcm16(path: Path, samples: list[int], rate: int) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        wf.writeframes(struct.pack(f"<{len(samples)}h", *samples))


def frame_rms(samples: list[int], start: int, end: int) -> float:
    n = max(1, end - start)
    acc = sum(s * s for s in samples[start:end])
    return math.sqrt(acc / n)


def find_segments(
    samples: list[int],
    rate: int,
    frame_ms: int = 20,
    min_silence_ms: int = 280,
    min_clip_ms: int = 180,
    pad_ms: int = 80,
    threshold_ratio: float = 0.08,
) -> list[tuple[int, int]]:
    frame_len = max(1, int(rate * frame_ms / 1000))
    energies = [
        frame_rms(samples, i, min(len(samples), i + frame_len))
        for i in range(0, len(samples), frame_len)
    ]
    if not energies:
        return []

    peak = max(energies)
    if peak < 150:
        return []

    sorted_e = sorted(energies)
    noise_floor = sorted_e[max(0, int(len(sorted_e) * 0.15))]
    threshold = max(peak * threshold_ratio, noise_floor * 2.5, 220.0)

    min_sil_frames = max(1, min_silence_ms // frame_ms)
    min_clip_frames = max(1, min_clip_ms // frame_ms)
    pad_samples = int(rate * pad_ms / 1000)

    segments: list[tuple[int, int]] = []
    in_speech = False
    start_f = 0
    sil_count = 0

    for idx, e in enumerate(energies):
        if e >= threshold:
            if not in_speech:
                in_speech = True
                start_f = idx
            sil_count = 0
        elif in_speech:
            sil_count += 1
            if sil_count >= min_sil_frames:
                end_f = idx - sil_count + 1
                if end_f - start_f >= min_clip_frames:
                    s = max(0, start_f * frame_len - pad_samples)
                    t = min(len(samples), end_f * frame_len + pad_samples)
                    segments.append((s, t))
                in_speech = False
                sil_count = 0

    if in_speech:
        end_f = len(energies)
        if end_f - start_f >= min_clip_frames:
            s = max(0, start_f * frame_len - pad_samples)
            t = min(len(samples), end_f * frame_len + pad_samples)
            segments.append((s, t))

    return segments


def parse_stem(stem: str) -> tuple[str, str]:
    """Extract canonical label and language tag from filename stem (e.g. PIECE_KNIGHT_ml)."""
    low = stem.lower()
    if low.endswith("_ml"):
        return stem[:-3].upper(), "ml"
    if low.endswith("_en"):
        return stem[:-3].upper(), "en"
    if low.endswith("_mix"):
        return stem[:-4].upper(), "mix"
    return stem.upper(), "unk"


def main() -> None:
    parser = argparse.ArgumentParser(description="Slice raw multi-rep WAV recordings into labeled clips.")
    parser.add_argument("--raw-dir", type=Path, default=Path("chess_voice_dataset/raw"))
    parser.add_argument("--out-dir", type=Path, default=Path("chess_voice_dataset/sliced"))
    parser.add_argument("--manifest", type=Path, default=Path("chess_voice_dataset/manifest.jsonl"))
    parser.add_argument("--min-silence-ms", type=int, default=280)
    parser.add_argument("--min-clip-ms", type=int, default=180)
    parser.add_argument("--threshold-ratio", type=float, default=0.08)
    args = parser.parse_args()

    if not args.raw_dir.exists():
        print(f"No raw folder found at {args.raw_dir}. Create it and add <speaker>/<LABEL>_ml.wav or _en.wav files.")
        return

    wavs = sorted(args.raw_dir.rglob("*.wav"))
    if not wavs:
        print(f"No .wav files found under {args.raw_dir}.")
        return

    entries = []
    for wav_path in wavs:
        rel = wav_path.relative_to(args.raw_dir)
        speaker = rel.parts[0] if len(rel.parts) > 1 else "spk01"
        label, lang = parse_stem(wav_path.stem)
        samples, rate = read_wav_mono_pcm16(wav_path)
        segs = find_segments(
            samples,
            rate,
            min_silence_ms=args.min_silence_ms,
            min_clip_ms=args.min_clip_ms,
            threshold_ratio=args.threshold_ratio,
        )
        print(f"{rel} -> {label} ({lang}, {speaker}): {len(segs)} clip(s)")
        for idx, (s, t) in enumerate(segs, start=1):
            out_path = args.out_dir / label / f"{speaker}_{lang}_{idx:03d}.wav"
            write_wav_mono_pcm16(out_path, samples[s:t], rate)
            entries.append(
                {
                    "audio": str(out_path).replace("\\", "/"),
                    "label": label,
                    "lang": lang,
                    "speaker": speaker,
                    "sample_rate": rate,
                    "duration_s": round((t - s) / rate, 3),
                }
            )

    args.manifest.parent.mkdir(parents=True, exist_ok=True)
    with args.manifest.open("w", encoding="utf-8") as mf:
        for row in entries:
            mf.write(json.dumps(row, ensure_ascii=False) + "\n")

    speakers = sorted({e["speaker"] for e in entries})
    print(f"\nDone: {len(entries)} clips from {len(speakers)} speaker(s) -> {args.manifest}")
    if len(speakers) < 2:
        print("TIP: Add recordings from more speakers (male/female/different accents) + public datasets")
        print("     so validation can be speaker-disjoint and anyone's voice works reliably.")


if __name__ == "__main__":
    main()
