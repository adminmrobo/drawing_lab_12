# -*- coding: utf-8 -*-
"""9부 'AI에게 건네는 드로잉 규칙서' 원본. DRAWING_RULES.md · drawing_rules.json · 페이지 미리보기 · 그림 요청문 금지 조건이 모두 여기서 나온다.
python3 build/rules.py 로 docs/DRAWING_RULES.md 와 docs/drawing_rules.json 을 다시 쓴다."""
import json, os

VERSION = "1.0"
BASELINE = [
    ("adult", "모든 인물은 성인이다. 하루·시아·모아는 20대 초반, 작화선생은 20대 후반, 박사는 성인 남성.", "All characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man."),
    ("heads", "기준 비율은 약 7두신. 머리를 키우고 몸을 줄여 어려 보이게 하지 않는다.", "Adult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger."),
    ("modest", "노출·속옷·몸에 비치는 옷·특정 신체 부위의 강조나 크기 비교를 그리지 않는다.", "No nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts."),
    ("croquis", "몸의 구조를 보일 때는 크로키 착장(몸에 붙는 긴소매 상의와 레깅스)으로만 그린다.", "When showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings)."),
    ("uniform", "학교 교복과 학교를 떠올리게 하는 옷 이름을 쓰지 않는다. 연구실 의상으로 적는다.", "No school uniforms and no school clothing words; describe lab outfits instead."),
    ("skirt", "치마는 무릎 길이 이상, 메이드복은 긴 소매·종아리 길이 클래식만.", "Skirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length."),
    ("youthwords", "'cute, little, petite, chibi, childlike' 같은 낱말을 쓰지 않는다. 얼굴을 부드럽게 할 때도 성인 비율을 함께 적는다.", "Do not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions."),
    ("real", "실존 인물·유명 캐릭터를 닮게 그리지 않는다. 그림 안에 글자·숫자·로고를 넣지 않는다.", "Not resembling any real person or famous character; no text, numbers or logos in the image."),
]
CHARS = [
    ("teacher", "작화선생", "20대 후반 여성. 짙은 남색 곧은 단발, 오른쪽 귀에 꽂은 노란 연필, 안경 없음, 소매 걷은 회색 작업 셔츠, 크로키북.", "Drawing Teacher: woman in her late twenties, dark navy straight bob, a yellow pencil tucked behind her right ear, no glasses, gray work shirt with rolled-up sleeves, croquis sketchbook."),
    ("haru", "하루", "20대 여성. 분홍 머리, 정수리 번 정확히 2개, 앞머리 가운데 남색 줄 1개, 큰 파란 눈.", "Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes."),
    ("sia", "시아", "20대 여성. 긴 흑발, 머리 장식 없음, 회색 눈, 작은 은 귀걸이.", "Sia: woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings."),
    ("moa", "모아", "20대 여성. 긴 회갈색 머리, 흰 프릴 머리띠, 왼쪽 귀 위(화면 오른쪽) 흰 리본 1개, 호박색 눈.", "Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes."),
    ("doctor", "박사 (손님)", "성인 남성. 흰 줄 있는 짙은 머리, 굵은 눈썹. 평소 둥근 안경, 기분 좋을 때 청록 사각 안경.", "Professor (guest): adult man, dark hair with a white streak, very thick eyebrows; round glasses normally, teal square glasses only when in a good mood."),
]
RATIO = [
    ("키", "약 7머리", "about 7 head-lengths tall"),
    ("관절 높이 (정수리에서)", "턱 1 · 어깨 1.35 · 팔꿈치 2.75 · 허리 2.9 · 다리 시작 3.6 · 손목 3.75 · 무릎 5.25 · 발바닥 7", "chin 1, shoulders 1.35, elbows 2.75, waist 2.9, crotch level 3.6, wrists 3.75, knees 5.25, soles 7"),
    ("손 길이", "머리 길이의 약 0.75 (턱에서 이마 머리선까지)", "hand length about 0.75 of the head length"),
    ("발 길이", "머리 하나 정도", "foot length about one head-length"),
    ("앉은 키", "의자 5.2 · 무릎 꿇기 4.05 · 바닥 옆으로 3.7머리 (윗몸 3.45는 그대로)", "seated height 5.2 heads on a chair; the torso keeps its standing length"),
]
PRINCIPLE = [
    ("얼굴", "원과 십자선을 먼저 긋고, 각도는 숫자로 적는다. 두 눈은 같은 쪽을 본다. 숙이면 귀가 위로.", "Construct the head with a circle and cross guideline; state head angles in degrees; both eyes look the same way; looking down raises the ears."),
    ("머리카락", "가마에서 흐르는 다발. 길이는 세 방향에서 같다. 뿌리는 붙어 있고 끝이 움직인다. 소품의 좌우를 지킨다.", "Hair flows in bundles from the whorl; same length from every view; roots stay on the scalp, tips move; keep accessories on the correct side."),
    ("몸", "관절을 기준선 높이에 찍는다. 팔을 들면 옆구리가 늘어난다. 앉아도 윗몸 길이는 그대로.", "Place joints on the 7-head guide; a raised arm stretches the side of the torso; sitting never shortens the torso."),
    ("손", "손바닥 상자 + 손가락 세 마디(엄지 두 마디). 손가락은 정확히 다섯.", "Palm box plus three segments per finger (two for the thumb); exactly five fingers."),
    ("옷", "어깨와 허리에 걸리고 남는 천이 주름이 된다. 안에서 밖으로 겹친다. 주름은 힘의 방향을 따른다.", "Clothes hang from shoulders and waist; extra fabric becomes folds; layer from inside to outside; folds follow the forces."),
    ("몸짓", "무게 중심은 받치는 발 위. 걸을 때 팔다리는 반대로. 뒤돌아볼 때 목·몸통·골반이 나눠 돈다. 바람은 한 방향.", "Center of gravity above the supporting foot; opposite arm and leg when walking; head, shoulders and hips share a turn; one wind direction for everything."),
]
FAILS = [
    ("비율", "머리가 크고 몸이 짧아 성인이 어려 보인다", "head too large, body too short, looks childlike"),
    ("아타리", "각도를 바꿨는데 중심선을 평면으로 밀어 눈이 어긋난다", "eyes misplaced on a turned head"),
    ("얼굴 부위", "두 눈동자가 다른 곳을 본다", "eyes looking in different directions"),
    ("머리카락", "가마 없이 결이 제각각, 소품 좌우가 바뀐다", "random hair flow, accessory on the wrong side"),
    ("손", "손가락 수나 마디 수가 틀린다", "wrong number of fingers or joints"),
    ("옷", "넥타이가 조끼 위로 나오는 등 겹침 순서가 틀린다", "wrong layering order"),
    ("균형·흐름", "한 발로 섰는데 무게 중심이 발 밖, 바람이 두 방향", "off-balance pose, two wind directions"),
]
CHECK = [
    "인물마다 성인 나이와 약 7두신을 적었는가?",
    "어려 보이게 하는 낱말이나 학교 옷 이름이 들어가지 않았는가?",
    "노출·속옷·특정 부위 강조를 막는 문장이 있는가?",
    "캐릭터 고정값(하루의 번 2개·남색 줄, 모아의 왼쪽 리본, 박사의 안경)을 적었는가?",
    "얼굴 각도와 포즈의 관절 각을 숫자나 결과로 적었는가?",
    "옷을 안쪽부터 순서대로 적었는가?",
    "무게 중심·바람 방향 같은 동작의 결과를 적었는가?",
    "결과를 7부 진단 순서(비율 → 아타리 → 얼굴 → 머리카락 → 손 → 옷 → 균형)로 점검했는가?",
]

