# -*- coding: utf-8 -*-
"""12 작화선생의 인체 교실 — 예시 모형. 실험 패널(panels.js의 M)과 check_numbers.py가 이 값을 함께 쓴다.
길이는 '머리 하나 = 1'(두신 단위). 모든 값은 원리를 보이려고 정한 설명용 예시값이다."""
import math

HEADS = 7
# 3-1 7두신 기준선 (정수리에서 잰 높이, 머리 단위)
LAND = [("정수리", 0.0), ("턱", 1.0), ("어깨", 1.35), ("가슴선(겨드랑이)", 2.0), ("팔꿈치", 2.75), ("허리", 2.9), ("고관절", 3.45),
        ("다리 시작", 3.6), ("손목", 3.75), ("손끝", 4.5), ("무릎", 5.25), ("발목", 6.8), ("발바닥", 7.0)]
SEG = dict(ua=1.4, fa=1.0, hand=0.75, th=1.8, sh=1.55, foot=1.0, torso=2.25)
WIDTH = {"woman": (1.75, 1.15, 1.5), "doctor": (2.0, 1.4, 1.24)}  # 어깨 · 허리 · 골반 너비 (머리 단위)

# 3-1 두신을 바꾸면 목 아래만 늘이거나 줄인다 (머리와 목 1.2는 그대로)
def scaled(L, heads): return L if L <= 1.2 else 1.2 + (L - 1.2) * (heads - 1.2) / 5.8

# 1-1 · 1-6 아타리: 중심선 이동 = sin(돌린 각), 귀 높이 = −sin(위아래 각) × 0.9 (반지름 1)
def center_shift(yaw): return math.sin(math.radians(yaw))
def ear_shift(pitch): return -math.sin(math.radians(pitch)) * 0.9

# 1-2 윤곽 4종 (가로세로비, 턱의 각진 정도, 위 너비 ÷ 턱 너비)
OUTLINE = {"egg": ("계란형", [0.72, 0.2, 1.0]), "round": ("둥근형", [0.9, 0.15, 1.0]), "square": ("각진형", [0.8, 0.8, 1.0]), "slim": ("갸름한 역삼각형", [0.68, 0.45, 1.35])}

# 1-3 눈 그리는 순서: 부위 5개, 한 번 놓을 때 오차 1px
EYE_PARTS = ["윗눈꺼풀 선", "눈동자", "아랫선", "쌍꺼풀·속눈썹", "반짝임"]
def chain_err(n, e=1.0): return n * e        # 앞 부위에 이어 붙이면 오차가 쌓인다(최악)
def ref_err(e=1.0): return 2 * e            # 윗눈꺼풀 선 하나를 기준으로 모두 놓으면 기준 오차 + 자기 오차

# 1-4 눈매 5종 (눈꼬리 기울기 도, 눈 높이 0~1) · 시선 8방향 (눈동자 이동 = 0.38 × 눈 너비)
EYES = {"normal": ("보통", 0, 0.6), "up": ("올라간 눈", 12, 0.55), "down": ("처진 눈", -12, 0.55), "round": ("둥근 눈", 0, 0.85), "narrow": ("가는 눈", 4, 0.3)}
GAZE_K = 0.38
GAZE = [("오른쪽", 0), ("오른쪽 위", 45), ("위", 90), ("왼쪽 위", 135), ("왼쪽", 180), ("왼쪽 아래", 225), ("아래", 270), ("오른쪽 아래", 315)]

# 1-5 입 모양 (가로 폭, 벌림) — 다문 입 (1, 0) 기준
MOUTH = {"a": ("아", 0.9, 0.8), "i": ("이", 1.15, 0.25), "u": ("우", 0.55, 0.35), "e": ("에", 1.0, 0.5), "o": ("오", 0.7, 0.6)}

# 1-7 표정 9종 (눈 뜨기, 눈썹 안쪽, 입꼬리, 입 벌림)
EXPR = {"joy": ("기쁨", [0.3, 0.1, 0.9, 0.5]), "anger": ("분노", [0.8, -0.9, -0.4, 0.6]), "sad": ("슬픔", [0.4, 0.8, -0.7, 0.2]),
        "surprise": ("놀람", [1.0, 1.0, 0.0, 0.9]), "fear": ("두려움", [0.9, 0.6, -0.4, 0.6]), "disgust": ("싫음", [0.4, -0.4, -0.5, 0.1]),
        "shy": ("수줍음", [0.45, 0.4, 0.35, 0.0]), "sleepy": ("졸림", [0.12, 0.2, 0.0, 0.1]), "neutral": ("무표정", [0.6, 0.0, 0.0, 0.0])}
