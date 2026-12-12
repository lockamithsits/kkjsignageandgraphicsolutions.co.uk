"""Optimise raw photos -> AVIF + WebP at 3 widths, EXIF/GPS stripped. Usage: python3 scripts/optimize-images.py RAW_DIR"""
import json, sys, os
from PIL import Image, ImageOps
raw = sys.argv[1]; out = "public/images/gallery"; os.makedirs(out, exist_ok=True)
items = json.load(open("scripts/images.json")); WIDTHS = [480, 800, 1200]
res = []
for it in items:
    im = ImageOps.exif_transpose(Image.open(f"{raw}/raw_{it['n']:02d}.jpg")).convert("RGB")  # fixes rotation, drops EXIF/GPS
    W, H = im.size; ws = [w for w in WIDTHS if w <= W] or [W]
    for w in ws:
        r = im.resize((w, round(H * w / W)), Image.LANCZOS)
        r.save(f"{out}/{it['slug']}-{w}.webp", "WEBP", quality=76, method=6)
        r.save(f"{out}/{it['slug']}-{w}.avif", "AVIF", quality=55, speed=6)
    res.append({**it, "w": W if W <= 1200 else 1200, "h": round(H * min(W, 1200) / W), "widths": ws})
json.dump(res, open("lib/gallery.json", "w"), indent=1)
# social share image (1200x630) from the first van photo
im = ImageOps.exif_transpose(Image.open(f"{raw}/raw_02.jpg")).convert("RGB")
w, h = im.size; nh = round(w * 630 / 1200); top = (h - nh) // 2
im.crop((0, top, w, top + nh)).resize((1200, 630), Image.LANCZOS).save("public/og-image.jpg", "JPEG", quality=80, optimize=True, progressive=True)
print("done", len(res))
