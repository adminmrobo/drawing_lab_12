# 구조 먼저 그리기 연구실 12 · 작화선생의 인체 교실

https://adminmrobo.github.io/drawing_lab_12/

작화선생이 교사이자 네 번째 모델로 서서 하루·시아·모아와 함께 **얼굴 → 머리카락 → 몸의 비율 → 손 → 옷 → 몸짓**을 보여 주고, 박사·초파리·주판봇·X1~X3가 수강생으로 그립니다. 마지막 9부는 **연구실 런웨이**입니다. 하루·시아·모아가 패션모델로 서서 규칙 카드를 AI에게 건네고, X1·X2·X3와 작화선생이 두 세트를 심사한 뒤, 박사·주판봇·초파리가 최종 프롬프트를 독자에게 건넵니다.

| 부 | 페이지 | 대표 모델 | 챕터 |
|---|---|---|---|
| 목차 | index.html | 전원 | 교실 규칙 · 읽는 순서 · 비율 조종판 · 등장인물 · 원리와 출처 |
| 1 얼굴 | 01_face.html | 하루 | 1-1~1-8 |
| 2 머리카락 | 02_hair.html | 모아 | 2-1~2-5 |
| 3 몸의 비율 | 03_body.html | 작화선생 | 3-1~3-6 |
| 4 손 | 04_hand.html | 작화선생 | 4-1~4-4 |
| 5 옷의 구조 | 05_clothes.html | 시아 | 5-1~5-9 |
| 6 몸짓 | 06_gesture.html | 네 모델 + 박사 | 6-1~6-10 |
| 7 실패 사례 실험실 | 07_failure_lab.html | 전원 | 진단 순서 + 실패 8종 |
| 8 실전 연습장 | practice/index.html | 전원 | 비율 자 · 표정 조율대 · 겹쳐 입기 공방 · 균형 저울 |
| 9 AI에게 건네는 드로잉 규칙 — 연구실 런웨이 | 09_rules.html | 하루·시아·모아 + 심사단 | 런웨이(규칙 카드) · 1세트 · 심사 · 2세트 · 최종 선정과 클로징, [DRAWING_RULES.md](docs/DRAWING_RULES.md) · [drawing_rules.json](docs/drawing_rules.json) |

## 교실 규칙 (기준선)
19세 성인물 미만의 작화 교재입니다. 모든 등장인물은 성인(하루·시아·모아 20대, 작화선생 30대 후반, 박사 성인 남성)이며 약 7두신입니다. 몸의 구조는 크로키 착장과 비율 선으로만 보이고, 노출·속옷·특정 부위 크기 비교는 다루지 않습니다. 학교 교복은 연구실 의상으로 바꿨습니다. 같은 기준이 그림 요청문의 금지 조건과 9부 규칙서에 들어 있습니다(원본: `build/rules.py`).

## 원리와 출처
- ねむりねむ 『プロ絵師の描き方がわかる 美少女キャラデッサンの流儀』(宝島社) LESSON 3, p.120~159
- やとみ 『制服女子キャラ描き込みドリル』(ソーテック社, 2021) Lesson 1~5, Column 1~5, p.13~150

책의 그림·문장·도식·구성 순서는 옮기지 않았습니다. 원리만 가져와 연구실 인물과 직접 움직이는 실험으로 새로 만들었습니다. 모든 숫자는 원리를 보이기 위한 예시값입니다.

## 빌드와 점검
```
python3 build/rules.py           # 규칙서 MD·JSON
python3 build/make_requests.py   # 그림 요청문(209장, 9부 런웨이 6장 포함) + checklist.csv
python3 build/make_gpt_jobs.py   # GPT 이미지 작업 꾸러미 (docs/gpt_jobs, zip)
python3 build/build.py           # 페이지 + assets/panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px, 콘솔 오류, 깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
```
그림을 받으면 `python3 build/import_images.py <out 폴더>` 로 WebP로 바꾼 뒤 다시 빌드합니다.

글 · 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html). 캐릭터 이름·설정·그림은 저작권자의 허락 없이 사용할 수 없습니다.
