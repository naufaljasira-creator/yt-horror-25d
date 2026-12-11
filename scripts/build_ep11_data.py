import os, sys, glob, subprocess
from collections import deque
import numpy as np
from PIL import Image
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]
folder = r"D:\YT-Horror-25D\public\ep11_puppets"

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

poses = ["penjaga_basecamp_idle", "penjaga_basecamp_shock", "umang_kneel_kresek", "ambon_exhausted"]
print("\n=== Auto-crop Character Sheet Ep 11 ===")
for fp in glob.glob(os.path.join(folder, "sheet_ep11_basecamp.*")):
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        out_name = f"char_{poses[idx]}.png"
        remove_white_bg(img.crop(box)).save(os.path.join(folder, out_name), "PNG")
        print(f"OK Crop: {out_name}")

SCENES = [
    ("ep11_01_shaken", "wide", "Setelah kejadian mengerikan di bibir jurang Pasar Watu itu, nyali kami benar-benar runtuh."),
    ("ep11_02_descend_dawn", "pan", "Begitu langit mulai terang oleh cahaya fajar pucat, kami memutuskan tidak berlama-lama di atas dan langsung bergegas turun kembali ke Pos 3 Pestan."),
    ("ep11_03_pos3_cold", "wide", "Sesampainya di tenda, suasana pagi yang seharusnya hangat justru terasa dingin dan mencekam."),
    ("ep11_04_pack_fast", "push_in", "Tanpa banyak bicara, kami langsung membongkar tenda dan merapikan semua barang secepat mungkin untuk segera turun ke Basecamp."),
    ("ep11_05_see_stick", "close_up", "Namun saat saya hendak mengangkat ransel, mata saya tertuju pada sebuah tongkat kayu tua yang tergeletak persis di samping pintu tenda."),
    ("ep11_06_star_carving", "dutch", "Tongkat itu jelas bukan milik kami berempat, di bagian pegangannya terdapat ukiran simbol bintang yang tampak sangat rapi sekaligus janggal."),
    ("ep11_07_leave_stick", "pull_out", "Bulu kuduk saya kembali meremang; saya memilih membiarkan tongkat itu di sana dan menyuruh teman-teman segera berjalan turun."),
    ("ep11_08_walk_down", "pan", "Sepanjang perjalanan turun melewati Pos 2 hingga batas hutan, tidak ada satu pun dari kami yang berani menoleh ke belakang."),
    ("ep11_09_empty_mountain", "wide", "Anehnya, selama hampir dua hari di gunung ini, kami sama sekali tidak berpapasan dengan satu pun pendaki lain, seolah Gunung Sumbing benar-benar kosong."),
    ("ep11_10_arrive_basecamp", "wide", "Menjelang sore, kami akhirnya tiba kembali di Basecamp Garung dengan tubuh lemas dan napas tersengal."),
    ("ep11_11_caretaker_greet", "pan", "Bapak penjaga Basecamp yang melihat kami datang langsung menyambut dengan tatapan heran dan sedikit lega."),
    ("ep11_12_tell_story", "close_up", "Sambil duduk meluruskan kaki dan menyeruput teh hangat, saya mulai menceritakan seluruh kejadian aneh yang kami alami sejak semalam."),
    ("ep11_13_caretaker_grave", "push_in", "Wajah Bapak penjaga Basecamp seketika berubah serius begitu saya menyebut jalur kiri selepas Pos 2 dan pertemuan dengan kakek berusia 121 tahun."),
    ("ep11_14_ask_gift", "close_up", "Ia terdiam sejenak, lalu bertanya dengan suara pelan, Mas, kakek itu tadi sempat menitipkan sesuatu?"),
    ("ep11_15_pull_kresek", "push_in", "Dengan tangan sedikit gemetar, saya langsung merogoh ransel dan mengeluarkan kresek hitam pemberian sang kakek ke atas tikar."),
    ("ep11_16_remember_food", "pan", "Padahal semalam, di dalam kresek itu jelas-jelas berisi ubi dan singkong bakar yang masih hangat dan mengepul asap."),
    ("ep11_17_open_shock", "shake", "Namun begitu ikatan kresek hitam itu saya buka di hadapan mereka semua, kami berempat langsung terlonjak kaget hingga mundur menjauh."),
    ("ep11_18_leaves_soil", "dutch", "Di dalam kresek itu sama sekali tidak ada ubi atau singkong, melainkan hanya tumpukan daun kering, ranting lapuk, dan gumpalan tanah hitam yang berbau lembap."),
    ("ep11_19_istighfar", "close_up", "Bapak penjaga Basecamp langsung beristighfar pelan, menatap saya dan Ambon bergantian dengan raut wajah penuh kekhawatiran."),
    ("ep11_20_cliffhanger", "pull_out", "Kalian beruntung bisa turun dengan selamat, ucapnya lirih, tapi ada satu hal lagi tentang pendaki wanita bertopi rimba itu yang harus kalian tahu."),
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
    "export interface SceneItemEp11 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP11_AUDIO_FILE = '{wav_rel}';",
    f"export const EP11_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp11: SceneItemEp11[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp11.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp11: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp11.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

# --- GENERATE MASTER SFX EPISODE 11 ---
sr = 24000
t_full = np.linspace(0, total_dur, int(sr * total_dur), endpoint=False)
rng = np.random.default_rng(303)

s5_start = scene_timings[4][1]
s10_start = scene_timings[9][1]
s17_start = scene_timings[16][1]
s19_start = scene_timings[18][1]

# 1. Angin gunung dingin (Scene 1-9), mereda jadi hening ruangan di Basecamp (Scene 10-20)
wind_base = rng.normal(0, 1, len(t_full))
wind = np.convolve(wind_base, np.ones(48) / 48.0, mode="same")
idx_s10 = int(s10_start * sr)
wind_gain = np.full_like(t_full, 0.34)
wind_gain[idx_s10:] = 0.08
fade_len = min(int(2.0 * sr), len(t_full) - idx_s10)
if fade_len > 0:
    wind_gain[idx_s10:idx_s10 + fade_len] = np.linspace(0.34, 0.08, fade_len)
wind_env = (0.55 + 0.3 * np.sin(2 * np.pi * 0.09 * t_full) + 0.15 * np.sin(2 * np.pi * 0.21 * t_full)) * wind_gain
wind *= wind_env

# 2. Denting mistis tipis saat melihat tongkat berukir bintang (Scene 5)
stick_track = np.zeros_like(t_full)
idx_s5 = int((s5_start + 0.4) * sr)
n_st = min(int(3.2 * sr), len(t_full) - idx_s5)
if n_st > 0:
    ts = np.linspace(0, n_st / sr, n_st, endpoint=False)
    eerie = (np.sin(2 * np.pi * 311.1 * ts) + 0.4 * np.sin(2 * np.pi * 466.2 * ts)) * np.exp(-1.1 * ts) * 0.14
    stick_track[idx_s5:idx_s5 + n_st] += eerie

# 3. Suara kresek dibuka + Stinger Horor mendadak saat daun kering & tanah terungkap (Scene 17-18)
reveal_track = np.zeros_like(t_full)
idx_s17 = int((s17_start + 0.2) * sr)
n_rev = min(int(3.8 * sr), len(t_full) - idx_s17)
if n_rev > 0:
    tr = np.linspace(0, n_rev / sr, n_rev, endpoint=False)
    rustle = rng.normal(0, 1, n_rev) * np.exp(-4.5 * tr) * 0.28
    boom = np.sin(2 * np.pi * 44.0 * tr) * np.exp(-2.2 * tr) * 0.65
    dissonance = (np.sin(2 * np.pi * 110.0 * tr) + np.sin(2 * np.pi * 116.5 * tr)) * np.exp(-1.2 * tr) * 0.22
    reveal_track[idx_s17:idx_s17 + n_rev] += rustle + boom + dissonance

# 4. Drone rendah tegang di Scene 19-20 (menuju Part 5)
drone_track = np.zeros_like(t_full)
idx_s19 = int(s19_start * sr)
n_dr = len(t_full) - idx_s19
if n_dr > 0:
    td = np.linspace(0, n_dr / sr, n_dr, endpoint=False)
    drone = (np.sin(2 * np.pi * 52.0 * td) + 0.45 * np.sin(2 * np.pi * 78.0 * td)) * 0.18
    drone *= np.minimum(1.0, td / 1.5)
    drone_track[idx_s19:] += drone

master_sfx = np.clip(wind + stick_track + reveal_track + drone_track, -0.95, 0.95)
pcm_out = (master_sfx * 32767).astype(np.int16).tobytes()

out_sfx_path = r"D:\YT-Horror-25D\public\sfx\ep11_master_sfx.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_sfx_path, "-loglevel", "error"],
    input=pcm_out, check=True
)
print("OK: sceneDataEp11.ts, subtitlesEp11.ts & ep11_master_sfx.mp3 siap!")
