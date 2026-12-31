**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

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

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_12/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_12/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_12/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_12/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_12/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_12/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_12/index.vi.html) |
<!-- /i18n:langtable -->

## 교실 규칙 (기준선)
19세 성인물 미만의 작화 교재입니다. 모든 등장인물은 성인(하루·시아·모아 20대 초반, 작화선생 20대 후반, 박사 성인 남성)이며 약 7두신입니다. 몸의 구조는 크로키 착장과 비율 선으로만 보이고, 노출·속옷·특정 부위 크기 비교는 다루지 않습니다. 학교 교복은 연구실 의상으로 바꿨습니다. 같은 기준이 그림 요청문의 금지 조건과 9부 규칙서에 들어 있습니다(원본: `build/rules.py`).

## 원리와 출처
- ねむりねむ 『プロ絵師の描き方がわかる 美少女キャラデッサンの流儀』(宝島社) LESSON 3, p.120~159
- やとみ 『制服女子キャラ描き込みドリル』(ソーテック社, 2021) Lesson 1~5, Column 1~5, p.13~150

책의 그림·문장·도식·구성 순서는 옮기지 않았습니다. 원리만 가져와 연구실 인물과 직접 움직이는 실험으로 새로 만들었습니다. 모든 숫자는 원리를 보이기 위한 예시값입니다.

- 인형으로 직접 돌려 보기: 1·2·3·5·6부 끝에 그 부의 자세나 표정을 한 일곱 인형을 두고 [캐릭터 엔진](https://adminmrobo.github.io/drawing_lab_engine_part01/)의 같은 장면으로 연결합니다(한국어판과 여섯 외국어판). 자료 `build/dolls.json`, 그림 `assets/dolls/`, 넣는 코드 `build/add_dolls.py`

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

---

<a id="en"></a>

# Structure first, then drawing · Drawing Lab 12 · The Art Teacher's Figure Class

https://adminmrobo.github.io/drawing_lab_12/index.en.html

The Art Teacher, standing as both teacher and fourth model alongside Haru, Sia, and Moa, shows **face → hair → body proportions → hands → clothing → gestures**, while the Doctor, Fruit Fly, AbaBot, and X1–X3 sketch as students. Part 9 is the **lab runway**: Haru, Sia, and Moa walk as fashion models while the rule cards are handed to the AI; X1, X2, X3, and the Art Teacher judge the two sets; and the Doctor, AbaBot, and the Fruit Fly hand the final prompts to the reader.

| Part | Page | Featured model | Chapters |
|---|---|---|---|
| Contents | index.html | Everyone | Class rules · reading order · proportion panel · characters · principles and sources |
| 1 Face | 01_face.html | Haru | 1-1~1-8 |
| 2 Hair | 02_hair.html | Moa | 2-1~2-5 |
| 3 Body proportions | 03_body.html | Art Teacher | 3-1~3-6 |
| 4 Hands | 04_hand.html | Art Teacher | 4-1~4-4 |
| 5 Clothing structure | 05_clothes.html | Sia | 5-1~5-9 |
| 6 Gestures | 06_gesture.html | Four models + the Doctor | 6-1~6-10 |
| 7 Failure case lab | 07_failure_lab.html | Everyone | Diagnostic order + eight failure cases |
| 8 Practice studio | practice/index.html | Everyone | Proportion ruler · expression tuning board · layering workshop · balance scale |
| 9 A drawing rulebook for the AI — lab runway | 09_rules.html | Haru, Sia, Moa + the judges | Runway (rule cards) · set 1 · judging · set 2 · final selection and closing, [DRAWING_RULES.md](docs/DRAWING_RULES.md) · [drawing_rules.json](docs/drawing_rules.json) |

## Language

This series is available in the original Korean and six translated editions.

- To choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto switch: on your first visit to the Korean pages, if your browser language is supported, you are moved to that language edition. Opening a translated address takes you straight there.
- Add `?lang=en` to the end of the address to open that language directly.
- Language edition files take the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_12/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_12/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_12/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_12/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_12/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_12/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_12/index.vi.html) |
<!-- /i18n:langtable -->

