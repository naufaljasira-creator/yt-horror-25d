import os, sys, glob, subprocess
from collections import deque
import numpy as np
from PIL import Image
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]
folder = r"D:\YT-Horror-25D\public\ep7_puppets"

# --- A. Auto-crop sheet_penjaga_basecamp ---
def remove_white_bg(img, threshold=232):
    img = img.convert("RGBA")
    w, h = img.size
    px = img.load()
    visited = bytearray(w * h)
    q = deque()

    def is_white(r, g, b):
        return r >= threshold and g >= threshold and b >= threshold

    for x in range(w):
        for y in (0, h - 1):
            r, g, b, a = px[x, y]
            if a > 0 and is_white(r, g, b):
                visited[y * w + x] = 1
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            idx = y * w + x
            if not visited[idx]:
                r, g, b, a = px[x, y]
                if a > 0 and is_white(r, g, b):
                    visited[idx] = 1
                    q.append((x, y))

    while q:
        x, y = q.popleft()
        px[x, y] = (0, 0, 0, 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not visited[idx]:
                    r, g, b, a = px[nx, ny]
                    if a > 0 and is_white(r, g, b):
                        visited[idx] = 1
                        q.append((nx, ny))

    fringe = []
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            r, g, b, a = px[x, y]
            if a > 0 and r >= 200 and g >= 200 and b >= 200:
                if (px[x - 1, y][3] == 0 or px[x + 1, y][3] == 0 or
                    px[x, y - 1][3] == 0 or px[x, y + 1][3] == 0):
                    fringe.append((x, y))
    for x, y in fringe:
        px[x, y] = (0, 0, 0, 0)

    bbox = img.getbbox()
    return img.crop(bbox) if bbox else img

poses = ["penjaga_coffee", "penjaga_ask", "penjaga_grim", "penjaga_point"]
for fp in glob.glob(os.path.join(folder, "sheet_penjaga_basecamp.*")):
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        out_name = f"char_{poses[idx]}.png"
        remove_white_bg(img.crop(box)).save(os.path.join(folder, out_name), "PNG")
        print(f"OK Crop: {out_name}")

# --- B. Sinkronisasi 20 Scene & Subtitle dari vo_ep7.wav ---
SCENES = [
    ("ep7_01_sit_shock", "wide", "Kami masih terduduk lemas di tengah jalur yang gelap, napas memburu, memastikan tenda-tenda itu benar-benar sudah hilang."),
    ("ep7_02_empty_wrist", "close_up", "Saya meraba pergelangan tangan yang terasa ringan, jam tangan saya benar-benar sudah tidak ada di sana."),
    ("ep7_03_stand_descend", "pan", "Tanpa banyak bicara, saya mengajak Rina dan Bagas segera bangkit dan turun menyusuri jalur secepat mungkin."),
    ("ep7_04_bagas_stiff", "pan", "Sepanjang perjalanan turun menembus kabut dini hari, Bagas berjalan paling belakang dengan langkah kaku dan tatapan kosong."),
    ("ep7_05_rina_shadow", "dutch", "Rina sempat menoleh ke belakang, dan merasa seperti ada bayangan bungkuk yang ikut berjalan di kejauhan."),
    ("ep7_06_jasmine_smell", "push_in", "Anehnya, bau harum melati bercampur tanah basah itu tidak pernah benar-benar hilang dari sekitar kami."),
    ("ep7_07_basecamp_lights", "wide", "Menjelang subuh, lampu-lampu Basecamp akhirnya terlihat di bawah sana, membuat saya dan Rina menghela napas lega."),
    ("ep7_08_arrive_porch", "pan", "Kami tiba di teras Basecamp yang dingin, disambut seorang bapak penjaga pos yang sedang menyeduh kopi."),
    ("ep7_09_caretaker_asks", "close_up", "Melihat wajah kami yang pucat pasi, penjaga Basecamp langsung bertanya pelan, Kalian lewat jalur lama, ya?"),
    ("ep7_10_dito_explains", "pan", "Saya mengangguk lemas dan menceritakan semuanya, tentang pasar di tengah kabut, dan jam tangan yang saya lempar sebagai ganti."),
    ("ep7_11_caretaker_tense", "push_in", "Raut wajah penjaga Basecamp mendadak berubah tegang begitu mendengar cerita saya."),
    ("ep7_12_did_you_take", "close_up", "Bagus kamu sudah bayar, katanya pelan, tapi, nggak ada satu pun dari kalian yang sempat bawa barang dari sana, kan?"),
    ("ep7_13_look_at_bagas", "pan", "Saya dan Rina langsung menggeleng cepat, lalu menoleh bersamaan ke arah Bagas yang sejak tadi hanya diam."),
    ("ep7_14_bagas_pocket", "close_up", "Di bawah cahaya lampu teras, Bagas perlahan menunduk dan merogoh saku jaket oranyenya dengan tangan gemetar."),
    ("ep7_15_dirt_leaf", "push_in", "Ia mengeluarkan bungkusan yang sempat ia ambil di warung tadi, namun di pagi hari, isinya hanyalah segenggam tanah basah dan daun kering."),
    ("ep7_16_watch_drops", "shake", "Belum sempat kami bicara, sebuah benda berat jatuh dari dalam tas saya ke lantai kayu Basecamp."),
    ("ep7_17_cracked_watch", "push_in", "Itu adalah jam tangan saya, penuh lumpur, kacanya retak, dan jarumnya berhenti tepat di angka 18:30."),
    ("ep7_18_rejected", "dutch", "Penjaga Basecamp terdiam ngeri, lalu berbisik, Kalau barang penggantinya dikembalikan, berarti transaksi kalian ditolak."),
    ("ep7_19_market_returns", "wide", "Tepat saat itu, dari arah jalur hutan yang masih berkabut di belakang Basecamp, suara keramaian pasar kembali terdengar samar."),
    ("ep7_20_eyes_trees", "push_in", "Dan di balik pepohonan, sepasang mata hitam pekat menatap lurus ke arah kami, menunggu kami kembali melunasi utang malam itu."),
]

res = subprocess.run(
    ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", wav_full],
    capture_output=True, text=True, check=True
)
total_dur = round(float(res.stdout.strip()), 2)

cmd = [
    "ffmpeg", "-nostdin", "-threads", "0", "-i", wav_full,
    "-f", "s16le", "-ac", "1", "-acodec", "pcm_s16le", "-ar", "16000", "-"
]
raw = subprocess.run(cmd, capture_output=True, check=True).stdout
audio = np.frombuffer(raw, np.int16).flatten().astype(np.float32) / 32768.0

print(f"Memproses {wav_rel} ({total_dur}s) dengan Faster-Whisper...")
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

ts_lines = [
    "export interface SceneItemEp7 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP7_AUDIO_FILE = '{wav_rel}';",
    f"export const EP7_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp7: SceneItemEp7[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp7.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp7: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp7.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

print(f"OK: sceneDataEp7.ts & subtitlesEp7.ts ({len(chunks)} potongan) siap!")
