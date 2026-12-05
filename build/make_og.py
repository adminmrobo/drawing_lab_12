# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 12 · 작화선생의 인체 교실 — 공유 미리보기(og) 그림을 만든다. 표지 그림(assets/img/cover_*.webp)이 들어오면 그것을 잘라 쓰고, 없으면 글자+캐릭터로 만든다."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
ITEMS = [("og_index", "cover_index", "구조 먼저 그리기 연구실 12", "작화선생의 인체 교실", ["teacher", "haru", "sia", "moa"]),
 ("og_01", "cover_01", "1부 얼굴", "아타리·눈·입·각도·표정·나이 인상", ["haru", "teacher", "jupanbot"]),
 ("og_02", "cover_02", "2부 머리카락", "가마·길이·앞머리·묶음·움직임", ["moa", "teacher", "fruitfly"]),
 ("og_03", "cover_03", "3부 몸의 비율", "7두신·관절·팔 들기·다리·앉기·나이 저울", ["teacher", "sia", "jupanbot"]),
 ("og_04", "cover_04", "4부 손", "상자·굽힘·손목·포즈 12종", ["teacher", "haru", "doctor"]),
 ("og_05", "cover_05", "5부 옷의 구조", "셔츠·재킷·치마·겹쳐 입기·코트·주름", ["sia", "moa", "teacher"]),
 ("og_06", "cover_06", "6부 몸짓", "돌아보기·걷기·한 발 서기·바람", ["sia", "moa", "doctor"]),
 ("og_07", "cover_07", "7부 실패 사례 실험실", "진단 순서 + 실패 8종", ["fruitfly", "teacher", "jupanbot"]),
 ("og_08", "cover_08", "8부 실전 연습장", "비율 자·표정·겹쳐 입기·균형", ["haru", "sia", "moa"]),
 ("og_09", "cover_09", "9부 AI에게 건네는 드로잉 규칙", "규칙서 · 시험대", ["jupanbot", "teacher", "fruitfly"])]
os.makedirs(os.path.join(ROOT, "assets", "og"), exist_ok=True)
for key, cover, t1, t2, cast in ITEMS:
    cp = os.path.join(ROOT, "assets", "img", cover + ".webp")
    if os.path.exists(cp):
        im = Image.open(cp).convert("RGB"); w, h = im.size; nh = int(w * 630 / 1200)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh)).resize((1200, 630))
    else:
        im = Image.new("RGB", (1200, 630), "#ffffff"); d = ImageDraw.Draw(im)
        for x in range(0, 1200, 40):
            for y in range(0, 630, 40):
                if (x // 40 + y // 40) % 2 == 0: d.rectangle([x, y, x + 39, y + 39], fill="#f3f6fa")
        d.rectangle([0, 0, 1200, 8], fill="#0f8f84")
        d.text((60, 70), t1, font=ImageFont.truetype(F, 58), fill="#16212b")
        d.text((60, 160), t2, font=ImageFont.truetype(F, 36), fill="#0f8f84")
        d.text((60, 560), "안상선 · ahnboat lab", font=ImageFont.truetype(F, 24), fill="#5b6874")
        for i, c in enumerate(cast):
            f = Image.open(os.path.join(ROOT, "assets", "chars", f"{c}_e01.webp")).convert("RGBA").resize((220, 220), Image.NEAREST)
            im.paste(f, (1200 - 60 - 230 * (len(cast) - i), 330), f)
    im.save(os.path.join(ROOT, "assets", "og", key + ".jpg"), quality=82)
print("og done")