## Class rules (baselines)
This is a figure-drawing textbook for those under 19 (adult-content restricted). All characters are adults (Haru, Sia, and Moa in their early 20s, the Sensei in his late 20s, the Doctor an adult man) and about 7 heads tall. Body structure is shown only through the sketch outfit and proportion lines; nudity, underwear, and size comparisons of specific body parts are not covered. School uniforms were replaced with lab clothing. The same standard is written into the prohibited conditions of the image request and the Part 9 rulebook (source: `build/rules.py`).

## Principles and sources
- ねむりねむ 『プロ絵師の描き方がわかる 美少女キャラデッサンの流儀』(宝島社) LESSON 3, p.120~159
- やとみ 『制服女子キャラ描き込みドリル』(ソーテック社, 2021) Lesson 1~5, Column 1~5, p.13~150

The book's illustrations, text, diagrams, and composition order were not reproduced. Only the principles were taken, and new experiments were built with the lab characters moving directly. All numbers are example values that show the principles.

## Building and checking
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

Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html). Character names, settings, and illustrations may not be used without permission from the rights holder.

---

<a id="zh"></a>

# 先画结构 绘画实验室12 · 作画老师的人体课堂

https://adminmrobo.github.io/drawing_lab_12/index.zh.html

作画先生作为教师兼第四位模特，与 Haru、Sia、Moa 一起展示 **脸 → 头发 → 身体比例 → 手 → 服装 → 姿势**，博士、果蝇、算盘宝、X1~X3 作为学员来画。最后的第9部是**实验室走秀**：Haru、Sia、Moa 以时装模特身份站立，把规则卡交给 AI，X1、X2、X3 与作画先生评审两组，最后博士、算盘宝、果蝇将最终提示词交给读者。

| 部 | 页面 | 代表模特 | 章节 |
|---|---|---|---|
| 目录 | index.html | 全员 | 教室规则 · 阅读顺序 · 比例控制台 · 登场人物 · 原理与出处 |
| 1 脸 | 01_face.html | Haru | 1-1~1-8 |
| 2 头发 | 02_hair.html | Moa | 2-1~2-5 |
| 3 身体比例 | 03_body.html | 作画先生 | 3-1~3-6 |
| 4 手 | 04_hand.html | 作画先生 | 4-1~4-4 |
| 5 服装结构 | 05_clothes.html | Sia | 5-1~5-9 |
| 6 姿势 | 06_gesture.html | 四位模特 + 博士 | 6-1~6-10 |
| 7 失败案例实验室 | 07_failure_lab.html | 全员 | 诊断顺序 + 失败 8 种 |
| 8 实战练习场 | practice/index.html | 全员 | 比例尺 · 表情调节台 · 叠穿工坊 · 平衡秤 |
| 9 交给 AI 的绘画规则 — 实验室走秀 | 09_rules.html | Haru·Sia·Moa + 评审团 | 走秀（规则卡）· 第1组 · 评审 · 第2组 · 最终选定与结语，[DRAWING_RULES.md](docs/DRAWING_RULES.md) · [drawing_rules.json](docs/drawing_rules.json) |

## 语言

本系列提供韩文原版及 6 种外文版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言为支持的语言，将切换到对应语言版。通过译文地址进入则直接打开。
- 在地址末尾加上 `?lang=en` 等即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_12/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_12/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_12/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_12/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_12/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_12/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_12/index.vi.html) |
<!-- /i18n:langtable -->

## 教室规则（基准线）
本篇是面向 19 岁以下（未成年）的绘画教材。所有登场人物均为成年人（Haru、Sia、Moa 为 20 岁出头，作画先生为 20 多岁后半，博士为成年男性），约为 7 头身。身体结构仅通过速写着装与比例线呈现，不涉及裸露、内衣或特定部位的大小比较。学校校服已改为实验室服装。同样的基准也写入了图像请求文本的禁止条件与第9部规则书中（原文：`build/rules.py`）。

## 原理与出处
- ねむりねむ 『プロ絵師の描き方がわかる 美少女キャラデッサンの流儀』(宝島社) LESSON 3, p.120~159
- やとみ 『制服女子キャラ描き込みドリル』(ソーテック社, 2021) Lesson 1~5, Column 1~5, p.13~150

未搬运书中的画作、文字、图示与章节顺序。仅提取原理，用实验室人物与可直接操作的实验重新制作。所有数字均为展示原理的示例值。

