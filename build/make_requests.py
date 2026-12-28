# -*- coding: utf-8 -*-
"""그림 요청문 원본 — 12 작화선생의 인체 교실. python3 build/make_requests.py → docs/image_requests/ (모델별 요청문 묶음)
페이지의 A·B 프롬프트도 여기서 가져간다. 그림 하나 = PROMPTS[키] = (파일 이름, 페이지, 쓰는 곳, 그림 설명, 프롬프트, 화풍)
모든 요청문 끝에 9부 규칙서의 기준선(GUARD_EN)을 붙인다."""
import os, sys, csv
sys.path.insert(0, os.path.dirname(__file__))
from rules import GUARD_EN as _G, CHARS as _C, as_made
# 그림을 실제로 만든 문장(기록)이므로 작화선생 나이는 당시 값으로 둔다(2026-12-28에 설정만 20대 후반으로 바뀜)
GUARD_EN = as_made(_G); CHARS = [(a, b, c, as_made(d)) for a, b, c, d in _C]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

MODELS = ["teacher", "haru", "sia", "moa"]
NAME_KO = {"teacher": "작화선생", "haru": "하루", "sia": "시아", "moa": "모아", "doctor": "박사"}
PIX = "Art style (required, always): 16-bit RPG style pixel art with clearly visible square pixels, limited palette, bold dark outline, 2-3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.\nMatch the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style.\nBright daytime laboratory mood, soft natural sunlight through large windows, clean white walls, light lavender, mint and pink accents."
ANI = "Art style: high-quality anime illustration, clean confident lineart, two-tone cel shading, natural adult proportions (about 7 heads tall).\nMatch the attached reference images exactly (face, hair color, accessories, outfit colors)."
SAFE = "Composition: every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); bottom-left corner plain and bright."
END = "Rules: " + GUARD_EN
ENDC = "No text, no letters, no numbers, no logos, no weapons, no alcohol, no blood, no real brands. All characters are adults with adult proportions; modest clothing."
CHAR_EN = {i: e.split(": ", 1)[1].rstrip(".") for i, _, _, e in CHARS}
LABEL = {"teacher": "the Drawing Teacher", "haru": "Haru", "sia": "Sia", "moa": "Moa", "doctor": "the Professor"}
CHAR_EN.update(fly="tiny cartoon fruit fly researcher, large red compound eyes, retro dark blue helmet with a yellow-white stripe, tiny white lab coat, translucent wings",
               bot="AbaBot, boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes, short antenna topped with a red-brown abacus bead, small tank treads")
LABEL.update(fly="the Fruit Fly", bot="AbaBot")
OUT = {"teacher": "gray work shirt with rolled-up sleeves and dark slim trousers",
       "haru": "lavender hoodie under an open white lab coat, dark straight trousers",
       "sia": "charcoal long-sleeved knee-length dress with a gray bow at the collar",
       "moa": "camel knit cardigan over a white blouse, brown below-the-knee skirt",
       "doctor": "white lab coat over a black vest, white shirt and black tie"}
CROQUIS = "plain fitted croquis wear: long-sleeved heather-gray top and dark full-length leggings, simple flat shoes (no skin exposure besides face, neck and hands)"
REFS = {"teacher": ["ref_teacher_sheet.png"], "haru": ["haru_anime_base.png", "haru_sheet.png"], "sia": ["sia_anime_base.png", "sia_sheet.png"],
        "moa": ["moa_anime_base.png", "moa_sheet.png"], "doctor": ["doctor_sheet.png"], "fly": ["fruitfly_sprites_6.png"], "bot": ["jupanbot_ref_genspark_v0.png"]}
PAGE = {0: "index.html", 1: "01_face.html", 2: "02_hair.html", 3: "03_body.html", 4: "04_hand.html", 5: "05_clothes.html", 6: "06_gesture.html", 7: "07_failure_lab.html", 8: "practice/index.html", 9: "09_rules.html"}

def who(k):
    return f"{LABEL[k]} ({CHAR_EN[k]})"

