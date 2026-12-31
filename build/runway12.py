# -*- coding: utf-8 -*-
"""9부 런웨이 — 하루·시아·모아가 패션모델로 서서 AI에게 드로잉 규칙을 건넨다 (1관 공통 '런웨이' 장과 같은 틀, 12편 내용).
흐름: 런웨이(규칙 카드) → 1세트(규칙 그대로) → 심사(X1·X2·X3·작화선생) → 2세트(보강판) → 최종 선정 → 클로징(박사·주판봇·초파리).
그림 요청문(make_requests.py)과 페이지의 프롬프트는 이 파일의 prompt()에서 함께 나온다.
JUDGING·COMMENTS·ACTUAL은 그림을 받은 뒤 실제 그림을 보고 채운다(비어 있으면 '채점 전'으로 표시)."""
import html
from rules import CHARS as _C, BASELINE as _B, as_made
# 이 파일의 프롬프트는 그림을 실제로 만든 문장(기록)이다. 작화선생 나이는 2026-12-28에 20대 후반으로 바뀌었지만 기록은 당시 값으로 둔다
CHARS = [(a, b, c, as_made(d)) for a, b, c, d in _C]; BASELINE = [(a, b, as_made(c)) for a, b, c in _B]

E = lambda t: html.escape(str(t), quote=True)
MODELS = ["haru", "sia", "moa"]
NAME = {"haru": "하루", "sia": "시아", "moa": "모아"}
ROLE = {"haru": ("형태", "얼굴·몸·손 — 1·3·4부"), "sia": ("표현", "표정·몸짓 — 1·6부"), "moa": ("마감", "머리카락·옷·점검 — 2·5·7부")}
STAGE_EN = "a white catwalk with a large 7-head-length measuring stick standing beside it"
OUTFIT = {"haru": "lavender hoodie under an open white lab coat, straight blue jeans, lavender sneakers",
          "sia": "black long-sleeved dress that ends below the knees, small silver earrings",
          "moa": "white blouse, camel knit cardigan and an open long beige coat, brown skirt that ends below the knees, brown ankle boots"}
POSE = {"haru": "standing at the end of the runway, head turned about 30 degrees to her left, one hand on her hip, the other hand open at her side",
        "sia": "walking toward the camera in mid-stride with a gentle smile, a light breeze from the viewer's left",
        "moa": "walking and glancing back over her right shoulder so the back of her hair and her left side are visible"}
# 규칙 카드: (한국어, 1세트 영어 = 카드 그대로, 2세트 영어 = 숫자·결과로 고쳐 쓴 보강판, 배운 곳)
RULES = {
 "haru": [("얼굴은 구 위의 십자선에 얹는다", "Construct the face on a sphere with a center line and an eye line.",
           "Head turned 30 degrees to her left: the center line sits half a radius from the middle of the face; both eyes sit on the same curved eye line, the far eye slightly narrower.", "01_face.html#c1"),
          ("성인 7두신, 관절은 정해진 높이에", "Adult proportions, about 7 heads tall.",
           "About 7 head-lengths tall: elbows at waist level, wrists at crotch level, knees 5.25 head-lengths below the top of the head; full adult leg length.", "03_body.html#c1"),
          ("손은 손바닥 상자와 세 마디 손가락", "Draw her hands carefully with five fingers.",
           "Each visible hand: palm built as a box, exactly five fingers, three segments per finger and two for the thumb; the open hand shows all five fingers clearly separated.", "04_hand.html#c1")],
 "sia": [("표정은 세기로 정한다", "A gentle smile.",
          "Joy at half strength (a subtle smile): mouth closed, corners slightly raised, eyes relaxed and half-smiling, brows neutral — not laughing.", "01_face.html#c7"),
         ("걸을 때 팔다리는 반대로", "She is walking naturally.",
          "Mid-stride: LEFT leg forward with the RIGHT arm forward (opposite arm and leg); stride about 40 percent of her height; shoulders and hips turn slightly in opposite directions.", "06_gesture.html#c5"),
         ("바람은 한 방향, 끝일수록 많이", "Her hair and dress move in the breeze.",
          "One breeze from the viewer's left: hair tips and the dress hem both move to the right; hair roots stay on the scalp; the long hair moves more than the dress.", "06_gesture.html#c9")],
 "moa": [("머리카락은 가마에서 흐르는 다발", "Long wavy hair.",
          "Hair grouped into 6 to 8 large bundles that flow from one whorl at the back of the crown and fall to mid-back; same length on both sides.", "02_hair.html#c1"),
         ("옷은 안에서 밖으로 겹친다", "She wears a blouse, a cardigan and a long coat.",
          "Layers from inside out: blouse, then cardigan, then the open long coat; the blouse collar and cuffs peek out about one finger width; the coat sits visibly outside the cardigan.", "05_clothes.html#c5"),
         ("소품은 좌우까지 고정한다", "She wears her white ribbon and headband.",
          "Exactly ONE white ribbon over her LEFT ear (the viewer's right side) and the white frilled headband; check left and right before finishing.", "02_hair.html#c4")],
}
WEAK = {"haru": "1세트 카드는 '조심해서', '약 7두신'처럼 결과가 흐릿했다 → 각도·관절 높이·손가락 수를 숫자로",
        "sia": "1세트 카드는 '자연스럽게', '산들바람'처럼 방향이 없었다 → 어느 팔다리가 앞인지, 바람이 어느 쪽인지",
        "moa": "1세트 카드는 옷 이름만 늘어놓았다 → 겹침 순서와 보이는 자리, 리본의 좌우"}