## 构建与检查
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

文字 · 安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)。角色名称、设定与图像未经版权所有者许可不得使用。

---

<a id="ja"></a>

# 構造から描く 研究室12・作画先生の人体教室

https://adminmrobo.github.io/drawing_lab_12/index.ja.html

作画先生が教師であり4人目のモデルとして立ち、ハル・シア・モアとともに**顔 → 髪 → 体の比率 → 手 → 服 → 身振り**を示し、博士・ショウジョウバエ・アバボット・X1〜X3が受講生として描きます。最後の9部は**研究室のランウェイ**です。ハル・シア・モアがファッションモデルとして立ち、ルールカードをAIに渡し、X1・X2・X3と作画先生が2つのセットを審査した後、博士・アバボット・ショウジョウバエが最終プロンプトを読者に渡します。

| 部 | ページ | 代表モデル | チャプター |
|---|---|---|---|
| 目次 | index.html | 全員 | 教室のルール · 読む順序 · 比率コントロールパネル · 登場人物 · 原理と出典 |
| 1 顔 | 01_face.html | ハル | 1-1~1-8 |
| 2 髪 | 02_hair.html | モア | 2-1~2-5 |
| 3 体の比率 | 03_body.html | 作画先生 | 3-1~3-6 |
| 4 手 | 04_hand.html | 作画先生 | 4-1~4-4 |
| 5 服の構造 | 05_clothes.html | シア | 5-1~5-9 |
| 6 身振り | 06_gesture.html | 4人のモデル + 博士 | 6-1~6-10 |
| 7 失敗例の実験室 | 07_failure_lab.html | 全員 | 診断順序 + 失敗8種 |
| 8 実践練習場 | practice/index.html | 全員 | 比率の物差し · 表情の調律台 · 重ね着の工房 · 釣り合いの天秤 |
| 9 AIに渡す描画ルール — 研究室のランウェイ | 09_rules.html | ハル・シア・モア + 審査団 | ランウェイ（ルールカード）· 1セット · 審査 · 2セット · 最終選定とクロージング、[DRAWING_RULES.md](docs/DRAWING_RULES.md) · [drawing_rules.json](docs/drawing_rules.json) |

## 言語