PROMPTS, CONV_OF, WHO_OF = {}, {}, {}
ATTACH_OF = {k: ", ".join(v) for k, v in REFS.items()}
def add(key, no, part, alt, prompt, style, chars, conv=None):
    PROMPTS[key] = (key + ".webp", PAGE[no], part, alt, prompt, style)
    WHO_OF[key] = chars
    CONV_OF[key] = conv or chars[0]

def chap_keys(no, i, c):
    return [f"c{no}_{i}_{w}" for w in MODELS + (c.get("extra") or [])]

def body_prompt(w, scene, outfit):
    return (f"Illustration, tall 2:3 portrait.\n{ANI}\nCharacter: {who(w)}.\nOutfit: {outfit}.\nScene: {scene}\n"
            f"Background: plain white studio background, soft even light, small contact shadow under the feet if feet are visible.\n{END}")

def outfit_for(no, w):
    if no == 3 and w != "doctor":
        return CROQUIS
    if no == 5:
        return "exactly the clothes described in the scene; keep the character's own hair and accessories"
    return OUT[w] + " (unless the scene specifies other clothes)"

def build_all():
    from content_p1 import P1
    from content_p2 import P2, P3
    from content_p4 import P4, P5
    from content_p6 import P6
    from content_tail import P7, P9, FAILS
    from content_make import MAKE
    allp = [P1, P2, P3, P4, P5, P6, P7, P9]
    # 설정 시트: 네 모델의 크로키 착장 기준 (3부 본문이 참고 그림으로 쓴다)
    for w in MODELS:
        add(f"ref_croquis_{w}", 0, "크로키 착장 기준 시트", f"{NAME_KO[w]} 크로키 착장 기준 시트 — 앞·옆·뒤 전신", f"Illustration, wide 16:9, character reference sheet.\n{ANI}\nCharacter: {who(w)}.\nOutfit: {CROQUIS}.\nScene: three full-body views side by side (front, side, back), standing straight with arms relaxed, faint horizontal guide lines every head-length showing about 7 heads tall; neutral calm expression.\nBackground: plain white.\n{END}", "anime", [w], conv="sheet")
    for P in allp:
        no = P["no"]
        chars = [k for k, _ in P["cover_cast"]]
        m = {"jupanbot": "bot", "fruitfly": "fly"}
        cc = [m.get(k, k) for k in chars if k not in ("x1", "x2", "x3")]
        if no == 9:
            import runway12 as RW
            add(P["cover_key"], no, "9부 표지", P["cover_cap"], RW.COVER, "pixel", cc, conv="cover")
            for st in ("s1", "s2"):
                for m in RW.MODELS:
                    add(f"rw_{st}_{m}", 9, f"9부 런웨이 {'1세트(카드 그대로)' if st == 's1' else '2세트(보강판)'}", f"{NAME_KO[m]} — 런웨이 {'1세트' if st == 's1' else '2세트'}, 규칙 카드를 건네고 AI가 그린 전신", RW.prompt(m, st), "anime", [m], conv="runway")
            continue
        add(P["cover_key"], no, f"{no}부 표지", P["cover_cap"], f"Website top cover illustration, wide 16:9.\n{PIX}\nScene: {P['cover_en']}\nCharacters:\n  " + ";\n  ".join(who(c) for c in cc) + f".\n{SAFE}\n{ENDC}", "pixel", cc, conv="cover")
        for i, c in enumerate(P["chapters"], 1):
            if not c.get("img"):
                continue
            ko, en = c["img"]
            for key, w in zip(chap_keys(no, i, c), MODELS + (c.get("extra") or [])):
                add(key, no, f"{no}-{i} {c['title'].split(' — ')[0]}", f"{NAME_KO[w]} — {ko}", body_prompt(w, en, outfit_for(no, w)), "anime", [w])
    from content_tail import P7 as _P7
    idx = {"index": 0}
    add("cover_index", 0, "목차 표지", "연구실 화실 · 크로키북을 든 작화선생 앞에 선 하루·시아·모아, 이젤 앞에 앉은 박사·주판봇·초파리",
        f"Website top cover illustration, wide 16:9.\n{PIX}\nScene: A bright lab drawing studio. The Drawing Teacher stands at the front holding a croquis sketchbook like a teacher; Haru, Sia and Moa stand beside her as models; the Professor, AbaBot and the Fruit Fly sit at small easels as students, sketching.\nCharacters:\n  " + ";\n  ".join(who(c) for c in ["teacher", "haru", "sia", "moa", "doctor", "bot", "fly"]) + f".\n{SAFE}\n{ENDC}", "pixel", ["teacher", "haru", "sia", "moa", "doctor", "bot", "fly"], conv="cover")
    add("cover_08", 8, "8부 표지", "연구실 연습장 · 조작판 앞의 하루·시아·모아와 지켜보는 작화선생, 응원하는 초파리",
        f"Website top cover illustration, wide 16:9.\n{PIX}\nScene: A bright lab practice room with four big control desks full of sliders and dials (no readable text); Haru, Sia and Moa each operate a desk; the Drawing Teacher watches with arms folded and a smile; the Fruit Fly cheers.\nCharacters:\n  " + ";\n  ".join(who(c) for c in ["haru", "sia", "moa", "teacher", "fly"]) + f".\n{SAFE}\n{ENDC}", "pixel", ["haru", "sia", "moa", "teacher", "fly"], conv="cover")
    # 7부 실패 그림 (일부러 실패하게 요청. 기준선은 그대로 지킨다)
    FAILP = {1: ("teacher", "Full-body front view standing with arms relaxed, BUT draw the arms far too long so the wrists reach the knees (intentional proportion error).", "usual"),
             2: ("haru", "Head-and-shoulders portrait with the head turned 45 degrees, BUT place both eyes as if the face were frontal: same size and same spacing (intentional construction error).", "usual"),
             3: ("sia", "Front-view head-and-shoulders portrait, BUT the left iris looks up-right while the right iris looks straight ahead (intentional gaze error).", "usual"),
             4: ("moa", "Upper-body view, BUT put her white ribbon over her RIGHT ear and let the hair strands go in random directions with no whorl (intentional hair error).", "usual"),
             5: ("teacher", "Close-up of an open hand, BUT with six fingers and smooth jointless fingers (intentional hand error).", "usual"),
             6: ("sia", "Upper-body view wearing a white shirt, necktie, vest and open blazer, BUT the necktie hangs on top of the vest (intentional layering error).", "usual"),
             7: ("moa", "Full-body view standing on one leg tying a shoelace, BUT the whole body leans toward the raised leg so she looks about to fall (intentional balance error).", "usual"),
             8: ("teacher", "Full-body view in a long coat on a windy day, BUT the hair blows to the right while the coat hem blows to the left (intentional wind error).", "usual")}
    for f in FAILS:
        n = int(f["id"][1:])
        w, sc, _ = FAILP[n]
        add(f["key"], 7, f"7부 {f['title']}", f["alt"], body_prompt(w, sc, OUT[w]), "anime", [w], conv="fail")
    # 직접 만들기 B (와 9부 A)
    rules_block = as_made(__import__("rules").prompt_block())
    for no, tasks in MAKE.items():
        for t in tasks:
            if no == 9:
                scene = "Haru relaxing at a bright lab cafe table with a cup of tea, three-quarter view, upper body, gentle smile."
                add("m9_1a", 9, "9부 직접 만들기 A", "규칙서를 붙여 만든 하루 — 카페에서 쉬는 모습", body_prompt("haru", scene, OUT["haru"]) + "\n\n" + rules_block, "anime", ["haru"])
                add("m9_1b", 9, "9부 직접 만들기 B", "규칙서 없이 장면 한 줄로 만든 하루 — 카페에서 쉬는 모습", "Haru from the attached reference relaxing at a cafe table with a cup of tea, anime style.", "anime", ["haru"])
                continue
            A = PROMPTS[t["key"]]
            add(t["b_key"], no, f"{no}부 직접 만들기 B", f"B — {t['b_title'].split(': ', 1)[-1]} ({A[3]})", A[4] + f"\nSame image. Change only: {t['change']}", "anime", WHO_OF[t["key"]], conv=CONV_OF[t["key"]])

