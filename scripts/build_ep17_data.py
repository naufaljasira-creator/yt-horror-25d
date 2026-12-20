import os, sys, glob, subprocess
from collections import deque
import numpy as np
from PIL import Image
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]
folder = r"D:\YT-Horror-25D\public\ep17_puppets"

def remove_white_bg(img, threshold=236):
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
            if a > 0 and r >= 205 and g >= 205 and b >= 205:
                if (px[x - 1, y][3] == 0 or px[x + 1, y][3] == 0 or
                    px[x, y - 1][3] == 0 or px[x, y + 1][3] == 0):
                    fringe.append((x, y))
    for x, y in fringe:
        px[x, y] = (0, 0, 0, 0)

    bbox = img.getbbox()
    return img.crop(bbox) if bbox else img

print("\n=== Auto-crop Character Sheet Ep 17 ===")
ep17_names = ["char_kiai_idle.png", "char_kiai_pray.png", "char_dozer_weak.png", "ent_pocong_banished.png"]
for fp in glob.glob(os.path.join(folder, "sheet_ep17_kiai.*")):
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        remove_white_bg(img.crop(box), threshold=236).save(os.path.join(folder, ep17_names[idx]), "PNG")
        print(f"OK Crop: {ep17_names[idx]}")

SCENES = [
    ("ep17_01_kiai_arrives", "wide", "Jam dua pagi, Kiai sepuh kenalan keluarga Dozer akhirnya tiba di rumah."),
    ("ep17_02_heavy_aura", "push_in", "Baru masuk pintu, Pak Kiai langsung berhenti—katanya hawa rumah ini terlalu berat."),
    ("ep17_03_enter_room", "pan", "Beliau langsung masuk ke kamar Dozer, sementara kami diminta menunggu sambil berzikir."),
    ("ep17_04_dozer_hiss", "dutch", "Begitu pintu dibuka, Dozer yang kerasukan langsung mendesis tajam dan melotot marah."),
    ("ep17_05_kiai_recites", "push_in", "Dengan tenang, Pak Kiai memegang tasbih lalu membacakan ayat suci dengan berwibawa."),
    ("ep17_06_wind_window", "shake", "Seketika suhu kamar berubah panas pengap, disusul angin kencang menabrak kaca jendela."),
    ("ep17_07_dialog_entity", "close_up", "Sosok di tubuh Dozer berteriak kesakitan saat Pak Kiai menanyakan alasannya mengikuti kami."),
    ("ep17_08_flashback_deer", "wide", "Ternyata semua berawal dari sore pertama di Ranca Upas—saat teman melempar batu ke rusa dan kami bersikap sompral."),
    ("ep17_09_target_dozer", "push_in", "Penunggu di sana sengaja mengincar Dozer karena batinnya yang paling kosong dan kelelahan."),
    ("ep17_10_apology_calm", "wide", "Setelah Pak Kiai memohonkan maaf atas kelalaian kami, suasana kamar perlahan mulai mereda."),
    ("ep17_11_takbir_collapse", "shake", "Di puncak doa, Pak Kiai menepuk bahu Dozer sambil bertakbir—seketika Dozer roboh lemas ke kasur."),
    ("ep17_12_smell_gone", "push_in", "Bau tanah basah mendadak hilang, digantikan hembusan angin dingin keluar lewat jendela."),
    ("ep17_13_pocong_fades", "dutch", "Di balik gorden berkibar, sekelebat siluet kain putih kusam memudar lalu lenyap ditelan malam."),
    ("ep17_14_dozer_wakes", "wide", "Tak lama kemudian Dozer siuman bermandi keringat dingin, sama sekali lupa kejadian barusan."),
    ("ep17_15_mother_relief", "pan", "Ibu Dozer memeluk anaknya menangis lega, sementara gue dan Hendra terduduk lemas."),
    ("ep17_16_kiai_advice", "push_in", "Menjelang subuh, Pak Kiai berpesan: di mana pun berada, terutama di gunung, jaga lisan dan adab."),
    ("ep17_17_unseen_hosts", "close_up", "Karena tempat sunyi seperti Ranca Upas punya 'penghuni' lain yang tak suka diganggu."),
    ("ep17_18_morning_leave", "wide", "Pagi harinya kami pamit pulang, serasa baru keluar dari mimpi buruk paling panjang."),
    ("ep17_19_lesson_1998", "pan", "Sejak tahun 1998 itu, tak ada lagi dari kami yang berani sompral saat naik gunung."),
    ("ep17_20_ending_tamat", "pull_out", "Kisah Ranca Upas ini jadi pengingat: tak semua yang kau ganggu di hutan akan diam saat kau pulang."),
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

print(f"\nMenyelaraskan teks naskah asli dengan {wav_rel} ({total_dur}s)...")
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, _ = model.transcribe(audio, language="id", word_timestamps=True)

all_words = []
for seg in segments:
    all_words.extend(seg.words or [])

script_words = []
for _, _, txt in SCENES:
    script_words.extend(txt.split())

total_script = len(script_words)
total_detected = len(all_words)

def get_word_time(script_idx, is_end=False):
    if total_detected == 0:
        pos = (script_idx + (1 if is_end else 0)) / max(1, total_script)
        return round(pos * total_dur, 2)
    w_idx = min(total_detected - 1, max(0, round((script_idx / max(1, total_script)) * total_detected)))
    return round(float(all_words[w_idx].end if is_end else all_words[w_idx].start), 2)

chunks = []
MAX_WORDS = 5
buf_idx = []
for i, w in enumerate(script_words):
    buf_idx.append(i)
    if len(buf_idx) >= MAX_WORDS or w.endswith((",", ".", "?", "!", "—", ":")):
        st = get_word_time(buf_idx[0], is_end=False)
        en = max(st + 0.35, get_word_time(buf_idx[-1], is_end=True))
        txt = " ".join(script_words[j] for j in buf_idx)
        chunks.append((st, round(min(total_dur, en), 2), txt))
        buf_idx = []
if buf_idx:
    st = get_word_time(buf_idx[0], is_end=False)
    txt = " ".join(script_words[j] for j in buf_idx)
    chunks.append((st, total_dur, txt))

for k in range(len(chunks) - 1):
    if chunks[k][1] > chunks[k + 1][0]:
        chunks[k] = (chunks[k][0], chunks[k + 1][0], chunks[k][2])

scene_timings = []
cum = 0
prev_end = 0.0
for idx, (vis, cam, text) in enumerate(SCENES, start=1):
    wc = len(text.split())
    cum += wc
    if idx == len(SCENES):
        end_s = total_dur
    else:
        end_s = round(max(prev_end + 0.5, get_word_time(cum - 1, is_end=True)), 2)
    scene_timings.append((idx, prev_end, end_s, text, vis, cam))
    prev_end = end_s

ts_lines = [
    "export interface SceneItemEp17 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP17_AUDIO_FILE = '{wav_rel}';",
    f"export const EP17_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp17: SceneItemEp17[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp17.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp17: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp17.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

# --- GENERATE MASTER SFX EPISODE 17 (PENGUSIRAN -> PAGI TENANG) ---
sr = 24000
t_full = np.linspace(0, total_dur, int(sr * total_dur), endpoint=False)
rng = np.random.default_rng(909)

s4_start = scene_timings[3][1]
s6_start, s6_end = scene_timings[5][1], scene_timings[5][2]
s11_start = scene_timings[10][1]
s12_start, s13_end = scene_timings[11][1], scene_timings[12][2]
s14_start = scene_timings[13][1]
s18_start = scene_timings[17][1]

# 1. Ambience malam tegang (Scene 1-13) -> mereda (Scene 14-20)
room_noise = rng.normal(0, 1, len(t_full))
room_air = np.convolve(room_noise, np.ones(64) / 64.0, mode="same") * 0.14

# 2. Drone tegang selama ruqyah (Scene 4 - Scene 13)
drone_track = np.zeros_like(t_full)
ia4, ib13 = int(s4_start * sr), int(s13_end * sr)
if ib13 > ia4:
    td = np.linspace(0, (ib13 - ia4) / sr, ib13 - ia4, endpoint=False)
    env_d = np.minimum(1.0, td / 1.5) * np.minimum(1.0, (td[-1] - td) / 2.0)
    drone_track[ia4:ib13] += (np.sin(2 * np.pi * 48.0 * td) + 0.45 * np.sin(2 * np.pi * 72.0 * td)) * 0.15 * env_d

# 3. Embusan angin kencang menabrak jendela (Scene 6) & keluar jendela (Scene 12-13)
wind_burst = np.zeros_like(t_full)
for wb_a, wb_b, amp_w in [(s6_start, s6_end, 0.36), (s12_start, s13_end, 0.32)]:
    ia, ib = int(wb_a * sr), int(wb_b * sr)
    if ib > ia:
        nw = ib - ia
        tw = np.linspace(0, nw / sr, nw, endpoint=False)
        wn = np.convolve(rng.normal(0, 1, nw), np.ones(32) / 32.0, mode="same")
        wind_burst[ia:ib] += wn * np.sin(np.pi * tw / (nw / sr)) * amp_w

# 4. Stinger Puncak Doa & Takbir (Scene 11)
stinger_track = np.zeros_like(t_full)
idx_s11 = int((s11_start + 0.3) * sr)
n_st = min(int(3.6 * sr), len(t_full) - idx_s11)
if n_st > 0:
    ts = np.linspace(0, n_st / sr, n_st, endpoint=False)
    boom = np.sin(2 * np.pi * 42.0 * ts) * np.exp(-1.5 * ts) * 0.62
    shimmer = np.sin(2 * np.pi * 220.0 * ts) * np.exp(-1.2 * ts) * 0.12
    stinger_track[idx_s11:idx_s11 + n_st] += boom + shimmer

# 5. Pad hangat & tenang menjelang pagi (Scene 14 sampai TAMAT)
calm_pad = np.zeros_like(t_full)
idx_s14 = int(s14_start * sr)
n_cp = len(t_full) - idx_s14
if n_cp > 0:
    tc = np.linspace(0, n_cp / sr, n_cp, endpoint=False)
    env_c = np.minimum(1.0, tc / 2.5) * np.minimum(1.0, (tc[-1] - tc) / 2.0)
    pad = (np.sin(2 * np.pi * 130.81 * tc) + 0.5 * np.sin(2 * np.pi * 196.0 * tc) + 0.35 * np.sin(2 * np.pi * 261.63 * tc)) * 0.055
    calm_pad[idx_s14:] += pad * env_c

master_sfx = np.clip(room_air + drone_track + wind_burst + stinger_track + calm_pad, -0.95, 0.95)
pcm_out = (master_sfx * 32767).astype(np.int16).tobytes()

out_sfx_path = r"D:\YT-Horror-25D\public\sfx\ep17_master_sfx.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_sfx_path, "-loglevel", "error"],
    input=pcm_out, check=True
)
print("OK: sceneDataEp17.ts, subtitlesEp17.ts (100% bersih) & ep17_master_sfx.mp3 siap!")
