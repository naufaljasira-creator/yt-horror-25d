import re, subprocess
import numpy as np

with open(r"D:\YT-Horror-25D\src\scenes\sceneDataEp12.ts", "r", encoding="utf-8") as f:
    ts_text = f.read()

dur_m = re.search(r"EP12_DURATION_SEC\s*=\s*([0-9.]+)", ts_text)
total_dur = float(dur_m.group(1)) if dur_m else 75.0

timings = {}
for m in re.finditer(r"id:\s*(\d+),\s*startSec:\s*([0-9.]+),\s*endSec:\s*([0-9.]+)", ts_text):
    timings[int(m.group(1))] = (float(m.group(2)), float(m.group(3)))

sr = 24000
t_full = np.linspace(0, total_dur, int(sr * total_dur), endpoint=False)
rng = np.random.default_rng(404)

s4_start = timings.get(4, (10.0, 14.0))[0]
s6_start, s6_end = timings.get(6, (18.0, 22.0))
s8_start = timings.get(8, (26.0, 30.0))[0]
s12_end = timings.get(12, (40.0, 44.0))[1]
s15_start = timings.get(15, (50.0, 54.0))[0]
s17_start = timings.get(17, (58.0, 62.0))[0]

# 1. Angin malam kaki Gunung Sumbing
wind_base = rng.normal(0, 1, len(t_full))
wind = np.convolve(wind_base, np.ones(52) / 52.0, mode="same")
wind_gain = np.full_like(t_full, 0.14)
idx_s8, idx_s12 = int(s8_start * sr), int(s12_end * sr)
idx_s15 = int(s15_start * sr)
wind_gain[idx_s8:idx_s12] = 0.28
wind_gain[idx_s15:] = np.linspace(0.24, 0.40, len(t_full) - idx_s15)
wind_env = (0.55 + 0.3 * np.sin(2 * np.pi * 0.08 * t_full) + 0.15 * np.sin(2 * np.pi * 0.2 * t_full)) * wind_gain
wind *= wind_env

# 2. Suara Tonggeret (Cicada) malam hari (selalu hadir, lebih jelas saat outdoor/kilas balik)
cicada_carrier = 0.55 * np.sin(2 * np.pi * 4200 * t_full) + 0.35 * np.sin(2 * np.pi * 4550 * t_full)
cicada_mod = (0.5 + 0.5 * np.sin(2 * np.pi * 14.0 * t_full)) * (0.45 + 0.55 * (np.sin(2 * np.pi * 0.14 * t_full) ** 2))
cicada_env = np.full_like(t_full, 0.036)
cicada_env[idx_s8:idx_s12] = 0.055
cicada_env[idx_s15:] = 0.052
# Redupkan sesaat tepat di stinger Scene 6 agar efek kejutan tetap tajam
idx_s6a = int(max(0.0, s6_start - 0.3) * sr)
idx_s6b = int(min(total_dur, s6_end + 0.5) * sr)
if idx_s6b > idx_s6a:
    cicada_env[idx_s6a:idx_s6b] = 0.008
tonggeret_track = cicada_carrier * cicada_mod * cicada_env

# 3. Suara Burung Hantu (Owl Hooting) sepanjang episode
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
    (3.5, 0.11),
    (14.5, 0.11),
    (s8_start + 1.2, 0.15),
    (s12_end - 2.0, 0.14),
    (s15_start + 1.5, 0.15),
    (total_dur - 5.2, 0.14),
]:
    add_owl_hoot(s_t, vol)

# 4. Suara kertas arsip dibuka (Scene 4) + Stinger Horor saat foto lama identik terungkap (Scene 6)
paper_track = np.zeros_like(t_full)
idx_s4 = int((s4_start + 0.3) * sr)
n_p4 = min(int(1.6 * sr), len(t_full) - idx_s4)
if n_p4 > 0:
    tp = np.linspace(0, n_p4 / sr, n_p4, endpoint=False)
    paper_track[idx_s4:idx_s4 + n_p4] += rng.normal(0, 1, n_p4) * np.exp(-3.2 * tp) * 0.18

idx_s6 = int((s6_start + 0.2) * sr)
n_p6 = min(int(4.2 * sr), len(t_full) - idx_s6)
if n_p6 > 0:
    tr = np.linspace(0, n_p6 / sr, n_p6, endpoint=False)
    boom = np.sin(2 * np.pi * 42.0 * tr) * np.exp(-1.8 * tr) * 0.62
    dissonance = (np.sin(2 * np.pi * 116.5 * tr) + np.sin(2 * np.pi * 123.5 * tr)) * np.exp(-1.1 * tr) * 0.20
    paper_track[idx_s6:idx_s6 + n_p6] += boom + dissonance

# 5. Gema gong jauh tipis saat kilas balik kakek & Pos 3 (Scene 10 & Scene 19)
gong_echo = np.zeros_like(t_full)
for g_time in [timings.get(10, (32.0, 36.0))[0] + 0.5, timings.get(19, (66.0, 70.0))[0] + 0.4]:
    idx_g = int(g_time * sr)
    n_g = min(int(3.8 * sr), len(t_full) - idx_g)
    if n_g > 0:
        tg = np.linspace(0, n_g / sr, n_g, endpoint=False)
        gw = np.sin(2 * np.pi * 50.0 * tg) + 0.45 * np.sin(2 * np.pi * 76.0 * tg)
        gong_echo[idx_g:idx_g + n_g] += gw * np.exp(-1.4 * tg) * 0.24

# 6. Drone reflektif mendalam di penghujung cerita (Scene 17-20)
finale_drone = np.zeros_like(t_full)
idx_s17 = int(s17_start * sr)
n_fd = len(t_full) - idx_s17
if n_fd > 0:
    tf = np.linspace(0, n_fd / sr, n_fd, endpoint=False)
    chord = (
        np.sin(2 * np.pi * 55.0 * tf) +
        0.5 * np.sin(2 * np.pi * 82.4 * tf) +
        0.35 * np.sin(2 * np.pi * 110.0 * tf) +
        0.22 * np.sin(2 * np.pi * 164.8 * tf)
    ) * 0.14
    env_fd = np.minimum(1.0, tf / 2.2) * np.minimum(1.0, (n_fd / sr - tf) / 2.0)
    finale_drone[idx_s17:] += chord * np.maximum(0.0, env_fd)

master_sfx = np.clip(wind + tonggeret_track + owl_track + paper_track + gong_echo + finale_drone, -0.95, 0.95)
pcm_out = (master_sfx * 32767).astype(np.int16).tobytes()

out_sfx_path = r"D:\YT-Horror-25D\public\sfx\ep12_master_sfx.mp3"
subprocess.run(
    ["ffmpeg", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "128k", out_sfx_path, "-loglevel", "error"],
    input=pcm_out, check=True
)
print("OK: ep12_master_sfx.mp3 diperbarui dengan tonggeret & burung hantu!")
