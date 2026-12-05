import os, glob, json, subprocess
import numpy as np
from faster_whisper import WhisperModel

matches = glob.glob(r"D:\YT-Horror-25D\public\**\vo_ep5.*", recursive=True)
if not matches:
    raise FileNotFoundError("File vo_ep5.mp3 tidak ditemukan di dalam folder public!")

audio_path = matches[0]
print(f"Memproses: {audio_path}\n")

# Decode audio ke 16kHz mono float32 via FFmpeg (bypass bug PyAV)
cmd = [
    "ffmpeg", "-nostdin", "-threads", "0", "-i", audio_path,
    "-f", "s16le", "-ac", "1", "-acodec", "pcm_s16le", "-ar", "16000", "-"
]
out = subprocess.run(cmd, capture_output=True, check=True).stdout
audio_array = np.frombuffer(out, np.int16).flatten().astype(np.float32) / 32768.0

model = WhisperModel("small", device="cpu", compute_type="int8")
segments, info = model.transcribe(audio_array, language="id", word_timestamps=True)

results = []
for i, seg in enumerate(segments, 1):
    item = {
        "index": i,
        "start": round(seg.start, 2),
        "end": round(seg.end, 2),
        "text": seg.text.strip(),
        "words": [
            {"word": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)}
            for w in (seg.words or [])
        ]
    }
    results.append(item)
    print(f"[{item['start']:06.2f} -> {item['end']:06.2f}] {item['text']}")

out_path = r"D:\YT-Horror-25D\scripts\ep5_whisper.json"
with open(out_path, "w", encoding="utf-8") as f:
    json.dump({
        "duration": round(info.duration, 2),
        "audio_file": os.path.relpath(audio_path, r"D:\YT-Horror-25D\public").replace("\\", "/"),
        "segments": results
    }, f, ensure_ascii=False, indent=2)

print(f"\nTotal durasi: {round(info.duration, 2)} detik")
print(f"Tersimpan di: {out_path}")
