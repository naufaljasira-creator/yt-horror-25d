import os, sys, glob, subprocess
from collections import deque
import numpy as np
from PIL import Image
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]
folder = r"D:\YT-Horror-25D\public\ep14_puppets"

def remove_white_bg(img, threshold=232, clean_small_holes=True):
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

    if clean_small_holes:
        for y in range(int(h * 0.55), h - 1):
            for x in range(1, w - 1):
                idx = y * w + x
                if not visited[idx]:
                    r, g, b, a = px[x, y]
                    if a > 0 and r >= 242 and g >= 242 and b >= 242:
                        comp = []
                        cq = deque([(x, y)])
                        visited[idx] = 1
                        while cq:
                            cx, cy = cq.popleft()
                            comp.append((cx, cy))
                            for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                                if 0 <= nx < w and int(h * 0.50) <= ny < h:
                                    nidx = ny * w + nx
                                    if not visited[nidx]:
                                        nr, ng, nb, na = px[nx, ny]
                                        if na > 0 and nr >= 238 and ng >= 238 and nb >= 238:
                                            visited[nidx] = 1
                                            cq.append((nx, ny))
                        if 10 <= len(comp) <= 4500:
                            for cx, cy in comp:
                                px[cx, cy] = (0, 0, 0, 0)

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

def crop_sheet(pattern, names, clean_holes=True):
    for fp in glob.glob(os.path.join(folder, pattern)):
        img = Image.open(fp)
        w, h = img.size
        mx, my = w // 2, h // 2
        for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
            remove_white_bg(img.crop(box), clean_small_holes=clean_holes).save(os.path.join(folder, names[idx]), "PNG")
            print(f"OK Crop: {names[idx]}")

print("\n=== Auto-crop Character Sheets Ep 14 ===")
crop_sheet("sheet_ep14_locals.*", ["char_willy_idle.png", "char_bapak_warung.png", "char_petugas_pos.png", "ent_pocong_covered.png"], clean_holes=False)
crop_sheet("sheet_ep14_strangers.*", ["char_stranger1_sit.png", "char_stranger2_sit.png", "char_stranger3_sit.png", "char_friend_blank.png"], clean_holes=True)
crop_sheet("sheet_ep14_extra.*", ["char_friend_blank2.png", "char_friend_blank3.png", "char_stranger1_walk.png", "char_stranger2_walk.png"], clean_holes=True)

