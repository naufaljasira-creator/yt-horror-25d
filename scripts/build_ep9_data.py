import os, sys, glob, subprocess
from collections import deque
import numpy as np
from PIL import Image
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]
folder = r"D:\YT-Horror-25D\public\ep9_puppets"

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

pose_map = {
    "sheet_ep9_actions": ["umang_celurit", "umang_climb", "umang_cook", "ambon_smoke"],
    "sheet_ep9_tent_scared": ["umang_tent_scared", "ambon_tent_scared", "arif_tent_scared", "engkoh_tent_scared"],
}

print("\n=== Auto-crop Character Sheet Ep 9 ===")
for fp in glob.glob(os.path.join(folder, "sheet_ep9_*.*")):
    base = os.path.splitext(os.path.basename(fp))[0]
    if base not in pose_map:
        continue
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        out_name = f"char_{pose_map[base][idx]}.png"
        remove_white_bg(img.crop(box)).save(os.path.join(folder, out_name), "PNG")
        print(f"OK Crop: {out_name}")

SCENES = [
    ("ep9_01_valley", "pull_out", "Semakin jauh melangkah, saya baru sadar jalur ini turun ke lembahan dan tertutup ilalang rapat—jelas bukan jalur pendakian Gunung Sumbing."),
    ("ep9_02_golok", "close_up", "Jam sudah menunjukkan pukul empat sore; saya mengeluarkan golok untuk menandai batang pohon sambil menenangkan diri agar tidak panik."),
    ("ep9_03_backpack", "push_in", "Saya mengecek ransel—logistik, kompor, dan gas masih aman untuk bertahan dua hari, tapi saya harus segera naik ke atas punggungan sebelum gelap."),
    ("ep9_04_boulder", "wide", "Langkah saya mentok di sebuah batu besar di bawah tebing curam, namun dari arah atas samar-samar terdengar suara ramai seperti area perkemahan."),
    ("ep9_05_whistle", "pan", "Saya langsung meniup peluit darurat SOS sekuat tenaga, dan syukurlah, dari atas punggungan terdengar balasan peluit yang saya kenal milik Ambon."),
    ("ep9_06_climb", "push_in", "Dengan bantuan tali webbing sepuluh meter yang diikat ke pohon, saya merayap naik menyusuri tebing miring hingga akhirnya sampai di atas."),
    ("ep9_07_meet_ambon", "close_up", "Begitu bertemu, Ambon langsung memeluk saya sambil menangis—lalu melontarkan kalimat yang membuat bulu kuduk saya berdiri."),
    ("ep9_08_ambon_shocked", "pan", "Bukannya tadi jam setengah empat lo udah nyampe sini, Mang? Lo sendiri yang bilang mau cari tempat camp ke arah Pasar Watu, kata Ambon heran."),
    ("ep9_09_chilled", "dutch", "Saya terdiam dingin; di jam yang sama, saya masih terjebak di bawah lembahan bersama kakek berusia 121 tahun itu."),
    ("ep9_10_pitch_tent", "wide", "Menjelang magrib kami mendirikan tenda di Pos 3 Pestan, melapisinya dengan flysheet sehingga ruang pandang ke luar menjadi sempit."),
    ("ep9_11_cooking", "close_up", "Malamnya, saat Arif dan Engkoh sudah tertidur pulas, saya asyik memasak di mulut tenda sementara Ambon merokok di sebelah saya."),
    ("ep9_12_tutup_tenda", "shake", "Tiba-tiba Ambon menegang dan berteriak panik, Tutup! Tutup! Tutup! menyuruh saya segera menutup pintu tenda tanpa mau menjelaskan apa yang ia lihat."),
    ("ep9_13_open_again", "push_in", "Karena pengap asap rokok, pintu tenda sempat kami buka sedikit lagi—dan untuk kedua hingga ketiga kalinya, Ambon kembali histeris menyuruh tenda ditutup rapat."),
    ("ep9_14_kresek_talk", "pan", "Sambil menenangkan suasana, saya mengeluarkan kresek hitam pemberian kakek tadi dan menceritakan pertemuan aneh saya di jalur kiri."),
    ("ep9_15_gong", "dutch", "Tepat sekitar pukul sepuluh malam, obrolan kami terhenti mendadak oleh suara dentuman gong yang berat: deng... gong... deng..."),
    ("ep9_16_gamelan_pass", "pan", "Suara gamelan itu bergerak perlahan dari bawah, melintas tepat di depan tenda kami, lalu semakin ramai naik menuju arah Pasar Watu."),
    ("ep9_17_lying_down", "close_up", "Setelah suara gamelan menghilang, saya rebahan menempel di dinding tenda sebelah kiri, sementara Ambon pamit keluar sebentar untuk buang air kecil."),
    ("ep9_18_tent_wall", "shake", "Begitu langkah sendal Ambon menjauh, saya merasakan punggung saya seperti disenderi sesuatu yang berat dari balik kain tenda—padahal tidak ada angin sama sekali."),
    ("ep9_19_tree_fall", "shake", "Belum sempat tenang, saat Ambon menyetel musik pelan di depan tenda, tiba-tiba terdengar suara gemuruh keras seperti pohon raksasa tumbang tepat di belakang kami."),
    ("ep9_20_cliffhanger", "pull_out", "Kami saling berpandangan dengan wajah pucat—karena saya tahu persis, di belakang tenda kami sama sekali tidak ada pohon besar... dan malam ini belum berakhir."),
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
    "export interface SceneItemEp9 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP9_AUDIO_FILE = '{wav_rel}';",
    f"export const EP9_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp9: SceneItemEp9[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp9.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp9: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp9.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

# --- GENERATE SFX DINAMIS (GAMELAN & POHON TUMBANG SINKRON) ---
sr = 24000
t_full = np.linspace(0, total_dur, int(sr * total_dur), endpoint=False)
rng = np.random.default_rng(101)

s15_start, s15_end = scene_timings[14][1], scene_timings[14][2]
s16_start, s16_end = scene_timings[15][1], scene_timings[15][2]
s19_start, s19_end = scene_timings[18][1], scene_timings[18][2]

# 1. Angin gunung tipis
wind_base = rng.normal(0, 1, len(t_full))
wind = np.convolve(wind_base, np.ones(50) / 50.0, mode="same")
wind_env = 0.25 + 0.18 * np.sin(2 * np.pi * 0.08 * t_full) + 0.12 * np.sin(2 * np.pi * 0.22 * t_full)
wind = wind * wind_env * 0.32

# 2. Tonggeret & Burung Hantu (STOP SEMENTARA saat gamelan S15-16 & pohon tumbang S19)
cicada_carrier = 0.5 * np.sin(2 * np.pi * 4200 * t_full) + 0.3 * np.sin(2 * np.pi * 4550 * t_full)
cicada_mod = (0.5 + 0.5 * np.sin(2 * np.pi * 14.0 * t_full)) * (0.4 + 0.6 * np.sin(2 * np.pi * 0.15 * t_full) ** 2)
cicada_full = cicada_carrier * cicada_mod * 0.042

silence_env = np.ones_like(t_full)
idx_f1, idx_f2 = int(max(0.0, s15_start - 1.2) * sr), int(s15_start * sr)
idx_f3, idx_f4 = int(s16_end * sr), int(min(total_dur, s16_end + 1.5) * sr)
if idx_f2 > idx_f1: silence_env[idx_f1:idx_f2] = np.linspace(1.0, 0.0, idx_f2 - idx_f1)
silence_env[idx_f2:idx_f3] = 0.0
if idx_f4 > idx_f3: silence_env[idx_f3:idx_f4] = np.linspace(0.0, 0.8, idx_f4 - idx_f3)

idx_p1, idx_p2 = int(max(0.0, s19_start - 0.2) * sr), int(s19_start * sr)
idx_p3, idx_p4 = int(s19_end * sr), int(min(total_dur, s19_end + 2.0) * sr)
if idx_p2 > idx_p1: silence_env[idx_p1:idx_p2] = np.linspace(1.0, 0.0, idx_p2 - idx_p1)
silence_env[idx_p2:idx_p3] = 0.0
if idx_p4 > idx_p3: silence_env[idx_p3:idx_p4] = np.linspace(0.0, 0.6, idx_p4 - idx_p3)

tonggeret_clean = cicada_full * silence_env

owl_full = np.zeros_like(t_full)
def add_owl_hoot(start_s, amp):
    if start_s + 1.8 > total_dur or start_s < 0: return
    idx = int(start_s * sr)
    n1, n2, n3 = int(0.5 * sr), int(0.25 * sr), int(0.85 * sr)
    t1, t2, t3 = np.linspace(0, 0.5, n1, endpoint=False), np.linspace(0, 0.25, n2, endpoint=False), np.linspace(0, 0.85, n3, endpoint=False)
    owl_full[idx:idx+n1] += np.sin(2 * np.pi * np.linspace(420, 380, n1) * t1) * (np.sin(np.pi * t1 / 0.5) ** 1.5) * amp
    idx += n1 + int(0.15 * sr)
    owl_full[idx:idx+n2] += np.sin(2 * np.pi * np.linspace(400, 385, n2) * t2) * (np.sin(np.pi * t2 / 0.25) ** 1.5) * (amp * 0.8)
    idx += n2 + int(0.1 * sr)
    owl_full[idx:idx+n3] += np.sin(2 * np.pi * np.linspace(395, 340, n3) * t3) * (np.sin(np.pi * t3 / 0.85) ** 1.5) * amp

for s_t in [5.2, 22.5, 36.0, 54.5, 78.0, total_dur - 6.0]:
    add_owl_hoot(s_t, 0.12)
owl_clean = owl_full * silence_env

# 3. SFX GONG & GAMELAN MISTIS (Scene 15 & 16)
gamelan_track = np.zeros_like(t_full)
def add_gong_hit(hit_time, freq_fund, volume):
    idx = int(hit_time * sr)
    n_gong = min(int(4.2 * sr), len(t_full) - idx)
    if n_gong <= 0: return
    tg = np.linspace(0, n_gong / sr, n_gong, endpoint=False)
    wave = (
        1.0 * np.sin(2 * np.pi * freq_fund * tg) * (0.7 + 0.3 * np.sin(2 * np.pi * 2.8 * tg)) +
        0.5 * np.sin(2 * np.pi * (freq_fund * 1.52) * tg) +
        0.35 * np.sin(2 * np.pi * (freq_fund * 2.1) * tg) +
        0.2 * np.sin(2 * np.pi * (freq_fund * 3.05) * tg)
    )
    env = np.exp(-1.4 * tg) * (1.0 - np.exp(-40.0 * tg))
    gamelan_track[idx:idx+n_gong] += wave * env * volume

add_gong_hit(s15_start + 0.4, 52.0, 0.65)
add_gong_hit(s15_start + 2.6, 48.0, 0.70)
add_gong_hit(s15_start + 4.8, 54.0, 0.62)

s15_gamelan_start = min(s16_start, s15_start + 5.5)
dur_mel = max(1.0, s16_end - s15_gamelan_start)
slendro_freqs = [262, 294, 330, 392, 440, 524, 588, 660]
notes_seq = [0, 2, 4, 3, 5, 4, 6, 5, 2, 1, 3, 0, 4, 2, 5, 3, 6, 4, 2, 0, 1, 3, 5, 4]
note_dur = 0.68

for i, note_idx in enumerate(notes_seq):
    note_start_s = s15_gamelan_start + (i * note_dur)
    if note_start_s >= s16_end: break
    idx_n = int(note_start_s * sr)
    n_n = min(int(note_dur * 2.4 * sr), len(t_full) - idx_n)
    if n_n <= 0: break
    tn = np.linspace(0, n_n / sr, n_n, endpoint=False)
    f = slendro_freqs[note_idx % len(slendro_freqs)]
    wave_n = np.sin(2 * np.pi * f * tn) + 0.5 * np.sin(2 * np.pi * (f * 2.02) * tn) + 0.25 * np.sin(2 * np.pi * (f * 3.01) * tn)
    env_n = np.exp(-3.5 * tn) * (1.0 - np.exp(-50.0 * tn))
    spat_vol = np.sin(np.pi * ((note_start_s - s15_gamelan_start) / dur_mel)) ** 1.3
    gamelan_track[idx_n:idx_n+n_n] += wave_n * env_n * 0.16 * spat_vol

# 4. SFX POHON TUMBANG (Scene 19)
tree_track = np.zeros_like(t_full)
idx_crash = int((s19_start + 0.3) * sr)
n_crash = min(int(5.5 * sr), len(t_full) - idx_crash)
if n_crash > 0:
    tc = np.linspace(0, n_crash / sr, n_crash, endpoint=False)
    crack_noise = rng.normal(0, 1, n_crash) * np.exp(-6.0 * tc) * 0.7
    for burst_t in [0.05, 0.22, 0.45, 0.72]:
        b_idx = int(burst_t * sr)
        b_len = min(int(0.4 * sr), n_crash - b_idx)
        if b_len > 0:
            crack_noise[b_idx:b_idx+b_len] += rng.normal(0, 1.2, b_len) * np.exp(-18.0 * tc[:b_len]) * 0.9
    rumble = np.convolve(rng.normal(0, 1, n_crash), np.ones(120) / 120.0, mode="same")
    crash_wave = crack_noise * 0.42 + rumble * (tc * np.exp(-0.8 * tc) * 0.85) * 0.65
    thud_idx = int(1.8 * sr)
    thud_len = min(int(2.5 * sr), n_crash - thud_idx)
    if thud_len > 0:
        t_thud = np.linspace(0, thud_len / sr, thud_len, endpoint=False)
        crash_wave[thud_idx:thud_idx+thud_len] += np.sin(2 * np.pi * 36.0 * t_thud) * np.exp(-2.5 * t_thud) * 0.75
    tree_track[idx_crash:idx_crash+n_crash] = crash_wave * 0.82

master_sfx = np.clip(wind + tonggeret_clean + owl_clean + gamelan_track + tree_track, -0.95, 0.95)
pcm_out = (master_sfx * 32767).astype(np.int16).tobytes()

out_sfx_path = r"D:\YT-Horror-25D\public\sfx\ep9_master_sfx.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_sfx_path, "-loglevel", "error"],
    input=pcm_out, check=True
)
print(f"OK: sceneDataEp9.ts, subtitlesEp9.ts & ep9_master_sfx.mp3 siap!")
