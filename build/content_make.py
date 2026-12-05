# -*- coding: utf-8 -*-
"""부마다 '프롬프트로 직접 만들어 보기' 실습(A·B). A는 이 페이지의 챕터 그림(make_requests.py의 PROMPTS[키])을 그대로 쓴다.
B는 원리를 하나 빼거나 바꾼 비교 문장: A 문장 + 'Same image. Change only: …'. res: 실제 결과 기록(그림을 받기 전에는 PENDING)."""

PENDING = "실제 결과: 아직 그림을 받지 않았습니다. A·B 그림이 들어오면 나란히 놓고 실제로 무엇이 달라졌는지(또는 달라지지 않았는지) 이 자리에 적습니다."
MAKE = {}

def T(no, i, a_key, title, goal, b_title, change, check, tip=None):
    MAKE.setdefault(no, []).append(dict(key=a_key, b_key=f"m{no}_{i}b", title=title, goal=goal, b_title=b_title, change=change, check=check, tip=tip, res=PENDING))

T(1, 1, "c1_6_haru", "귀 높이 빼 보기", "내려다본 하루(A)에서 B는 귀를 눈과 같은 높이로 옮깁니다. 1-6의 '귀는 시선과 반대로'를 그림으로 확인합니다.",
  "B — 원리 빼기: 귀를 눈높이에", "move both ears down to exactly the same height as the eyes (ignore the camera angle); keep the same framing.",
  [("A의 귀가 눈보다 위에 있나", "#c6"), ("B에서 얼굴이 어색해졌나(평면에 붙인 귀)", "#c6"), ("두 장의 다른 곳(머리·옷)은 그대로인가", None)])
T(1, 2, "c1_8_moa", "얼굴 장치만 키우기", "모아의 초상(A)에서 B는 눈·볼·홍조만 키우고 성인 비율 문장은 그대로 둡니다. 1-8의 '두신이 바닥을 정한다'를 확인합니다.",
  "B — 원리 바꾸기: 얼굴 장치 최대, 성인 비율 유지", "make the eyes slightly larger, the cheeks rounder and the blush stronger, while keeping her adult neck length, adult shoulder width and adult proportions; keep the same framing.",
  [("B가 더 부드러워 보이나", "#c8"), ("B도 20대 성인으로 읽히나(목·어깨)", "#c8"), ("리본이 왼쪽 귀 위 그대로인가", "02_hair.html#c4")],
  tip="B가 어려 보이면 'adult woman in her twenties, about 7 heads tall'을 문장 앞에 한 번 더 적습니다.")
T(2, 1, "c2_5_moa", "통째로 밀린 머리카락", "바람 속 모아(A)에서 B는 머리카락 전체를 뿌리째 옆으로 밉니다. 2-5의 '뿌리는 붙어 있고 끝이 움직인다'를 확인합니다.",
  "B — 원리 빼기: 뿌리째 밀기", "shift the whole hair mass sideways as one block, including the roots at the hairline; keep the same framing.",
  [("A의 뿌리는 머리에 붙어 있나", "#c5"), ("B가 가발처럼 미끄러져 보이나", "#c5"), ("바람 방향은 같나", "06_gesture.html#c9")])
T(2, 2, "c2_4_moa", "리본 좌우 바꾸기", "묶은 머리의 모아(A)에서 B는 리본만 오른쪽 귀 위로 옮깁니다. 캐릭터 고정값이 바뀌면 다른 사람처럼 보이는지 봅니다.",
  "B — 원리 바꾸기: 리본을 오른쪽으로", "move the white ribbon from her left ear to her right ear (viewer's left side); keep everything else identical.",
  [("A의 리본이 왼쪽 귀 위(화면 오른쪽)인가", "#c4"), ("B에서 모아로 덜 보이나", "#c4"), ("리본 말고 다른 곳은 그대로인가", None)])
T(3, 1, "c3_1_teacher", "두신 줄이기", "7두신 작화선생(A)에서 B는 다리만 짧게 해 6두신으로 만듭니다. 3-1과 3-6의 '두신이 나이를 많이 바꾼다'를 확인합니다.",
  "B — 원리 바꾸기: 다리만 짧게", "shorten only the legs so the figure is about 6 heads tall instead of 7 (keep her late-thirties face); keep the same framing.",
  [("A의 무릎이 기준선 5.25 근처인가", "#c1"), ("B가 키가 작고 둔해 보이나", "#c1"), ("B에서도 얼굴은 30대 후반 그대로인가", "#c6")])
T(3, 2, "c3_3_sia", "옆구리 고정", "팔을 든 시아(A)에서 B는 옆구리 길이와 어깨 높이를 팔을 내린 상태로 고정합니다.",
  "B — 원리 빼기: 옆구리를 늘리지 않기", "keep the torso sides and shoulder height exactly as with the arms down, as if the raised arm were attached without moving the torso; keep the same framing.",
  [("A의 든 팔 쪽 옆구리가 길어졌나", "#c3"), ("B에서 팔이 몸에 꽂힌 듯 보이나", "#c3"), ("두 장의 다리·옷은 그대로인가", None)])