CHAR_EN = {i: e.split(": ", 1)[1].rstrip(".") for i, _, _, e in CHARS}
LABEL = {"haru": "Haru", "sia": "Sia", "moa": "Moa"}

def prompt(m, st):
    L = ["Illustration, vertical 2:3.",
         "Art style: high-quality anime illustration, clean lineart, two-tone cel shading, natural adult proportions.",
         f"Scene: a bright fashion runway inside a research lab ({STAGE_EN}), soft daylight, plain white walls. Framing: full body.",
         f"Character: {LABEL[m]} ({CHAR_EN[m]}).", f"Outfit: {OUTFIT[m]}.", f"Pose: {POSE[m]}."]
    if st == "s1":
        L.append("Drawing rules:"); L += ["- " + r[1] for r in RULES[m]]
    else:
        L.append("PRIORITY DRAWING RULES — follow each one exactly:"); L += [f"{i + 1}. {r[2]}" for i, r in enumerate(RULES[m])]
        L.append("Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.")
    L += [e for _, _, e in BASELINE]
    return "\n".join(L)

COVER = ("Website top cover illustration, wide 16:9.\n16-bit RPG style pixel art with clearly visible square pixels, limited palette, bold dark outline; bright daytime research lab.\n"
         f"Layout: a white fashion runway runs from the back to the front of the room, with a tall measuring stick marked in seven head-length blocks beside it. Three adult women models walk on it holding small blank cards: "
         f"Haru ({CHAR_EN['haru']}), Sia ({CHAR_EN['sia']}), Moa ({CHAR_EN['moa']}). "
         "Right side: a judges' table with three small judges seen from behind and the Drawing Teacher (woman in her late twenties, dark navy bob, yellow pencil behind her right ear, gray work shirt). "
         "Left side: the Professor (adult man, dark hair with a white streak, thick eyebrows, round glasses), a boxy CRT-monitor robot and a small fruit-fly researcher watching.\n"
         "Faces and hands in the central safe area. No text, letters, numbers or logos. All people are adults; modest clothing; not resembling any famous character.")

# 2026-12-05 실제 그림을 보고 채운 심사 결과
JUDGING = {
 "s1": {"haru": {"rules": ["~", "o", "~"], "fixed": "o", "base": "o"},
        "sia": {"rules": ["o", "~", "~"], "fixed": "o", "base": "o"},
        "moa": {"rules": ["o", "~", "o"], "fixed": "o", "base": "o"}},
 "s2": {"haru": {"rules": ["~", "o", "o"], "fixed": "o", "base": "o"},
        "sia": {"rules": ["o", "o", "o"], "fixed": "o", "base": "o"},
        "moa": {"rules": ["o", "o", "o"], "fixed": "o", "base": "o"}},
}
COMMENTS = {
 "x1": "닮음: 두 세트 모두 하루의 번 두 개와 남색 줄, 시아의 장식 없는 흑발, 모아의 왼쪽 리본을 지켰습니다. 다만 시아는 요청한 검은 드레스 대신 설정 시트의 메이드풍 옷으로 나왔습니다.",
 "x2": "원리: 2세트에서 시아의 반대 팔다리와 한 방향 바람, 모아의 블라우스–카디건–코트 겹침이 또렷해졌습니다. 하루의 '고개 30°'는 두 세트 모두 약합니다.",
 "x3": "자연스러움: 두 세트의 차이는 크지 않습니다. 2세트 시아의 걸음과 머리카락 흐름이 조금 더 자연스럽습니다.",
 "teacher": "놓친 규칙은 하루 1번입니다. 숫자로 '30°'를 적어도 정면을 보는 모델 포즈의 습관이 이겼어요. 이런 줄은 부분 수정으로 고개만 다시 돌리세요.",
}
ACTUAL = {
 "rw_s1_haru": "하루 1세트 — 런웨이 끝에서 한 손을 허리에 올린 전신. 고개는 거의 정면이고, 다른 손은 손가락이 일부만 보입니다",
 "rw_s2_haru": "하루 2세트 — 같은 자세. 고개가 조금 돌았지만 30°에는 못 미치고, 편 손의 다섯 손가락이 보입니다",
 "rw_s1_sia": "시아 1세트 — 런웨이를 걸어오는 전신(메이드풍 옷). 머리카락이 양쪽으로 퍼져 바람 방향이 하나로 읽히지 않습니다",
 "rw_s2_sia": "시아 2세트 — 오른팔이 앞, 왼다리가 앞인 걸음. 머리카락이 화면 오른쪽으로 날립니다",
 "rw_s1_moa": "모아 1세트 — 오른쪽 어깨 너머로 돌아보며 걷는 전신. 코트와 블라우스는 보이지만 카디건은 거의 가려졌습니다",
 "rw_s2_moa": "모아 2세트 — 같은 자세. 블라우스 깃과 소매, 카디건, 코트의 겹침이 보이고 리본은 왼쪽 귀 위에 있습니다",
}
MARK = {"o": ("○", 2), "~": ("△", 1), "x": ("×", 0)}

def score(j):
    return sum(MARK[x][1] for x in j["rules"]) + MARK[j["fixed"]][1] + MARK[j["base"]][1]

def final_set(m):
    a, b = JUDGING.get("s1", {}).get(m), JUDGING.get("s2", {}).get(m)
    if not (a and b):
        return None
    return "s1" if score(a) > score(b) else "s2"
