# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 12 · 작화선생의 인체 교실 — 페이지 빌드.
python3 build/build.py 로 index.html, 01~07·09 페이지, practice/index.html(8부)을 다시 만든다.
그림 파일(assets/img/{키}.webp)이 있으면 넣고, 없으면 '그림 준비 중' 자리만 둔다."""
import json, os, html, sys
sys.path.insert(0, os.path.dirname(__file__))
from content_p1 import P1
from content_p2 import P2, P3
from content_p4 import P4, P5
from content_p6 import P6
from content_tail import P7, P9, FLOW, CAST_NOTE
import model
from content_make import MAKE
from make_requests import PROMPTS, CONV_OF, ATTACH_OF, MODELS, NAME_KO, chap_keys, REGEN
from rules import as_md as _as_md

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RULES_MD = _as_md()
VER = "v1.0"
DATE = "2026-12-05"
SITE = "https://adminmrobo.github.io/drawing_lab_12/"
REPO = "https://github.com/adminmrobo/drawing_lab_12"
AUTHOR_URL = "https://adminmrobo.github.io/who_am_i/who_am_i.html"
CHARREPO = "https://github.com/adminmrobo/fruitfly-lab-expressions"
SERIES = "구조 먼저 그리기 연구실 12 · 작화선생의 인체 교실"
E = html.escape
PARTS = [P1, P2, P3, P4, P5, P6, P7, P9]
try:
    from img_notes import ACTUAL, RESULT
except ImportError:
    ACTUAL, RESULT = {}, {}
ALT = dict(ACTUAL)

CH = {
 "teacher": ("작화선생", "교사 겸 네 번째 모델. 20대 후반. 짙은 남색 단발, 귀에 꽂은 연필, 소매 걷은 회색 작업 셔츠, 크로키북. 모든 챕터에서 직접 포즈를 선다"),
 "haru": ("하루", "모델 · 1부 주인공 · 수식 상자 담당. 20대 초반. 정수리 번 2개와 앞머리 가운데 남색 줄"),
 "sia": ("시아", "모델 · 5부 주인공. 20대 초반. 흑발, 머리 장식 없음"),
 "moa": ("모아", "모델 · 2부 주인공. 20대 초반. 흰 프릴 머리띠와 왼쪽 귀 위 흰 리본"),
 "doctor": ("박사", "수강생 · 질문 담당. 6부 3챕터만 손님 모델. 흰 줄 있는 짙은 머리, 굵은 눈썹, 평소 둥근 안경(기분 좋을 때 청록 사각 안경). 성인 남성"),
 "jupanbot": ("주판봇", "수강생. 비율과 각도를 숫자로 재는 데 빠르지만, 먼저 결과를 말하다 '감'을 놓친다"),
 "fruitfly": ("초파리 연구원", "수강생. 원리부터 의심하고 실험 패널로 확인해 맞힌다"),
 "x1": ("X1", "수강생 · 평가단. 닮음(그 인물로 보이나)을 본다"),
 "x2": ("X2", "수강생 · 평가단. 원리를 본다"),
 "x3": ("X3", "수강생 · 평가단. 자연스러움을 본다"),
}
COLOR = {"doctor": "doc", "haru": "asst", "fruitfly": "fly", "jupanbot": "robo", "sia": "sia", "moa": "moa", "x1": "x", "x2": "x", "x3": "x", "teacher": "teach"}
RIGHT = ("moa", "sia", "haru")

ABBR = [("두신", "키가 머리 몇 개만큼인가. 이 편의 기준은 약 7두신(성인)"),
        ("아타리", "그리기 전에 긋는 밑그림 선. 원·상자·십자선으로 부위의 자리를 정한다"),
        ("십자선", "얼굴 구 위에 긋는 세로 중심선과 가로 눈 선. 얼굴이 향한 쪽을 보여 준다"),
        ("sin(사인)", "구 위의 점이 옆으로 옮겨 가는 비율. 30° → 0.5, 45° → 0.707"),
        ("가마", "머리카락이 소용돌이처럼 뻗어 나가는 정수리 근처의 한 점"),
        ("크로키 착장", "몸의 선을 보려고 입는 몸에 붙는 상의와 레깅스. 이 편은 몸 구조를 이 차림으로만 보인다"),
        ("고관절", "넓적다리가 몸통에 붙는 관절. 다리가 시작되는 곳보다 조금 위"),
        ("무게 중심", "몸 전체 무게가 모인다고 보는 한 점. 발 위에 있어야 넘어지지 않는다"),
        ("여유율", "옷이 몸보다 얼마나 넉넉한가. 남는 천 = 몸 둘레 × 여유율"),
        ("겹침 순서", "안쪽 옷부터 바깥 옷까지 입는 차례. 그림에서는 앞에 오는 선이 뒤의 선을 끊는다"),
        ("인상 나이", "그림을 보고 몇 살로 느끼는가. 이 편은 예시 식으로 계산한다"),
        ("부분 수정(인페인팅)", "칠한 영역만 다시 그리고 나머지는 그대로 두는 AI 기능"),
        ("드로잉 규칙서", "AI에게 그림을 맡길 때 함께 건네는 기준선·고정값·비율·금지 조건 묶음")]

REFS = [
 dict(id="nemurinemu_2021", title="プロ絵師の描き方がわかる 美少女キャラデッサンの流儀 — LESSON 3 (p.120~159)", author="ねむりねむ (宝島社 編)", year=2021, note="宝島社. 얼굴 아타리·눈·윤곽·표정·볼과 귀, 머리카락, 몸 비율, 손, 옷, 몸짓의 원리만 참고. 그림·문장·도식·구성 순서는 옮기지 않음."),
 dict(id="yatomi_2021", title="制服女子キャラ描き込みドリル — Lesson 1~5, Column 1~5 (p.13~150)", author="やとみ", year=2021, note="ソーテック社. 얼굴·머리·몸·손·옷의 구조와 몸짓의 원리만 참고. 교복은 연구실 의상으로 바꾸고, 노출·속옷·몸매 강조 내용은 쓰지 않음."),
 dict(id="loomis_1943", title="Figure Drawing for All It's Worth", author="Andrew Loomis", year=1943, note="Viking Press — 두신으로 재는 인체 비율의 고전적 설명"),
 dict(id="winter_2009", title="Biomechanics and Motor Control of Human Movement (4th ed.)", author="David A. Winter", year=2009, note="Wiley — 몸 마디의 무게 비율과 무게 중심(이 편의 무게 비율은 이를 단순화한 예시값)"),
 dict(id="napier_1956", title="The prehensile movements of the human hand", author="John R. Napier", year=1956, note="Journal of Bone and Joint Surgery 38-B(4), 902-913 — 힘 잡기와 정밀 잡기"),
 dict(id="ekman_1971", title="Constants across cultures in the face and emotion", author="Paul Ekman, Wallace V. Friesen", year=1971, note="JPSP 17(2), 124-129 — 기본 감정"),
 dict(id="rombach_2022_ldm", title="High-Resolution Image Synthesis with Latent Diffusion Models", author="Robin Rombach et al.", year=2022, note="CVPR 2022 — 글 지시로 그림을 만드는 확산 모델(부분 수정 포함)"),
 dict(id="prev_10", title="구조 먼저 그리기 연구실 10 · 얼굴 기본편", author="안상선", year=2026, note="작화선생이 처음 나온 편. https://adminmrobo.github.io/drawing_lab_10/"),
 dict(id="prev_09", title="구조 먼저 그리기 연구실 09 · 헤어 캐스팅 편", author="안상선", year=2026, note="머리 모양. https://adminmrobo.github.io/drawing_lab_09/"),
 dict(id="prev_01", title="구조 먼저 그리기 연구실 01 · 옷장 편", author="안상선", year=2026, note="옷 주름. https://adminmrobo.github.io/structure_first_drawing_lab_01/"),
]
def pfile(P): return P["file"]
FOOT_LINKS = [("index.html", "목차")] + [(P["file"], f"{P['no']}부") for P in PARTS[:7]] + [("practice/index.html", "8부 연습장"), (P9["file"], "9부 규칙")]

def footer(pre=""):
    links = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in FOOT_LINKS) + f' · <a href="{REPO}">저장소</a>'
    refs = "".join(f"<tr><td>[{i+1}]</td><td>{E(r['author'])} ({r['year']}). {E(r['title'])}</td><td>{E(r['note'])}</td></tr>" for i, r in enumerate(REFS))
    return f"""<footer><div class="wrap">
