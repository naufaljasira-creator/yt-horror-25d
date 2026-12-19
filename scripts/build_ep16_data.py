import os, sys, glob, subprocess
from collections import deque
import numpy as np
from PIL import Image
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]
folder = r"D:\YT-Horror-25D\public\ep16_puppets"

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

print("\n=== Auto-crop Character Sheet Ep 16 ===")
ep16_names = ["char_ibu_dozer.png", "char_ayah_dozer.png", "char_dozer_possessed.png", "char_des_shock.png"]
for fp in glob.glob(os.path.join(folder, "sheet_ep16_chars.*")):
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        remove_white_bg(img.crop(box), clean_small_holes=True).save(os.path.join(folder, ep16_names[idx]), "PNG")
        print(f"OK Crop: {ep16_names[idx]}")

SCENES = [
    ("ep16_01_home_bandung", "wide", "Sampai di Bandung, kami semua langsung bubar pulang ke rumah masing-masing dengan badan remuk dan pikiran masih penuh trauma."),
    ("ep16_02_two_days_calm", "push_in", "Awalnya gue kira semuanya beneran udah selesai begitu kami keluar dari kawasan Ciwidey—apalagi dua hari pertama nggak ada kabar aneh apa-apa."),
    ("ep16_03_hendra_news", "pan", "Tapi di hari ketiga, Hendra mendadak datang ke rumah gue dengan muka panik, ngabarin kalau Dozer udah dua hari nggak keluar kamar dan badannya panas tinggi."),
    ("ep16_04_visit_dozer", "push_in", "Sore itu juga gue sama Hendra langsung nyamperin ke rumah Dozer buat ngejenguk sekaligus mastiin keadaannya."),
    ("ep16_05_ibu_opens", "wide", "Begitu pintu dibuka sama ibunya Dozer, suasana rumah mereka terasa aneh banget—dingin, lembap, dan samar-samar kecium bau tanah basah kayak di hutan Ranca Upas."),
    ("ep16_06_ibu_story", "push_in", "Ibunya cerita sambil hampir nangis, katanya sejak pulang camping, Dozer sering ngigau ketakutan dan terus-terusan bilang ada orang berdiri di luar jendela kamarnya."),
    ("ep16_07_dozer_sick", "wide", "Pas kami masuk ke kamar Dozer, kondisi dia beneran bikin merinding—mukanya pucat banget, tatapannya kosong, dan badannya terus menggigil di atas kasur."),
    ("ep16_08_lamp_flicker", "push_in", "Padahal waktu itu belum terlalu malam, tapi lampu kamar Dozer mendadak berkedip-kedip pelan sebelum akhirnya meredup."),
    ("ep16_09_points_window", "close_up", "Tiba-tiba Dozer noleh pelan ke arah jendela kayu kamarnya sambil nunjuk gemetar dan bisik, 'Tuh... dia masih nungguin gue di luar.'"),
    ("ep16_10_window_pocong", "dutch", "Gue sama Hendra refleks ikut nengok ke arah jendela—dan di balik kaca yang berembun, ada siluet kain putih kusam dengan wajah hitam gosong lagi melotot lurus ke dalam!"),
    ("ep16_11_window_knock", "shake", "Belum sempat kami mundur, suara ketukan keras langsung terdengar dari kaca jendela, diikuti suara pintu lorong belakang yang kebanting sendiri."),
    ("ep16_12_ayah_checks", "pan", "Ayahnya Dozer yang dengar ribut-ribut langsung lari masuk kamar, tapi begitu gorden dibuka, sosok di luar jendela itu udah lenyap gitu aja."),
    ("ep16_13_stay_night", "wide", "Malamnya, karena orang tua Dozer ketakutan, gue sama Hendra sepakat ikut nginep buat nemenin mereka di ruang tamu."),
    ("ep16_14_smell_hallway", "push_in", "Sekitar jam satu malam, pas rumah udah hening total, bau anyir dan tanah kuburan mendadak menyengat tajam dari arah lorong menuju kamar Dozer."),
    ("ep16_15_pocong_hallway", "dutch", "Dari ujung lorong yang gelap, sosok pocong bermuka gosong itu beneran muncul lagi—kali ini bukan di luar rumah, tapi berdiri tegak di dalam lorong!"),
    ("ep16_16_dozer_scream", "shake", "Di detik yang sama, dari dalam kamar terdengar suara Dozer berteriak keras, lalu disusul suara benda-benda jatuh berantakan."),
    ("ep16_17_dozer_possessed", "dutch", "Pas kami dobrak pintu kamarnya, Dozer udah berdiri di pojokan dengan mata melotot merah, napas berat, dan suara parau yang jelas bukan suara dia lagi."),
    ("ep16_18_possessed_threat", "close_up", "Dengan nada dingin dan serak, sosok di tubuh Dozer itu ngomong pelan, 'Kalian udah ganggu tempat kami... sekarang satu dari kalian harus ikut.'"),
    ("ep16_19_struggle_pray", "shake", "Hendra langsung maju baca doa sekuat tenaga bareng ayahnya Dozer, tapi tenaga Dozer saat itu bener-bener di luar nalar sampai kami bertiga kewalahan nahan tubuhnya."),
    ("ep16_20_call_kiai", "pull_out", "Malam itu juga ayahnya Dozer langsung nyuruh memanggil seorang kiai kenalan keluarga—karena kalau dibiarkan sampai subuh, nyawa Dozer bisa jadi taruhannya."),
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
    if len(buf_idx) >= MAX_WORDS or w.endswith((",", ".", "?", "!", "—", "'")):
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
    "export interface SceneItemEp16 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP16_AUDIO_FILE = '{wav_rel}';",
    f"export const EP16_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp16: SceneItemEp16[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp16.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp16: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp16.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

# --- GENERATE MASTER SFX EPISODE 16 (HOROR DALAM RUMAH BANDUNG) ---
sr = 24000
t_full = np.linspace(0, total_dur, int(sr * total_dur), endpoint=False)
rng = np.random.default_rng(808)

s8_start, s8_end = scene_timings[7][1], scene_timings[7][2]
s10_start = scene_timings[9][1]
s11_start = scene_timings[10][1]
s14_start = scene_timings[13][1]
s15_start = scene_timings[14][1]
s17_start = scene_timings[16][1]

# 1. Ambience malam rumah yang sunyi & dingin
room_noise = rng.normal(0, 1, len(t_full))
room_air = np.convolve(room_noise, np.ones(64) / 64.0, mode="same") * 0.14

# 2. Dengung listrik lampu berkedip (Scene 8)
hum_track = np.zeros_like(t_full)
ia8, ib8 = int(s8_start * sr), int(s8_end * sr)
if ib8 > ia8:
    th = np.linspace(0, (ib8 - ia8) / sr, ib8 - ia8, endpoint=False)
    flicker_gate = (np.sin(2 * np.pi * 6.5 * th) > -0.2).astype(np.float32)
    hum_track[ia8:ib8] += (np.sin(2 * np.pi * 100.0 * th) + 0.5 * np.sin(2 * np.pi * 200.0 * th)) * flicker_gate * 0.16

# 3. Ketukan keras di kaca jendela + bantingan pintu (Scene 11)
knock_track = np.zeros_like(t_full)
for offset in (0.25, 0.72, 1.18):
    idx_k = int((s11_start + offset) * sr)
    nk = min(int(0.16 * sr), len(t_full) - idx_k)
    if nk > 0:
        tk = np.linspace(0, nk / sr, nk, endpoint=False)
        knock_track[idx_k:idx_k+nk] += (np.sin(2 * np.pi * 320.0 * tk) + 0.6 * np.sin(2 * np.pi * 140.0 * tk)) * np.exp(-26.0 * tk) * 0.52

# Bantingan pintu lorong belakang (Scene 11 + 2.0s)
idx_slam = int((s11_start + 2.0) * sr)
ns = min(int(0.5 * sr), len(t_full) - idx_slam)
if ns > 0:
    tsl = np.linspace(0, ns / sr, ns, endpoint=False)
    slam = (np.sin(2 * np.pi * 62.0 * tsl) + 0.5 * rng.normal(0, 1, ns)) * np.exp(-12.0 * tsl) * 0.65
    knock_track[idx_slam:idx_slam+ns] += slam

# 4. Stinger Horor (Jendela S10, Pocong lorong S15, Dozer kerasukan S17)
stinger_track = np.zeros_like(t_full)
for st_time, freq_base, amp_st in [
    (s10_start + 0.15, 44.0, 0.58),
    (s15_start + 0.15, 38.0, 0.68),
    (s17_start + 0.15, 40.0, 0.64),
]:
    idx_st = int(st_time * sr)
    n_st = min(int(3.6 * sr), len(t_full) - idx_st)
    if n_st > 0:
        ts = np.linspace(0, n_st / sr, n_st, endpoint=False)
        boom = np.sin(2 * np.pi * freq_base * ts) * np.exp(-1.6 * ts) * amp_st
        dissonance = (np.sin(2 * np.pi * 116.5 * ts) + np.sin(2 * np.pi * 123.5 * ts)) * np.exp(-1.1 * ts) * 0.2
        stinger_track[idx_st:idx_st + n_st] += boom + dissonance

# 5. Drone tegang dari Scene 14 sampai akhir
drone_track = np.zeros_like(t_full)
idx_s14 = int(s14_start * sr)
n_dr = len(t_full) - idx_s14
if n_dr > 0:
    td = np.linspace(0, n_dr / sr, n_dr, endpoint=False)
    drone = (np.sin(2 * np.pi * 48.0 * td) + 0.45 * np.sin(2 * np.pi * 72.0 * td)) * 0.16
    drone *= np.minimum(1.0, td / 1.5)
    drone_track[idx_s14:] += drone

master_sfx = np.clip(room_air + hum_track + knock_track + stinger_track + drone_track, -0.95, 0.95)
pcm_out = (master_sfx * 32767).astype(np.int16).tobytes()

out_sfx_path = r"D:\YT-Horror-25D\public\sfx\ep16_master_sfx.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_sfx_path, "-loglevel", "error"],
    input=pcm_out, check=True
)
print("OK: sceneDataEp16.ts, subtitlesEp16.ts (100% bersih) & ep16_master_sfx.mp3 siap!")