NINE = ["joy", "anger", "sad", "surprise", "fear", "disgust", "shy", "sleepy", "neutral"]
VARIANT = [("미소", "joy", 0.5), ("폭소", "joy", 1.25), ("짜증", "anger", 0.5), ("격노", "anger", 1.25), ("울먹임", "sad", 0.6), ("오열", "sad", 1.3),
           ("멍함", "surprise", 0.45), ("기겁", "fear", 1.25), ("떨떠름", "disgust", 0.55), ("새침", "shy", 0.6), ("꾸벅꾸벅", "sleepy", 1.3), ("담담", "neutral", 1.0)]
def variant(base, k):
    n = EXPR["neutral"][1]
    v = [n[i] + k * (EXPR[base][1][i] - n[i]) for i in range(4)]
    return [min(1.0, max(-1.0 if i in (1, 2) else 0.0, x)) for i, x in enumerate(v)]

# 1-8 · 3-6 인상 나이 (예시 식): 얼굴 어림 = 0.4 × 눈 크기 몫 + 0.3 × 볼 둥글기 + 0.3 × 홍조
#   눈 크기 몫 = (눈 크기 배율 − 1) ÷ 0.6, 인상 나이 = 29 − 9 × 얼굴 어림 + 4 × (두신 − 7)
def youth(eyeK, cheek, blush): return 0.4 * (eyeK - 1) / 0.6 + 0.3 * cheek + 0.3 * blush
def look_age(y, heads=7): return round(29 - 9 * y + 4 * (heads - 7), 6)
ADULT_MIN = 20
FACE = {"teacher": ("작화선생", 1.0, 0.1, 0.0), "haru": ("하루", 1.45, 0.7, 0.6), "sia": ("시아", 1.4, 0.6, 0.5), "moa": ("모아", 1.5, 0.7, 0.7)}

# 2-2 머리 길이 3종 (정수리에서 끝까지, 머리 단위)
HAIRLEN = {"short": ("턱 길이 단발", 0.95), "mid": ("어깨 길이", 1.4), "long": ("등 가운데 긴 머리", 2.6)}
# 2-3 앞머리 5종 → 인상 (차분함, 활발함, 어른스러움)
BANG = {"straight": ("일자 앞머리", [0.4, 0.5, 0.3]), "side": ("옆으로 넘긴 앞머리", [0.7, 0.3, 0.8]), "center": ("가운데 가르마", [0.7, 0.3, 0.7]),
        "short": ("짧은 앞머리", [0.1, 0.9, 0.2]), "up": ("이마를 드러낸 올림머리", [0.5, 0.6, 0.9])}
# 2-5 · 6-9 끝의 흔들림 = 길이 × 움직임 × (1 − 뻣뻣함)
STIFF = {"hair": 0.2, "coat": 0.6, "skirt": 0.45, "scarf": 0.1}
def sway(L, m, stiff): return L * m * (1 - stiff)

# 3-3 팔을 들면 늘어나는 옆구리: 옆구리 길이 배율 = 1 + 0.12 × 든 각 ÷ 180, 어깨 높이 = 0.15 × 든 각 ÷ 180
def side_stretch(a): return 1 + 0.12 * a / 180
def shoulder_rise(a): return 0.15 * a / 180
# 3-4 무릎을 굽히면 고관절 높이 = 넓적다리 × cos(넓적다리 각) + 정강이 × cos(정강이 각) + 발목 0.2
def hip_height(th, sh): return SEG["th"] * math.cos(math.radians(th)) + SEG["sh"] * math.cos(math.radians(sh)) + 0.2
# 3-5 앉기 4종 — 앉은 키 = 앉은 자리 높이 + 고관절에서 정수리 3.45
SIT = {"chair": ("의자에 바로 앉기", 1.75), "cross": ("의자에 다리 꼬기", 1.75), "kneel": ("바닥에 무릎 꿇기", 0.6), "side": ("바닥에 옆으로 앉기", 0.25)}
def sit_height(seat): return seat + (7 - 3.55)

