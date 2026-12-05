import os, glob
from collections import deque
from PIL import Image

folder = r"D:\YT-Horror-25D\public\ep5_puppets"

pose_names = {
    "sheet_dito": ["dito_idle", "dito_walk", "dito_alert", "dito_run"],
    "sheet_bagas": ["bagas_idle", "bagas_walk", "bagas_point", "bagas_scared"],
    "sheet_rina": ["rina_cold", "rina_walk", "rina_scared", "rina_run"]
}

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

    # Rapikan tepi putih tipis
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

    # Crop ke bounding box karakter supaya posisi/skala rapi
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    return img

for file_path in glob.glob(os.path.join(folder, "sheet_*.*")):
    base_name = os.path.splitext(os.path.basename(file_path))[0]
    if base_name not in pose_names:
        continue
    img = Image.open(file_path)
    w, h = img.size
    mid_x, mid_y = w // 2, h // 2
    quadrants = [(0, 0, mid_x, mid_y), (mid_x, 0, w, mid_y), (0, mid_y, mid_x, h), (mid_x, mid_y, w, h)]
    for idx, box in enumerate(quadrants):
        out_name = f"char_{pose_names[base_name][idx]}.png"
        remove_white_bg(img.crop(box)).save(os.path.join(folder, out_name), "PNG")
        print(f"OK: {out_name}")
