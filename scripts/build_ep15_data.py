import os, sys, subprocess
import numpy as np
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]

SCENES = [
    ("ep15_01_move_main_camp", "wide", "Setelah kejadian tiga pendaki pemakan daging mentah itu, malam itu juga kami langsung bongkar tenda dan pindah ke area camp utama yang lebih ramai."),
    ("ep15_02_hope_safe", "push_in", "Kami kira dengan pindah ke tempat yang banyak tenda pendaki lain, teror pocong Ranca Upas bakal berhenti dan kami bisa tidur tenang."),
    ("ep15_03_second_night_cold", "wide", "Tapi ternyata kami salah besar—masuk malam kedua, hawa dingin di sekitar tenda baru kami malah terasa jauh lebih berat dan nggak wajar."),
    ("ep15_04_tent_knocks", "shake", "Tengah malam, pas sebagian besar teman udah tidur kelelahan, suara langkah kaki diseret dan ketukan pelan mulai terdengar mengelilingi tenda."),
    ("ep15_05_hendra_hush", "close_up", "Hendra yang masih melek langsung ngasih kode supaya kami semua diam dan nggak ada satu pun yang boleh ngintip keluar."),
    ("ep15_06_pocong_zipper", "dutch", "Katanya, sosok pocong bermuka gosong itu ternyata ikut pindah dan sekarang lagi berdiri diam tepat di depan resleting tenda kami."),
    ("ep15_07_dozer_shivers", "push_in", "Bukan cuma itu, Dozer yang dari awal paling kalem mendadak menggigil hebat sambil mengigau pelan, seolah ada yang lagi manggil-manggil namanya dari luar."),
    ("ep15_08_longest_night", "wide", "Malam kedua itu benar-benar jadi malam terpanjang buat kami—nggak ada yang berani merem sampai akhirnya suara azan subuh terdengar samar dari kejauhan."),
    ("ep15_09_pack_morning", "pan", "Begitu matahari pagi mulai naik, tanpa mikir panjang kami langsung bongkar tenda dan sepakat buru-buru pulang ke Bandung."),
    ("ep15_10_rent_angkot", "wide", "Di gerbang keluar, kami nyewa satu angkot carteran biar semua anak-anak dan barang bawaan bisa langsung turun bareng-bareng."),
    ("ep15_11_brief_relief", "pan", "Awalnya perjalanan turun dari Ranca Upas terasa lega banget, semua mulai bisa ketawa kecil lagi sambil ngerasa akhirnya lepas dari tempat terkutuk itu."),
    ("ep15_12_kawah_putih_fog", "wide", "Tapi pas angkot kami melintas di jalur hutan berkabut dekat arah Kawah Putih, suasana di dalam mobil mendadak berubah hening dan dingin."),
    ("ep15_13_engine_dies", "shake", "Tiba-tiba mesin angkot batuk-batuk keras, lalu mati total tepat di tikungan sepi yang kanan kirinya cuma jurang dan pohon pinus gelap."),
    ("ep15_14_driver_checks", "push_in", "Bapak sopir angkot langsung turun buat ngecek kap mesin sambil garuk-garuk kepala, karena sebelumnya mesin mobil itu nggak pernah bermasalah sama sekali."),
    ("ep15_15_fog_windows", "wide", "Pas kami semua lagi nunggu dengan cemas di dalam angkot, kabut tebal tiba-tiba turun nutupin kaca jendela sampai pandangan ke luar hampir putih semua."),
    ("ep15_16_dont_look_right", "close_up", "Dari balik kabut di pinggir jalan, Hendra mendadak melotot ke arah spion luar dan bisik pelan, 'Jangan ada yang nengok ke kanan!'"),
    ("ep15_17_pocong_window", "dutch", "Gue yang penasaran nggak sengaja ngelirik sekilas ke jendela kaca—dan di luar sana, sosok pocong muka gosong itu lagi berdiri mepet banget natap lurus ke arah Dozer!"),
    ("ep15_18_heavy_angkot", "shake", "Angkot langsung terasa berat banget kayak lagi diisi puluhan orang, sampai suspensinya amblas dan bau tanah basah menyengat masuk ke dalam kabin."),
    ("ep15_19_driver_prays", "push_in", "Bapak sopir yang ikut merinding akhirnya cuma bisa baca doa sambil maksa nyalain starter berkali-kali, sampai akhirnya mesin angkot nyala lagi dengan suara meraung."),
    ("ep15_20_follow_home", "pull_out", "Kami langsung tancap gas meninggalkan Ciwidey—tanpa sadar, teror yang sebenarnya baru saja ikut pulang sampai ke rumah Dozer."),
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

print(f"Menyelaraskan teks naskah asli dengan {wav_rel} ({total_dur}s)...")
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

# Buat chunk subtitle 100% dari teks naskah asli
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

# Pastikan tidak ada overlap antar chunk
for k in range(len(chunks) - 1):
    if chunks[k][1] > chunks[k + 1][0]:
        chunks[k] = (chunks[k][0], chunks[k + 1][0], chunks[k][2])

# Hitung ulang timing 20 scene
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
    "export interface SceneItemEp15 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP15_AUDIO_FILE = '{wav_rel}';",
    f"export const EP15_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp15: SceneItemEp15[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp15.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp15: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp15.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

# --- REBUILD MASTER SFX EPISODE 15 (DENGAN SUARA MESIN RUSAK & STARTER NGADAT) ---
sr = 24000
t_full = np.linspace(0, total_dur, int(sr * total_dur), endpoint=False)
rng = np.random.default_rng(707)

s4_start = scene_timings[3][1]
s6_start, s6_end = scene_timings[5][1], scene_timings[5][2]
s9_start = scene_timings[8][1]
s12_start = scene_timings[11][1]
s13_start, s13_end = scene_timings[12][1], scene_timings[12][2]
s17_start = scene_timings[16][1]
s19_start = scene_timings[18][1]

# 1. Angin dingin pegunungan
wind_base = rng.normal(0, 1, len(t_full))
wind = np.convolve(wind_base, np.ones(48) / 48.0, mode="same")
wind *= (0.55 + 0.3 * np.sin(2 * np.pi * 0.09 * t_full) + 0.15 * np.sin(2 * np.pi * 0.21 * t_full)) * 0.22

# 2. Tonggeret malam kedua (Scene 1-8)
cicada_carrier = 0.55 * np.sin(2 * np.pi * 4250 * t_full) + 0.35 * np.sin(2 * np.pi * 4600 * t_full)
cicada_mod = (0.5 + 0.5 * np.sin(2 * np.pi * 14.5 * t_full)) * (0.45 + 0.55 * (np.sin(2 * np.pi * 0.15 * t_full) ** 2))
cicada_env = np.zeros_like(t_full)
idx_s9 = int(s9_start * sr)
cicada_env[:idx_s9] = 0.044
ia6, ib6 = int(s6_start * sr), int(s6_end * sr)
if ib6 > ia6:
    cicada_env[ia6:ib6] = 0.006
tonggeret_track = cicada_carrier * cicada_mod * cicada_env

# 3. Burung hantu malam kedua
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

for s_t, vol in [(2.5, 0.13), (s6_end + 0.6, 0.14)]:
    if s_t < s9_start - 2.0:
        add_owl_hoot(s_t, vol)

# 4. Ketukan pelan di tenda (Scene 4)
knock_track = np.zeros_like(t_full)
for offset in (0.4, 1.1, 1.8):
    idx_k = int((s4_start + offset) * sr)
    nk = min(int(0.18 * sr), len(t_full) - idx_k)
    if nk > 0:
        tk = np.linspace(0, nk / sr, nk, endpoint=False)
        knock_track[idx_k:idx_k+nk] += np.sin(2 * np.pi * 115.0 * tk) * np.exp(-22.0 * tk) * 0.42

# 5. SUARA MESIN ANGKOT RUSAK / BATUK-BATUK & MATI (Scene 13) + STARTER NGADAT (Scene 19)
engine_track = np.zeros_like(t_full)
idx_s13 = int(s13_start * sr)
n_eng = min(int(3.8 * sr), len(t_full) - idx_s13)
if n_eng > 0:
    te = np.linspace(0, n_eng / sr, n_eng, endpoint=False)
    # RPM turun tersendat-sendat + batuk mesin + bunyi clunk mekanis
    rpm_freq = np.linspace(78.0, 26.0, n_eng) + 14.0 * np.sin(2 * np.pi * 4.5 * te)
    sputter = (0.5 + 0.5 * np.sin(2 * np.pi * 6.5 * te)) ** 2
    rumble = (np.sin(2 * np.pi * rpm_freq * te) + 0.55 * np.sin(2 * np.pi * 2.0 * rpm_freq * te))
    grit = rng.normal(0, 1, n_eng) * 0.14
    decay_env = np.exp(-0.55 * te) * (1.0 - np.clip((te - 3.0) / 0.8, 0, 1))
    engine_track[idx_s13:idx_s13 + n_eng] += (rumble * 0.34 + grit) * sputter * decay_env
    # Bunyi "clunk" besi mati total di detik ke-2.6
    idx_clunk = idx_s13 + int(2.6 * sr)
    nc = min(int(0.35 * sr), len(t_full) - idx_clunk)
    if nc > 0:
        tc = np.linspace(0, nc / sr, nc, endpoint=False)
        clunk = (np.sin(2 * np.pi * 92.0 * tc) + 0.6 * np.sin(2 * np.pi * 240.0 * tc)) * np.exp(-16.0 * tc) * 0.5
        engine_track[idx_clunk:idx_clunk + nc] += clunk

# Starter ngadat berulang (cek-cek-cek) lalu mesin meraung di Scene 19
idx_s19 = int(s19_start * sr)
n_st19 = min(int(2.2 * sr), len(t_full) - idx_s19)
if n_st19 > 0:
    ts19 = np.linspace(0, n_st19 / sr, n_st19, endpoint=False)
    crank = np.sin(2 * np.pi * (145.0 + 35.0 * np.sin(2 * np.pi * 5.2 * ts19)) * ts19)
    crank_pulse = np.maximum(0.0, np.sin(2 * np.pi * 5.2 * ts19)) ** 1.5
    engine_track[idx_s19:idx_s19 + n_st19] += crank * crank_pulse * 0.26

idx_rev = int((s19_start + 2.1) * sr)
n_rev = min(int(2.4 * sr), len(t_full) - idx_rev)
if n_rev > 0:
    tr = np.linspace(0, n_rev / sr, n_rev, endpoint=False)
    rev_freq = np.linspace(65.0, 140.0, n_rev)
    rev = (np.sin(2 * np.pi * rev_freq * tr) + 0.45 * np.sin(2 * np.pi * 2 * rev_freq * tr)) * np.sin(np.pi * tr / (n_rev / sr)) * 0.26
    engine_track[idx_rev:idx_rev + n_rev] += rev

# 6. Stinger Horor (Pocong depan tenda S6, Pocong kaca angkot S17)
stinger_track = np.zeros_like(t_full)
for st_time, freq_base, amp_st in [
    (s6_start + 0.15, 44.0, 0.56),
    (s17_start + 0.15, 38.0, 0.70),
]:
    idx_st = int(st_time * sr)
    n_st = min(int(3.6 * sr), len(t_full) - idx_st)
    if n_st > 0:
        ts = np.linspace(0, n_st / sr, n_st, endpoint=False)
        boom = np.sin(2 * np.pi * freq_base * ts) * np.exp(-1.65 * ts) * amp_st
        dissonance = (np.sin(2 * np.pi * 116.5 * ts) + np.sin(2 * np.pi * 123.5 * ts)) * np.exp(-1.15 * ts) * 0.2
        stinger_track[idx_st:idx_st + n_st] += boom + dissonance

# 7. Drone tegang Kawah Putih (Scene 12 sampai akhir)
drone_track = np.zeros_like(t_full)
idx_s12 = int(s12_start * sr)
n_dr = len(t_full) - idx_s12
if n_dr > 0:
    td = np.linspace(0, n_dr / sr, n_dr, endpoint=False)
    drone = (np.sin(2 * np.pi * 50.0 * td) + 0.45 * np.sin(2 * np.pi * 75.0 * td)) * 0.14
    drone *= np.minimum(1.0, td / 1.5)
    drone_track[idx_s12:] += drone

master_sfx = np.clip(wind + tonggeret_track + owl_track + knock_track + engine_track + stinger_track + drone_track, -0.95, 0.95)
pcm_out = (master_sfx * 32767).astype(np.int16).tobytes()

out_sfx_path = r"D:\YT-Horror-25D\public\sfx\ep15_master_sfx.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_sfx_path, "-loglevel", "error"],
    input=pcm_out, check=True
)
print("OK: subtitlesEp15.ts (100% bersih) & ep15_master_sfx.mp3 (+ mesin rusak) siap!")
