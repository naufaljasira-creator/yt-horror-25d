import os, glob
from collections import deque
from PIL import Image

folder = r"D:\YT-Horror-25D\public\ep13_puppets"

def remove_white_bg(img, threshold=232, clean_small_holes=False):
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

    # Opsional: bersihkan celah putih tertutup di bagian bawah (sela kaki)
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

print("=== Auto-crop Sheet Baru Ep 13 ===")
jd_names = ["char_jejen_idle.png", "char_dozer_idle.png", "char_jejen_sit.png", "char_dozer_sit.png"]
for fp in glob.glob(os.path.join(folder, "sheet_ep13_jejen_dozer.*")):
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        remove_white_bg(img.crop(box), clean_small_holes=True).save(os.path.join(folder, jd_names[idx]), "PNG")
        print(f"OK Crop: {jd_names[idx]}")

sit_names = ["char_des_sit.png", "char_hendra_sit.png", "char_doni_sit.png", "char_sunanto_sit.png"]
for fp in glob.glob(os.path.join(folder, "sheet_ep13_sit_gang.*")):
    img = Image.open(fp)
    w, h = img.size
    mx, my = w // 2, h // 2
    for idx, box in enumerate([(0, 0, mx, my), (mx, 0, w, my), (0, my, mx, h), (mx, my, w, h)]):
        remove_white_bg(img.crop(box), clean_small_holes=True).save(os.path.join(folder, sit_names[idx]), "PNG")
        print(f"OK Crop: {sit_names[idx]}")

sunanto_fp = os.path.join(folder, "char_sunanto_idle.png")
if os.path.exists(sunanto_fp):
    remove_white_bg(Image.open(sunanto_fp), clean_small_holes=True).save(sunanto_fp, "PNG")
    print("OK Clean: char_sunanto_idle.png")
