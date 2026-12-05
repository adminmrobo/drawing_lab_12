# -*- coding: utf-8 -*-
"""본문 숫자 검산 — 12 작화선생의 인체 교실. python3 build/check_numbers.py
model.py로 다시 계산한 값이 본문(content_*.py)에 그대로 적혀 있는지 확인한다."""
import math, os, sys, glob
sys.path.insert(0, os.path.dirname(__file__))
import model as m
D = os.path.dirname(__file__)
TXT = "".join(open(f, encoding="utf-8").read() for f in glob.glob(os.path.join(D, "content_*.py"))) + open(os.path.join(D, "build.py"), encoding="utf-8").read()
bad = 0
def chk(label, val, text, d=3):
    global bad
    ok = text in TXT
    s = f"{val:.{d}f}".rstrip("0").rstrip(".") if isinstance(val, float) else str(val)
    print(("OK " if ok else "XX ") + f"{label}: 계산 {s} · 본문 '{text}'")
    if not ok: bad += 1
    return ok
def eq(label, a, b, tol=0.0006):
    global bad
    ok = abs(a - b) <= tol
    print(("OK " if ok else "XX ") + f"{label}: {a:.4f} ≈ {b}")
    if not ok: bad += 1

# 1부
eq("sin30", m.center_shift(30), 0.5); eq("sin45", m.center_shift(45), 0.707); eq("sin60", m.center_shift(60), 0.866); chk("sin45", 0.707, "0.707")
eq("귀 20°", -m.ear_shift(20), 0.308); chk("귀", 0.308, "0.308")
e, q = m.OUTLINE["egg"][1], m.OUTLINE["square"][1]; eq("계란–각진 세 숫자", math.dist(e, q), 0.605, 0.0006); chk("윤곽", 0.605, "0.6 넘게")
eq("이어 그리기 5", m.chain_err(5), 5); eq("기준선 2", m.ref_err(), 2)
eq("대각선 시선", m.GAZE_K * math.cos(math.radians(45)), 0.269); chk("시선", 0.269, "0.269")
eq("짜증 눈썹", m.variant("anger", 0.5)[1], -0.45); eq("짜증 입꼬리", m.variant("anger", 0.5)[2], -0.2); chk("짜증", 0, "눈썹 안쪽 −0.45, 입꼬리 −0.2")
ages = {k: m.look_age(m.youth(*v[1:])) for k, v in m.FACE.items()}
for k, t in [("teacher", "37.5"), ("haru", "27.0"), ("sia", "28.5"), ("moa", "25.9")]:
    eq(k + " 인상 나이", round(ages[k], 1), float(t), 0.001); chk(k, ages[k], t + "세" if k != "teacher" else "37.5")
eq("하루 얼굴 어림", m.youth(*m.FACE["haru"][1:]), 0.69); chk("하루 어림", 0.69, "= 0.69")
eq("두신 5 하루", m.look_age(m.youth(*m.FACE["haru"][1:]), 5), 18.96, 0.001); chk("18.96", 18.96, "18.96세")
eq("얼굴 최대", m.look_age(1), 22); chk("22세", 22, "22세")
eq("모아 홍조 1", round(m.look_age(m.youth(1.5, 0.7, 1.0)), 1), 24.5, 0.001); chk("24.5", 24.5, "24.5세")
eq("나이 차", round(ages["teacher"] - ages["moa"], 1), 11.6, 0.001); chk("11.6", 11.6, "11.6세")
eq("두신 6.5 얼굴 최대", m.look_age(1, 6.5), 20)
# 2부
eq("긴 머리 흔들림", m.sway(2.6, 0.5, m.STIFF["hair"]), 1.04); eq("단발 흔들림", m.sway(0.95, 0.5, m.STIFF["hair"]), 0.38); chk("1.04", 1.04, "1.04")
# 3부
eq("8두신 무릎", m.scaled(5.25, 8), 5.948, 0.001); chk("5.95", 5.95, "5.95"); eq("6.5두신 무릎", m.scaled(5.25, 6.5), 4.901, 0.001); chk("4.90", 4.9, "4.90")
eq("팔 180", m.side_stretch(180), 1.12); eq("팔 90", m.side_stretch(90), 1.06); eq("어깨 180", m.shoulder_rise(180), 0.15)
eq("곧은 고관절", m.hip_height(0, 0), 3.55); eq("넓적다리 30", m.hip_height(30, 0), 3.309); chk("3.309", 3.309, "3.309"); chk("0.241", 0.241, "0.241")
for k, v in [("chair", 5.2), ("kneel", 4.05), ("side", 3.7)]:
    eq("앉은 키 " + k, m.sit_height(m.SIT[k][1]), v)
eq("선 키 비율", m.sit_height(1.75) / 7 * 100, 74.3, 0.05)
# 4부
eq("곧은 손가락", m.tip([0, 0, 0])[1], 0.95); eq("주먹 x", m.tip([90, 90, 60])[0], 0.259); eq("주먹 y", m.tip([90, 90, 60])[1], -0.39); chk("0.39", 0.39, "0.39")
eq("손목 60", math.cos(math.radians(60)), 0.5)
# 5부
eq("솔기 0.3", m.shirt_drop(0.3), 0.15); eq("남는 천 0.3", m.spare(0.3), 0.66); eq("솔기 0.2", m.shirt_drop(0.2), 0.1)
eq("깃 0.7", m.collar_ratio(0.7), 0.8); eq("깃 0.875", m.collar_ratio(0.875), 1.0)
g = m.gaps("knee", "crew"); eq("무릎+종아리 간격", g[2], 0.75); eq("양말–바닥", g[3], 1.0)
g = m.gaps("calf", "crew"); eq("종아리+종아리", g[2], -0.15); chk("−0.15", -0.15, "−0.15")
g = m.gaps("calf", "ankle"); eq("종아리+발목", g[2], 0.4)
eq("세 겹", m.layer_w(3), 0.12); eq("코트 2 어깨", m.coat(2)[0], 0.24); eq("코트 2 손등", m.coat(2)[1], 0.4); eq("코트 3 손등", m.coat(3)[1], 0.6)
eq("주름 0.5", m.folds(0.5), 4); eq("주름 1", m.folds(1.0), 6)
# 6부
eq("팔 150 옆구리", m.side_stretch(150), 1.1); eq("팔 150 어깨", m.shoulder_rise(150), 0.125)
eq("sin10", math.sin(math.radians(10)), 0.174); chk("0.17", 0.17, "0.17머리")
eq("돌아보기 150", sum(x * 10 ** (4 - 2 * i) for i, x in enumerate(m.turn_split(150))), 704040); eq("돌아보기 100 몸통", m.turn_split(100)[1], 30)
eq("보폭", m.stride(), 2.832); chk("2.83", 2.83, "2.83")
eq("휴대폰 시선", math.degrees(math.atan2(1.85, 0.9)), 64.06, 0.01); chk("64", 64, "64°")
eq("바람 머리", m.sway(2.6, 1, m.STIFF["hair"]), 2.08); eq("바람 코트", m.sway(2.0, 1, m.STIFF["coat"]), 0.8)
eq("웅크리기", m.hip_height(*m.SQUAT), 1.544); eq("웅크리기 비율", m.hip_height(*m.SQUAT) / 7 * 100, 22.06, 0.01); chk("1.544", 1.544, "1.544")
print("BAD", bad)
sys.exit(1 if bad else 0)