T(4, 1, "c4_2_teacher", "마디 없는 손가락", "컵을 쥐려는 손(A)에서 B는 손가락을 마디 없이 둥글게 휜 곡선으로 바꿉니다.",
  "B — 원리 빼기: 마디 없이", "redraw the fingers as smooth curved tubes with no visible joints or knuckles; keep the same framing.",
  [("A의 손가락에 마디가 셋씩 보이나", "#c2"), ("B가 고무처럼 보이나", "#c2"), ("손가락이 다섯인가", "#c1")])
T(4, 2, "c4_4_haru", "브이를 다섯으로", "브이를 하는 하루(A)에서 B는 다섯 손가락을 모두 폅니다. 뜻을 전하는 손가락이 바뀌면 뜻이 바뀌는지 봅니다.",
  "B — 원리 바꾸기: 손가락 다섯", "open all five fingers (an open palm wave instead of a V sign); keep everything else identical.",
  [("A에서 검지·중지가 또렷이 떨어져 있나", "#c4"), ("B가 '안녕'이나 '다섯'으로 읽히나", "#c4"), ("손가락 수가 맞나", "#c1")])
T(5, 1, "c5_2_sia", "넥타이를 조끼 위로", "겹쳐 입은 시아(A)에서 B는 넥타이만 조끼 위로 꺼냅니다. 5-2의 겹침 순서를 확인합니다.",
  "B — 원리 바꾸기: 겹침 순서 틀리기", "pull the necktie out over the vest so it hangs on top of the vest; keep everything else identical.",
  [("A의 넥타이가 조끼 안으로 들어갔나", "#c2"), ("B에서 넥타이가 매달린 장식처럼 보이나", "#c2"), ("재킷·셔츠는 그대로인가", None)],
  tip="옷만 바꾸는 실습은 부분 수정(가슴 부분만 칠하기)으로 하면 얼굴이 흔들리지 않습니다.")
T(5, 2, "c5_6_moa", "몸까지 키운 코트", "큰 코트의 모아(A)에서 B는 코트 대신 몸 전체를 크게 합니다. 5-6의 '큰 옷은 어깨와 소매로'를 확인합니다.",
  "B — 원리 바꾸기: 몸을 키우기", "make the coat fit snugly (shoulder seams at the shoulders, sleeves at the wrists) and make her whole body wider instead; keep the same framing.",
  [("A의 어깨가 내려오고 소매가 손등을 덮나", "#c6"), ("B는 큰 옷이 아니라 큰 사람으로 보이나", "#c6"), ("코트 길이는 그대로인가", None)])
T(6, 1, "c6_4_sia", "목만 돌리기", "뒤돌아보는 시아(A)에서 B는 어깨와 골반을 뒤로 향한 채 목만 돌립니다. 6-4의 '나눠 맡기'를 확인합니다.",
  "B — 원리 빼기: 목만 150°", "keep the shoulders and hips facing completely away and turn only the neck so the face looks at the viewer; keep the same framing.",
  [("A의 머리·어깨·골반 선이 서로 다른 각인가", "#c4"), ("B의 목이 꺾여 보이나", "#c4"), ("머리카락 길이는 그대로인가", "02_hair.html#c2")])
T(6, 2, "c6_9_teacher", "바람 두 개", "바람 속 작화선생(A)에서 B는 코트 자락만 반대쪽으로 날립니다. 6-9의 '바람은 하나'를 확인합니다.",
  "B — 원리 바꾸기: 코트만 반대로", "make only the coat hem blow to the left while the hair still blows to the right; keep the same framing.",
  [("A의 머리카락과 코트가 같은 쪽인가", "#c9"), ("B에서 바람이 두 개로 보이나", "#c9"), ("코트가 머리카락보다 덜 날리나", "#c9")])
T(9, 1, "m9_1a", "규칙서 붙이기와 떼기", "같은 장면(카페에서 쉬는 하루)을 A는 규칙서 영어 묶음을 붙여, B는 장면 한 줄만으로 새 대화에서 만듭니다. 7부 진단 순서로 두 장을 점검합니다.",
  "B — 규칙서 없이 (새 대화에서 장면 한 줄만)", None,
  [("A의 하루가 번 2개·남색 줄을 지켰나", "02_hair.html#c4"), ("A·B의 비율(두신)과 나이 인상 비교", "03_body.html#c1"), ("B에서 무엇이 도구의 습관대로 나왔나", "#c1")],
  tip="B는 같은 대화에 이어 넣지 말고 새 대화에서 만듭니다. 앞 대화의 규칙이 남아 있으면 차이가 사라집니다.")
