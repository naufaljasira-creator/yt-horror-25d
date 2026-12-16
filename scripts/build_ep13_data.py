import os, sys, glob, subprocess
from collections import deque
import numpy as np
from PIL import Image
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]
folder = r"D:\YT-Horror-25D\public\ep13_puppets"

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

print("\n=== Auto-crop Character Sheets Ep 13 ===")
boys_names = ["char_des_idle.png", "char_hendra_brave.png", "char_doni_scared.png", "char_sunanto_idle.png"]
for fp in glob.glob(os.path.join(folder, "sheet_ep13_boys.*")):
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        remove_white_bg(img.crop(box)).save(os.path.join(folder, boys_names[idx]), "PNG")
        print(f"OK Crop: {boys_names[idx]}")

horror_names = ["char_doni_possessed.png", "char_hendra_doa.png", "ent_pocong_burnt.png", "ent_rusa_redeye.png"]
for fp in glob.glob(os.path.join(folder, "sheet_ep13_horror.*")):
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        remove_white_bg(img.crop(box)).save(os.path.join(folder, horror_names[idx]), "PNG")
        print(f"OK Crop: {horror_names[idx]}")

SCENES = [
    ("ep13_01_camp_1998", "wide", "Tahun 1998, gue bareng 18 teman sekelas SMP berangkat ke Ranca Upas buat camping perpisahan selama tiga hari dua malam."),
    ("ep13_02_no_phones", "push_in", "Waktu itu belum ada HP kayak sekarang, jadi kami beneran cuma modal tenda pinjaman sekolah, kopi, sama radio kecil buat hiburan."),
    ("ep13_03_secluded_spot", "pan", "Bareng sobat gue, Hendra, Doni, Sunanto, Jejen, sama Dozer, kami milih spot paling ujung yang sepi banget, sekitar dua puluh menit dari area camp utama."),
    ("ep13_04_stream_trees", "wide", "Tempatnya emang asyik parah: di sampingnya ada sungai kecil berair bening, dua pohon besar berhadapan, dan langsung mepet pagar penangkaran rusa."),
    ("ep13_05_tease_deer", "pan", "Sorenya, pas lagi santai ngopi, si Sunanto iseng bercanda niru-niru suara rusa sampai rusanya berdiri melongok dari balik rumput."),
    ("ep13_06_throw_stone", "shake", "Eh, si Doni malah ikut-ikutan iseng, dia ngelempar batu persis kena kepala rusa itu, dan waktu itu kami cuma ketawa-ketawa aja tanpa mikir panjang."),
    ("ep13_07_nightmare_side", "wide", "Masuk malam Jumat sekitar jam delapan, kami semua duduk melingkari api unggun sambil dengerin acara horor legendaris di radio, Nightmare Side."),
    ("ep13_08_radio_match", "close_up", "Nah, di sini mulai aneh, cerita di radio malam itu kebetulan banget ngambil lokasi di Ranca Upas, persis di spot sungai kecil dengan dua pohon besar."),
    ("ep13_09_radio_thrown", "shake", "Pas penyiarnya bilang si pocong turun dari atas pohon ke belakang tenda, tiba-tiba radio di depan kami kelempar sendiri mengarah ke belakang tenda!"),
    ("ep13_10_hendra_spots", "push_in", "Hendra yang emang indigo sejak lahir langsung nyeletuk, Pocong! dan waktu Doni disuruh ngecek keliling tenda, bulu kuduk gue langsung merinding parah."),
    ("ep13_11_burnt_pocong", "dutch", "Di belakang punggung Doni, gue lihat jelas ada sosok pocong bermuka hitam gosong kayak kebakar ikut ngikutin persis setiap dia muter badan."),
    ("ep13_12_bonfire_again", "wide", "Kami semua langsung panik masuk tenda, tapi karena masih nekat pengen nongkrong, sebagian dari kami keluar lagi ke api unggun."),
    ("ep13_13_giant_pocong", "push_in", "Nggak lama, terdengar suara rusa ribut dari arah penangkaran, pas kami nengok, di sana berdiri sosok pocong raksasa setinggi truk yang diberdirikan!"),
    ("ep13_14_red_eye_deer", "dutch", "Lebih gila lagi, persis di sebelah pocong raksasa itu berdiri seekor rusa yang diam mematung sambil natap kami dengan kedua mata menyala merah."),
    ("ep13_15_jump_to_tree", "pan", "Dalam sekejap, pocong raksasa itu melompat ke atas pohon besar dan ukurannya langsung menyusut normal, sementara rusanya ikut naik ngegantiin posisinya."),
    ("ep13_16_hendra_dares", "push_in", "Hendra yang emang nyalinya gede malah nantangin pakai bahasa Sunda, Kalau berani turun sini! dan beneran aja, sosok itu langsung melayang turun berasap."),
    ("ep13_17_enter_doni", "shake", "Bukannya nyerang Hendra, asap sosok itu malah langsung masuk ke tubuh Doni yang berdiri tepat di sebelahnya."),
    ("ep13_18_doni_confronts", "dutch", "Doni mendadak mematung, lalu melabrak Hendra dengan suara sesak parau, Mau ngapain kamu?! Binatang saya digimanain sama kamu?!"),
    ("ep13_19_hendra_prays", "close_up", "Hendra buru-buru baca doa sebisanya sampai sosok itu keluar dan Doni langsung jatuh kepentok tanah."),
    ("ep13_20_cliffhanger", "pull_out", "Kami kira teror malam Jumat di Ranca Upas itu bakal berhenti di situ, padahal baru beberapa jam, tamu tengah malam yang jauh lebih gila udah nunggu di api unggun."),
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
    "export interface SceneItemEp13 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP13_AUDIO_FILE = '{wav_rel}';",
    f"export const EP13_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp13: SceneItemEp13[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp13.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp13: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp13.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

# --- GENERATE MASTER SFX EPISODE 13 ---
sr = 24000
t_full = np.linspace(0, total_dur, int(sr * total_dur), endpoint=False)
rng = np.random.default_rng(505)

s7_start = scene_timings[6][1]
s8_start, s9_end = scene_timings[7][1], scene_timings[8][2]
s9_start = scene_timings[8][1]
s11_start, s11_end = scene_timings[10][1], scene_timings[10][2]
s13_start, s14_end = scene_timings[12][1], scene_timings[13][2]
s17_start, s18_end = scene_timings[16][1], scene_timings[17][2]

# 1. Angin dataran tinggi Ranca Upas
wind_base = rng.normal(0, 1, len(t_full))
wind = np.convolve(wind_base, np.ones(48) / 48.0, mode="same")
wind_gain = np.full_like(t_full, 0.16)
idx_s7 = int(s7_start * sr)
wind_gain[idx_s7:] = 0.26
wind *= (0.55 + 0.3 * np.sin(2 * np.pi * 0.09 * t_full) + 0.15 * np.sin(2 * np.pi * 0.22 * t_full)) * wind_gain

# 2. Suara Tonggeret (Cicada) malam hari (redup sesaat di puncak teror pocong & kesurupan)
cicada_carrier = 0.55 * np.sin(2 * np.pi * 4250 * t_full) + 0.35 * np.sin(2 * np.pi * 4600 * t_full)
cicada_mod = (0.5 + 0.5 * np.sin(2 * np.pi * 14.5 * t_full)) * (0.45 + 0.55 * (np.sin(2 * np.pi * 0.15 * t_full) ** 2))
cicada_env = np.full_like(t_full, 0.015)
cicada_env[idx_s7:] = 0.048
for mute_a, mute_b in [(s11_start, s11_end), (s13_start, s14_end), (s17_start, s18_end)]:
    ia = int(max(0.0, mute_a) * sr)
    ib = int(min(total_dur, mute_b) * sr)
    if ib > ia:
        cicada_env[ia:ib] = 0.006
tonggeret_track = cicada_carrier * cicada_mod * cicada_env

# 3. Suara Burung Hantu (Owl Hooting) malam hari
owl_track = np.zeros_like(t_full)
def add_owl_hoot(start_s, amp):
    if start_s < 0 or start_s + 1.8 > total_dur:
        return
    idx = int(start_s * sr)
    n1, n2, n3 = int(0.5 * sr), int(0.25 * sr), int(0.85 * sr)
    t1 = np.linspace(0, 0.5, n1, endpoint=False)
    t2 = np.linspace(0, 0.25, n2, endpoint=False)
    t3 = np.linspace(0, 0.85, n3, endpoint=False)
    owl_track[idx:idx+n1] += np.sin(2 * np.pi * np.linspace(420, 380, n1) * t1) * (np.sin(np.pi * t1 / 0.5) ** 1.5) * amp
    idx += n1 + int(0.15 * sr)
    owl_track[idx:idx+n2] += np.sin(2 * np.pi * np.linspace(400, 385, n2) * t2) * (np.sin(np.pi * t2 / 0.25) ** 1.5) * (amp * 0.82)
    idx += n2 + int(0.1 * sr)
    owl_track[idx:idx+n3] += np.sin(2 * np.pi * np.linspace(395, 340, n3) * t3) * (np.sin(np.pi * t3 / 0.85) ** 1.5) * amp

for s_t, vol in [
    (s7_start + 0.8, 0.13),
    (s11_end + 0.6, 0.14),
    (s14_end + 0.8, 0.15),
    (total_dur - 4.8, 0.14),
]:
    add_owl_hoot(s_t, vol)

# 4. Radio static & benturan saat radio terlempar (Scene 8-9)
radio_track = np.zeros_like(t_full)
idx_s8, idx_s9e = int(s8_start * sr), int(s9_end * sr)
if idx_s9e > idx_s8:
    n_rad = idx_s9e - idx_s8
    tr = np.linspace(0, n_rad / sr, n_rad, endpoint=False)
    static_noise = rng.normal(0, 1, n_rad) * 0.08
    whistle = np.sin(2 * np.pi * (1200 + 350 * np.sin(2 * np.pi * 1.4 * tr)) * tr) * 0.05
    radio_track[idx_s8:idx_s9e] += static_noise + whistle

idx_s9 = int((s9_start + 0.3) * sr)
n_thud = min(int(1.2 * sr), len(t_full) - idx_s9)
if n_thud > 0:
    tt = np.linspace(0, n_thud / sr, n_thud, endpoint=False)
    thud = np.sin(2 * np.pi * 58.0 * tt) * np.exp(-5.0 * tt) * 0.55
    radio_track[idx_s9:idx_s9 + n_thud] += thud

# 5. Stinger Horor (Pocong muka gosong S11, Pocong raksasa S13, Doni kerasukan S17)
stinger_track = np.zeros_like(t_full)
for st_time, freq_base, amp_st in [
    (s11_start + 0.2, 46.0, 0.55),
    (s13_start + 0.2, 38.0, 0.68),
    (s17_start + 0.2, 44.0, 0.60),
]:
    idx_st = int(st_time * sr)
    n_st = min(int(3.6 * sr), len(t_full) - idx_st)
    if n_st > 0:
        ts = np.linspace(0, n_st / sr, n_st, endpoint=False)
        boom = np.sin(2 * np.pi * freq_base * ts) * np.exp(-1.7 * ts) * amp_st
        dissonance = (np.sin(2 * np.pi * 116.5 * ts) + np.sin(2 * np.pi * 123.5 * ts)) * np.exp(-1.2 * ts) * 0.18
        stinger_track[idx_st:idx_st + n_st] += boom + dissonance

master_sfx = np.clip(wind + tonggeret_track + owl_track + radio_track + stinger_track, -0.95, 0.95)
pcm_out = (master_sfx * 32767).astype(np.int16).tobytes()

out_sfx_path = r"D:\YT-Horror-25D\public\sfx\ep13_master_sfx.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_sfx_path, "-loglevel", "error"],
    input=pcm_out, check=True
)
print("OK: sceneDataEp13.ts, subtitlesEp13.ts & ep13_master_sfx.mp3 siap!")
