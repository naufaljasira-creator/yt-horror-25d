import os, sys, glob, subprocess
from collections import deque
import numpy as np
from PIL import Image
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]
folder = r"D:\YT-Horror-25D\public\ep10_puppets"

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

poses = ["ambon_dance", "cewek_rimba_idle", "cewek_rimba_cliff", "ambon_pull"]
print("\n=== Auto-crop Character Sheet Ep 10 ===")
for fp in glob.glob(os.path.join(folder, "sheet_ep10_new.*")):
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        out_name = f"char_{poses[idx]}.png"
        remove_white_bg(img.crop(box)).save(os.path.join(folder, out_name), "PNG")
        print(f"OK Crop: {out_name}")

SCENES = [
    ("ep10_01_sleep_again", "wide", "Setelah suara pohon tumbang itu, Ambon menyuruh saya kembali tidur sambil membereskan sisa peralatan masak di depan tenda."),
    ("ep10_02_dead_phones", "push_in", "Padahal sebelumnya HP saya, Arif, dan Engkoh semuanya sudah mati total karena kehabisan baterai dan dinginnya suhu gunung."),
    ("ep10_03_alarm_0330", "shake", "Namun tepat pukul setengah empat pagi, alarm dari HP kami yang seharusnya mati itu mendadak berbunyi bersamaan."),
    ("ep10_04_headlamps_on", "wide", "Saya langsung terbangun kaget, dan kejanggalan makin terasa saat saya melihat seluruh headlamp kami di tiap sudut tenda menyala terang dengan sendirinya."),
    ("ep10_05_look_aside", "close_up", "Di bawah sorot cahaya headlamp yang menyala itu, saya menoleh ke samping dan melihat sesuatu yang membuat darah saya berdesir."),
    ("ep10_06_ambon_dance", "push_in", "Ambon sedang duduk sambil menggerak-gerakkan tangan dan kepalanya, menari gemulai seolah mengikuti alunan musik tradisional."),
    ("ep10_07_no_music", "dutch", "Awalnya saya mengira ia memakai headset, tapi tidak ada headset di telinganya, dan music box miliknya pun dalam keadaan mati."),
    ("ep10_08_ambon_wakes", "close_up", "Begitu saya tepuk bahunya, Ambon tersadar sambil bergumam pelan, Enak banget lagunya, Mang, padahal di luar tenda sunyi senyap."),
    ("ep10_09_wake_friends", "pan", "Saya langsung membangunkan Arif dan Engkoh untuk mengalihkan suasana, tapi Ambon malah bercerita tentang kejadian pukul setengah dua dini hari tadi."),
    ("ep10_10_flashback_0130", "wide", "Saat kami semua tertidur, Ambon mengaku didatangi seorang pendaki wanita berambut panjang terurai yang mengenakan topi rimba."),
    ("ep10_11_give_cassava", "pan", "Ia mengobrol cukup lama dengan pendaki itu, bahkan sempat memberinya ubi dan singkong bakar pemberian kakek 121 tahun tadi."),
    ("ep10_12_detail_desc", "close_up", "Ambon menggambarkan penampilannya dengan sangat detail, dari topi rimba, jaket, jam tangan, hingga warna sepatunya, seolah ia benar-benar terpesona."),
    ("ep10_13_summit_prep", "wide", "Saya tidak mau memperpanjang obrolan aneh itu; pukul setengah lima pagi, kami segera bersiap melakukan summit attack menuju puncak."),
    ("ep10_14_umang_leads", "pan", "Kali ini saya mengambil posisi paling depan untuk berjaga-jaga, diikuti Arif, Engkoh, dan Ambon di belakang."),
    ("ep10_15_pasar_watu", "wide", "Kami melangkah pelan melewati jalur sempit Pasar Watu, di sisi kanan menjulang tebing batu curam, sementara di sisi kiri langsung jurang gelap tanpa batas."),
    ("ep10_16_gap_distance", "pan", "Karena kelelahan, jarak kami sempat sedikit merenggang sekitar tujuh hingga delapan meter di tengah kabut tipis dini hari."),
    ("ep10_17_see_woman", "dutch", "Tepat saat melewati sisi jurang di sebelah kiri, langkah saya terhenti, di pinggir jurang sana, saya melihat persis sosok pendaki wanita bertopi rimba yang diceritakan Ambon."),
    ("ep10_18_walk_closer", "push_in", "Ia berdiri sendirian terlalu dekat dengan bibir jurang; mengira ia tersesat atau terkena hipotermia, saya melangkah mendekat sambil bertanya, Mbak, temannya mana?"),
    ("ep10_19_ambon_pulls", "shake", "Namun belum sempat saya menyentuhnya, Ambon tiba-tiba berlari dari belakang, langsung menarik tubuh saya mundur sambil beristighfar kencang."),
    ("ep10_20_vanished", "pull_out", "Ambon memeluk saya erat sambil menangis gemetar, Jangan, Mang! Lo hampir melangkah ke jurang, dan saat saya menoleh lagi, pendaki wanita itu sudah lenyap tanpa jejak."),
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
    "export interface SceneItemEp10 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP10_AUDIO_FILE = '{wav_rel}';",
    f"export const EP10_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp10: SceneItemEp10[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp10.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp10: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp10.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

# --- GENERATE MASTER SFX EPISODE 10 ---
sr = 24000
t_full = np.linspace(0, total_dur, int(sr * total_dur), endpoint=False)
rng = np.random.default_rng(202)

s3_start, s3_end = scene_timings[2][1], scene_timings[2][2]
s6_start, s8_end = scene_timings[5][1], scene_timings[7][2]
s15_start = scene_timings[14][1]
s17_start = scene_timings[16][1]
s19_start, s19_end = scene_timings[18][1], scene_timings[18][2]

# 1. Angin gunung dingin (menguat di punggungan Pasar Watu & tepi jurang S15-20)
wind_base = rng.normal(0, 1, len(t_full))
wind = np.convolve(wind_base, np.ones(45) / 45.0, mode="same")
wind_gain = np.full_like(t_full, 0.24)
idx_s15 = int(s15_start * sr)
wind_gain[idx_s15:] = np.linspace(0.24, 0.48, len(t_full) - idx_s15)
wind_env = (0.55 + 0.3 * np.sin(2 * np.pi * 0.09 * t_full) + 0.15 * np.sin(2 * np.pi * 0.24 * t_full)) * wind_gain
wind = wind * wind_env

# 2. Tonggeret samar (hening total saat Ambon menari S6-8 & saat puncak/jurang S15-20)
cicada = (0.5 * np.sin(2 * np.pi * 4300 * t_full) + 0.3 * np.sin(2 * np.pi * 4600 * t_full))
cicada *= (0.5 + 0.5 * np.sin(2 * np.pi * 15.0 * t_full)) * 0.028
cicada_env = np.ones_like(t_full)
cicada_env[int(s6_start * sr):int(s8_end * sr)] = 0.0
cicada_env[idx_s15:] = 0.0
cicada *= cicada_env

# 3. Alarm HP berbunyi serentak di Scene 3 (beep-beep-beep digital)
alarm_track = np.zeros_like(t_full)
for b in range(5):
    b_start = s3_start + 0.35 + b * 0.65
    if b_start + 0.28 >= s3_end + 0.5: break
    idx0 = int(b_start * sr)
    n_b = min(int(0.22 * sr), len(t_full) - idx0)
    if n_b <= 0: break
    tb = np.linspace(0, n_b / sr, n_b, endpoint=False)
    beep = (np.sin(2 * np.pi * 1850 * tb) + 0.4 * np.sin(2 * np.pi * 3700 * tb)) * np.sin(np.pi * tb / (n_b / sr))
    alarm_track[idx0:idx0 + n_b] += beep * 0.18

# 4. Drone tegang rendah saat lihat pendaki di tepi jurang (S17-20) + impact saat ditarik Ambon (S19)
tension_track = np.zeros_like(t_full)
idx_s17 = int(s17_start * sr)
n_tens = len(t_full) - idx_s17
if n_tens > 0:
    tt = np.linspace(0, n_tens / sr, n_tens, endpoint=False)
    drone = (np.sin(2 * np.pi * 55.0 * tt) + 0.5 * np.sin(2 * np.pi * 82.4 * tt)) * 0.16
    drone *= np.minimum(1.0, tt / 2.0) * np.exp(-0.08 * np.maximum(0, tt - (s19_end - s17_start)))
    tension_track[idx_s17:] += drone

idx_s19 = int((s19_start + 0.2) * sr)
n_imp = min(int(1.8 * sr), len(t_full) - idx_s19)
if n_imp > 0:
    ti = np.linspace(0, n_imp / sr, n_imp, endpoint=False)
    whoosh = np.convolve(rng.normal(0, 1, n_imp), np.ones(25) / 25.0, mode="same") * np.exp(-2.8 * ti) * 0.55
    boom = np.sin(2 * np.pi * 42.0 * ti) * np.exp(-3.0 * ti) * 0.6
    tension_track[idx_s19:idx_s19 + n_imp] += whoosh + boom

master_sfx = np.clip(wind + cicada + alarm_track + tension_track, -0.95, 0.95)
pcm_out = (master_sfx * 32767).astype(np.int16).tobytes()

out_sfx_path = r"D:\YT-Horror-25D\public\sfx\ep10_master_sfx.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_sfx_path, "-loglevel", "error"],
    input=pcm_out, check=True
)
print("OK: sceneDataEp10.ts, subtitlesEp10.ts & ep10_master_sfx.mp3 siap!")
