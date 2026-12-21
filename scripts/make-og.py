"""Draws public/og.png, the 1200x630 card shown when the site is shared.

Run it again after changing public/avatar.jpg or your name:

    python scripts/make-og.py

Needs Pillow (pip install pillow). Uses Impact and Consolas, which ship with Windows;
change FONT_BIG and FONT_SMALL below on another system.
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 630
RED, WHITE, BLACK = (224, 37, 27), (255, 255, 255), (10, 10, 10)
FONT_BIG = "impact.ttf"
FONT_SMALL = "consolab.ttf"

NAME = ["ARNAV", "AGARWAL"]
ROLE = "SOFTWARE DEVELOPER"
LINE = "ANDROID / WEB / DSA IN C"
PLACE = "PUNE, INDIA"

SCALE = 2  # draw large, then shrink, for smooth dots
img = Image.new("RGB", (W * SCALE, H * SCALE), RED)
d = ImageDraw.Draw(img)

# Faint dot grid over the red, as on the loader.
for y in range(0, H * SCALE, 14):
    for x in range(0, W * SCALE, 14):
        d.ellipse((x, y, x + 3, y + 3), fill=(190, 30, 22))

# Halftone portrait on the right: one black dot per cell, bigger where the picture is darker.
avatar = Image.open(ROOT / "public" / "avatar.jpg").convert("L")
CELLS, BOX = 92, 560
avatar = avatar.resize((CELLS, CELLS), Image.LANCZOS)
cell = BOX * SCALE / CELLS
ox, oy = (W - BOX - 40) * SCALE, (H - BOX) // 2 * SCALE
for j in range(CELLS):
    for i in range(CELLS):
        dark = 1 - avatar.getpixel((i, j)) / 255
        r = cell * 0.62 * dark ** 1.4
        if r < 0.6:
            continue
        cx, cy = ox + (i + 0.5) * cell, oy + (j + 0.5) * cell
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=BLACK)

# Text on the left.
big = ImageFont.truetype(FONT_BIG, 130 * SCALE)
small = ImageFont.truetype(FONT_SMALL, 26 * SCALE)
x, y = 60 * SCALE, 130 * SCALE
for word in NAME:
    d.text((x, y), word, font=big, fill=WHITE)
    y += 130 * SCALE
y += 34 * SCALE
d.text((x, y), ROLE, font=small, fill=WHITE)
d.text((x, y + 40 * SCALE), LINE, font=small, fill=WHITE)
d.text((x, 44 * SCALE), PLACE, font=small, fill=WHITE)

img = img.resize((W, H), Image.LANCZOS)
out = ROOT / "public" / "og.png"
img.save(out, optimize=True)
print(f"wrote {out} ({W}x{H})")
