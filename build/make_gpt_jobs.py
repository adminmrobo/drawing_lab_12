# -*- coding: utf-8 -*-
"""GPT 이미지 API 작업 꾸러미 만들기 — jobs.jsonl + tools/gpt_images.py + 참고 그림. python3 build/make_gpt_jobs.py
프롬프트 원본은 make_requests.py의 PROMPTS (Genspark 요청문과 같은 문장)."""
import os, sys, json, zipfile
sys.path.insert(0, os.path.dirname(__file__))
from make_requests import PROMPTS, WHO_OF, REFS, ROOT
OUTD = os.path.join(ROOT, "docs", "gpt_jobs")
SHEET = {}
def refs_for(key):
    fn, page, part, alt, pr, st = PROMPTS[key]
    chars = WHO_OF[key]
    r = []
    if key.startswith("m") and key.endswith("b") and key != "m9_1b":
        from content_make import MAKE
        a = [t["key"] for ts in MAKE.values() for t in ts if t["b_key"] == key][0]
        r.append("out:" + a)                         # B는 A 결과를 바탕으로 한 가지만 바꾼다
    for c in chars:
        if not key.startswith("ref_") and st != "pixel" and page == "03_body.html" and c in ("teacher", "haru", "sia", "moa"):
            r.append("out:ref_croquis_" + c)        # 3부는 크로키 착장 기준 시트를 먼저 붙인다
        lst = REFS.get(c, [])
        r += ["refs/" + x for x in (lst[:1] if len(chars) > 2 else lst)]
    if st == "pixel":
        r.append("refs/pixel_style_ref_prev_cover.png")
    out = []
    for x in r:
        if x not in out:
            out.append(x)
    return out[:10]
ORDER = lambda k: (0 if k.startswith("ref_") else 1 if k.startswith("cover") else 3 if (k.startswith("m") and k.endswith("b")) else 2, k)
jobs = []
for key in sorted(PROMPTS, key=ORDER):
    fn, page, part, alt, pr, st = PROMPTS[key]
    size = "1536x1024" if pr.startswith(("Illustration, wide", "Website top cover")) else "1024x1536"
    jobs.append(dict(key=key, page=page, part=part, alt=alt, size=size, refs=refs_for(key), prompt=pr))
os.makedirs(OUTD, exist_ok=True)
with open(os.path.join(OUTD, "jobs.jsonl"), "w", encoding="utf-8") as f:
    for j in jobs:
        f.write(json.dumps(j, ensure_ascii=False) + "\n")
readme = f"""구조 먼저 그리기 연구실 12 · 작화선생의 인체 교실 — GPT 이미지 API 작업 꾸러미 ({len(jobs)}장)

1) 이 폴더에서:  pip install openai pillow
2) API 키는 환경 변수로만:  export OPENAI_API_KEY=...   (PowerShell: $env:OPENAI_API_KEY="...")
3) 목록 확인(비용 0):        python gpt_images.py --dry-run
4) 2장만 시험:               python gpt_images.py --limit 2
5) 전체:                     python gpt_images.py
   - 크로키 착장 기준 시트(ref_croquis_*) → 표지 → 본문(네 모델 × 챕터) → 비교 B 순서로 만들어지고, 뒤 그림은 앞 결과를 참고 그림으로 씁니다.\n   - 모든 요청문 끝에 9부 드로잉 규칙서의 기준선(성인·약 7두신·노출 없음·교복 없음)이 붙어 있습니다.\n   - 양이 많으니 --only c3_ 처럼 부 단위로 나눠 돌려도 됩니다(키 앞부분: c1_=1부 … c6_=6부, fail_=7부, cover=표지).
   - 중간에 멈춰도 다시 실행하면 이미 만든 그림은 건너뜁니다.
   - 화질: --quality low / medium(기본) / high,  모델: --model gpt-image-2.5-sunburst(기본, 참고 그림 편집에 강함). 없으면 gpt-image-2.5-flare → gpt-image-2 순서로 자동으로 바꿉니다
6) 끝나면 out 폴더와 log.csv를 zip으로 묶어 보내 주세요. 웹용 WebP 변환·16:9 자르기·페이지 반영은 이쪽에서 합니다.

크기: 가로 1536×1024, 세로 1024×1536 (표지·가로 그림은 받은 뒤 16:9로 잘라 씁니다).
"""
open(os.path.join(OUTD, "README.txt"), "w", encoding="utf-8").write(readme)
zp = os.path.join(ROOT, "docs", f"구조먼저그리기연구실_12_인체교실_GPT작업_{len(jobs)}장.zip")
with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(OUTD, "jobs.jsonl"), "gpt_jobs/jobs.jsonl")
    z.write(os.path.join(OUTD, "README.txt"), "gpt_jobs/README.txt")
    z.write(os.path.join(ROOT, "tools", "gpt_images.py"), "gpt_jobs/gpt_images.py")
    used = sorted({r[5:] for j in jobs for r in j["refs"] if r.startswith("refs/")})
    for r in used:
        z.write(os.path.join(ROOT, "assets", "refs", r), "gpt_jobs/refs/" + r)
print("jobs", len(jobs), "refs", len(used), "→", os.path.basename(zp))
