import os
os.environ["HF_HUB_DISABLE_SYMLINKS_WARNING"] = "1"

import json
import subprocess
import numpy as np
from faster_whisper import WhisperModel

audio_path = "public/audio/vo.mp3"
output_json = "src/scenes/timings.json"

# 1. Ambil durasi akurat via ffprobe
cmd_dur = [
    "ffprobe", "-v", "error", "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1", audio_path
]
duration = float(subprocess.check_output(cmd_dur).decode().strip())

# 2. Decode audio langsung pakai FFmpeg (16kHz mono float32) agar bypass bug PyAV
cmd_pcm = [
    "ffmpeg", "-nostdin", "-threads", "0", "-i", audio_path,
    "-f", "f32le", "-ac", "1", "-ar", "16000", "-"
]
raw_audio = subprocess.check_output(cmd_pcm, stderr=subprocess.DEVNULL)
audio_np = np.frombuffer(raw_audio, np.float32)

print(f"\nDurasi VO terdeteksi: {duration:.2f} detik")
print("Memuat model 'base' (CPU int8)...")
model = WhisperModel("base", device="cpu", compute_type="int8")

print("Menganalisis audio dan membuat timestamp...")
segments_gen, info = model.transcribe(audio_np, language="id", beam_size=5)

segments = []
for i, seg in enumerate(segments_gen):
    segments.append({
        "id": i + 1,
        "start": round(seg.start, 2),
        "end": round(seg.end, 2),
        "text": seg.text.strip()
    })

data = {
    "durationInSeconds": round(duration, 2),
    "fps": 30,
    "totalSegments": len(segments),
    "segments": segments
}

with open(output_json, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, ensure_ascii=False)

print(f"\nBerhasil! {len(segments)} segmen tersimpan di {output_json}\n")
for s in segments:
    print(f"[{s['id']:02d}] {s['start']:06.2f}s - {s['end']:06.2f}s : {s['text']}")