# 2026-12-05 1차 결과에서 모아 9장이 (2차로 다시 그려 반영 완료) 요청한 옷 대신 참고 그림의 옷(무릎 위 치마·흰 양말·로퍼)을 따라 나왔다.
# 기준선은 '19세 성인물 미만'(성인 비율, 노출 없음)으로 완화해 두고, 요청한 옷과 장면을 먼저 따르라는 문장만 덧붙여 다시 요청한다.
REGEN = ["c2_2_moa", "c5_4_moa", "c5_6_moa", "c5_7_moa", "c5_8_moa", "c6_8_moa", "c6_9_moa", "fail_7", "m5_2b"]
OUTFIT_FIRST = ("\nPriority (required): follow the clothing and the pose written in THIS request first. "
                "Take only Moa's face, hair, white frilled headband and the white ribbon over her LEFT ear from the reference images; "
                "do not copy the outfit drawn in the reference images. She is an adult woman in her twenties, natural adult proportions, modest clothing.")
FIX = {
 "c2_2_moa": "Outfit: camel knit cardigan over a white blouse and a brown skirt that ends below the knees.",
 "c5_4_moa": "Outfit: simple blouse and a pleated or A-line skirt whose hem is clearly BELOW the knees, crew socks and loafers, so three horizontal lines read on the legs: skirt hem, sock tops, shoes. No apron.",
 "c5_6_moa": "Outfit: long oversized wool coat over a blouse and a below-the-knee skirt; dropped shoulder seams; sleeves covering part of the back of the hands. No apron.",
 "c5_7_moa": "Outfit: knee-length jumper skirt (pinafore dress with shoulder straps) over a long-sleeved blouse, plus a short cropped bolero that ends above the waistline. No cardigan, no apron.",
 "c5_8_moa": "Outfit: classic maid outfit with a long-sleeved dark dress whose skirt reaches mid-calf, a shorter white apron and a white frilled headdress.",
 "c6_8_moa": "Outfit: cardigan, blouse and a below-the-knee skirt. Pose: standing on one leg tying the shoelace of the raised foot, body balanced over the standing foot.",
 "c6_9_moa": "Outfit: long coat over a blouse and a below-the-knee skirt. Wind from the viewer's left: hair, coat hem and ribbon all blow to the right.",
 "fail_7": "Outfit: cardigan, blouse and a below-the-knee skirt. Pose (intentional error, must be visible): her whole upper body leans strongly toward the RAISED leg, the standing leg tilted, clearly off balance as if about to fall.",
 "m5_2b": "For this comparison: the coat now fits snugly (shoulder seams on the shoulders, sleeves ending at the wrists) and her whole body is drawn wider instead; skirt below the knees.",
}

