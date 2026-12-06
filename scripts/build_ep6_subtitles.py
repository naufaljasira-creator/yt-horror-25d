import subprocess
import numpy as np
from faster_whisper import WhisperModel

mp3_path = r"D:\YT-Horror-25D\public\audio\vo_ep6.mp3"

# Decode MP3 ke float32 16kHz mono via FFmpeg (bypass bug av.open)
cmd = [
    "ffmpeg", "-nostdin", "-threads", "0", "-i", mp3_path,
    "-f", "s16le", "-ac", "1", "-acodec", "pcm_s16le", "-ar", "16000", "-"
]
out = subprocess.run(cmd, capture_output=True, check=True).stdout
audio = np.frombuffer(out, np.int16).flatten().astype(np.float32) / 32768.0

print("Mengekstrak word-timestamp dengan Faster-Whisper...")
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, _ = model.transcribe(audio, language="id", word_timestamps=True)

chunks = []
MAX_WORDS = 5
for seg in segments:
    words = seg.words or []
    buf = []
    for w in words:
        buf.append(w)
        ws = w.word.strip()
        if len(buf) >= MAX_WORDS or ws.endswith((",", ".", "?", "!")):
            txt = " ".join(x.word.strip() for x in buf)
            chunks.append((round(buf[0].start, 2), round(buf[-1].end, 2), txt))
            buf = []
    if buf:
        txt = " ".join(x.word.strip() for x in buf)
        chunks.append((round(buf[0].start, 2), round(buf[-1].end, 2), txt))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp6: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

out_ts = r"D:\YT-Horror-25D\src\scenes\subtitlesEp6.ts"
with open(out_ts, "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

print(f"OK: {out_ts} dibuat ({len(chunks)} potongan subtitle)!")
