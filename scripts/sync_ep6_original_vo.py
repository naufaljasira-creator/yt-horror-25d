import subprocess
import numpy as np
from faster_whisper import WhisperModel

mp3_path = r"D:\YT-Horror-25D\public\audio\vo_ep6.mp3"

SCENES = [
    ("ep6_01_entrance", "push_in", "Bau harum melati bercampur tanah basah yang menyengat tiba-tiba menusuk hidung saya begitu kami melangkah mendekat."),
    ("ep6_02_crowd", "pan", "Di sekeliling kami, puluhan orang hilir mudik dengan pakaian lusuh dan kepala tertunduk, bertransaksi dalam kegelapan tanpa ada suara yang wajar."),
    ("ep6_03_warung_approach", "pan", "Bagas tanpa ragu langsung menghampiri salah satu lapak yang menjajakan makanan hangat di bawah temaram lampu minyak."),
    ("ep6_04_bagas_orders", "close_up", "Mas, kopi hitam tiga sama gorengannya ya, kata Bagas kepada si penjual yang hanya diam tanpa mendongak sedikit pun."),
    ("ep6_05_tin_mug", "push_in", "Saya perhatikan tangan si penjual saat menyodorkan gelas seng, kulitnya pucat luar biasa, dan gerakannya terasa sangat kaku."),
    ("ep6_06_money_rejected", "pan", "Saat Bagas merogoh dompet untuk membayar dengan uang kertas, penjual itu menggeleng lambat, lalu menunjuk ke arah tanah."),
    ("ep6_07_nenek_appears", "shake", "Uang ini tidak laku di sini, Mas, bisik seorang nenek yang tiba-tiba ada di sebelah Rina, membuat kami semua tersentak."),
    ("ep6_08_nenek_closeup", "push_in", "Nenek itu menatap kami dengan mata yang seolah tidak memiliki bagian putih, lalu berkata, Bayar pakai daun, atau barang milik kalian."),
    ("ep6_09_dito_pulls_back", "shake", "Menyadari ada yang tidak beres, saya langsung menarik paksa tangan Bagas dan Rina untuk segera mundur."),
    ("ep6_10_deadend", "wide", "Tapi begitu kami berbalik, jalan setapak yang tadi kami lewati sudah hilang, tertutup rapat oleh barisan pohon tua dan kabut hitam."),
    ("ep6_11_crowd_turns", "dutch", "Suasana pasar yang tadinya ramai mendadak sunyi senyap. Semua orang di sana berhenti beraktivitas, lalu perlahan membalikkan tubuh, menatap kami tanpa bersuara."),
    ("ep6_12_ghosts_stare", "push_in", "Wajah-wajah mereka hancur, pucat, dan beberapa di antaranya bahkan tidak memiliki bentuk yang utuh di bawah temaram lampu minyak."),
    ("ep6_13_rina_panics", "close_up", "Dit, gimana ini? Kita terjebak, suara Rina bergetar hebat, sementara Bagas hanya bisa terpaku dengan wajah yang mulai pucat."),
    ("ep6_14_remember_myth", "push_in", "Saya mencoba mengingat kembali semua mitos dan pantangan yang pernah saya dengar tentang tempat ini."),
    ("ep6_15_rule_sacrifice", "dutch", "Satu-satunya cara untuk keluar dari transaksi gaib ini adalah dengan meninggalkan barang berharga sebagai pengganti apa yang sudah ditawarkan."),
    ("ep6_16_reach_bag", "close_up", "Dengan tangan gemetar, saya merogoh tas dan mengeluarkan satu-satunya barang paling berharga yang saya bawa malam itu."),
    ("ep6_17_watch_ground", "push_in", "Saya melemparkan jam tangan saya ke tanah sambil berbisik, Kami tidak berniat buruk, ini sebagai penggantinya, biarkan kami pergi."),
    ("ep6_18_wind_blast", "shake", "Tepat saat jam itu menyentuh tanah, hembusan angin dingin yang sangat kencang menerpa kami, membuat mata kami terpejam."),
    ("ep6_19_market_gone", "wide", "Dan ketika saya membuka mata kembali, semua cahaya, tenda, dan ratusan orang itu telah lenyap tanpa bekas."),
    ("ep6_20_ending_sit", "pull_out", "Kami terduduk di tengah kegelapan hutan yang dingin dan sunyi. Tapi, apakah teror ini benar-benar sudah berakhir?"),
]

# 1. Baca durasi asli audio
res = subprocess.run(
    ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", mp3_path],
    capture_output=True, text=True, check=True
)
total_dur = round(float(res.stdout.strip()), 2)

# 2. Decode audio via FFmpeg ke numpy (bypass bug PyAV)
cmd = [
    "ffmpeg", "-nostdin", "-threads", "0", "-i", mp3_path,
    "-f", "s16le", "-ac", "1", "-acodec", "pcm_s16le", "-ar", "16000", "-"
]
raw = subprocess.run(cmd, capture_output=True, check=True).stdout
audio = np.frombuffer(raw, np.int16).flatten().astype(np.float32) / 32768.0

print(f"Memproses audio asli ({total_dur}s) dengan Faster-Whisper...")
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, _ = model.transcribe(audio, language="id", word_timestamps=True)

all_words = []
chunks = []
MAX_WORDS = 5
for seg in segments:
    words = seg.words or []
    all_words.extend(words)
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

# 3. Petakan 20 scene ke timestamp kata asli
word_counts = [len(s[2].split()) for s in SCENES]
total_script_words = sum(word_counts)
total_detected = len(all_words)

scene_timings = []
cum = 0
prev_end = 0.0
for idx, (vis, cam, text) in enumerate(SCENES, start=1):
    cum += word_counts[idx - 1]
    if idx == len(SCENES) or total_detected == 0:
        end_s = total_dur
    else:
        w_idx = min(total_detected - 1, max(0, round(total_detected * (cum / total_script_words)) - 1))
        end_s = round(max(prev_end + 0.5, float(all_words[w_idx].end)), 2)
    scene_timings.append((idx, prev_end, end_s, text, vis, cam))
    prev_end = end_s

# 4. Tulis ulang sceneDataEp6.ts
ts_lines = [
    "export interface SceneItemEp6 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    "export const EP6_AUDIO_FILE = 'audio/vo_ep6.mp3';",
    f"export const EP6_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp6: SceneItemEp6[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp6.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

# 5. Tulis ulang subtitlesEp6.ts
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

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp6.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

print(f"OK: sceneDataEp6.ts & subtitlesEp6.ts ({len(chunks)} potongan) sudah disinkronkan ke audio asli ({total_dur}s)!")