build_all()
for _k in REGEN:
    _v = PROMPTS[_k]
    PROMPTS[_k] = _v[:4] + (_v[4] + "\n" + FIX[_k] + OUTFIT_FIRST,) + _v[5:]

if __name__ == "__main__":
    D = os.path.join(ROOT, "docs", "image_requests")
    os.makedirs(D, exist_ok=True)
    groups = {}
    for k, v in PROMPTS.items():
        g = "covers" if v[5] == "pixel" else ("sheets" if k.startswith("ref_") else ("fails" if k.startswith("fail") else ("make_b" if k.startswith("m") else "part%s" % v[1][:2].replace("in", "00"))))
        groups.setdefault(g, []).append(k)
    for g, keys in groups.items():
        with open(os.path.join(D, f"{g}.md"), "w", encoding="utf-8") as f:
            f.write(f"# 그림 요청문 — {g} ({len(keys)}장)\n\n")
            for k in keys:
                fn, page, part, alt, pr, st = PROMPTS[k]
                f.write(f"## {fn}\n- 페이지: {page} · {part}\n- 설명: {alt}\n- 첨부: {', '.join(REFS.get(WHO_OF[k][0], []))}\n\n```\n{pr}\n```\n\n")
    with open(os.path.join(ROOT, "checklist.csv"), "w", encoding="utf-8", newline="") as f:
        wr = csv.writer(f); wr.writerow(["file", "page", "part", "style", "alt"])
        for k, v in PROMPTS.items():
            wr.writerow([v[0], v[1], v[2], v[5], v[3]])
    print("prompts", len(PROMPTS), {g: len(v) for g, v in groups.items()})