このシリーズは韓国語の原本と外国語版6つで見ることができる。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選ぶ。選んだ言語はブラウザに記憶される。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語のとき、その言語版に移る。翻訳版のアドレスで入ったときはそのまま開く。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開く。
- 言語版のファイル名は `名前.言語コード.html` の形。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 見る |
|---|---|---|
| 한국어 | `index.html` | [見る](https://adminmrobo.github.io/drawing_lab_12/index.html) |
| English | `index.en.html` | [見る](https://adminmrobo.github.io/drawing_lab_12/index.en.html) |
| 中文 | `index.zh.html` | [見る](https://adminmrobo.github.io/drawing_lab_12/index.zh.html) |
| 日本語 | `index.ja.html` | [見る](https://adminmrobo.github.io/drawing_lab_12/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [見る](https://adminmrobo.github.io/drawing_lab_12/index.uz.html) |
| Русский | `index.ru.html` | [見る](https://adminmrobo.github.io/drawing_lab_12/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [見る](https://adminmrobo.github.io/drawing_lab_12/index.vi.html) |
<!-- /i18n:langtable -->

## 教室のルール（基準線）
19歳未満お断りの作画教材です。すべての登場人物は大人（ハル・シア・モアは20代前半、作画先生は20代後半、博士は成人男性）で、約7頭身です。体の構造はクロッキーの着衣と比率線だけで示し、露出・下着・特定部位の大きさの比較は扱いません。学校の制服は研究室の衣装に変えました。同じ基準が絵のリクエスト文の禁止条件と9部のルールブックに入っています（原本：`build/rules.py`）。

## 原理と出典
- ねむりねむ 『プロ絵師の描き方がわかる 美少女キャラデッサンの流儀』(宝島社) LESSON 3, p.120~159
- やとみ 『制服女子キャラ描き込みドリル』(ソーテック社, 2021) Lesson 1~5, Column 1~5, p.13~150

本の絵・文章・図・構成の順序は写していません。原理だけを取り、研究室の人物と実際に動かす実験で新しく作りました。すべての数字は原理を示すための例示値です。

## ビルドと点検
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

文 · 安尚善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)。キャラクターの名前・設定・絵は著作権者の許可なく使用できません。

---

<a id="uz"></a>

# Avval tuzilmani chizing Laboratoriya 12 · Ustoz Kanvasning inson sinfi

https://adminmrobo.github.io/drawing_lab_12/index.uz.html

Ustoz Kanvas oʻqituvchi va toʻrtinchi model sifatida Haru, Siya va Moa bilan **yuz → soch → tana nisbati → qoʻl → kiyim → harakat** ketma-ketligini koʻrsatadi, Doktor, Meva pashshasi tadqiqotchisi, AbaBot va X1~X3 tinglovchi sifatida chizadi. Oxirgi 9-qism — **laboratoriya yurishi**: Haru, Siya va Moa modellar sifatida chizish qoidalarini AI ga topshiradi, X1, X2, X3 va Ustoz Kanvas ikki toʻplamni baholaydi, Doktor, AbaBot va Meva pashshasi tadqiqotchisi yakuniy soʻrovni oʻquvchiga topshiradi.

| Qism | Sahifa | Asosiy model | Bob |
|---|---|---|---|
| Mundarija | index.html | Hammasi | Sinf qoidalari · Oʻqish tartibi · Nisbat boshqaruv paneli · Qahramonlar · Tamoyillar va manba |
| 1 Yuz | 01_face.html | Haru | 1-1~1-8 |
| 2 Soch | 02_hair.html | Moa | 2-1~2-5 |
| 3 Tana nisbati | 03_body.html | Ustoz Kanvas | 3-1~3-6 |
| 4 Qoʻl | 04_hand.html | Ustoz Kanvas | 4-1~4-4 |
| 5 Kiyim tuzilishi | 05_clothes.html | Siya | 5-1~5-9 |
| 6 Harakat | 06_gesture.html | Toʻrt model + Doktor | 6-1~6-10 |
| 7 Xato holatlar laboratoriyasi | 07_failure_lab.html | Hammasi | Tashxis tartibi + 8 xato |
| 8 Amaliyot xonasi | practice/index.html | Hammasi | Nisbat chizgich · ifoda sozlagich · kiyim ustaxonasi · muvozanat tarozisi |
| 9 AI ga topshiriladigan chizish qoidalari — laboratoriya yurishi | 09_rules.html | Haru · Siya · Moa + baholovchilar | Yurish (kartalar) · 1-toʻplam · baholash · 2-toʻplam · yakuniy tanlov va xulosa, [DRAWING_RULES.md](docs/DRAWING_RULES.md) · [drawing_rules.json](docs/drawing_rules.json) |

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjima bilan koʻrish mumkin.

- Tanlash: sahifa yuqori menyusidagi 🌐 til tanlagichi yoki pastki oʻngdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qoladi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganda brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tilga oʻtadi. Tarjima manzili orqali kirilganda esa oʻsha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_12/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_12/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_12/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_12/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_12/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_12/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_12/index.vi.html) |
<!-- /i18n:langtable -->

## Sinf qoidalari (asos chiziqlar)
19 yoshgacha boʻlmagan kattalar uchun badiiy oʻquv qoʻllanma. Barcha qahramonlar kattalar (Haru, Siya, Moa 20 yoshlar boshida; Ustoz Kanvas 20 yoshlarning oxiri; Doktor kattalar erkak) va taxminan 7 bosh. Tana tuzilishi faqat kroki kiyimi va nisbat chiziqlari orqali koʻrinadi, yalangʻochlik, ichki kiyim va alohida qismlar oʻlchamini solishtirish berilmaydi. Maktab forma kiyimi laboratoriya kiyimiga almashtirildi. Xuddi shu mezonlar rasm soʻrovining taqiqlovchi shartlari va 9-qism qoidalar hujjatida (manba: `build/rules.py`).

## Tamoyillar va manba
- ねむりねむ 『プロ絵師の描き方がわかる 美少女キャラデッサンの流儀』(宝島社) LESSON 3, p.120~159
- やとみ 『制服女子キャラ描き込みドリル』(ソーテック社, 2021) Lesson 1~5, Column 1~5, p.13~150

Kitobning rasmlari, matni, sxemalari va bobma-bob tartibi olinmadi. Faqat tamoyillar olinib, laboratoriya qahramonlari va bevosita harakatlantiriladigan tajribalar bilan yangidan yaratildi. Barcha raqamlar tamoyilni koʻrsatish uchun namunaviy qiymatlar.

## Qurish va tekshirish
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

Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html). Qahramon nomlari, sozlamalari va rasmlaridan mualliflik huquqi egasining ruxsatisiz foydalanib boʻlmaydi.

---

<a id="ru"></a>

# Рисование с опорой на структуру: Лаборатория 12 · Учебный класс фигуры Учителя рисования

https://adminmrobo.github.io/drawing_lab_12/index.ru.html

Чертёжник — учитель и четвёртая модель — вместе с Хару, Сией и Моа показывает **лицо → волосы → пропорции тела → руки → одежду → жесты**; Доктор, Исследователь-дрозофила, АбаБот и X1–X3 рисуют как ученики. Часть 9 — **студийный подиум**: Хару, Сия и Моа стоят как модели и передают ИИ карточки правил; X1, X2, X3 и Чертёжник оценивают два набора, а Доктор, АбаБот и Исследователь-дрозофила передают читателю итоговый промпт.

| Часть | Страница | Модель | Глава |
|---|---|---|---|
| Оглавление | index.html | Все | Правила класса · порядок чтения · пульт пропорций · персонажи · принципы и источники |
| 1 Лицо | 01_face.html | Хару | 1-1~1-8 |
| 2 Волосы | 02_hair.html | Моа | 2-1~2-5 |
| 3 Пропорции тела | 03_body.html | Чертёжник | 3-1~3-6 |
| 4 Руки | 04_hand.html | Чертёжник | 4-1~4-4 |
| 5 Структура одежды | 05_clothes.html | Сия | 5-1~5-9 |
| 6 Жесты | 06_gesture.html | Четыре модели + Доктор | 6-1~6-10 |
| 7 Лаборатория ошибок | 07_failure_lab.html | Все | Диагностический порядок + 8 ошибок |
| 8 Тренировочная площадка | practice/index.html | Все | Линейка · пульт выражений · мастерская наслоений · весы баланса |
| 9 Правила рисования для ИИ — студийный подиум | 09_rules.html | Хару, Сия, Моа + жюри | Подиум (карточки правил) · набор 1 · оценка · набор 2 · итоговый выбор и финал, [DRAWING_RULES.md](docs/DRAWING_RULES.md) · [drawing_rules.json](docs/drawing_rules.json) |

## Язык

Эта серия доступна на корейском оригинале и на шести иностранных языках.

- Как выбрать: в верхнем меню — поле выбора языка 🌐, или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается языковая версия. Адрес переводной версии открывается как есть.
- Добавьте в конец адреса `?lang=en`, чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_12/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_12/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_12/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_12/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_12/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_12/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_12/index.vi.html) |
<!-- /i18n:langtable -->

## Правила класса (базовые линии)
Учебник рисования для лиц младше 19 лет. Все персонажи — взрослые (Хару, Сия, Моа — 20 с небольшим; Чертёжник — конец 20-х; Доктор — взрослый мужчина), примерно 7 голов. Строение тела показано только через учебную одежду для набросков и линии пропорций; обнажённость, нижнее бельё и сравнение размеров отдельных частей тела не рассматриваются. Школьная форма заменена студийной одеждой. Те же критерии внесены в запретные условия запроса к картинке и в правила части 9 (источник: `build/rules.py`).

## Принципы и источники
- ねむりねむ 『プロ絵師の描き方がわかる 美少女キャラデッサンの流儀』(宝島社) LESSON 3, p.120~159
- やとみ 『制服女子キャラ描き込みドリル』(ソーテック社, 2021) Lesson 1~5, Column 1~5, p.13~150

Рисунки, тексты, схемы и порядок глав книг не перенесены. Взяты только принципы; персонажи лаборатории и эксперименты созданы заново. Все числа — примерные значения для иллюстрации принципа.

## Сборка и проверка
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
Когда картинки получены, запустите `python3 build/import_images.py <out 폴더>` — он переведёт их в WebP, после чего сборка выполняется заново.

Текст · Ан Сансун (генеральный директор M-Robo) · [об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html). Имена, настройки и изображения персонажей нельзя использовать без разрешения правообладателя.

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 12 · Lớp vẽ cơ thể của Họa sư

https://adminmrobo.github.io/drawing_lab_12/index.vi.html

Họa sư đứng làm giáo viên và người mẫu thứ tư, cùng Haru, Sia, Moa cho thấy **khuôn mặt → tóc → tỉ lệ cơ thể → bàn tay → trang phục → dáng điệu**, còn Tiến sĩ, Ruồi giấm, AbaBot và X1~X3 vẽ theo như học viên. Phần 9 là **đường băng của phòng thí nghiệm**: Haru, Sia, Moa làm người mẫu thời trang, trao thẻ quy tắc cho AI; X1, X2, X3 và Họa sư chấm hai bộ; rồi Tiến sĩ, AbaBot và Ruồi giấm trao lời nhắc cuối cùng cho người đọc.

| Phần | Trang | Mẫu tiêu biểu | Chương |
|---|---|---|---|
| Mục lục | index.html | Tất cả | Quy tắc lớp · thứ tự đọc · bảng tỉ lệ · nhân vật · nguyên lý và nguồn |
| 1 Khuôn mặt | 01_face.html | Haru | 1-1~1-8 |
| 2 Tóc | 02_hair.html | Moa | 2-1~2-5 |
| 3 Tỉ lệ cơ thể | 03_body.html | Họa sư | 3-1~3-6 |
| 4 Bàn tay | 04_hand.html | Họa sư | 4-1~4-4 |
| 5 Cấu trúc trang phục | 05_clothes.html | Sia | 5-1~5-9 |
| 6 Dáng điệu | 06_gesture.html | 4 mẫu + Tiến sĩ | 6-1~6-10 |
| 7 Phòng thí nghiệm lỗi | 07_failure_lab.html | Tất cả | Chẩn đoán theo thứ tự + 8 lỗi |
| 8 Phòng luyện tập | practice/index.html | Tất cả | Thước tỉ lệ · bàn biểu cảm · xưởng chồng lớp · cân thăng bằng |
| 9 Bộ quy tắc vẽ trao cho AI — đường băng phòng thí nghiệm | 09_rules.html | Haru · Sia · Moa + ban giám khảo | Đường băng (thẻ quy tắc) · bộ 1 · chấm điểm · bộ 2 · lựa chọn cuối cùng và kết, [DRAWING_RULES.md](docs/DRAWING_RULES.md) · [drawing_rules.json](docs/drawing_rules.json) |

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngôn ngữ nước ngoài.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ trên thanh menu cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_12/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_12/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_12/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_12/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_12/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_12/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_12/index.vi.html) |
<!-- /i18n:langtable -->

