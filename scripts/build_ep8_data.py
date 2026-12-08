import os, sys, glob, subprocess
from collections import deque
import numpy as np
from PIL import Image
from faster_whisper import WhisperModel

wav_full = sys.argv[1]
wav_rel = sys.argv[2]
folder = r"D:\YT-Horror-25D\public\ep8_puppets"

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

pose_map = {
    "sheet_umang": ["umang_idle", "umang_walk", "umang_alert", "umang_shock"],
    "sheet_ambon": ["ambon_idle", "ambon_walk", "ambon_panic", "ambon_worried"],
    "sheet_arif": ["arif_idle", "arif_walk", "arif_tired", "arif_scared"],
    "sheet_engkoh": ["engkoh_idle", "engkoh_walk", "engkoh_pain", "engkoh_scared"],
    "sheet_ep8_npcs": ["petani_sinis", "kakek_pikul", "kakek_talk", "kakek_give"],
}

print("\n=== Auto-crop Character Sheet Ep 8 ===")
for fp in glob.glob(os.path.join(folder, "sheet_*.*")):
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
    ("ep8_01_intro_garung", "wide", "Tahun 2014 saat liburan semester, saya bersama sahabat saya Ambon, serta dua pendaki pemula, Arif dan Engkoh, memutuskan mendaki Gunung Sumbing via Garung jalur lama."),
    ("ep8_02_basecamp_sepi", "pan", "Sesampainya di Basecamp Garung, suasana terasa agak janggal karena sepi sekali, tidak ada satu pun rombongan pendaki lain yang naik hari itu."),
    ("ep8_03_ojek_rocky", "push_in", "Keesokan siangnya setelah hujan deras reda, kami naik ojek melewati jalan berbatu terjal menuju Pos 1 di ketinggian 1.900 meter."),
    ("ep8_04_petani_pos1", "pan", "Di dekat gubuk Pos 1, saya menyapa seorang petani bertopi rotan yang sedang mencabut daun bawang, tapi ia hanya melirik kami dengan tatapan sinis tanpa menjawab."),
    ("ep8_05_pos1_to_pos2", "pan", "Perjalanan menuju Pos 2 berjalan sangat lambat karena Arif dan Engkoh masih pemula, dengan formasi Ambon di depan dan saya menjaga di paling belakang."),
    ("ep8_06_pos2_log", "wide", "Setelah tiga jam berjalan, kami tiba di Pos 2 yang ditandai batang pohon besar melintang, lalu sempat makan siang bersama lima pendaki lokal asal Wonosobo."),
    ("ep8_07_to_pos3", "pan", "Selesai melepas lelah, sekitar pukul satu siang kami kembali melanjutkan pendakian menuju Pos 3 dengan jarak yang tetap berdekatan."),
    ("ep8_08_fork_pee", "wide", "Satu jam selepas Pos 2, saya kebelet buang air kecil di dekat persimpangan antara tanjakan curam dan jalur yang melipir ke kiri."),
    ("ep8_09_voice_left", "close_up", "Saya berteriak bertanya ke arah depan, dan terdengar suara yang saya kira milik Ambon menjawab, Ambil kiri, Mang!"),
    ("ep8_10_take_left", "pan", "Begitu selesai, saya langsung melangkah menyusul ke jalur kiri yang jalannya terasa datar."),
    ("ep8_11_no_one", "push_in", "Namun setelah dua puluh menit hingga satu jam berjalan, bayangan Ambon, Arif, dan Engkoh sama sekali tidak terlihat."),
    ("ep8_12_impossible", "close_up", "Padahal tadi di bawah mereka berjalan sangat pelan dan sering berhenti mengatur napas, mustahil mereka bisa melesat sejauh ini."),
    ("ep8_13_smoke_doubt", "dutch", "Saya berhenti menyalakan rokok untuk berpikir, sempat ragu bolak-balik turun dan naik karena merasa ada yang tidak beres dengan jalur ini."),
    ("ep8_14_kakek_appears", "pan", "Tepat saat saya mengisap rokok kedua, seorang kakek tua muncul dari belakang sambil memikul tumpukan kayu bakar dengan bambu dan menenteng kresek hitam."),
    ("ep8_15_kakek_greets", "close_up", "Mau ke mana, Mas? Temannya yang tiga orang itu ya? tanya si kakek ramah, membuat saya sempat lega karena mengira jalur saya benar."),
    ("ep8_16_klobot_oil", "push_in", "Kakek itu lalu duduk menemani saya mengobrol, menawarkan rokok lintingan daun tebu yang ia taburi minyak beraroma menyengat."),
    ("ep8_17_kresek_ubi", "push_in", "Ia bercerita hidup sebatang kara, lalu menyodorkan kresek hitam berisi ubi dan singkong bakar yang anehnya masih mengepulkan asap hangat."),
    ("ep8_18_age_121", "dutch", "Tak terasa waktu berlalu cepat hingga saya pamit menyusul teman-teman, dan sebelum berpisah, kakek itu berujar, Umur saya 121 tahun, Mas."),
    ("ep8_19_give_kresek", "close_up", "Saya tertegun, di usia setua itu, posturnya masih gagah dan tidak bungkuk sama sekali; ia pun menitipkan kresek hitam itu sambil berpesan, Bawa turun ya, Mas."),
    ("ep8_20_valley_cliff", "pull_out", "Kami pun berjalan saling membelakangi, tanpa saya sadari jalur di depan perlahan menghilang ke lembahan gelap, dan sesuatu yang mengerikan tersembunyi di dalam kresek hitam itu."),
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
    "export interface SceneItemEp8 {",
    "  id: number;",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "  visual: string;",
    "  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';",
    "}",
    "",
    f"export const EP8_AUDIO_FILE = '{wav_rel}';",
    f"export const EP8_DURATION_SEC = {total_dur};",
    "",
    "export const sceneDataEp8: SceneItemEp8[] = [",
]
for idx, st, en, txt, vis, cam in scene_timings:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    ts_lines.append(f"  {{ id: {idx}, startSec: {st}, endSec: {en}, text: '{safe}', visual: '{vis}', camera: '{cam}' }},")
ts_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp8.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

sub_lines = [
    "export interface SubtitleChunk {",
    "  startSec: number;",
    "  endSec: number;",
    "  text: string;",
    "}",
    "",
    "export const subtitlesEp8: SubtitleChunk[] = [",
]
for st, en, txt in chunks:
    safe = txt.replace("\\", "\\\\").replace("'", "\\'")
    sub_lines.append(f"  {{ startSec: {st}, endSec: {en}, text: '{safe}' }},")
sub_lines.append("];\n")

with open(r"D:\YT-Horror-25D\src\scenes\subtitlesEp8.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(sub_lines))

print(f"OK: sceneDataEp8.ts & subtitlesEp8.ts ({len(chunks)} potongan) siap!")
