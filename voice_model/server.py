#!/usr/bin/env python3
"""
Single unified Malayalam + English voice-controlled chess server.

Features:
- Serves the chess app directly at http://localhost:8765/
- Streams 16 kHz mono PCM16 utterances over ws://localhost:8765/ws
- Runs ONE unified multilingual ASR model (no ml-IN <-> en-IN switching!)
  optimized for speed on CUDA GPU (float16) with CPU fallback.

Usage:
    pip install -r voice_model/requirements.txt
    python voice_model/server.py
    # Then open http://localhost:8765 in Chrome

Optional env vars:
    WHISPER_MODEL=small        # tiny | base | small | medium | large-v3-turbo | path/to/ct2-model
    ASR_BACKEND=auto           # auto | faster-whisper | transformers
    PORT=8765
"""

from __future__ import annotations

import json
import os
import time
from pathlib import Path

import numpy as np
import uvicorn
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.staticfiles import StaticFiles

ROOT = Path(__file__).resolve().parent.parent
PORT = int(os.environ.get("PORT", "8765"))
MODEL_NAME = os.environ.get("WHISPER_MODEL", "small")
BACKEND_PREF = os.environ.get("ASR_BACKEND", "auto").lower()
LOCAL_FT_DIR = ROOT / "voice_model" / "checkpoints" / "unified"

# Biases the single unified decoder toward Malayalam + English chess vocabulary
# and every menu/scroll command demonstrated in gameplay_demo.mp4.
CHESS_PROMPT = (
    "ചതുരംഗം chess moves and commands in Malayalam and English: "
    "രാജാവ് king, മന്ത്രി റാണി രാജ്ഞി queen, തേര് കോട്ട റൂക്ക് rook, "
    "ആന ബിഷപ്പ് bishop, കുതിര നൈറ്റ് knight, കാലാൾ പോൺ pawn, "
    "a1 a2 a3 a4 a5 a6 a7 a8 b1 b2 b3 b4 c1 c2 c3 c4 d1 d2 d3 d4 "
    "e1 e2 e3 e4 e5 f1 f2 f3 f4 g1 g2 g3 g4 h1 h2 h3 h4 "
    "എ ബി സി ഡി ഇ എഫ് ജി എച്ച് ഒന്ന് രണ്ട് മൂന്ന് നാല് അഞ്ച് ആറ് ഏഴ് എട്ട് "
    "മെനു menu, സെറ്റിംഗ്സ് settings, ഹിസ്റ്ററി history, സഹായം help guide, "
    "വോയ്സ് കമാൻഡിന്റെ ഗൈഡ് കാണിക്കുക, ബോർഡ് കാണിക്കുക review board, "
    "താഴോട്ട് പോവുക scroll down, മുകളിലോട്ട് പോവുക സ്ക്രോൾ അപ്പ് scroll up, "
    "continue scrolling ഒന്നൂടെ, കളയുക ക്ലോസ് അടയ്ക്കുക close, വേണ്ട cancel, "
    "ശരി yes, പുതിയ കളി new game, പിൻവലിക്കുക undo, സൂചന hint, കോട്ട കെട്ടുക castle, "
    "കീഴടങ്ങുക resign, തിരിക്കുക flip, move the king, move knight, move rook."
)