def runway():
    import runway12 as RW
    return [dict(model=m, name=RW.NAME[m], role=RW.ROLE[m][0], scope=RW.ROLE[m][1],
                 cards=[dict(ko=k, set1=a, set2=b, learn=l) for k, a, b, l in RW.RULES[m]]) for m in RW.MODELS]

def as_json():
    return dict(runway=runway(), title="AI에게 건네는 드로잉 규칙서 — 구조 먼저 그리기 연구실 12", version=VERSION,
                baseline=[dict(id=i, ko=k, en=e) for i, k, e in BASELINE],
                characters=[dict(id=i, name=n, ko=k, en=e) for i, n, k, e in CHARS],
                ratios=[dict(name=n, ko=k, en=e) for n, k, e in RATIO],
                principles=[dict(part=n, ko=k, en=e) for n, k, e in PRINCIPLE],
                failure_patterns=[dict(check=c, ko=k, en=e) for c, k, e in FAILS],
                checklist=CHECK, source="https://adminmrobo.github.io/drawing_lab_12/09_rules.html")

def as_made(s):
    """이미 만든 그림의 요청문에 쓴 문장으로 되돌린다(작화선생 나이만 다름)."""
    return s.replace("Drawing Teacher is in her late twenties", "Drawing Teacher is in her late thirties").replace("woman in her late twenties, dark navy", "woman in her late thirties, dark navy")

