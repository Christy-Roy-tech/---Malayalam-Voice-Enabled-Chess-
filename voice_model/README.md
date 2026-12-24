# Unified Malayalam + English Voice Model Pipeline

The browser app (`app.js`) already includes a zero-switching WebSocket hook (`window.UNIFIED_ASR`) so a **single unified Malayalam + English model** can replace Web Speech API language switching (`ml-IN` ↔ `en-IN`).

## Why One Speaker's Voice Alone Isn't Enough

Training purely on one person's voice overfits to that speaker's pitch, accent, microphone, and room acoustics. To make **anyone's voice** work accurately:

1. **Fine-tune a pretrained multilingual backbone** (not from scratch):
   - Recommended: **AI4Bharat IndicWhisper / `openai/whisper-small`** (with LoRA) for natural phrases & code-switched commands (`"കുതിര f3"`, `"knight എഫ് മൂന്ന്"`).
   - Lightweight alternative: **Wav2Vec2-XLS-R / `facebook/mms-1b-all` / IndicConformer** fine-tuned on the shared canonical classes in `labels.json`.
2. **Combine your recordings with multi-speaker data**:
   - Your own recordings (3–5 reps per command/word in Malayalam and English).
   - Extra volunteers (ideally 3–10+ diverse speakers: male/female/different accents & phones).
   - Public corpora: Mozilla Common Voice (`ml` & `en`), OpenSLR 63 Malayalam, AI4Bharat IndicVoices / Kathbath.
   - Multi-speaker TTS augmentation (optional, for rare commands).
3. **Apply strong augmentation during training**:
   - Pitch shift (±2–4 semitones), speed perturbation (0.85×–1.15×), background noise, room reverb, mic EQ/bandpass, SpecAugment.
4. **Evaluate on unseen speakers** (speaker-disjoint train/val split).

## Step 1: Drop Raw Recordings

Record **16-bit PCM WAV** files (ideally 16 kHz mono), repeating each word/command 3–5 times with ~0.8 s pause between repetitions:

```text
chess_voice_dataset/raw/
├── spk01/
│   ├── PIECE_KNIGHT_ml.wav     # "കുതിര" ... "കുതിര" ... "കുതിര"
│   ├── PIECE_KNIGHT_en.wav     # "knight" ... "knight" ... "knight"
│   ├── FILE_E_ml.wav
│   ├── RANK_4_ml.wav
│   ├── CMD_MENU_ml.wav
│   ├── CMD_SETTINGS_ml.wav
│   └── ...
└── spk02/
    └── ...
```

See `voice_model/labels.json` for all canonical label names.

## Step 2: Auto-Slice Into Labeled Clips

```powershell
python voice_model/slice_dataset.py
```

This creates:
- `chess_voice_dataset/sliced/<LABEL>/<speaker>_<lang>_<idx>.wav`
- `chess_voice_dataset/manifest.jsonl` (with `audio`, `label`, `lang`, `speaker`, `duration_s`)

## Step 3: Connect Any Local Unified Server to the Chess App

`app.js` listens for JSON messages on a WebSocket URL stored in `localStorage.chess_unified_asr_url` (or `window.UNIFIED_ASR_URL`), for example:

```json
{ "text": "കുതിര f3", "conf": 0.94, "isFinal": true }
```

Or with alternatives:

```json
{ "alts": [{ "text": "e2 e4", "conf": 0.96 }, { "text": "d2 d4", "conf": 0.41 }], "isFinal": true }
```

To connect from browser DevTools:

```js
UNIFIED_ASR.connect('ws://localhost:8765/ws');
```

Once connected, the app automatically stops Web Speech API language switching and shows **🧠 Unified ML+EN** on the voice status chip.