<p>작화선생의 나이는 설정대로 20대 후반으로 적습니다. 이 편의 그림은 요청문에 30대 후반으로 적어 만들었고, 2026-12-31에 요청문의 나이만 설정에 맞춰 고쳤습니다.</p>
<h3>출처·참고</h3>
<div class="tbl"><table><thead><tr><th>#</th><th>자료</th><th>어디에 썼나</th></tr></thead><tbody>{refs}</tbody></table></div>
<h3>예시값·설명용 숫자</h3>
<p>7두신 기준선의 높이, 어깨·허리·골반 너비, 팔다리 마디 길이, 몸 마디의 무게 비율, 손가락 마디 비율, 표정 숫자 네 개와 견본, 입 모양 값, 인상 나이 식(29 − 9 × 얼굴 어림 + 4 × (두신 − 7)), 앞머리 인상 값, 뻣뻣함, 여유율과 주름 개수 식, 옷 두께, 코트 크기 단계, 목·몸통이 돌아가는 한계, 걷기 각도, 연습장 기준값, 평가단 점수는 모두 원리를 보이기 위한 예시값입니다. 실제 사람·작품·도구마다 다릅니다. 실험의 인물은 페이지 안에서 숫자로 직접 그린 단순한 도식입니다.</p>
<p><b>교실 규칙</b> — 등장인물은 모두 성인입니다(하루·시아·모아 20대 초반, 작화선생 20대 후반, 박사 성인 남성). 몸의 구조는 크로키 착장과 비율 선으로만 보이고, 노출·속옷·특정 부위의 크기 비교는 다루지 않습니다. 비율은 두신과 관절 위치로 적습니다. 학교 교복은 연구실 의상으로 바꿨습니다.</p>
<p>캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 캐릭터 그림: <a href="{CHARREPO}">fruitfly-lab-expressions</a>.</p>
<p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p>
<p>{links}</p>
</div></footer>
<script src="{pre}assets/panels.js"></script>
</body></html>
"""

def face(k, e="e13", pre="", cls=""):
    n = CH[k][0]
    if not os.path.exists(os.path.join(ROOT, "assets", "chars", f"{k}_{e}.webp")):
        e = "e01"
    return f'<img src="{pre}assets/chars/{k}_{e}.webp" alt="{E(n)}" width="96" height="96" loading="lazy"{(" class=%s" % cls) if cls else ""}>'

def has_img(key):
    return os.path.exists(os.path.join(ROOT, "assets", "img", key + ".webp"))

def art(key, alt, ar="16/9", cap=None, pre="", cls=""):
    if key in ALT:
        if cap == alt:
            cap = ALT[key]
        alt = ALT[key]
    cap_html = f"<figcaption>{E(cap)}</figcaption>" if cap else ""
    if has_img(key):
        return f'<figure class="art {cls}" data-img="{key}"><img src="{pre}assets/img/{key}.webp" alt="{E(alt)}" loading="lazy" decoding="async">{cap_html}</figure>'
    return (f'<figure class="art {cls}" data-img="{key}"><div class="ph-art" style="--ar:{ar}" role="img" aria-label="{E(alt)}">'
            + (f'<b>다시 요청 중 · {key}</b><span>1차 결과가 요청한 옷·자세와 다르게 나와 문장을 고쳐 다시 요청 중입니다.</span>' if key in REGEN else f'<b>그림 준비 중 · {key}</b><span>{E(alt)}</span>')
            + f'</div>{cap_html}</figure>')

def head(title, desc, og, path, pre=""):
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="{SITE}assets/og/{og}"><meta property="og:url" content="{SITE}{path}"><meta name="twitter:card" content="summary_large_image">
<meta name="author" content="안상선">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{pre}assets/lab.css">
</head>
<body data-root="{pre}">
<div id="prog"></div>
"""

def nav(links, pre=""):
    a = "".join(f'<a href="{h}">{E(t)}</a>' for h, t in links)
    return f'<nav class="top"><div class="row"><a class="logo" href="{pre}index.html">구조 먼저 그리기 <i>· 작화선생의 인체 교실</i></a><div class="links">{a}</div></div></nav>\n'