class UnifiedASREngine:
    def __init__(self) -> None:
        self.backend = "none"
        self.model = None
        self.processor = None
        self.device = "cpu"
        self._load()

    def _detect_device(self) -> str:
        try:
            import torch

            return "cuda" if torch.cuda.is_available() else "cpu"
        except Exception:
            return "cpu"

    def _load(self) -> None:
        self.device = self._detect_device()

        # 1. Prefer faster-whisper (lowest latency on RTX 3050 CUDA float16)
        if BACKEND_PREF in ("auto", "faster-whisper"):
            try:
                from faster_whisper import WhisperModel

                compute_type = "float16" if self.device == "cuda" else "int8"
                target = str(LOCAL_FT_DIR) if (LOCAL_FT_DIR / "model.bin").exists() else MODEL_NAME
                print(f"[ASR] Loading faster-whisper '{target}' on {self.device} ({compute_type})...")
                self.model = WhisperModel(target, device=self.device, compute_type=compute_type)
                self.backend = "faster-whisper"
                print("[ASR] Ready (unified ML+EN, zero language switching).")
                return
            except ImportError:
                if BACKEND_PREF == "faster-whisper":
                    raise
            except Exception as exc:
                print(f"[ASR] faster-whisper failed: {exc}")

        # 2. Fallback to HuggingFace transformers (great for custom LoRA / IndicWhisper)
        if BACKEND_PREF in ("auto", "transformers"):
            try:
                import torch
                from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor

                target = str(LOCAL_FT_DIR) if (LOCAL_FT_DIR / "config.json").exists() else f"openai/whisper-{MODEL_NAME}"
                dtype = torch.float16 if self.device == "cuda" else torch.float32
                print(f"[ASR] Loading transformers '{target}' on {self.device}...")
                self.processor = AutoProcessor.from_pretrained(target)
                self.model = AutoModelForSpeechSeq2Seq.from_pretrained(target, torch_dtype=dtype).to(self.device)
                self.model.eval()
                self.backend = "transformers"
                print("[ASR] Ready (transformers unified ML+EN).")
                return
            except ImportError:
                pass
            except Exception as exc:
                print(f"[ASR] transformers failed: {exc}")

        print(
            "[ASR] No speech backend installed yet.\n"
            "      Install faster-whisper for fast GPU decoding:\n"
            "          pip install -r voice_model/requirements.txt\n"
            "      (Server will still start and serve the web app on http://localhost:"
            f"{PORT})"
        )

    def transcribe(self, audio_f32: np.ndarray) -> tuple[str, float, float]:
        t0 = time.perf_counter()
        if self.backend == "faster-whisper":
            # Single unified decoding pass (language=None allows Malayalam + English + code-switch)
            segments, _info = self.model.transcribe(
                audio_f32,
                beam_size=1,            # greedy decoding = minimum latency for speed chess
                best_of=1,
                temperature=0.0,
                language=None,
                initial_prompt=CHESS_PROMPT,
                vad_filter=False,       # browser VAD already trims silence cleanly
                without_timestamps=True,
                condition_on_previous_text=False,
            )
            segs = list(segments)
            text = " ".join(s.text.strip() for s in segs if s.text.strip()).strip()
            if segs:
                avg_lp = float(np.mean([s.avg_logprob for s in segs]))
                conf = float(np.clip(np.exp(avg_lp), 0.1, 0.99))
            else:
                conf = 0.0
            return text, conf, (time.perf_counter() - t0) * 1000.0

        if self.backend == "transformers":
            import torch

            inputs = self.processor(audio_f32, sampling_rate=16000, return_tensors="pt")
            feats = inputs.input_features.to(self.device, dtype=self.model.dtype)
            with torch.no_grad():
                ids = self.model.generate(feats, task="transcribe", max_new_tokens=32)
            text = self.processor.batch_decode(ids, skip_special_tokens=True)[0].strip()
            return text, 0.88, (time.perf_counter() - t0) * 1000.0

        return "", 0.0, (time.perf_counter() - t0) * 1000.0


app = FastAPI(title="Chathurangam Unified ML+EN Voice Server")
asr: UnifiedASREngine | None = None


@app.get("/health")
async def health():
    return {
        "ok": True,
        "backend": asr.backend if asr else "loading",
        "device": asr.device if asr else "unknown",
        "model": MODEL_NAME,
    }


@app.websocket("/ws")
async def ws_asr(websocket: WebSocket):
    await websocket.accept()
    print("[WS] Client connected")
    try:
        while True:
            msg = await websocket.receive()
            if "bytes" in msg and msg["bytes"]:
                pcm = np.frombuffer(msg["bytes"], dtype=np.int16)
                if pcm.size < 1600:  # < 100 ms
                    continue
                audio_f32 = pcm.astype(np.float32) / 32768.0
                if not asr or asr.backend == "none":
                    await websocket.send_text(json.dumps({"error": "No ASR backend installed"}))
                    continue
                text, conf, ms = asr.transcribe(audio_f32)
                if text:
                    print(f"[ASR {ms:5.0f}ms | {conf:.2f}] {text}")
                    await websocket.send_text(
                        json.dumps({"text": text, "conf": round(conf, 3), "isFinal": True, "ms": round(ms, 1)}, ensure_ascii=False)
                    )
            elif "text" in msg and msg["text"]:
                # Allow text ping/test injection during debugging
                if msg["text"] == "ping":
                    await websocket.send_text(json.dumps({"pong": True}))
    except WebSocketDisconnect:
        print("[WS] Client disconnected")


# Serve the chess web app directly from the same origin (http://localhost:8765)
app.mount("/", StaticFiles(directory=str(ROOT), html=True), name="static")


def main() -> None:
    global asr
    asr = UnifiedASREngine()
    print(f"\nOpen http://localhost:{PORT} in Chrome (Unified ML+EN Voice Chess)\n")
    uvicorn.run(app, host="127.0.0.1", port=PORT, log_level="warning")


if __name__ == "__main__":
    main()
