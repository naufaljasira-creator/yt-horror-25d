import json, re

with open(r"D:\YT-Horror-25D\scripts\ep5_whisper.json", "r", encoding="utf-8") as f:
    data = json.load(f)

# Perbaikan typo umum dari hasil Whisper
replacements = {
    "jelur": "jalur",
    "anjelok": "anjlok",
    "carak": "jarak",
    "ke lelahan": "kelelahan",
    "menyerangkan": "menyarankan",
    "kemsabana": "camp sabana",
    "mengadalkan": "mengandalkan",
    "melayangkan": "melainkan",
    "keramayan": "keramaian",
    "menyalah": "menyala",
    "di retan": "deretan",
    "dibalik": "di balik",
    "bagas": "Bagas",
}

def clean_text(t):
    for k, v in replacements.items():
        t = re.sub(rf"\b{re.escape(k)}\b", v, t, flags=re.IGNORECASE)
    return t

chunks = []
MAX_WORDS = 5

for seg in data["segments"]:
    words = seg.get("words") or []
    if not words:
        chunks.append({
            "startSec": round(seg["start"], 2),
            "endSec": round(seg["end"], 2),
            "text": clean_text(seg["text"].strip()),
        })
        continue

    buf = []
    for w in words:
        buf.append(w)
        word_str = w["word"].strip()
        # Potong jika sudah 5 kata atau ketemu tanda baca berhenti
        if len(buf) >= MAX_WORDS or word_str.endswith((",", ".", "?", "!")):
            text = clean_text(" ".join(x["word"].strip() for x in buf))
            chunks.append({
                "startSec": round(buf[0]["start"], 2),
                "endSec": round(buf[-1]["end"], 2),
                "text": text,
            })
            buf = []
    if buf:
        text = clean_text(" ".join(x["word"].strip() for x in buf))
        chunks.append({
            "startSec": round(buf[0]["start"], 2),
            "endSec": round(buf[-1]["end"], 2),
            "text": text,
        })

# Tulis ke src\scenes\subtitlesEp5.ts
lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp5: SubtitleChunk[] = [",
]
for c in chunks:
    safe_txt = c["text"].replace("\\", "\\\\").replace("'", "\\'")
    lines.append(f"  {{ startSec: {c['startSec']}, endSec: {c['endSec']}, text: '{safe_txt}' }},")
lines.append("];\n")

out_path = r"D:\YT-Horror-25D\src\scenes\subtitlesEp5.ts"
with open(out_path, "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print(f"OK: {len(chunks)} potongan subtitle dinamis dibuat di {out_path}")