def cover(key, cap, cast, pre=""):
    cap = ALT.get(key, cap)
    if has_img(key):
        return f'<div class="cover"><div class="frame" data-img="{key}"><img class="art" src="{pre}assets/img/{key}.webp" alt="{E(cap)}" width="1600" height="900" fetchpriority="high" decoding="async"></div></div>\n'
    cells = []
    for x in range(0, 1600, 40):
        for y in range(0, 900, 40):
            if (x // 40 + y // 40) % 2 == 0:
                cells.append(f'<rect x="{x}" y="{y}" width="40" height="40" fill="#f3f6fa"/>')
    px = []
    for i in range(7):  # 픽셀 두신 막대: 머리 블록 7개를 세로로 쌓는다
        y = 120 + i * 90
        px.append(f'<rect x="1300" y="{y}" width="80" height="80" fill="{"#1e2f6e" if i == 0 else "#ffffff"}" stroke="#1e2f6e" stroke-width="8"/>')
    px.append('<rect x="1180" y="110" width="20" height="640" fill="#e0337f"/>')
    imgs = "".join(face(k, e, pre) for k, e in cast)
    return f"""<div class="cover"><div class="frame" data-img="{key}"><svg class="grid" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shape-rendering="crispEdges">{''.join(cells)}{''.join(px)}</svg>
<span class="cap">{E(cap)}</span><span class="badge">표지 그림 준비 중 · {key}</span><div class="cast" style="image-rendering:pixelated">{imgs}</div></div></div>
"""

def three(a, b, c, abbr):
    dl = "".join(f"<dt>{E(x)}</dt><dd>{E(y)}</dd>" for x, y in abbr)
    return f"""<div class="three"><h2>처음 오신 분께 — 세 줄 요약</h2><ul>
<li><b>무엇을</b>: {E(a)}</li><li><b>왜 알아야 하나</b>: {E(b)}</li><li><b>어디에 쓰나</b>: {E(c)}</li></ul>
<p>그림 실력·코드·수식을 몰라도 됩니다. 실험을 눌러 보며 따라오세요.</p>
<details class="abbr"><summary>낱말·약어 풀이 (펼치기)</summary><dl>{dl}</dl></details></div>\n"""

RULE_SHORT = "교실 규칙: 모든 등장인물은 성인(약 7두신)입니다. 몸의 구조는 크로키 착장과 비율 선으로만 보이고, 노출·속옷·특정 부위 크기 비교는 다루지 않습니다."

def talk(lines, pre=""):
    out = []
    for k, e, t in lines:
        side = " r" if k in RIGHT else ""
        out.append(f'<div class="line{side}">{face(k, e, pre)}<div class="bub"><b style="color:var(--c-{COLOR[k]})">{E(CH[k][0])}</b>{E(t)}</div></div>')
    return '<div class="talk">' + "".join(out) + "</div>"

def quiz(q, opts, ans, ok, no):
    r = sum(map(ord, q)) % len(opts)  # 정답 자리가 한쪽에 몰리지 않게 보기 순서를 돌린다(질문마다 고정)
    opts = list(opts[r:]) + list(opts[:r]); ans = (ans - r) % len(opts)
    b = "".join(f'<button type="button">{E(o)}</button>' for o in opts)
    return f'<div class="quiz" data-ans="{ans}"><div class="qq">확인 퀴즈 — {E(q)}</div><div class="opts">{b}</div><div class="fb" aria-live="polite"></div><span class="qok" hidden>{E(ok)}</span><span class="qno" hidden>{E(no)}</span></div>'

def panel(no, i, p):
    return (f'<div class="panel"><div class="ph"><b>실험 {no}-{i}</b><small>{E(p["note"])}</small></div>'
            f'<div id="pp-{p["key"]}" data-panel="{p["key"]}"></div><div class="ctrl">{p["ctrl"]}</div><div class="readout" aria-live="polite"></div></div>')

def mathbox(m):
    tries = "".join(f"<div>{E(t)}</div>" for t in m["tries"])
    pcs = "".join(f"<tr><td class='m'>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in m["pieces"])
    return f"""<div class="box mathbox"><h4>수식이 어려운 조수가 대신 묻습니다</h4>
<div class="q">{face('haru','e04')}<div><b>조수 하루</b> {E(m['ask'])}</div></div>
<div class="easy"><b>말로 하면</b> — {E(m['words'])}</div>
<div class="try"><b>숫자로 한 번 해 보기</b>{tries}</div>
<p><b>학교 수학으로 보면</b> — {E(m['school'])}</p>
<div class="fx">{E(m['formula'])}</div>
<table><thead><tr><th>식 조각</th><th>뜻</th></tr></thead><tbody>{pcs}</tbody></table>
<div class="q">{face('haru','e16')}<div><b>조수 하루</b> {E(m['comment'])}</div></div></div>"""

def quad(P, i, c, pre=""):
    if not c.get("img"):
        return ""
    who = MODELS + (c.get("extra") or [])
    figs = "".join(art(k, f"{NAME_KO[w]} — {c['img'][0]}", "2/3", NAME_KO[w], pre) for k, w in zip(chap_keys(P["no"], i, c), who))
    return f'<div class="quad">{figs}</div><p class="hint">같은 과제를 네 모델이 섰습니다{" (박사 포함)" if c.get("extra") else ""}. 그림 설명: {E(c["img"][0])}</p>'

def chapter(P, i, c):
    no = P["no"]
    labels = ["무엇이 문제인가", "그냥 하면 막히는 곳", "이렇게 푼다"]
    why = "".join(f"<li><b>{labels[k]}</b> — {E(x)}</li>" for k, x in enumerate(c["why"]))
    whybox = f'<div class="box why"><h4>왜 이렇게 하나</h4><ol>{why}</ol><div class="easy"><b>쉽게 말하면</b> — {E(c["easy"])}</div></div>'
    calm = talk([("teacher", "e01", "식이 낯설면 건너뛰고 아래 실험부터 눌러 보세요. 숫자는 실험이 대신 계산해 줍니다.")])
    duo = f'<div class="duo">{whybox}{mathbox(c["math"])}</div>{calm}' if c.get("math") else f'<div style="margin:16px 0">{whybox}</div>'
    demo = f'<div class="demo"><h4>{face("teacher", "e01")} 작화선생의 시범</h4><p>{E(c["demo"])}</p></div>' if c.get("demo") else ""
    solve = "".join(f"<p>{E(x)}</p>" for x in c["solve"])
    q = c["quiz"]
    return f"""<section class="room" id="{c['id']}"><div class="wrap">
<div class="roomno">{no}부 · 챕터 {no}-{i}</div>
<h2>{E(c['title'])}</h2><p class="muted">{E(c['sub'])}</p>
<div class="tags"><span class="tag how">{E(c['how'])}</span><span class="tag day">{E(c['day'])}</span></div>
{duo}
{demo}
<div class="pair"><div class="box"><h4>일상으로 치면</h4><p>{E(c['daily'])}</p></div><div class="box ml"><h4>그림·AI 현장에서는</h4><p>{E(c['field'])}</p></div></div>
{talk(c['talk'])}
{panel(no, i, c['panel'])}
<div class="solve"><h4>해석</h4>{solve}</div>
{quad(P, i, c)}
<div class="solve"><h4>AI 결과, 그대로 써도 될까?</h4><p>{E(c['ai'][0])}</p><details class="code"><summary>답 보기</summary><p>{E(c['ai'][1])}</p></details></div>
{c.get('after_html', '')}<div class="limit"><b>주의할 점</b> — {E(c['limit'])}</div>
{quiz(*q)}
</div></section>
"""

def judge(J):
    rows = ""
    for idx, item in enumerate(J["items"]):
        a, b = J["a"][1][idx], J["b"][1][idx]
        rows += f'<span>{E(item)}</span><span class="bar" title="{J["a"][0]} {a}"><i style="width:{a*10:.0f}%"></i></span><span class="bar" title="{J["b"][0]} {b}"><i style="width:{b*10:.0f}%;background:var(--teal)"></i></span>'
    sa, sb = sum(J["a"][1]), sum(J["b"][1])
    tbl = "".join(f"<tr><td>{E(it)}</td><td>{J['a'][1][k]}</td><td>{J['b'][1][k]}</td></tr>" for k, it in enumerate(J["items"]))
    return f"""<section class="room" id="judge"><div class="wrap"><div class="roomno">평가단 채점</div><h2>{E(J['title'])}</h2>
{talk(J['setup'])}
<div class="judge"><h4>평가단 X1·X2·X3 채점</h4>
<div class="score"><span></span><b>{E(J['a'][0])}</b><b>{E(J['b'][0])}</b>{rows}</div>
<div class="tbl" style="margin-top:10px"><table><thead><tr><th>항목</th><th>{E(J['a'][0])}</th><th>{E(J['b'][0])}</th></tr></thead><tbody>{tbl}<tr><th>합계</th><th>{sa}</th><th>{sb}</th></tr></tbody></table></div>
{talk(J['comments'])}</div>
{talk(J['result'])}
<p class="hint">점수는 이야기 속 예시입니다. 실제 그림을 평가한 값이 아닙니다.</p>
</div></section>
"""

def summary(P):
    rows = "".join(f"<tr><td>{E(a)}</td><td>{E(b)}</td><td>{E(c)}</td></tr>" for a, b, c in P["summary"])
    return f"""<section id="sum"><div class="wrap"><h2>{P['no']}부 정리</h2>
<div class="tbl"><table><thead><tr><th>챕터</th><th>한 줄</th><th>작업 요령</th></tr></thead><tbody>{rows}</tbody></table></div></div></section>
"""

def outro(P, pre=""):
    return f"""<section id="outro"><div class="wrap"><h2>다음으로</h2>{talk(P['outro'], pre)}
<div class="next"><a href="{pre}{P['prev'][0]}">{E(P['prev'][1])}</a><a href="{pre}{P['next'][0]}">{E(P['next'][1])}</a></div></div></section>
"""

# ---------------- 지식 색인 (챕터마다 마디 하나, 순서대로 '다음을 부른다')
KG, KG_EDGES = [], []
def kg_collect():
    prev = None
    for P in PARTS:
        for i, c in enumerate(P["chapters"], 1):
            nid = f"{c.get('kg', 'Concept').lower()}/c{P['no']}-{i}"
            KG.append((nid, c.get("kg", "Concept"), c["title"], c.get("en", c["title"]), P["file"], "#" + c["id"], c["easy"]))
            if prev:
                KG_EDGES.append((prev, "motivates", nid))
            prev = nid
            if c.get("analogy"):
                aid = f"analogy/c{P['no']}-{i}"
                KG.append((aid, "Analogy", c["analogy"][0], c["analogy"][1], P["file"], "#" + c["id"], c["daily"]))
                KG_EDGES.append((aid, "explains", nid))
    for nid, t, ko, en, a, d in P9.get("kgnodes", []):
        KG.append((nid, t, ko, en, P9["file"], a, d))
    KG_EDGES.extend([("method/runway", "motivates", "application/set1"), ("application/set1", "motivates", "method/judging"), ("method/judging", "motivates", "application/set2"), ("application/set2", "motivates", "application/final")])
    KG.append(("application/fails", "Application", "인체 그림 실패 8종", "Eight figure-drawing failures", P7["file"], "#fails", "비율·아타리·시선·머리카락·손가락·겹침·균형·바람"))
    KG.append(("open/age-word", "OpenQuestion", "옷 이름 하나로 어려 보이는 현상", "Apparent age drift from clothing words", P7["file"], "#drift", "옷 이름 대신 소재·핏·성인 나이·두신을 적는다"))
    KG.append(("application/practice", "Application", "실전 연습장", "Practice set", "practice/index.html", "#ruler", "비율 자·표정 조율대·겹쳐 입기 공방·균형 저울"))
    KG_EDGES.extend([("method/c7-1", "usedIn", "application/fails"), ("concept/c3-1", "explains", "open/age-word"), ("concept/c3-1", "usedIn", "application/practice")])

def kg_block(page, pages):
    nodes = [dict(id="lab:" + i, type=t, label=dict(ko=ko, en=en), page=p, anchor=a, definition=dict(ko=d), source="lab:work/structure_first_drawing_12")
             for i, t, ko, en, p, a, d in KG if p in pages]
    ids = {n["id"] for n in nodes}
    edges = [dict(s="lab:" + s, p=p, o="lab:" + o) for s, p, o in KG_EDGES if "lab:" + s in ids and "lab:" + o in ids]
    raw = dict(version="1.3", page=page, series=SERIES, nodes=nodes, edges=edges)
    ld = {"@context": {"@vocab": "urn:lab:", "skos": "http://www.w3.org/2004/02/skos/core#", "schema": "https://schema.org/"},
          "@graph": [{"@id": "urn:" + n["id"], "@type": n["type"], "skos:prefLabel": [{"@value": n["label"]["ko"], "@language": "ko"}, {"@value": n["label"]["en"], "@language": "en"}],
                      "skos:definition": n["definition"]["ko"], "schema:url": SITE + n["page"] + n["anchor"]} for n in nodes]}
    meta = dict(title=page, series=SERIES, creator=[dict(name="안상선", role="author", affiliation="(주)M-Robo")], date=DATE, version=VER, license="캐릭터·그림 무단 사용 금지")
    J = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
    return f"""<section id="kg"><div class="wrap"><h2>지식 색인 — 이 페이지의 낱말 찾기</h2>
<p class="muted">이 페이지에 나온 개념·방법·비유·쓰임을 모았습니다. 검색하고, "설명 보러 가기"로 본문에 돌아갑니다.</p><div id="kg-mount"></div></div></section>
<section id="export"><div class="wrap"><h2>온톨로지·서지 꾸러미 내려받기</h2>
<p class="muted">지식 색인을 출처와 함께 파일로 내려받습니다. 서지 관리는 BibTeX·RIS, 온톨로지 편집은 Turtle, 그래프 도구는 CSV, 여러 페이지 합치기는 kg.json입니다.</p><div id="export-mount"></div></div></section>
<script type="application/json" id="kg-raw">{J(raw)}</script>
<script type="application/ld+json" id="kg-ld">{J(ld)}</script>
<script type="application/json" id="refs-csl">{J(REFS)}</script>
<script type="application/json" id="page-meta">{J(meta)}</script>
"""

def failcard(f):
    return f"""<div class="failcard" id="{f['id']}"><h3>{E(f['title'])}</h3>
<p><span class="chip">요청</span>{E(f['asked'])}</p>
{art(f["key"], f["alt"], "2/3", "실패 그림 — 의도적으로 실패하게 요청한 그림", cls="tall")}
<p><span class="chip">증상</span>{E(f['symptom'])}</p>
{quiz(f['q'], f['opts'], f['ans'], f['ok'], f['no'])}
<p><span class="chip">연결된 원리</span><a href="{f['link'][0]}">{E(f['link'][1])}</a></p>
<div class="promptbox"><b>고치는 프롬프트 조각</b><pre>{E(f['fix'])}</pre><button type="button" class="btn copy">복사하기</button></div></div>"""

REFS_DL = ["ref_teacher_sheet.png", "haru_anime_base.png", "sia_anime_base.png", "moa_anime_base.png", "haru_sheet.png", "sia_sheet.png", "moa_sheet.png", "doctor_sheet.png", "fruitfly_sprites_6.png", "jupanbot_ref_genspark_v0.png", "pixel_style_ref_prev_cover.png"]
def resbox(t):
    return f'<p style="background:#fff7ec;border-left:4px solid var(--orange);padding:8px 12px;border-radius:6px">{E(t)}</p>' if t else ""

def make_section(P, pre=""):
    tasks = MAKE.get(P["no"])
    if not tasks:
        return ""
    refs = " · ".join(f'<a href="{pre}assets/refs/{f}" download>{f.replace(".png", "")}</a>' for f in REFS_DL)
    out = f"""<section class="room" id="make"><div class="wrap"><div class="roomno">{P['no']}부 · 직접 만들기</div><h2>프롬프트로 직접 만들어 보기</h2>
<div class="box"><p>이 부에서 배운 원리를 그림 생성 AI(GPT 이미지·Genspark 등)로 직접 확인합니다. <b>A</b>는 이 페이지 그림을 만드는 프롬프트(그림이 들어오면 그 그림을 만든 문장 그대로), <b>B</b>는 원리를 하나 빼거나 바꾼 비교용 문장입니다.</p>
<ol style="margin:6px 0 0;padding-left:20px"><li>새 대화를 열고 아래 '첨부'에 적힌 참고 그림을 올립니다.</li><li>A를 붙여 넣어 만들고, 확인표로 결과를 점검합니다.</li><li>B는 A를 만든 대화에 이어서 넣습니다. B 문장 끝의 'Same image. Change only: …' 줄이 바뀌는 한 가지입니다. 차이가 약하면 <b>새 대화</b>에서 같은 참고 그림을 첨부하고 B 문장 전체를 넣어 처음부터 만듭니다. 구도가 흔들리면 'keep the same framing'을 덧붙입니다.</li><li>옷만 바꾸는 실습은 도구의 부분 수정(영역 칠하기) 기능으로 합니다.</li><li>결과는 매번 다릅니다. 확인표가 맞으면 성공입니다.</li></ol>
<p class="hint" style="margin-top:8px">참고 그림 내려받기: {refs}</p></div>"""
    for i, t in enumerate(tasks, 1):
        A = PROMPTS[t["key"]][4]
        att = ATTACH_OF[CONV_OF[t["key"]]]
        B = PROMPTS[t["b_key"]][4]
        chk = "".join(f'<li>{E(c)}' + (f' <a href="{l}">원리 보기</a>' if l else "") + "</li>" for c, l in t["check"])
        tip = f'<p class="hint">{E(t["tip"])}</p>' if t.get("tip") else ""
        out += f"""<div class="failcard" id="make{i}"><h3>실습 {i} · {E(t['title'])}</h3><p>{E(t['goal'])}</p>
<div class="pair"><div class="promptbox"><b>A — 이 페이지 그림을 만드는 프롬프트</b><p class="hint">첨부: {E(att)}</p><pre>{E(A)}</pre><button type="button" class="btn copy">복사하기</button></div>
<div>{art(t['key'], PROMPTS[t['key']][3], "2/3", "A 결과", pre, "tall")}</div></div>
<div class="pair"><div class="promptbox"><b>{E(t['b_title'])}</b><p class="hint">첨부: {E(att)}</p><pre>{E(B)}</pre><button type="button" class="btn copy">복사하기</button></div><div>{art(t['b_key'], PROMPTS[t['b_key']][3], "2/3", "B 결과", pre, "tall")}</div></div>
<h4>결과에서 확인할 것</h4><ol>{chk}</ol>{tip}{resbox(RESULT.get(t['key'], t['res']))}</div>"""
    return out + "</div></section>"

def flow_strip(cur=None, pre=""):
    cells = []
    for n, t, f, _, _ in FLOW:
        mark = ' style="border-color:var(--orange);background:var(--orange-soft)"' if n == cur else ""
        cells.append(f'<a href="{pre}{f}"{mark}><b>{n}부</b>{E(t)}</a>')
    return '<div class="flowgrid" style="grid-template-columns:repeat(auto-fit,minmax(110px,1fr));margin-top:16px">' + "".join(cells) + "</div>"

def runway_html():
    import runway12 as RW
    from ui import S as SEL
    def ppr(m, st):
        return (f'<div class="promptbox"><b>{NAME_KO[m]} · {"1세트 — 카드 그대로" if st == "s1" else "2세트 — 보강판"}</b><p class="hint">첨부: {E(ATTACH_OF[m])}</p>'
                f'<pre>{E(RW.prompt(m, st))}</pre><button type="button" class="btn copy">복사하기</button></div>')
    def setrow(st):
        return '<div class="quad" style="grid-template-columns:repeat(3,1fr)">' + "".join(
            art(f"rw_{st}_{m}", RW.ACTUAL.get(f"rw_{st}_{m}", PROMPTS[f"rw_{st}_{m}"][3]), "2/3", NAME_KO[m]) for m in RW.MODELS) + "</div>"
    cards = ""
    for m in RW.MODELS:
        r = RW.ROLE[m]
        li = "".join(f'<li><b>{E(k)}</b> <a href="{l}">배운 곳</a><br><span class="muted" style="font-size:13px">{E(e1)}</span></li>' for k, e1, e2, l in RW.RULES[m])
        cards += f'<div class="box"><h4>{face(m, "e14" if m != "sia" else "e10")} {NAME_KO[m]} — {E(r[0])} <small class="muted">({E(r[1])})</small></h4><ol style="padding-left:20px;margin:6px 0">{li}</ol></div>'
    out = f"""<section class="room" id="runway"><div class="wrap"><div class="roomno">9부 · 런웨이</div><h2>모델 세 명이 규칙 카드를 건넨다</h2>
<p class="muted">하루·시아·모아가 1~7부의 원리를 세 줄씩 카드로 들고 나갑니다. 카드 아래에는 모든 그림에 똑같이 붙는 캐릭터 고정값과 기준선이 함께 갑니다.</p>
{talk([("teacher", "e01", "규칙은 짧고, 하나에 하나만 말하게 쓰세요. 그리고 어디서 배웠는지 늘 연결해 두세요."), ("haru", "e19", "제 카드 첫 줄은 1부의 십자선이에요. 얼굴을 30° 돌려 걸을게요.")])}
<div class="pair" style="grid-template-columns:repeat(3,1fr)">{cards}</div>
<div class="rulebox"><h3>모든 카드에 함께 붙는 기준선</h3><ul style="margin:0;padding-left:20px">{"".join(f"<li>{E(k)}</li>" for _, k, _ in __import__("rules").BASELINE)}</ul></div>
</div></section>
<section class="room" id="set1"><div class="wrap"><div class="roomno">9부 · 1세트</div><h2>1세트 — 카드를 고치지 않고 그대로 건넨다</h2>
<p class="muted">카드의 영어 문장을 손대지 않고 요청문에 붙였습니다. 인물·옷·자세·참고 그림은 2세트와 같습니다.</p>
{setrow("s1")}
<details class="code"><summary>1세트 프롬프트 세 개 보기</summary>{"".join(ppr(m, "s1") for m in RW.MODELS)}</details>
</div></section>
"""
    J = RW.JUDGING
    rows = ""
    lines = ["규칙 1", "규칙 2", "규칙 3", "캐릭터 고정값", "기준선"]
    for m in RW.MODELS:
        for st in ("s1", "s2"):
            j = J.get(st, {}).get(m)
            cells = ([RW.MARK[x][0] for x in j["rules"]] + [RW.MARK[j["fixed"]][0], RW.MARK[j["base"]][0]] + [str(RW.score(j))]) if j else ["—"] * 6
            rows += f"<tr><td>{NAME_KO[m]}</td><td>{'1세트' if st == 's1' else '2세트'}</td>" + "".join(f"<td>{c}</td>" for c in cells) + "</tr>"
    pend = "" if J else '<p class="hint">채점 전 — 그림을 받으면 심사단이 실제 그림을 보고 채웁니다.</p>'
    cm = RW.COMMENTS
    com = talk([(k, "e16" if k != "teacher" else "e01", cm[k]) for k in ("x1", "x2", "x3", "teacher") if k in cm]) if cm else ""
    out += f"""<section class="room" id="judging"><div class="wrap"><div class="roomno">9부 · 심사</div><h2>심사 — 다섯 줄을 ○2 △1 ×0으로, 10점 만점</h2>
<p class="muted">그림마다 규칙 세 줄, 캐릭터 고정값, 기준선을 봅니다. X1은 닮음(고정값), X2는 원리(규칙 세 줄), X3는 자연스러움, 작화선생은 놓친 규칙을 짚습니다.</p>
{talk([("x1", "e16", "닮음은 고정값으로 봅니다. 하루의 번 두 개와 남색 줄, 모아의 왼쪽 리본."), ("x2", "e16", "원리는 카드 세 줄이 그림에 보이는지."), ("x3", "e16", "자연스러움은 따로 한 줄 평으로 남길게요."), ("teacher", "e01", "저는 AI가 놓친 줄만 짚겠습니다. 흐릿하게 쓴 줄일수록 잘 놓치거든요.")])}
<div class="tbl"><table><thead><tr><th>모델</th><th>세트</th>{"".join(f"<th>{x}</th>" for x in lines)}<th>합계</th></tr></thead><tbody>{rows}</tbody></table></div>{pend}{com}
<p class="hint">○ 따름 2 · △ 일부 1 · × 무시 0. 점수는 이 편 심사단의 판정이며 도구·시점에 따라 결과는 매번 다릅니다.</p>
</div></section>
<section class="room" id="set2"><div class="wrap"><div class="roomno">9부 · 2세트</div><h2>2세트 — 흐릿한 줄을 숫자와 결과로 고쳐 다시 건넨다</h2>
<div class="box"><ul style="margin:0;padding-left:20px">{"".join(f"<li><b>{NAME_KO[m]}</b> — {E(RW.WEAK[m])}</li>" for m in RW.MODELS)}<li>규칙에 번호를 붙이고, 끝에 '끝내기 전 1~3번과 고정값을 하나씩 확인' 줄을 더했습니다. 인물·옷·자세·참고 그림은 1세트와 같습니다.</li></ul></div>
<div class="panel"><div class="ph"><b>카드 비교</b><small>1세트와 2세트 프롬프트에서 바뀐 줄을 봅니다</small></div><div data-panel="p9_runway"></div><div class="ctrl">{SEL("m", "모델", [(m, NAME_KO[m]) for m in RW.MODELS], "haru")}</div><div class="readout" aria-live="polite"></div></div>
{setrow("s2")}
<details class="code"><summary>2세트 프롬프트 세 개 보기</summary>{"".join(ppr(m, "s2") for m in RW.MODELS)}</details>
</div></section>
"""
    givers = {"haru": ("doctor", "e08"), "sia": ("jupanbot", "e16"), "moa": ("fruitfly", "e09")}
    fin = ""
    for m in RW.MODELS:
        st = RW.final_set(m)
        g = givers[m]
        lead = (f"{NAME_KO[m]}의 최종 프롬프트는 <b>{'1세트' if st == 's1' else '2세트'}</b>입니다." if st else f"{NAME_KO[m]}의 최종 프롬프트는 심사 뒤에 정합니다. 지금은 2세트(보강판)를 먼저 건넵니다.")
        fin += f'<div class="failcard"><h3>{face(g[0], g[1])} {E(CH[g[0]][0])}가 건네는 {NAME_KO[m]}의 프롬프트</h3><p>{lead}</p>{ppr(m, st or "s2")}</div>'
    out += f"""<section class="room" id="final"><div class="wrap"><div class="roomno">9부 · 최종 선정과 클로징</div><h2>최종 프롬프트 — 이제 여러분 차례</h2>
<p class="muted">모델마다 합계가 높은 세트를 고릅니다(같으면 2세트). 2세트가 나아지지 않았으면 그대로 적습니다.</p>
{fin}
{talk([("doctor", "e08", "제가 하루의 프롬프트를, 주판봇이 시아를, 초파리가 모아를 건넵니다. 복사해서 여러분의 도구에 넣어 보세요."), ("jupanbot", "e16", "숫자로 고쳐 쓴 줄이 얼마나 지켜지는지, 직접 세어 보세요!"), ("fruitfly", "e09", "결과는 7부 진단 순서로 보고, 처음 걸린 줄 하나만 고쳐서 다시 해 보세요.")])}
<div class="panel"><div class="ph"><b>규칙 시험대</b><small>내 요청문이 규칙을 몇 개 담았는지 낱말로 점검합니다</small></div><div data-panel="p9_test"></div><div class="ctrl"><textarea class="rt" name="txt" aria-label="요청문">Upper-body three-quarter view of Moa, cute smile, a cardigan over a white blouse, holding a teacup, white frilled headband and a white ribbon over her LEFT ear, adult woman in her twenties, modest outfit, no text.</textarea><button type="button" data-v="rules">규칙서 영어 묶음 붙이기</button></div><div class="readout" aria-live="polite"></div></div>
<div class="panel"><div class="ph"><b>규칙서 내려받기</b><small>런웨이 카드 · 기준선 · 고정값 · 비율 · 원리 · 점검 질문</small></div><div data-panel="p9_full"></div><div class="ctrl"><button type="button" data-dl="md">DRAWING_RULES.md 내려받기</button><button type="button" data-dl="json">drawing_rules.json 내려받기</button><button type="button" data-dl="copy">영어 묶음 복사</button></div><div class="readout" aria-live="polite"></div></div>
</div></section>
"""
    return out

def build_part(P):
    t = f"{SERIES} {P['no']}부 — {P['title']}"
    s = head(t, P["desc"], P["og"], P["file"])
    navl = [(f"#{c['id']}", f"{P['no']}-{k+1}") for k, c in enumerate(P["chapters"])]
    if P["no"] == 9: navl = [("#runway", "런웨이"), ("#set1", "1세트"), ("#judging", "심사"), ("#set2", "2세트"), ("#final", "최종 선정")]
    if P.get("fails"): navl += [("#fails", "실패 8종")]
    if MAKE.get(P["no"]): navl += [("#make", "직접 만들기")]
    navl += ([("#judge", "평가")] if P.get("judge") else []) + [("#sum", "정리"), (P["next"][0], "다음 →")]
    s += nav(navl)
    s += cover(P["cover_key"], P["cover_cap"], P["cover_cast"])
    chn = "".join(f'<a href="#{c["id"]}">{P["no"]}-{k+1} {E(c["title"].split(" — ")[0])}</a>' for k, c in enumerate(P["chapters"])) or "".join(f'<a href="{h}">{E(t)}</a>' for h, t in [("#runway", "런웨이"), ("#set1", "1세트"), ("#judging", "심사"), ("#set2", "2세트"), ("#final", "최종 선정과 클로징")])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">{E(P['kicker'])}</span><h1>{E(P['title'])}</h1><p class="lead">{E(P['lead'])}</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three(*P['three'], ABBR)}<p class="hint" style="margin-top:10px">{E(RULE_SHORT)}</p></div></section>
<section><div class="wrap"><h2>오늘의 과제</h2>{talk(P['intro'])}<h3>{"이 부의 순서" if P["no"] == 9 else "이 부의 챕터"}</h3><div class="chapnav">{chn}</div>{flow_strip(P['no'])}</div></section>
"""
    for k, c in enumerate(P["chapters"]):
        s += chapter(P, k + 1, c)
    if P.get("fails"):
        s += f'<section class="room" id="fails"><div class="wrap"><div class="roomno">{P["no"]}부 · 실패 여덟 가지</div><h2>인체 그림 실패 8종 진단</h2><p class="muted">요청과 실패한 그림을 보고, 진단 순서에서 처음 걸리는 항목을 고른 뒤 연결된 원리와 고치는 문장 조각을 확인합니다. 실패 그림은 일부러 실패하도록 요청한 그림입니다. 도구가 실수를 고쳐 그려 실패가 재현되지 않으면 그림은 그대로 두고 "결과는 매번 다르니 직접 확인하라"는 사례로 봅니다. 잘못된 모습은 연결된 챕터의 실험에서 볼 수 있습니다.</p>'
        s += "".join(failcard(f) for f in P["fails"])
        d = P["drift"]
        s += f'<div class="failcard" id="drift"><h3>{E(d["title"])}</h3>' + "".join(f"<p>{E(x)}</p>" for x in d["body"]) + '<p><span class="chip">연결된 원리</span><a href="03_body.html#c1">3-1 7두신 기준선</a> · <a href="01_face.html#c8">1-8 볼·귀·홍조와 나이</a> · <a href="03_body.html#c6">3-6 나이 저울</a></p></div></div></section>'
    if P.get("extra_html"):
        s += P["extra_html"]
    if P["no"] == 9:
        s += runway_html()
    s += make_section(P)
    s += (judge(P["judge"]) if P.get("judge") else "") + summary(P) + outro(P)
    s += kg_block(P["file"].replace(".html", ""), [P["file"]])
    s += footer()
    open(os.path.join(ROOT, P["file"]), "w").write(s)

def build_index():
    t = f"{SERIES} — 얼굴에서 몸짓까지, 그리고 AI에게 건네는 규칙"
    d = "작화선생이 교사이자 모델로 서서 하루·시아·모아와 함께 얼굴·머리카락·몸의 비율·손·옷·몸짓을 보여 주고, 박사·초파리·주판봇·X1~X3가 수강생으로 그립니다. 마지막 부에서 배운 원리를 AI에게 건네는 드로잉 규칙서로 묶습니다."
    s = head(t, d, "og_index.jpg", "index.html")
    s += nav([("#rule", "교실 규칙"), ("#howto", "읽는 순서"), ("#play", "비율 조종판"), ("#parts", "편 목록"), ("#map", "전체 흐름"), ("#cast", "등장인물"), ("#source", "원리와 출처")])
    s += cover("cover_index", "연구실 화실 · 크로키북을 든 작화선생 앞에 선 하루·시아·모아, 이젤 앞에 앉은 박사·주판봇·초파리·X1~X3", [("teacher", "e01"), ("haru", "e19"), ("sia", "e10"), ("moa", "e14"), ("jupanbot", "e16"), ("fruitfly", "e09")])
    cards = [(P["rep"], P["rep_e"], f"{P['no']}부 · {P['kicker'].split(' · ')[-1]}", P["title"].split(" — ")[0], P["card"], P["file"]) for P in PARTS[:7]]
    cards.insert(7, ("x1", "e16", "8부 · 전원", "실전 연습장", "비율 자 · 표정 조율대 · 겹쳐 입기 공방 · 균형 저울.", "practice/index.html"))
    cards.append((P9["rep"], P9["rep_e"], "9부 · 하루·시아·모아", P9["title"].split(" — ")[0], P9["card"], P9["file"]))
    cardh = "".join(f'<a class="card" href="{f}">{face(k, e)}<span class="n">{E(n)}</span><h3>{E(h)}</h3><p>{E(p)}</p></a>' for k, e, n, h, p, f in cards)
    from ui import R, S
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">연구실 특별편 · 그리기와 렌더링 · 열두 번째 편</span>
<h1>구조 먼저 그리기 연구실 12<br>작화선생의 인체 교실</h1>
<p class="lead">10편에서 주판봇에게 그림을 가르쳤던 <b>작화선생</b>이 이번에는 교실을 열었습니다. 선생님은 교사이면서 <b>네 번째 모델</b>입니다. 하루·시아·모아와 나란히 서서 같은 과제를 보여 주고, <b>박사·초파리·주판봇·X1·X2·X3</b>는 수강생으로 그립니다. 얼굴에서 시작해 머리카락, 몸의 비율, 손, 옷, 몸짓까지 내려가고, 마지막에는 배운 원리를 <b>AI에게 건네는 드로잉 규칙서</b>로 묶습니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("얼굴 아타리와 눈·코·입·표정, 머리카락의 흐름, 7두신 몸의 비율, 손의 관절, 옷의 구조와 겹침, 일상 몸짓을 배우고, 그 원리를 AI용 드로잉 규칙서로 만듭니다.", "부위마다 따로 외우면 각도·포즈·옷이 바뀔 때마다 어긋납니다. 구조(비율·관절·흐름·겹침)를 먼저 잡으면 처음 보는 포즈도 그릴 수 있고, AI에게도 같은 기준으로 요청할 수 있습니다.", "캐릭터 설정 시트, 포즈 크로키, 의상 디자인, 그림 검수, AI 그림 요청문과 규칙서에 씁니다.", ABBR)}</div></section>
<section id="rule"><div class="wrap"><div class="rulebox"><h3>교실 규칙 — 이 편의 기준선</h3><ul style="margin:0;padding-left:20px">
<li>이 편은 <b>19세 성인물 미만</b>의 작화 교재입니다. 인체 비율과 치수는 <b>그림을 바르게 그리기 위한 비율 점검</b>으로만 다룹니다.</li>
<li>모든 등장인물은 <b>성인</b>입니다. 하루·시아·모아는 20대 초반, 작화선생은 20대 후반, 박사는 성인 남성. 기준 비율은 <b>약 7두신</b>입니다.</li>
<li>몸의 구조는 <b>크로키 착장</b>(몸에 붙는 상의와 레깅스)을 입은 모델과 비율 선으로만 보입니다. 노출·속옷·특정 부위의 크기 비교는 다루지 않습니다.</li>
<li>비율은 두신, 어깨·허리·골반 너비의 비, 관절 위치로 적습니다. 얼굴을 어려 보이게 하는 장치(큰 눈·둥근 볼·홍조)를 다룰 때는 성인 비율을 함께 고정합니다.</li>
<li>원자료의 학교 교복은 쓰지 않고 연구실 의상(셔츠·재킷·블라우스·코트·점퍼스커트·메이드복)으로 바꿨습니다.</li>
<li>같은 기준을 그림 요청문의 금지 조건과 <a href="{P9['file']}">9부 드로잉 규칙서</a>에 그대로 넣었습니다.</li></ul></div></div></section>
<section id="howto"><div class="wrap"><h2>읽는 순서와 시간</h2><div class="box"><ul style="margin:0;padding-left:20px">
<li><b>처음부터 차례로</b>(권장): 챕터 하나에 8~12분, 부 하나에 40~90분, 전체 7~8시간입니다. 하루에 한 부씩 읽어도 됩니다.</li>
<li><b>챕터마다 같은 짜임</b>: 왜 이렇게 하나 → 작화선생의 시범 → 수강생 대화 → 실험 → 해석 → 네 모델 그림 → AI 결과 점검 → 주의할 점 → 퀴즈.</li>
<li><b>급하다면</b>: 얼굴만 → 1부. 포즈 → 3부 1·3·4챕터 → 6부. 옷 디자인 → 5부. AI 요청문 → 9부부터 읽고 필요한 부로 돌아갑니다.</li>
<li><b>앞 편과의 관계</b>: 표정은 <a href="https://adminmrobo.github.io/drawing_lab_10/">10 얼굴 기본편</a>, 머리 모양은 <a href="https://adminmrobo.github.io/drawing_lab_09/">09 헤어 캐스팅 편</a>, 옷 주름은 <a href="https://adminmrobo.github.io/structure_first_drawing_lab_01/">01 옷장 편</a>에서 더 깊게 다룹니다. 안 봐도 읽히도록 낱말을 다시 설명합니다.</li>
<li>1~6부와 9부마다 <b>프롬프트로 직접 만들어 보기 2개</b>가 있습니다.</li></ul></div></div></section>
<section id="play"><div class="wrap"><h2>비율 조종판 — 네 모델을 같은 자로 재기</h2>
<p class="muted">모델과 두신을 바꾸고 팔을 들어 보세요. 왼쪽 눈금은 머리 하나 길이입니다.</p>
<div class="panel"><div class="ph"><b>비율 조종판</b><small>모델 · 두신 · 팔 들기</small></div><div data-panel="p0_ruler"></div><div class="ctrl">{S("who", "모델", [("teacher", "작화선생"), ("haru", "하루"), ("sia", "시아"), ("moa", "모아")], "teacher")}{R("heads", "두신", 6.5, 8, 0.5, 7)}{R("arm", "팔 든 각도", 0, 180, 5, 0)}</div><div class="readout" aria-live="polite"></div></div></div></section>
<section id="parts"><div class="wrap"><h2>편 목록</h2><div class="cards">{cardh}</div></div></section>
<section id="map"><div class="wrap"><h2>전체 흐름 — 1부부터 9부까지 이어지는 순서</h2>{flow_strip()}
<div class="tbl" style="margin-top:16px"><table><thead><tr><th>부</th><th>제목</th><th>이 부를 배우는 까닭</th><th>챕터</th></tr></thead><tbody>
{''.join(f"<tr><td>{n}</td><td>{E(t)}</td><td>{E(a)}</td><td>{E(b)}</td></tr>" for n, t, f, a, b in FLOW)}</tbody></table></div>
<h3 style="margin-top:22px">한눈에 보는 숫자 (예시값)</h3>
<div class="tbl"><table><thead><tr><th>무엇</th><th>숫자</th><th>배우는 곳</th></tr></thead><tbody>
<tr><td>45° 돌린 얼굴의 중심선</td><td>sin 45° ≈ 0.707 (반지름 1)</td><td><a href="01_face.html#c1">1-1</a></td></tr>
<tr><td>인상 나이 (작화선생 · 하루 · 시아 · 모아)</td><td>28.7 · 22.8 · 23.6 · 22.2세</td><td><a href="01_face.html#c8">1-8</a></td></tr>
<tr><td>7두신의 관절 자리</td><td>팔꿈치 2.75 · 손목 3.75 · 무릎 5.25</td><td><a href="03_body.html#c1">3-1</a></td></tr>
<tr><td>의자에 앉은 키</td><td>7 → 5.2머리</td><td><a href="03_body.html#c5">3-5</a></td></tr>
<tr><td>뒤돌아보기 150°</td><td>목 70 + 몸통 40 + 골반·발 40</td><td><a href="06_gesture.html#c4">6-4</a></td></tr>
<tr><td>걷기 보폭</td><td>2 × 3.35 × sin 25° ≈ 2.83머리</td><td><a href="06_gesture.html#c5">6-5</a></td></tr>
</tbody></table></div></div></section>
<section id="cast"><div class="wrap"><h2>등장인물</h2><div class="cast-grid">{''.join(f'<div class="who">{face(k, "e01")}<b>{E(CH[k][0])}</b><span>{E(CH[k][1])}</span></div>' for k in ["teacher","haru","sia","moa","doctor","jupanbot","fruitfly","x1","x2","x3"])}</div>
<p class="hint" style="margin-top:10px">{E(CAST_NOTE)}</p></div></section>
<section id="source"><div class="wrap"><h2>원리와 출처</h2>
<p>원리는 두 권에서 가져왔습니다. ① 『プロ絵師の描き方がわかる 美少女キャラデッサンの流儀』(宝島社) LESSON 3(ねむりねむ, p.120~159) — 얼굴 아타리, 눈매와 시선, 윤곽, 표정, 볼·귀·홍조, 머리카락의 흐름, 몸의 비율, 손, 옷과 몸짓. ② やとみ 『制服女子キャラ描き込みドリル』(ソーテック社, 2021) Lesson 1~5와 Column 1~5(p.13~150) — 얼굴과 머리의 순서, 몸의 단단한 곳과 부드러운 곳, 손 아타리, 셔츠·재킷·블라우스·치마·겹쳐 입기·코트의 구조, 일상 몸짓. 받지 않은 쪽(② p.29·61·111)은 연습 쪽으로, 내용에 영향이 없음을 확인했습니다.</p>
<p>책의 그림·문장·도식·구성 순서는 옮기지 않았습니다. 원리만 가져와 연구실 인물과 직접 움직이는 실험으로 새로 만들었습니다. 원자료의 알몸 소체, 속옷, 몸매를 강조하는 변형, 노출을 노리는 설명, 교복 자체는 쓰지 않았고, 같은 원리를 크로키 착장과 연구실 의상으로 바꿨습니다.</p>
<p>두신 비율은 Loomis(1943), 무게 중심은 Winter(2009)를 단순화했고, 손의 잡기는 Napier(1956), 기본 감정은 Ekman·Friesen(1971), AI 부분 수정은 Rombach 외(2022)를 참고해 쉽게 풀었습니다. 관절 높이·인상 나이 식·주름 개수 식 등은 이 편이 원리를 보이려고 만든 예시 모형입니다.</p>
<p>그림은 표지(16비트 RPG 픽셀풍)와 본문(애니풍, 흰 바탕)을 GPT 이미지 API 작업 꾸러미(docs/gpt_jobs, tools/gpt_images.py)로 요청합니다. 그림이 들어오기 전에는 '그림 준비 중' 자리로 두며, 실험은 그림 없이도 모두 동작합니다.</p></div></section>
"""
    s += kg_block("index", [P["file"] for P in PARTS] + ["practice/index.html"])
    s += footer()
    open(os.path.join(ROOT, "index.html"), "w").write(s)

def build_practice():
    from content_tail import PRACTICE
    pre = "../"
    t = f"{SERIES} 8부 — 실전 연습장"
    d = "비율 자(두신과 관절 자리 맞추기), 표정·눈매 조율대(표정 숫자로 감정 맞추기), 겹쳐 입기 공방(옷 겹침 순서), 균형 저울(한 발 서기의 무게 중심) 네 곳에서 1~6부를 함께 연습합니다."
    s = head(t, d, "og_08.jpg", "practice/index.html", pre)
    s += nav([(f"#{x['id']}", x["tab"]) for x in PRACTICE] + [("#wrap", "마무리")], pre)
    s += cover("cover_08", "연구실 연습장 · 조작판 앞의 하루·시아·모아와 지켜보는 작화선생, 응원하는 초파리", [("teacher", "e01"), ("haru", "e19"), ("sia", "e10"), ("moa", "e14"), ("fruitfly", "e09")], pre)
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">8부 · 전원</span><h1>실전 연습장</h1>
<p class="lead">네 곳의 작업대를 직접 운영합니다. <span style="color:var(--green)">초록 조작판</span>은 주어진 환경(모델·목표), <span style="color:var(--blue)">파랑 조작판</span>은 내 결정입니다. 미션은 직접 조작해야 판정됩니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section id="practice"><div class="wrap">
<div class="tabs" role="tablist">{''.join(f'<button type="button" data-t="{x["id"]}">{E(x["tab"])}</button>' for x in PRACTICE)}</div>
"""
    for x in PRACTICE:
        ms = "".join(f"<li>{E(m)}</li>" for m in x["missions"])
        bk = " · ".join(f'<a href="{pre}{h}">{E(tt)}</a>' for h, tt in x["back"])
        s += f"""<div class="scene" id="{x['id']}"><h2>{E(x['title'])}</h2><div class="box"><b>상황</b> — {E(x['situ'])}</div>
<div class="panel"><div class="ph"><b>조작판</b><small>초록 = 주어진 환경 · 파랑 = 내 결정</small></div>
<div class="ctrl ctl-env">{x['env']}</div><div class="ctrl ctl-me">{x['me']}</div>
<div class="board" aria-live="polite"></div>
<div class="pair"><div class="g1"></div><div class="g2"></div></div>
<div class="talk"></div>
<h4>미션</h4><ol class="missions">{ms}</ol></div>
<p class="muted">배운 곳 다시 보기: {bk}</p></div>
"""
    s += f"""</div></section>
<section id="wrap"><div class="wrap"><h2>마무리 — 네 작업대를 하나로 묶으면</h2>
<div class="box"><p>비율 자로 정한 관절 자리 위에 표정 조율대의 얼굴을 얹고, 겹쳐 입기 공방의 옷을 입히고, 균형 저울로 포즈가 서 있는지 확인합니다. 7부 진단 순서(비율 → 아타리 → 얼굴 부위 → 머리카락 → 손 → 옷 → 균형·흐름)와 같은 차례입니다.</p>
<p><b>실제 그림으로 이어 가기</b> — ① 모델과 성인 나이, 두신을 적습니다. ② 포즈의 관절 각도와 무게 중심을 정합니다. ③ 얼굴 각도와 표정 숫자를 정합니다. ④ 옷을 안쪽부터 적습니다. ⑤ <a href="{pre}{P9['file']}">9부 드로잉 규칙서</a>를 함께 붙여 AI에게 건네고, 7부 진단표로 결과를 점검합니다.</p>
<p class="hint">주의할 점: 이 연습장의 기준값(관절 자리 ±0.1머리, 거리 0.25, 무게 중심이 발 안쪽)과 모든 견본 값은 원리를 보이기 위한 예시입니다.</p></div>
<div class="next"><a href="{pre}{P7['file']}">← 7부 실패 사례 실험실</a><a href="{pre}{P9['file']}">9부 드로잉 규칙 →</a></div></div></section>
"""
    s += kg_block("practice_index", ["practice/index.html"])
    s += footer(pre)
    open(os.path.join(ROOT, "practice", "index.html"), "w").write(s)

if __name__ == "__main__":
    kg_collect()
    JS = ["js_base.js", "@M", "js_practice_util.js", "js_tools.js", "js_face.js", "js_body.js", "js_panels_a.js", "js_panels_b.js", "js_practice.js", "js_tail.js"]
    os.makedirs(os.path.join(ROOT, "practice"), exist_ok=True)
    parts = []
    for f in JS:
        if f == "@M":
            import rules as _r
            from content_tail import FAILS as _F, DIAG as _D
            faild = [[f["title"], _D.index(f["opts"][f["ans"]]), f["fix"], f["link"][0], f["link"][1]] for f in _F]
            J = lambda o: json.dumps(o, ensure_ascii=False)
            parts.append("var M=" + J(model.export()) + ";\nvar RULES_MD=" + J(RULES_MD) + ";\nvar RULES_JSON=" + J(_r.as_json()) + ";\nvar RULES_EN=" + J(_r.prompt_block()) + ";\nvar FAILD=" + J(faild) + ";\nvar DIAGN=" + J(_D) + ";\nvar RWP=" + J({m: {st: __import__("runway12").prompt(m, st) for st in ("s1", "s2")} for m in __import__("runway12").MODELS}) + ";\n")
        else:
            parts.append(open(os.path.join(ROOT, "build", f)).read())
    open(os.path.join(ROOT, "assets", "panels.js"), "w").write("".join(parts))
    build_index()
    for P in PARTS:
        build_part(P)
    build_practice()
    import add_dolls; add_dolls.run()  # 인형으로 직접 돌려 보기
    print("built", len(PARTS) + 2, "pages")
