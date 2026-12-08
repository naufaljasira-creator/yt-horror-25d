import os, subprocess, math
from collections import deque
import numpy as np
from PIL import Image

# --- A. Bersihkan rongga putih tertutup di char_kakek_pikul.png ---
kakek_path = r"D:\YT-Horror-25D\public\ep8_puppets\char_kakek_pikul.png"
if os.path.exists(kakek_path):
    img = Image.open(kakek_path).convert("RGBA")
    w, h = img.size
    px = img.load()

    # Hapus piksel putih/abu sangat terang di luar zona rambut/kumis kepala
    # Zona wajah/kumis/rambut kakek berada di sekitar x: 35%-68%, y: 0%-28%
    removed = 0
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            in_head_zone = (0.36 * w <= x <= 0.66 * w) and (0.04 * h <= y <= 0.27 * h)
            is_neutral = (max(r, g, b) - min(r, g, b)) <= 22
            if not in_head_zone and is_neutral and r >= 205 and g >= 205 and b >= 205:
                px[x, y] = (0, 0, 0, 0)
                removed += 1

    # Bersihkan sisa pinggiran putih tipis (1px fringe) di sekitar area yang baru dihapus
    fringe = []
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            r, g, b, a = px[x, y]
            if a > 0 and (max(r, g, b) - min(r, g, b)) <= 25 and r >= 185 and g >= 185 and b >= 185:
                in_head_zone = (0.36 * w <= x <= 0.66 * w) and (0.04 * h <= y <= 0.27 * h)
                if not in_head_zone:
                    if (px[x - 1, y][3] == 0 or px[x + 1, y][3] == 0 or
                        px[x, y - 1][3] == 0 or px[x, y + 1][3] == 0):
                        fringe.append((x, y))
    for x, y in fringe:
        px[x, y] = (0, 0, 0, 0)

    img.save(kakek_path, "PNG")
    print(f"OK: Rongga putih char_kakek_pikul.png dibersihkan ({removed + len(fringe)} piksel).")
else:
    print("PERINGATAN: char_kakek_pikul.png tidak ditemukan.")

# --- B. Buat SFX ambience hutan (angin tipis + tonggeret samar + burung hantu pelan) ---
sr = 24000
dur = 24.0
t = np.linspace(0, dur, int(sr * dur), endpoint=False)
rng = np.random.default_rng(42)

# 1. Angin tipis lembut (filtered noise berdenyut pelan)
noise = rng.normal(0, 1, len(t))
# Moving average low-pass sederhana agar jadi desiran angin lembut
kernel = np.ones(45) / 45.0
wind = np.convolve(noise, kernel, mode="same")
wind_env = 0.45 + 0.35 * np.sin(2 * np.pi * 0.12 * t) + 0.2 * np.sin(2 * np.pi * 0.27 * t)
wind = wind * wind_env * 0.28

# 2. Tonggeret / serangga hutan samar (frekuensi tinggi berdenyut halus)
cicada_carrier = (
    0.5 * np.sin(2 * np.pi * 4350 * t) +
    0.3 * np.sin(2 * np.pi * 4620 * t) +
    0.2 * np.sin(2 * np.pi * 5180 * t)
)
cicada_pulse = (0.5 + 0.5 * np.sin(2 * np.pi * 16.0 * t)) * (0.35 + 0.65 * np.sin(2 * np.pi * 0.18 * t) ** 2)
cicada = cicada_carrier * cicada_pulse * 0.032

# 3. Burung hantu samar di kejauhan ("huu... hu-huuu") pada detik ke-4 dan ke-16
owl = np.zeros_like(t)
def add_hoot(start_s, length_s, f_start, f_end, amp):
    idx0 = int(start_s * sr)
    n = int(length_s * sr)
    if idx0 + n > len(t):
        return
    lt = np.linspace(0, length_s, n, endpoint=False)
    freq = np.linspace(f_start, f_end, n)
    phase = 2 * np.pi * np.cumsum(freq) / sr
    env = np.sin(np.pi * lt / length_s) ** 1.6
    owl[idx0:idx0 + n] += np.sin(phase) * env * amp

add_hoot(3.8, 0.55, 430, 390, 0.11)
add_hoot(4.55, 0.25, 410, 395, 0.08)
add_hoot(4.9, 0.85, 405, 355, 0.10)

add_hoot(15.5, 0.50, 420, 385, 0.09)
add_hoot(16.2, 0.22, 400, 385, 0.07)
add_hoot(16.55, 0.90, 395, 345, 0.09)

mix = wind + cicada + owl
mix = np.clip(mix, -0.95, 0.95)
pcm = (mix * 32767).astype(np.int16).tobytes()

out_mp3 = r"D:\YT-Horror-25D\public\sfx\ep8_forest_ambience.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_mp3, "-loglevel", "error"],
    input=pcm, check=True
)
print(f"OK: SFX hutan dibuat -> {out_mp3}")
