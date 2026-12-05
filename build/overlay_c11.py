# -*- coding: utf-8 -*-
"""1-1 그림 위에 원·중심선·눈 선 밑그림(분홍)을 겹쳐 그린다. AI가 밑그림 선을 그리지 않아 코드로 넣는다.
python3 build/overlay_c11.py <out 폴더>  (import_images.py 다음에 돌린다)"""
import os, sys
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 400×600 좌표: 원 중심 x·y, 반지름, 눈 선 y, 콧등 x
P = {'haru': (195, 175, 95, 178, 166), 'moa': (205, 182, 100, 185, 192), 'sia': (205, 172, 95, 172, 160), 'teacher': (195, 180, 100, 172, 175)}

def bez(p0, p1, p2, n=40):
    return [((1-t)**2*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0], (1-t)**2*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]) for t in [i/n for i in range(n+1)]]

for k, v in P.items():
    src = Image.open(os.path.join(sys.argv[1], f'c1_1_{k}.png')).convert('RGB').resize((600, 900), Image.LANCZOS)
    cx, cy, r, ey, nx = [x * 1.5 for x in v]
    ov = Image.new('RGBA', src.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov); col = (232, 60, 130, 200); w = 4
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col, width=w); off = nx - cx
    d.line(bez((cx + off * 0.6, cy - r), (nx + off * 0.5, ey), (nx + off * 0.2, cy + r * 1.35)), fill=col, width=w)
    d.line(bez((cx - r, ey - 4), (cx + off * 0.3, ey + r * 0.12), (cx + r, ey - 4)), fill=col, width=w)
    Image.alpha_composite(src.convert('RGBA'), ov).convert('RGB').save(os.path.join(ROOT, 'assets', 'img', f'c1_1_{k}.webp'), quality=86, method=6)
print('overlay 4')
