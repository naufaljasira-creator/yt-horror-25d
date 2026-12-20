import os
from collections import deque
from PIL import Image

path = r"D:\YT-Horror-25D\public\ep17_puppets\char_dozer_weak.png"
if os.path.exists(path):
    img = Image.open(path).convert("RGBA")
    w, h = img.size
    px = img.load()
    visited = bytearray(w * h)
    for y in range(int(h * 0.25), h - 1):
        for x in range(1, w - 1):
            idx = y * w + x
            if not visited[idx]:
                r, g, b, a = px[x, y]
                if a > 0 and r >= 235 and g >= 235 and b >= 235:
                    comp = []
                    q = deque([(x, y)])
                    visited[idx] = 1
                    while q:
                        cx, cy = q.popleft()
                        comp.append((cx, cy))
                        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                            if 0 <= nx < w and 0 <= ny < h:
                                nidx = ny * w + nx
                                if not visited[nidx]:
                                    nr, ng, nb, na = px[nx, ny]
                                    if na > 0 and nr >= 230 and ng >= 230 and nb >= 230:
                                        visited[nidx] = 1
                                        q.append((nx, ny))
                    if len(comp) >= 25:
                        for cx, cy in comp:
                            px[cx, cy] = (0, 0, 0, 0)
    img.save(path, "PNG")
    print("OK: Lubang putih pada char_dozer_weak.png berhasil dibersihkan!")