SCENES = [
    ("ep14_01_tense_camp", "wide", "Habis Doni pingsan karena kerasukan tadi, suasana camp langsung berubah mencekam, bahkan beberapa teman udah nangis minta pulang tengah malam."),
    ("ep14_02_go_warung", "pan", "Karena kopi dan rokok kebetulan habis, gue, Willy, sama Jejen mutusin jalan ke warung buat belanja sekalian nenangin pikiran."),
    ("ep14_03_warung_knows", "push_in", "Anehnya, baru aja kami bilang nge-camp di ujung dekat penangkaran rusa, Bapak warung langsung kelihatan paham dan nyeletuk kalau tempat itu emang serem."),
    ("ep14_04_warung_warn", "close_up", "Si Bapak cuma wanti-wanti satu hal: selama di situ jangan sompral, jaga sikap, dan jaga omongan, padahal gue sebenernya pengen cerita soal pocong tadi tapi nggak jadi."),
    ("ep14_05_bonfire_talk", "wide", "Balik ke tenda sekitar jam sebelas malam, kami malah ngelakuin kesalahan klasik: nongkrong di api unggun sambil ngobrolin hal-hal horor lagi."),
    ("ep14_06_jelangkung", "push_in", "Hendra bahkan sempat iseng ngajak main jelangkung, untung kami semua langsung nolak keras karena kejadian barusan aja masih bikin trauma."),
    ("ep14_07_pocong_back", "shake", "Eh, belum kelar ngobrol, Hendra mendadak bisik kalau pocongnya balik lagi di balik pohon, otomatis gue yang duduk paling belakang langsung ngelangkahin semua orang ke tengah!"),
    ("ep14_08_pocong_covered", "dutch", "Pas gue lirik sebentar, sosoknya beneran ada lagi di balik pohon dengan kain putih nutupin mukanya, sampai kami semua panik dan milih masuk ke satu tenda besar."),
    ("ep14_09_tent_flashlight", "wide", "Di dalam tenda yang hening dan tegang itu, si Willy malah iseng nyalain senter dari bawah bikin bayangan lucu-lucuan di dinding tenda."),
    ("ep14_10_tent_shadow", "shake", "Tiba-tiba di antara bayangan tangan Willy, muncul bayangan sosok pocong asli persis di luar kain tenda, untung pas Hendra keluar baca doa, sosok itu langsung lenyap."),
    ("ep14_11_decide_report", "push_in", "Merasa udah nggak beres, jam setengah satu malam kami mutusin lapor ke pos penjagaan buat minta bantuan petugas."),
    ("ep14_12_strangers_stream", "pan", "Pas lagi rundingan di luar, tiba-tiba lewat tiga orang berpakaian pendaki turun dari arah atas menyeberangi sungai kecil dekat tenda kami."),
    ("ep14_13_strangers_sit", "wide", "Mereka langsung ikut duduk santai di api unggun sambil ngopi, terus sempat nyeletuk pelan, Kenapa camping di sini? Di sini mah serem."),
    ("ep14_14_leave_to_post", "push_in", "Gue, Hendra, Sunanto, sama Jejen akhirnya berangkat lapor ke pos, sementara tiga teman kami tetap nongkrong di api unggun nemenin tiga pendaki asing itu."),
    ("ep14_15_guard_post", "pan", "Begitu kami ceritain soal gangguan pocong, Bapak petugas pos paruh baya itu langsung kaget dan ngajak kami balik ngecek ke tenda."),
    ("ep14_16_strangers_gone", "wide", "Tapi pas kami sampai di lokasi, tiga pendaki yang tadi ngopi di api unggun udah lenyap entah ke mana."),
    ("ep14_17_friends_frozen", "push_in", "Sementara tiga teman kami yang tadi jagain api unggun cuma duduk bengong dengan tatapan kosong kayak orang linglung."),
    ("ep14_18_raw_meat_insert", "shake", "Begitu gue tepuk bahunya, mereka langsung teriak gemetar, katanya, tiga pendaki tadi ngeluarin daging kijang mentah yang masih berdarah dari ranselnya."),
    ("ep14_19_eating_meat", "dutch", "Tanpa dibakar atau dimasak sedikit pun, ketiga sosok itu langsung melahap daging mentah berdarah itu tepat di depan mata mereka!"),
    ("ep14_20_move_camp", "pull_out", "Malam itu juga petugas pos langsung nyuruh kami bongkar tenda dan pindah ke area camp ramai, tapi ternyata, terornya nggak mau lepas gitu aja."),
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
    "export interface SceneItemEp14 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP14_AUDIO_FILE = '{wav_rel}';",
    f"export const EP14_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp14: SceneItemEp14[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp14.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp14: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp14.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

# --- GENERATE MASTER SFX EPISODE 14 ---
sr = 24000
t_full = np.linspace(0, total_dur, int(sr * total_dur), endpoint=False)
rng = np.random.default_rng(606)

s8_start, s8_end = scene_timings[7][1], scene_timings[7][2]
s10_start, s10_end = scene_timings[9][1], scene_timings[9][2]
s16_start = scene_timings[15][1]
s18_start, s19_end = scene_timings[17][1], scene_timings[18][2]
s19_start = scene_timings[18][1]

# 1. Angin malam Ranca Upas
wind_base = rng.normal(0, 1, len(t_full))
wind = np.convolve(wind_base, np.ones(48) / 48.0, mode="same")
wind *= (0.55 + 0.3 * np.sin(2 * np.pi * 0.09 * t_full) + 0.15 * np.sin(2 * np.pi * 0.21 * t_full)) * 0.24

# 2. Suara Tonggeret (Cicada) malam hari (redup sesaat di puncak teror)
cicada_carrier = 0.55 * np.sin(2 * np.pi * 4250 * t_full) + 0.35 * np.sin(2 * np.pi * 4600 * t_full)
cicada_mod = (0.5 + 0.5 * np.sin(2 * np.pi * 14.5 * t_full)) * (0.45 + 0.55 * (np.sin(2 * np.pi * 0.15 * t_full) ** 2))
cicada_env = np.full_like(t_full, 0.045)
for mute_a, mute_b in [(s8_start, s8_end), (s10_start, s10_end), (s18_start, s19_end)]:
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
    (4.0, 0.13),
    (s8_end + 1.0, 0.14),
    (scene_timings[11][1] + 0.5, 0.15),
    (total_dur - 4.5, 0.14),
]:
    add_owl_hoot(s_t, vol)

# 4. Stinger Horor (Pocong balik pohon S8, Bayangan tenda S10, Daging mentah S18, Makan daging S19)
stinger_track = np.zeros_like(t_full)
for st_time, freq_base, amp_st in [
    (s8_start + 0.2, 46.0, 0.54),
    (s10_start + 0.2, 44.0, 0.58),
    (s18_start + 0.2, 42.0, 0.56),
    (s19_start + 0.15, 38.0, 0.68),
]:
    idx_st = int(st_time * sr)
    n_st = min(int(3.6 * sr), len(t_full) - idx_st)
    if n_st > 0:
        ts = np.linspace(0, n_st / sr, n_st, endpoint=False)
        boom = np.sin(2 * np.pi * freq_base * ts) * np.exp(-1.7 * ts) * amp_st
        dissonance = (np.sin(2 * np.pi * 116.5 * ts) + np.sin(2 * np.pi * 123.5 * ts)) * np.exp(-1.15 * ts) * 0.19
        stinger_track[idx_st:idx_st + n_st] += boom + dissonance

# 5. Drone tegang dari Scene 16 sampai akhir
drone_track = np.zeros_like(t_full)
idx_s16 = int(s16_start * sr)
n_dr = len(t_full) - idx_s16
if n_dr > 0:
    td = np.linspace(0, n_dr / sr, n_dr, endpoint=False)
    drone = (np.sin(2 * np.pi * 52.0 * td) + 0.45 * np.sin(2 * np.pi * 78.0 * td)) * 0.14
    drone *= np.minimum(1.0, td / 1.5)
    drone_track[idx_s16:] += drone

master_sfx = np.clip(wind + tonggeret_track + owl_track + stinger_track + drone_track, -0.95, 0.95)
pcm_out = (master_sfx * 32767).astype(np.int16).tobytes()

out_sfx_path = r"D:\YT-Horror-25D\public\sfx\ep14_master_sfx.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_sfx_path, "-loglevel", "error"],
    input=pcm_out, check=True
)
print("OK: sceneDataEp14.ts, subtitlesEp14.ts & ep14_master_sfx.mp3 siap!")
