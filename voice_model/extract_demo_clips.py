#!/usr/bin/env python3
"""
Extract candidate speech clips from chess_voice_dataset/gameplay_demo.mp4
into chess_voice_dataset/demo_clips/ for quick review & labeling.
Requires ffmpeg on PATH (already installed on this system).
"""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from slice_dataset import find_segments, read_wav_mono_pcm16, write_wav_mono_pcm16  # noqa: E402


def main() -> None:
    video = ROOT / "chess_voice_dataset" / "gameplay_demo.mp4"
    out_dir = ROOT / "chess_voice_dataset" / "demo_clips"
    wav_full = out_dir / "_full_16k.wav"
    if not video.exists():
        print(f"Video not found: {video}")
        return

    out_dir.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(video), "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", str(wav_full), "-loglevel", "error"],
        check=True,
    )
    samples, rate = read_wav_mono_pcm16(wav_full)
    segs = find_segments(samples, rate, min_silence_ms=350, min_clip_ms=250, threshold_ratio=0.07)

    manifest = []
    for idx, (s, t) in enumerate(segs, start=1):
        clip_path = out_dir / f"demo_{idx:03d}.wav"
        write_wav_mono_pcm16(clip_path, samples[s:t], rate)
        manifest.append(
            {
                "clip": clip_path.name,
                "start_s": round(s / rate, 2),
                "end_s": round(t / rate, 2),
                "duration_s": round((t - s) / rate, 2),
                "text": "",
                "speaker": "spk01",
            }
        )

    manifest_path = out_dir / "demo_manifest.jsonl"
    with manifest_path.open("w", encoding="utf-8") as mf:
        for row in manifest:
            mf.write(json.dumps(row, ensure_ascii=False) + "\n")

    print(f"Extracted {len(manifest)} speech clips -> {out_dir}")
    print(f"Review/label transcripts in {manifest_path} before fine-tuning.")


if __name__ == "__main__":
    main()
