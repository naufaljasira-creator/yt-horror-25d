import os, subprocess, wave
import numpy as np

sfx_dir = r"D:\YT-Horror-25D\public\sfx"
sr = 44100

def save_mp3(filename, data):
    wav_path = os.path.join(sfx_dir, filename.replace(".mp3", ".wav"))
    mp3_path = os.path.join(sfx_dir, filename)
    peak = np.max(np.abs(data)) or 1.0
    pcm = np.int16((data / peak) * 30000)
    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-y", "-i", wav_path, "-b:a", "128k", mp3_path, "-loglevel", "error"], check=True)
    os.remove(wav_path)
    print(f"OK: {mp3_path}")

def lowpass(x, alpha):
    y = np.zeros_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += alpha * (x[i] - acc)
        y[i] = acc
    return y

rng = np.random.default_rng(42)

# 1. Ambience angin gunung & gerimis (15 detik, loop)
t = np.linspace(0, 15, sr * 15, endpoint=False)
noise = rng.normal(0, 1, len(t)).astype(np.float32)
wind = lowpass(noise, 0.03) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * t))
rain = lowpass(rng.normal(0, 0.25, len(t)).astype(np.float32), 0.35)
save_mp3("ambience_mountain_storm.mp3", wind * 2.5 + rain * 0.5)

# 2. Langkah kaki di daun kering (6 detik, loop)
dur = 6
n = sr * dur
steps = np.zeros(n, dtype=np.float32)
for sec in np.arange(0.3, dur, 0.72):
    idx = int(sec * sr)
    burst_len = int(0.14 * sr)
    if idx + burst_len < n:
        env = np.hanning(burst_len)
        crunch = rng.normal(0, 1, burst_len) * env
        steps[idx:idx+burst_len] += lowpass(crunch, 0.45)
save_mp3("footsteps_forest_leaves.mp3", steps)

# 3. Keramaian pasar setan samar + denting piring seng (12 detik, loop)
t3 = np.linspace(0, 12, sr * 12, endpoint=False)
murmur = lowpass(rng.normal(0, 1, len(t3)).astype(np.float32), 0.08)
murmur *= (0.5 + 0.5 * np.sin(2 * np.pi * 0.4 * t3) * np.cos(2 * np.pi * 0.17 * t3))
drone = 0.25 * np.sin(2 * np.pi * 110 * t3) + 0.15 * np.sin(2 * np.pi * 165 * t3)
clinks = np.zeros(len(t3), dtype=np.float32)
for sec in [1.4, 3.8, 6.2, 8.9, 10.7]:
    idx = int(sec * sr)
    clen = int(0.25 * sr)
    if idx + clen < len(t3):
        tc = np.linspace(0, 0.25, clen, endpoint=False)
        clinks[idx:idx+clen] += np.exp(-18 * tc) * (np.sin(2 * np.pi * 2450 * tc) + 0.6 * np.sin(2 * np.pi * 3720 * tc)) * 0.35
save_mp3("ghostly_bazaar_crowd.mp3", murmur * 1.8 + drone * 0.4 + clinks)