# 4 손: 손바닥 1, 가운데 손가락 마디 0.45 · 0.28 · 0.22, 손 길이 = 머리의 0.75
PH = [0.45, 0.28, 0.22]
def tip(b):
    a = x = y = 0.0
    for i in range(3):
        a += b[i]; x += math.sin(math.radians(a)) * PH[i]; y += math.cos(math.radians(a)) * PH[i]
    return x, y
HAND_POSE = ["펴기", "주먹", "가리키기", "브이", "엄지 척", "물건 쥐기", "펜 잡기", "턱 괴기", "손 흔들기", "손가락 꼽기", "컵 받치기", "손등 보이기"]
POSE_VIS = [5, 1, 2, 3, 1, 2, 3, 4, 5, 4, 5, 5]  # 그림에서 따로 보이는 손가락 수 (예시)

# 5-1 셔츠 여유율 → 어깨 솔기 내려옴 = 0.5 × 여유율(머리), 남는 천 = 몸통 둘레 2.2 × 여유율
def shirt_drop(e): return 0.5 * e
def spare(e): return 2.2 * e
# 5-2 겹침 순서 (안 → 밖)
LAYER = ["셔츠", "넥타이", "조끼", "재킷"]
# 5-3 큰 깃: 깃 너비 ÷ 어깨 반폭 0.875
def collar_ratio(w): return w / 0.875
# 5-4 끝선 리듬: 허리(2.9)에서 치마 끝, 양말 끝, 바닥(7.0)
SKIRT = {"knee": ("무릎 길이", 2.35), "below": ("무릎 아래", 2.75), "calf": ("종아리 길이", 3.25), "ankle": ("발목 길이", 3.8)}
SOCK = {"ankle": ("발목 양말", 6.55), "crew": ("종아리 양말", 6.0), "knee": ("무릎 양말", 5.45)}
def gaps(skirt, sock):
    a = 2.9 + SKIRT[skirt][1]; b = SOCK[sock][1]
    return a, b, b - a, 7.0 - b
# 5-5 겹칠 때마다 옷 두께 0.04(머리)씩 바깥으로
def layer_w(n): return 0.04 * n
# 5-6 코트 크기 단계 0~3: 어깨 내려옴 0.12 × s, 소매가 손등을 덮는 비율 = 0.2 × s (손 길이 0.75 기준)
def coat(s): return 0.12 * s, 0.2 * s
# 5-9 주름 개수 = round(2 + 4 × 힘)
def folds(f): return round(2 + 4 * f)

# 6-4 뒤돌아보기: 목 최대 70°, 몸통 비틀기 최대 40°, 나머지는 골반·발
def turn_split(total):
    n = min(total, 70); t = min(total - n, 40); return n, t, total - n - t
# 6-5 걷기: 다리 흔들림 25°, 보폭 = 2 × 다리 길이 3.35 × sin 25°
def stride(a=25): return 2 * (SEG["th"] + SEG["sh"]) * math.sin(math.radians(a))
# 6-10 웅크려 앉기
SQUAT = (85, 40)

def export():
    return dict(LAND=LAND, SEG=SEG, OUTLINE=OUTLINE, EYE_PARTS=EYE_PARTS, EYES=EYES, GAZE=GAZE, GAZE_K=GAZE_K, MOUTH=MOUTH, EXPR=EXPR, NINE=NINE,
                VARIANT=VARIANT, FACE=FACE, ADULT_MIN=ADULT_MIN, HAIRLEN=HAIRLEN, BANG=BANG, STIFF=STIFF, SIT=SIT, PH=PH, HAND_POSE=HAND_POSE,
                POSE_VIS=POSE_VIS, LAYER=LAYER, SKIRT=SKIRT, SOCK=SOCK)

if __name__ == "__main__":
    for k, v in FACE.items(): y = youth(*v[1:]); print(v[0], round(y, 3), round(look_age(y), 1))
    print("youth1 heads7", look_age(1), "heads5 haru", round(look_age(youth(*FACE['haru'][1:]), 5), 2))
    print("sit", {k: round(sit_height(v[1]), 2) for k, v in SIT.items()}, "stride", round(stride(), 3), "squat hip", round(hip_height(*SQUAT), 3))
    print("tip fist", [round(x, 3) for x in tip([90, 90, 60])], "gaps", gaps("calf", "crew"), "turn150", turn_split(150))
