#!/usr/bin/env python3
"""
LoRA fine-tuning scaffold for a single unified Malayalam + English Whisper model
that generalizes across speakers (not just one voice).

Prerequisites (install when ready to train):
    pip install transformers peft datasets accelerate librosa soundfile

Expected input:
    chess_voice_dataset/manifest.jsonl   (from slice_dataset.py or labeled demo_manifest.jsonl)
    with each line having: {"audio": "...wav", "text": "കുതിര f3", "speaker": "spk01"}
    (Optionally mix in Mozilla Common Voice / OpenSLR 63 / IndicVoices rows!)

Output:
    voice_model/checkpoints/unified/     (picked up automatically by voice_model/server.py)
"""

from __future__ import annotations

import json
import random
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "chess_voice_dataset" / "manifest.jsonl"
OUT_DIR = ROOT / "voice_model" / "checkpoints" / "unified"
BASE_MODEL = "openai/whisper-small"  # or "ai4bharat/whisper-medium-ml" for stronger Malayalam


def speaker_disjoint_split(rows: list[dict], val_ratio: float = 0.2, seed: int = 42):
    """Hold out unseen speakers whenever >=2 speakers exist so val accuracy reflects real users."""
    speakers = sorted({r.get("speaker", "spk01") for r in rows})
    rng = random.Random(seed)
    if len(speakers) >= 2:
        rng.shuffle(speakers)
        n_val = max(1, int(round(len(speakers) * val_ratio)))
        val_spks = set(speakers[:n_val])
        train = [r for r in rows if r.get("speaker", "spk01") not in val_spks]
        val = [r for r in rows if r.get("speaker", "spk01") in val_spks]
        return train, val, f"speaker-disjoint (held out: {sorted(val_spks)})"
    shuffled = list(rows)
    rng.shuffle(shuffled)
    cut = max(1, int(len(shuffled) * (1 - val_ratio)))
    return shuffled[:cut], shuffled[cut:], "single-speaker (WARNING: add more speakers for generalization!)"


def main() -> None:
    if not MANIFEST.exists():
        print(f"Missing {MANIFEST}. Run slice_dataset.py after placing labeled audio in chess_voice_dataset/raw/.")
        return

    rows = [json.loads(line) for line in MANIFEST.read_text(encoding="utf-8").splitlines() if line.strip()]
    labeled = [r for r in rows if r.get("text") or r.get("label")]
    if not labeled:
        print("No labeled rows found in manifest.jsonl.")
        return

    train_rows, val_rows, mode = speaker_disjoint_split(labeled)
    print(f"Loaded {len(labeled)} clips | split={mode} | train={len(train_rows)} val={len(val_rows)}")

    try:
        import librosa
        import numpy as np
        import torch
        from peft import LoraConfig, get_peft_model
        from torch.utils.data import Dataset
        from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor, Seq2SeqTrainer, Seq2SeqTrainingArguments
    except ImportError as exc:
        print(f"Missing training package: {exc}")
        print("Install with: pip install transformers peft datasets accelerate librosa soundfile")
        return

    processor = AutoProcessor.from_pretrained(BASE_MODEL)
    base = AutoModelForSpeechSeq2Seq.from_pretrained(BASE_MODEL)
    lora_cfg = LoraConfig(
        r=16,
        lora_alpha=32,
        target_modules=["q_proj", "v_proj"],
        lora_dropout=0.05,
        bias="none",
    )
    model = get_peft_model(base, lora_cfg)
    model.print_trainable_parameters()

    def augment(wav: np.ndarray, sr: int = 16000) -> np.ndarray:
        # Speed perturbation (0.88x - 1.12x) & mild pitch shift (±2.5 semitones) + noise
        if random.random() < 0.7:
            wav = librosa.effects.time_stretch(wav, rate=random.uniform(0.88, 1.12))
        if random.random() < 0.6:
            wav = librosa.effects.pitch_shift(wav, sr=sr, n_steps=random.uniform(-2.5, 2.5))
        if random.random() < 0.5:
            wav = wav + np.random.normal(0, random.uniform(0.001, 0.008), size=wav.shape).astype(np.float32)
        return np.clip(wav, -1.0, 1.0)

    class ChessSpeechDataset(Dataset):
        def __init__(self, items, is_train=False):
            self.items = items
            self.is_train = is_train

        def __len__(self):
            return len(self.items)

        def __getitem__(self, idx):
            row = self.items[idx]
            wav, _ = librosa.load(row["audio"], sr=16000, mono=True)
            if self.is_train:
                wav = augment(wav, 16000)
            text = row.get("text") or row.get("label")
            feats = processor.feature_extractor(wav, sampling_rate=16000).input_features[0]
            labels = processor.tokenizer(text).input_ids
            return {"input_features": feats, "labels": labels}

    def collate(batch):
        feats = torch.tensor(np.stack([b["input_features"] for b in batch]), dtype=torch.float32)
        max_len = max(len(b["labels"]) for b in batch)
        pad_id = processor.tokenizer.pad_token_id
        labels = [b["labels"] + [pad_id] * (max_len - len(b["labels"])) for b in batch]
        labels = torch.tensor(labels, dtype=torch.long)
        labels[labels == pad_id] = -100
        return {"input_features": feats, "labels": labels}

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    args = Seq2SeqTrainingArguments(
        output_dir=str(OUT_DIR),
        per_device_train_batch_size=8,
        gradient_accumulation_steps=2,
        learning_rate=1e-4,
        num_train_epochs=10,
        fp16=torch.cuda.is_available(),
        eval_strategy="epoch",
        save_strategy="epoch",
        load_best_model_at_end=True,
        logging_steps=10,
        report_to="none",
    )
    trainer = Seq2SeqTrainer(
        model=model,
        args=args,
        train_dataset=ChessSpeechDataset(train_rows, is_train=True),
        eval_dataset=ChessSpeechDataset(val_rows, is_train=False),
        data_collator=collate,
    )
    trainer.train()
    merged = model.merge_and_unload()
    merged.save_pretrained(str(OUT_DIR))
    processor.save_pretrained(str(OUT_DIR))
    print(f"\nSaved unified ML+EN checkpoint -> {OUT_DIR}")


if __name__ == "__main__":
    main()