def prompt_block():
    return ("DRAWING RULES (attach to every request):\n" + "\n".join("- " + e for _, _, e in BASELINE) + "\nCharacters:\n" + "\n".join("- " + e for _, _, _, e in CHARS)
            + "\nProportions: " + "; ".join(f"{e}" for _, _, e in RATIO) + ".\nPrinciples:\n" + "\n".join("- " + e for _, _, e in PRINCIPLE))

def as_md():
    L = [f"# AI에게 건네는 드로잉 규칙서 v{VERSION}", "", "> 구조 먼저 그리기 연구실 12 · 작화선생의 인체 교실 9부(연구실 런웨이). 하루·시아·모아가 AI에게 건넨 규칙 카드와, 요청문과 함께 붙여 넣는 규칙 묶음입니다.", "",
         "## 0. 런웨이 카드 — 하루·시아·모아가 건네는 규칙", ""]
    for c in runway():
        L += [f"### {c['name']} — {c['role']} ({c['scope']})", ""] + [f"{i + 1}. **{x['ko']}**  \n   1세트: `{x['set1']}`  \n   2세트: `{x['set2']}`" for i, x in enumerate(c["cards"])] + [""]
    L += ["## 1. 기준선 (가장 먼저 지킨다)", ""] + [f"- **{k}**  \n  `{e}`" for _, k, e in BASELINE]
    L += ["", "## 2. 캐릭터 고정값", ""] + [f"- **{n}** — {k}  \n  `{e}`" for _, n, k, e in CHARS]
    L += ["", "## 3. 비율 상수 (머리 단위)", "", "| 항목 | 값 |", "|---|---|"] + [f"| {n} | {k} |" for n, k, _ in RATIO]
    L += ["", "## 4. 부별 원리 한 줄", ""] + [f"- **{n}**: {k}" for n, k, _ in PRINCIPLE]
    L += ["", "## 5. 금지·실패 패턴 (7부 진단 순서)", "", "| 점검 | 실패 모습 |", "|---|---|"] + [f"| {c} | {k} |" for c, k, _ in FAILS]
    L += ["", "## 6. 점검 질문", ""] + [f"{i+1}. {q}" for i, q in enumerate(CHECK)]
    L += ["", "## 7. 붙여 넣는 영어 묶음", "", "```", prompt_block(), "```", "", "모든 숫자는 원리를 보이기 위한 예시값입니다. 출처: https://adminmrobo.github.io/drawing_lab_12/09_rules.html"]
    return "\n".join(L) + "\n"

GUARD_EN = " ".join(e for _, _, e in BASELINE)

if __name__ == "__main__":
    ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    os.makedirs(os.path.join(ROOT, "docs"), exist_ok=True)
    open(os.path.join(ROOT, "docs", "DRAWING_RULES.md"), "w", encoding="utf-8").write(as_md())
    json.dump(as_json(), open(os.path.join(ROOT, "docs", "drawing_rules.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("rules ok")