## Quy tắc lớp (chuẩn)
Là giáo trình vẽ dành cho người dưới 19 tuổi (nội dung người lớn). Mọi nhân vật đều là người lớn (Haru, Sia, Moa đầu tuổi 20; Họa sư cuối tuổi 20; Tiến sĩ nam trưởng thành), khoảng 7 đầu. Cấu trúc cơ thể chỉ thấy qua trang phục phác thảo và đường tỉ lệ; không đề cập hở hang, đồ lót hay so sánh kích thước bộ phận cụ thể. Đồng phục học đường được thay bằng trang phục phòng thí nghiệm. Cùng chuẩn này nằm trong các điều cấm của lời nhắc vẽ và bộ quy tắc Phần 9 (nguồn: `build/rules.py`).

## Nguyên lý và nguồn
- ねむりねむ 『プロ絵師の描き方がわかる 美少女キャラデッサンの流儀』(宝島社) LESSON 3, p.120~159
- やとみ 『制服女子キャラ描き込みドリル』(ソーテック社, 2021) Lesson 1~5, Column 1~5, p.13~150

Không sao chép tranh, câu chữ, sơ đồ hay thứ tự cấu trúc của sách. Chỉ lấy nguyên lý và tạo mới thí nghiệm với nhân vật phòng thí nghiệm. Mọi con số chỉ là giá trị ví dụ để minh họa nguyên lý.

## Xây dựng và kiểm tra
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

Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html). Không được dùng tên nhân vật, thiết lập hay tranh khi chưa có sự cho phép của chủ bản quyền.
