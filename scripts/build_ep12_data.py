import os, sys, glob, subprocess
from collections import deque
import numpy as np
from PIL import Image
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]
folder = r"D:\YT-Horror-25D\public\ep12_puppets"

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
            if a > 0 and r >= 195 and g >= 195 and b >= 195:
                if (px[x - 1, y][3] == 0 or px[x + 1, y][3] == 0 or
                    px[x, y - 1][3] == 0 or px[x, y + 1][3] == 0):
                    fringe.append((x, y))
    for x, y in fringe:
        px[x, y] = (0, 0, 0, 0)

    bbox = img.getbbox()
    return img.crop(bbox) if bbox else img

poses = ["penjaga_stand_file", "ambon_pale_shock", "umang_solemn_pack", "ambon_solemn_pack"]
print("\n=== Auto-crop Character Sheet Ep 12 ===")
for fp in glob.glob(os.path.join(folder, "sheet_ep12_finale.*")):
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        out_name = f"char_{poses[idx]}.png"
        remove_white_bg(img.crop(box)).save(os.path.join(folder, out_name), "PNG")
        print(f"OK Crop: {out_name}")

SCENES = [
    ("ep12_01_ask_desc", "wide", "Bapak penjaga Basecamp terdiam sejenak, lalu meminta Ambon mengulang kembali ciri-ciri pendaki wanita bertopi rimba yang ia temui semalam."),
    ("ep12_02_ambon_details", "close_up", "Dengan suara bergetar, Ambon menyebutkan detail topi rimba, rambut panjang terurai, jaket marun pudar, hingga jam tangan di pergelangannya."),
    ("ep12_03_walk_cabinet", "pan", "Mendengar penjelasan itu, raut wajah Bapak penjaga Basecamp langsung menegang, ia beranjak menuju lemari kayu tua di sudut ruangan."),
    ("ep12_04_open_drawer", "push_in", "Ia membuka laci arsip yang berdebu dan mengeluarkan sebuah map plastik berisi selebaran lama yang kertasnya sudah menguning."),
    ("ep12_05_old_flyer", "close_up", "Selebaran itu ternyata catatan kejadian bertahun-tahun lalu, tentang seorang pendaki wanita yang dilaporkan hilang di sekitar jurang Pasar Watu."),
    ("ep12_06_photo_mat", "dutch", "Begitu foto di selebaran lama itu diletakkan di atas tikar, darah Ambon seketika terasa berhenti mengalir."),
    ("ep12_07_exact_match", "shake", "Wajah, topi rimba, hingga jaket di foto lama itu persis sama dengan wanita yang mengobrol dengannya pukul setengah dua dini hari tadi."),
    ("ep12_08_flashback_cliff", "push_in", "Saya pun ikut terpaku dingin, sosok yang hampir membuat saya melangkah ke jurang Pasar Watu ternyata sudah bertahun-tahun hilang di gunung ini."),
    ("ep12_09_explain_kakek", "pan", "Bapak penjaga Basecamp lalu menjelaskan tentang kakek berusia 121 tahun yang saya temui di jalur kiri selepas Pos 2."),
    ("ep12_10_guardian_spirit", "push_in", "Menurutnya, kakek itu adalah sosok penjaga jalur lama yang kerap menampakkan diri saat pendaki tersesat di malam Jumat Kliwon."),
    ("ep12_11_other_realm", "dutch", "Ubi dan singkong hangat yang berubah menjadi daun kering dan tanah hitam adalah bukti nyata bahwa makanan itu berasal dari alam sebelah."),
    ("ep12_12_empty_trail", "wide", "Itulah sebabnya selama dua hari penuh, jalur Garung terasa sunyi senyap tanpa satu pun pendaki lain yang berpapasan dengan kami."),
    ("ep12_13_one_step_away", "close_up", "Kalau saja temanmu telat menarikmu satu langkah lagi di Pasar Watu, ceritanya pasti sudah berbeda, ujar Bapak Basecamp lirih."),
    ("ep12_14_silent_realize", "wide", "Kami berempat saling berpandangan dalam diam, menyadari betapa tipisnya batas antara selamat dan hilang selamanya di gunung."),
    ("ep12_15_leave_basecamp", "pan", "Malam semakin larut di kaki Gunung Sumbing; setelah berpamitan dan mengucapkan terima kasih, kami bergegas meninggalkan Basecamp Garung."),
    ("ep12_16_ride_down", "pull_out", "Sepanjang perjalanan pulang menuruni lereng Wonosobo, tidak ada satu pun dari kami yang sanggup bercanda seperti saat berangkat."),
    ("ep12_17_lesson_learned", "wide", "Pengalaman pendakian jalur lama via Garung tahun 2014 itu menjadi pelajaran paling membekas dalam hidup kami."),
    ("ep12_18_unseen_border", "push_in", "Bahwa gunung bukan sekadar tempat menaklukkan ketinggian, melainkan ruang sunyi yang menyimpan batas-batas tak kasat mata."),
    ("ep12_19_lingering_chill", "pan", "Sampai hari ini, setiap kali teringat aroma singkong bakar dan dentuman gong di Pos 3 Pestan, bulu kuduk saya masih meremang."),
    ("ep12_20_outro_finale", "pull_out", "Terima kasih sudah mengikuti kisah nyata pendakian Gunung Sumbing dari awal hingga akhir, sampai jumpa di cerita horor berikutnya."),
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

print(f"\nMemproses {wav_rel} ({total_dur}s) dengan Faster-Whisper...")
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
    "export interface SceneItemEp12 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP12_AUDIO_FILE = '{wav_rel}';",
    f"export const EP12_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp12: SceneItemEp12[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp12.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp12: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp12.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

# --- GENERATE MASTER SFX EPISODE 12 (FINALE) ---
sr = 24000
t_full = np.linspace(0, total_dur, int(sr * total_dur), endpoint=False)
rng = np.random.default_rng(404)

s4_start = scene_timings[3][1]
s6_start = scene_timings[5][1]
s8_start, s12_end = scene_timings[7][1], scene_timings[11][2]
s15_start = scene_timings[14][1]
s17_start = scene_timings[16][1]

# 1. Angin malam kaki Gunung Sumbing (pelan di dalam Basecamp, menguat saat di luar & refleksi gunung)
wind_base = rng.normal(0, 1, len(t_full))
wind = np.convolve(wind_base, np.ones(52) / 52.0, mode="same")
wind_gain = np.full_like(t_full, 0.10)
idx_s8, idx_s12 = int(s8_start * sr), int(s12_end * sr)
idx_s15 = int(s15_start * sr)
wind_gain[idx_s8:idx_s12] = 0.28
wind_gain[idx_s15:] = np.linspace(0.24, 0.42, len(t_full) - idx_s15)
wind_env = (0.55 + 0.3 * np.sin(2 * np.pi * 0.08 * t_full) + 0.15 * np.sin(2 * np.pi * 0.2 * t_full)) * wind_gain
wind *= wind_env

# 2. Suara kertas arsip dibuka (Scene 4) + Stinger Horor saat foto lama identik terungkap (Scene 6-7)
paper_track = np.zeros_like(t_full)
idx_s4 = int((s4_start + 0.3) * sr)
n_p4 = min(int(1.6 * sr), len(t_full) - idx_s4)
if n_p4 > 0:
    tp = np.linspace(0, n_p4 / sr, n_p4, endpoint=False)
    paper_track[idx_s4:idx_s4 + n_p4] += rng.normal(0, 1, n_p4) * np.exp(-3.2 * tp) * 0.18

idx_s6 = int((s6_start + 0.2) * sr)
n_p6 = min(int(4.2 * sr), len(t_full) - idx_s6)
if n_p6 > 0:
    tr = np.linspace(0, n_p6 / sr, n_p6, endpoint=False)
    boom = np.sin(2 * np.pi * 42.0 * tr) * np.exp(-1.8 * tr) * 0.65
    dissonance = (np.sin(2 * np.pi * 116.5 * tr) + np.sin(2 * np.pi * 123.5 * tr)) * np.exp(-1.1 * tr) * 0.22
    paper_track[idx_s6:idx_s6 + n_p6] += boom + dissonance

# 3. Gema gong jauh tipis saat kilas balik kakek & Pos 3 (Scene 10 & Scene 19)
gong_echo = np.zeros_like(t_full)
for g_time in [scene_timings[9][1] + 0.5, scene_timings[18][1] + 0.4]:
    idx_g = int(g_time * sr)
    n_g = min(int(3.8 * sr), len(t_full) - idx_g)
    if n_g > 0:
        tg = np.linspace(0, n_g / sr, n_g, endpoint=False)
        gw = np.sin(2 * np.pi * 50.0 * tg) + 0.45 * np.sin(2 * np.pi * 76.0 * tg)
        gong_echo[idx_g:idx_g + n_g] += gw * np.exp(-1.4 * tg) * 0.26

# 4. Drone reflektif mendalam di penghujung cerita (Scene 17-20)
finale_drone = np.zeros_like(t_full)
idx_s17 = int(s17_start * sr)
n_fd = len(t_full) - idx_s17
if n_fd > 0:
    tf = np.linspace(0, n_fd / sr, n_fd, endpoint=False)
    chord = (
        np.sin(2 * np.pi * 55.0 * tf) +
        0.5 * np.sin(2 * np.pi * 82.4 * tf) +
        0.35 * np.sin(2 * np.pi * 110.0 * tf) +
        0.22 * np.sin(2 * np.pi * 164.8 * tf)
    ) * 0.16
    env_fd = np.minimum(1.0, tf / 2.2) * np.minimum(1.0, (n_fd / sr - tf) / 2.0)
    finale_drone[idx_s17:] += chord * np.maximum(0.0, env_fd)

master_sfx = np.clip(wind + paper_track + gong_echo + finale_drone, -0.95, 0.95)
pcm_out = (master_sfx * 32767).astype(np.int16).tobytes()

out_sfx_path = r"D:\YT-Horror-25D\public\sfx\ep12_master_sfx.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_sfx_path, "-loglevel", "error"],
    input=pcm_out, check=True
)
print("OK: sceneDataEp12.ts, subtitlesEp12.ts & ep12_master_sfx.mp3 siap!")
