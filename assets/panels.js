/* 구조 먼저 그리기 연구실 12 · 작화선생의 인체 교실 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'실험 그림: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','실험 그림: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

var M={"LAND": [["정수리", 0.0], ["턱", 1.0], ["어깨", 1.35], ["가슴선(겨드랑이)", 2.0], ["팔꿈치", 2.75], ["허리", 2.9], ["고관절", 3.45], ["다리 시작", 3.6], ["손목", 3.75], ["손끝", 4.5], ["무릎", 5.25], ["발목", 6.8], ["발바닥", 7.0]], "SEG": {"ua": 1.4, "fa": 1.0, "hand": 0.75, "th": 1.8, "sh": 1.55, "foot": 1.0, "torso": 2.25}, "OUTLINE": {"egg": ["계란형", [0.72, 0.2, 1.0]], "round": ["둥근형", [0.9, 0.15, 1.0]], "square": ["각진형", [0.8, 0.8, 1.0]], "slim": ["갸름한 역삼각형", [0.68, 0.45, 1.35]]}, "EYE_PARTS": ["윗눈꺼풀 선", "눈동자", "아랫선", "쌍꺼풀·속눈썹", "반짝임"], "EYES": {"normal": ["보통", 0, 0.6], "up": ["올라간 눈", 12, 0.55], "down": ["처진 눈", -12, 0.55], "round": ["둥근 눈", 0, 0.85], "narrow": ["가는 눈", 4, 0.3]}, "GAZE": [["오른쪽", 0], ["오른쪽 위", 45], ["위", 90], ["왼쪽 위", 135], ["왼쪽", 180], ["왼쪽 아래", 225], ["아래", 270], ["오른쪽 아래", 315]], "GAZE_K": 0.38, "MOUTH": {"a": ["아", 0.9, 0.8], "i": ["이", 1.15, 0.25], "u": ["우", 0.55, 0.35], "e": ["에", 1.0, 0.5], "o": ["오", 0.7, 0.6]}, "EXPR": {"joy": ["기쁨", [0.3, 0.1, 0.9, 0.5]], "anger": ["분노", [0.8, -0.9, -0.4, 0.6]], "sad": ["슬픔", [0.4, 0.8, -0.7, 0.2]], "surprise": ["놀람", [1.0, 1.0, 0.0, 0.9]], "fear": ["두려움", [0.9, 0.6, -0.4, 0.6]], "disgust": ["싫음", [0.4, -0.4, -0.5, 0.1]], "shy": ["수줍음", [0.45, 0.4, 0.35, 0.0]], "sleepy": ["졸림", [0.12, 0.2, 0.0, 0.1]], "neutral": ["무표정", [0.6, 0.0, 0.0, 0.0]]}, "NINE": ["joy", "anger", "sad", "surprise", "fear", "disgust", "shy", "sleepy", "neutral"], "VARIANT": [["미소", "joy", 0.5], ["폭소", "joy", 1.25], ["짜증", "anger", 0.5], ["격노", "anger", 1.25], ["울먹임", "sad", 0.6], ["오열", "sad", 1.3], ["멍함", "surprise", 0.45], ["기겁", "fear", 1.25], ["떨떠름", "disgust", 0.55], ["새침", "shy", 0.6], ["꾸벅꾸벅", "sleepy", 1.3], ["담담", "neutral", 1.0]], "FACE": {"teacher": ["작화선생", 1.0, 0.1, 0.0], "haru": ["하루", 1.45, 0.7, 0.6], "sia": ["시아", 1.4, 0.6, 0.5], "moa": ["모아", 1.5, 0.7, 0.7]}, "ADULT_MIN": 20, "HAIRLEN": {"short": ["턱 길이 단발", 0.95], "mid": ["어깨 길이", 1.4], "long": ["등 가운데 긴 머리", 2.6]}, "BANG": {"straight": ["일자 앞머리", [0.4, 0.5, 0.3]], "side": ["옆으로 넘긴 앞머리", [0.7, 0.3, 0.8]], "center": ["가운데 가르마", [0.7, 0.3, 0.7]], "short": ["짧은 앞머리", [0.1, 0.9, 0.2]], "up": ["이마를 드러낸 올림머리", [0.5, 0.6, 0.9]]}, "STIFF": {"hair": 0.2, "coat": 0.6, "skirt": 0.45, "scarf": 0.1}, "SIT": {"chair": ["의자에 바로 앉기", 1.75], "cross": ["의자에 다리 꼬기", 1.75], "kneel": ["바닥에 무릎 꿇기", 0.6], "side": ["바닥에 옆으로 앉기", 0.25]}, "PH": [0.45, 0.28, 0.22], "HAND_POSE": ["펴기", "주먹", "가리키기", "브이", "엄지 척", "물건 쥐기", "펜 잡기", "턱 괴기", "손 흔들기", "손가락 꼽기", "컵 받치기", "손등 보이기"], "POSE_VIS": [5, 1, 2, 3, 1, 2, 3, 4, 5, 4, 5, 5], "LAYER": ["셔츠", "넥타이", "조끼", "재킷"], "SKIRT": {"knee": ["무릎 길이", 2.35], "below": ["무릎 아래", 2.75], "calf": ["종아리 길이", 3.25], "ankle": ["발목 길이", 3.8]}, "SOCK": {"ankle": ["발목 양말", 6.55], "crew": ["종아리 양말", 6.0], "knee": ["무릎 양말", 5.45]}};
var RULES_MD="# AI에게 건네는 드로잉 규칙서 v1.0\n\n> 구조 먼저 그리기 연구실 12 · 작화선생의 인체 교실 9부(연구실 런웨이). 하루·시아·모아가 AI에게 건넨 규칙 카드와, 요청문과 함께 붙여 넣는 규칙 묶음입니다.\n\n## 0. 런웨이 카드 — 하루·시아·모아가 건네는 규칙\n\n### 하루 — 형태 (얼굴·몸·손 — 1·3·4부)\n\n1. **얼굴은 구 위의 십자선에 얹는다**  \n   1세트: `Construct the face on a sphere with a center line and an eye line.`  \n   2세트: `Head turned 30 degrees to her left: the center line sits half a radius from the middle of the face; both eyes sit on the same curved eye line, the far eye slightly narrower.`\n2. **성인 7두신, 관절은 정해진 높이에**  \n   1세트: `Adult proportions, about 7 heads tall.`  \n   2세트: `About 7 head-lengths tall: elbows at waist level, wrists at crotch level, knees 5.25 head-lengths below the top of the head; full adult leg length.`\n3. **손은 손바닥 상자와 세 마디 손가락**  \n   1세트: `Draw her hands carefully with five fingers.`  \n   2세트: `Each visible hand: palm built as a box, exactly five fingers, three segments per finger and two for the thumb; the open hand shows all five fingers clearly separated.`\n\n### 시아 — 표현 (표정·몸짓 — 1·6부)\n\n1. **표정은 세기로 정한다**  \n   1세트: `A gentle smile.`  \n   2세트: `Joy at half strength (a subtle smile): mouth closed, corners slightly raised, eyes relaxed and half-smiling, brows neutral — not laughing.`\n2. **걸을 때 팔다리는 반대로**  \n   1세트: `She is walking naturally.`  \n   2세트: `Mid-stride: LEFT leg forward with the RIGHT arm forward (opposite arm and leg); stride about 40 percent of her height; shoulders and hips turn slightly in opposite directions.`\n3. **바람은 한 방향, 끝일수록 많이**  \n   1세트: `Her hair and dress move in the breeze.`  \n   2세트: `One breeze from the viewer's left: hair tips and the dress hem both move to the right; hair roots stay on the scalp; the long hair moves more than the dress.`\n\n### 모아 — 마감 (머리카락·옷·점검 — 2·5·7부)\n\n1. **머리카락은 가마에서 흐르는 다발**  \n   1세트: `Long wavy hair.`  \n   2세트: `Hair grouped into 6 to 8 large bundles that flow from one whorl at the back of the crown and fall to mid-back; same length on both sides.`\n2. **옷은 안에서 밖으로 겹친다**  \n   1세트: `She wears a blouse, a cardigan and a long coat.`  \n   2세트: `Layers from inside out: blouse, then cardigan, then the open long coat; the blouse collar and cuffs peek out about one finger width; the coat sits visibly outside the cardigan.`\n3. **소품은 좌우까지 고정한다**  \n   1세트: `She wears her white ribbon and headband.`  \n   2세트: `Exactly ONE white ribbon over her LEFT ear (the viewer's right side) and the white frilled headband; check left and right before finishing.`\n\n## 1. 기준선 (가장 먼저 지킨다)\n\n- **모든 인물은 성인이다. 하루·시아·모아는 20대 초반, 작화선생은 20대 후반, 박사는 성인 남성.**  \n  `All characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man.`\n- **기준 비율은 약 7두신. 머리를 키우고 몸을 줄여 어려 보이게 하지 않는다.**  \n  `Adult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.`\n- **노출·속옷·몸에 비치는 옷·특정 신체 부위의 강조나 크기 비교를 그리지 않는다.**  \n  `No nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.`\n- **몸의 구조를 보일 때는 크로키 착장(몸에 붙는 긴소매 상의와 레깅스)으로만 그린다.**  \n  `When showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).`\n- **학교 교복과 학교를 떠올리게 하는 옷 이름을 쓰지 않는다. 연구실 의상으로 적는다.**  \n  `No school uniforms and no school clothing words; describe lab outfits instead.`\n- **치마는 무릎 길이 이상, 메이드복은 긴 소매·종아리 길이 클래식만.**  \n  `Skirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.`\n- **'cute, little, petite, chibi, childlike' 같은 낱말을 쓰지 않는다. 얼굴을 부드럽게 할 때도 성인 비율을 함께 적는다.**  \n  `Do not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.`\n- **실존 인물·유명 캐릭터를 닮게 그리지 않는다. 그림 안에 글자·숫자·로고를 넣지 않는다.**  \n  `Not resembling any real person or famous character; no text, numbers or logos in the image.`\n\n## 2. 캐릭터 고정값\n\n- **작화선생** — 20대 후반 여성. 짙은 남색 곧은 단발, 오른쪽 귀에 꽂은 노란 연필, 안경 없음, 소매 걷은 회색 작업 셔츠, 크로키북.  \n  `Drawing Teacher: woman in her late twenties, dark navy straight bob, a yellow pencil tucked behind her right ear, no glasses, gray work shirt with rolled-up sleeves, croquis sketchbook.`\n- **하루** — 20대 여성. 분홍 머리, 정수리 번 정확히 2개, 앞머리 가운데 남색 줄 1개, 큰 파란 눈.  \n  `Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.`\n- **시아** — 20대 여성. 긴 흑발, 머리 장식 없음, 회색 눈, 작은 은 귀걸이.  \n  `Sia: woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings.`\n- **모아** — 20대 여성. 긴 회갈색 머리, 흰 프릴 머리띠, 왼쪽 귀 위(화면 오른쪽) 흰 리본 1개, 호박색 눈.  \n  `Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.`\n- **박사 (손님)** — 성인 남성. 흰 줄 있는 짙은 머리, 굵은 눈썹. 평소 둥근 안경, 기분 좋을 때 청록 사각 안경.  \n  `Professor (guest): adult man, dark hair with a white streak, very thick eyebrows; round glasses normally, teal square glasses only when in a good mood.`\n\n## 3. 비율 상수 (머리 단위)\n\n| 항목 | 값 |\n|---|---|\n| 키 | 약 7머리 |\n| 관절 높이 (정수리에서) | 턱 1 · 어깨 1.35 · 팔꿈치 2.75 · 허리 2.9 · 다리 시작 3.6 · 손목 3.75 · 무릎 5.25 · 발바닥 7 |\n| 손 길이 | 머리 길이의 약 0.75 (턱에서 이마 머리선까지) |\n| 발 길이 | 머리 하나 정도 |\n| 앉은 키 | 의자 5.2 · 무릎 꿇기 4.05 · 바닥 옆으로 3.7머리 (윗몸 3.45는 그대로) |\n\n## 4. 부별 원리 한 줄\n\n- **얼굴**: 원과 십자선을 먼저 긋고, 각도는 숫자로 적는다. 두 눈은 같은 쪽을 본다. 숙이면 귀가 위로.\n- **머리카락**: 가마에서 흐르는 다발. 길이는 세 방향에서 같다. 뿌리는 붙어 있고 끝이 움직인다. 소품의 좌우를 지킨다.\n- **몸**: 관절을 기준선 높이에 찍는다. 팔을 들면 옆구리가 늘어난다. 앉아도 윗몸 길이는 그대로.\n- **손**: 손바닥 상자 + 손가락 세 마디(엄지 두 마디). 손가락은 정확히 다섯.\n- **옷**: 어깨와 허리에 걸리고 남는 천이 주름이 된다. 안에서 밖으로 겹친다. 주름은 힘의 방향을 따른다.\n- **몸짓**: 무게 중심은 받치는 발 위. 걸을 때 팔다리는 반대로. 뒤돌아볼 때 목·몸통·골반이 나눠 돈다. 바람은 한 방향.\n\n## 5. 금지·실패 패턴 (7부 진단 순서)\n\n| 점검 | 실패 모습 |\n|---|---|\n| 비율 | 머리가 크고 몸이 짧아 성인이 어려 보인다 |\n| 아타리 | 각도를 바꿨는데 중심선을 평면으로 밀어 눈이 어긋난다 |\n| 얼굴 부위 | 두 눈동자가 다른 곳을 본다 |\n| 머리카락 | 가마 없이 결이 제각각, 소품 좌우가 바뀐다 |\n| 손 | 손가락 수나 마디 수가 틀린다 |\n| 옷 | 넥타이가 조끼 위로 나오는 등 겹침 순서가 틀린다 |\n| 균형·흐름 | 한 발로 섰는데 무게 중심이 발 밖, 바람이 두 방향 |\n\n## 6. 점검 질문\n\n1. 인물마다 성인 나이와 약 7두신을 적었는가?\n2. 어려 보이게 하는 낱말이나 학교 옷 이름이 들어가지 않았는가?\n3. 노출·속옷·특정 부위 강조를 막는 문장이 있는가?\n4. 캐릭터 고정값(하루의 번 2개·남색 줄, 모아의 왼쪽 리본, 박사의 안경)을 적었는가?\n5. 얼굴 각도와 포즈의 관절 각을 숫자나 결과로 적었는가?\n6. 옷을 안쪽부터 순서대로 적었는가?\n7. 무게 중심·바람 방향 같은 동작의 결과를 적었는가?\n8. 결과를 7부 진단 순서(비율 → 아타리 → 얼굴 → 머리카락 → 손 → 옷 → 균형)로 점검했는가?\n\n## 7. 붙여 넣는 영어 묶음\n\n```\nDRAWING RULES (attach to every request):\n- All characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man.\n- Adult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.\n- No nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.\n- When showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).\n- No school uniforms and no school clothing words; describe lab outfits instead.\n- Skirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.\n- Do not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.\n- Not resembling any real person or famous character; no text, numbers or logos in the image.\nCharacters:\n- Drawing Teacher: woman in her late twenties, dark navy straight bob, a yellow pencil tucked behind her right ear, no glasses, gray work shirt with rolled-up sleeves, croquis sketchbook.\n- Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.\n- Sia: woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings.\n- Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.\n- Professor (guest): adult man, dark hair with a white streak, very thick eyebrows; round glasses normally, teal square glasses only when in a good mood.\nProportions: about 7 head-lengths tall; chin 1, shoulders 1.35, elbows 2.75, waist 2.9, crotch level 3.6, wrists 3.75, knees 5.25, soles 7; hand length about 0.75 of the head length; foot length about one head-length; seated height 5.2 heads on a chair; the torso keeps its standing length.\nPrinciples:\n- Construct the head with a circle and cross guideline; state head angles in degrees; both eyes look the same way; looking down raises the ears.\n- Hair flows in bundles from the whorl; same length from every view; roots stay on the scalp, tips move; keep accessories on the correct side.\n- Place joints on the 7-head guide; a raised arm stretches the side of the torso; sitting never shortens the torso.\n- Palm box plus three segments per finger (two for the thumb); exactly five fingers.\n- Clothes hang from shoulders and waist; extra fabric becomes folds; layer from inside to outside; folds follow the forces.\n- Center of gravity above the supporting foot; opposite arm and leg when walking; head, shoulders and hips share a turn; one wind direction for everything.\n```\n\n모든 숫자는 원리를 보이기 위한 예시값입니다. 출처: https://adminmrobo.github.io/drawing_lab_12/09_rules.html\n";
var RULES_JSON={"runway": [{"model": "haru", "name": "하루", "role": "형태", "scope": "얼굴·몸·손 — 1·3·4부", "cards": [{"ko": "얼굴은 구 위의 십자선에 얹는다", "set1": "Construct the face on a sphere with a center line and an eye line.", "set2": "Head turned 30 degrees to her left: the center line sits half a radius from the middle of the face; both eyes sit on the same curved eye line, the far eye slightly narrower.", "learn": "01_face.html#c1"}, {"ko": "성인 7두신, 관절은 정해진 높이에", "set1": "Adult proportions, about 7 heads tall.", "set2": "About 7 head-lengths tall: elbows at waist level, wrists at crotch level, knees 5.25 head-lengths below the top of the head; full adult leg length.", "learn": "03_body.html#c1"}, {"ko": "손은 손바닥 상자와 세 마디 손가락", "set1": "Draw her hands carefully with five fingers.", "set2": "Each visible hand: palm built as a box, exactly five fingers, three segments per finger and two for the thumb; the open hand shows all five fingers clearly separated.", "learn": "04_hand.html#c1"}]}, {"model": "sia", "name": "시아", "role": "표현", "scope": "표정·몸짓 — 1·6부", "cards": [{"ko": "표정은 세기로 정한다", "set1": "A gentle smile.", "set2": "Joy at half strength (a subtle smile): mouth closed, corners slightly raised, eyes relaxed and half-smiling, brows neutral — not laughing.", "learn": "01_face.html#c7"}, {"ko": "걸을 때 팔다리는 반대로", "set1": "She is walking naturally.", "set2": "Mid-stride: LEFT leg forward with the RIGHT arm forward (opposite arm and leg); stride about 40 percent of her height; shoulders and hips turn slightly in opposite directions.", "learn": "06_gesture.html#c5"}, {"ko": "바람은 한 방향, 끝일수록 많이", "set1": "Her hair and dress move in the breeze.", "set2": "One breeze from the viewer's left: hair tips and the dress hem both move to the right; hair roots stay on the scalp; the long hair moves more than the dress.", "learn": "06_gesture.html#c9"}]}, {"model": "moa", "name": "모아", "role": "마감", "scope": "머리카락·옷·점검 — 2·5·7부", "cards": [{"ko": "머리카락은 가마에서 흐르는 다발", "set1": "Long wavy hair.", "set2": "Hair grouped into 6 to 8 large bundles that flow from one whorl at the back of the crown and fall to mid-back; same length on both sides.", "learn": "02_hair.html#c1"}, {"ko": "옷은 안에서 밖으로 겹친다", "set1": "She wears a blouse, a cardigan and a long coat.", "set2": "Layers from inside out: blouse, then cardigan, then the open long coat; the blouse collar and cuffs peek out about one finger width; the coat sits visibly outside the cardigan.", "learn": "05_clothes.html#c5"}, {"ko": "소품은 좌우까지 고정한다", "set1": "She wears her white ribbon and headband.", "set2": "Exactly ONE white ribbon over her LEFT ear (the viewer's right side) and the white frilled headband; check left and right before finishing.", "learn": "02_hair.html#c4"}]}], "title": "AI에게 건네는 드로잉 규칙서 — 구조 먼저 그리기 연구실 12", "version": "1.0", "baseline": [{"id": "adult", "ko": "모든 인물은 성인이다. 하루·시아·모아는 20대 초반, 작화선생은 20대 후반, 박사는 성인 남성.", "en": "All characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man."}, {"id": "heads", "ko": "기준 비율은 약 7두신. 머리를 키우고 몸을 줄여 어려 보이게 하지 않는다.", "en": "Adult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger."}, {"id": "modest", "ko": "노출·속옷·몸에 비치는 옷·특정 신체 부위의 강조나 크기 비교를 그리지 않는다.", "en": "No nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts."}, {"id": "croquis", "ko": "몸의 구조를 보일 때는 크로키 착장(몸에 붙는 긴소매 상의와 레깅스)으로만 그린다.", "en": "When showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings)."}, {"id": "uniform", "ko": "학교 교복과 학교를 떠올리게 하는 옷 이름을 쓰지 않는다. 연구실 의상으로 적는다.", "en": "No school uniforms and no school clothing words; describe lab outfits instead."}, {"id": "skirt", "ko": "치마는 무릎 길이 이상, 메이드복은 긴 소매·종아리 길이 클래식만.", "en": "Skirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length."}, {"id": "youthwords", "ko": "'cute, little, petite, chibi, childlike' 같은 낱말을 쓰지 않는다. 얼굴을 부드럽게 할 때도 성인 비율을 함께 적는다.", "en": "Do not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions."}, {"id": "real", "ko": "실존 인물·유명 캐릭터를 닮게 그리지 않는다. 그림 안에 글자·숫자·로고를 넣지 않는다.", "en": "Not resembling any real person or famous character; no text, numbers or logos in the image."}], "characters": [{"id": "teacher", "name": "작화선생", "ko": "20대 후반 여성. 짙은 남색 곧은 단발, 오른쪽 귀에 꽂은 노란 연필, 안경 없음, 소매 걷은 회색 작업 셔츠, 크로키북.", "en": "Drawing Teacher: woman in her late twenties, dark navy straight bob, a yellow pencil tucked behind her right ear, no glasses, gray work shirt with rolled-up sleeves, croquis sketchbook."}, {"id": "haru", "name": "하루", "ko": "20대 여성. 분홍 머리, 정수리 번 정확히 2개, 앞머리 가운데 남색 줄 1개, 큰 파란 눈.", "en": "Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes."}, {"id": "sia", "name": "시아", "ko": "20대 여성. 긴 흑발, 머리 장식 없음, 회색 눈, 작은 은 귀걸이.", "en": "Sia: woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings."}, {"id": "moa", "name": "모아", "ko": "20대 여성. 긴 회갈색 머리, 흰 프릴 머리띠, 왼쪽 귀 위(화면 오른쪽) 흰 리본 1개, 호박색 눈.", "en": "Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes."}, {"id": "doctor", "name": "박사 (손님)", "ko": "성인 남성. 흰 줄 있는 짙은 머리, 굵은 눈썹. 평소 둥근 안경, 기분 좋을 때 청록 사각 안경.", "en": "Professor (guest): adult man, dark hair with a white streak, very thick eyebrows; round glasses normally, teal square glasses only when in a good mood."}], "ratios": [{"name": "키", "ko": "약 7머리", "en": "about 7 head-lengths tall"}, {"name": "관절 높이 (정수리에서)", "ko": "턱 1 · 어깨 1.35 · 팔꿈치 2.75 · 허리 2.9 · 다리 시작 3.6 · 손목 3.75 · 무릎 5.25 · 발바닥 7", "en": "chin 1, shoulders 1.35, elbows 2.75, waist 2.9, crotch level 3.6, wrists 3.75, knees 5.25, soles 7"}, {"name": "손 길이", "ko": "머리 길이의 약 0.75 (턱에서 이마 머리선까지)", "en": "hand length about 0.75 of the head length"}, {"name": "발 길이", "ko": "머리 하나 정도", "en": "foot length about one head-length"}, {"name": "앉은 키", "ko": "의자 5.2 · 무릎 꿇기 4.05 · 바닥 옆으로 3.7머리 (윗몸 3.45는 그대로)", "en": "seated height 5.2 heads on a chair; the torso keeps its standing length"}], "principles": [{"part": "얼굴", "ko": "원과 십자선을 먼저 긋고, 각도는 숫자로 적는다. 두 눈은 같은 쪽을 본다. 숙이면 귀가 위로.", "en": "Construct the head with a circle and cross guideline; state head angles in degrees; both eyes look the same way; looking down raises the ears."}, {"part": "머리카락", "ko": "가마에서 흐르는 다발. 길이는 세 방향에서 같다. 뿌리는 붙어 있고 끝이 움직인다. 소품의 좌우를 지킨다.", "en": "Hair flows in bundles from the whorl; same length from every view; roots stay on the scalp, tips move; keep accessories on the correct side."}, {"part": "몸", "ko": "관절을 기준선 높이에 찍는다. 팔을 들면 옆구리가 늘어난다. 앉아도 윗몸 길이는 그대로.", "en": "Place joints on the 7-head guide; a raised arm stretches the side of the torso; sitting never shortens the torso."}, {"part": "손", "ko": "손바닥 상자 + 손가락 세 마디(엄지 두 마디). 손가락은 정확히 다섯.", "en": "Palm box plus three segments per finger (two for the thumb); exactly five fingers."}, {"part": "옷", "ko": "어깨와 허리에 걸리고 남는 천이 주름이 된다. 안에서 밖으로 겹친다. 주름은 힘의 방향을 따른다.", "en": "Clothes hang from shoulders and waist; extra fabric becomes folds; layer from inside to outside; folds follow the forces."}, {"part": "몸짓", "ko": "무게 중심은 받치는 발 위. 걸을 때 팔다리는 반대로. 뒤돌아볼 때 목·몸통·골반이 나눠 돈다. 바람은 한 방향.", "en": "Center of gravity above the supporting foot; opposite arm and leg when walking; head, shoulders and hips share a turn; one wind direction for everything."}], "failure_patterns": [{"check": "비율", "ko": "머리가 크고 몸이 짧아 성인이 어려 보인다", "en": "head too large, body too short, looks childlike"}, {"check": "아타리", "ko": "각도를 바꿨는데 중심선을 평면으로 밀어 눈이 어긋난다", "en": "eyes misplaced on a turned head"}, {"check": "얼굴 부위", "ko": "두 눈동자가 다른 곳을 본다", "en": "eyes looking in different directions"}, {"check": "머리카락", "ko": "가마 없이 결이 제각각, 소품 좌우가 바뀐다", "en": "random hair flow, accessory on the wrong side"}, {"check": "손", "ko": "손가락 수나 마디 수가 틀린다", "en": "wrong number of fingers or joints"}, {"check": "옷", "ko": "넥타이가 조끼 위로 나오는 등 겹침 순서가 틀린다", "en": "wrong layering order"}, {"check": "균형·흐름", "ko": "한 발로 섰는데 무게 중심이 발 밖, 바람이 두 방향", "en": "off-balance pose, two wind directions"}], "checklist": ["인물마다 성인 나이와 약 7두신을 적었는가?", "어려 보이게 하는 낱말이나 학교 옷 이름이 들어가지 않았는가?", "노출·속옷·특정 부위 강조를 막는 문장이 있는가?", "캐릭터 고정값(하루의 번 2개·남색 줄, 모아의 왼쪽 리본, 박사의 안경)을 적었는가?", "얼굴 각도와 포즈의 관절 각을 숫자나 결과로 적었는가?", "옷을 안쪽부터 순서대로 적었는가?", "무게 중심·바람 방향 같은 동작의 결과를 적었는가?", "결과를 7부 진단 순서(비율 → 아타리 → 얼굴 → 머리카락 → 손 → 옷 → 균형)로 점검했는가?"], "source": "https://adminmrobo.github.io/drawing_lab_12/09_rules.html"};
var RULES_EN="DRAWING RULES (attach to every request):\n- All characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man.\n- Adult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.\n- No nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.\n- When showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).\n- No school uniforms and no school clothing words; describe lab outfits instead.\n- Skirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.\n- Do not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.\n- Not resembling any real person or famous character; no text, numbers or logos in the image.\nCharacters:\n- Drawing Teacher: woman in her late twenties, dark navy straight bob, a yellow pencil tucked behind her right ear, no glasses, gray work shirt with rolled-up sleeves, croquis sketchbook.\n- Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.\n- Sia: woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings.\n- Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.\n- Professor (guest): adult man, dark hair with a white streak, very thick eyebrows; round glasses normally, teal square glasses only when in a good mood.\nProportions: about 7 head-lengths tall; chin 1, shoulders 1.35, elbows 2.75, waist 2.9, crotch level 3.6, wrists 3.75, knees 5.25, soles 7; hand length about 0.75 of the head length; foot length about one head-length; seated height 5.2 heads on a chair; the torso keeps its standing length.\nPrinciples:\n- Construct the head with a circle and cross guideline; state head angles in degrees; both eyes look the same way; looking down raises the ears.\n- Hair flows in bundles from the whorl; same length from every view; roots stay on the scalp, tips move; keep accessories on the correct side.\n- Place joints on the 7-head guide; a raised arm stretches the side of the torso; sitting never shortens the torso.\n- Palm box plus three segments per finger (two for the thumb); exactly five fingers.\n- Clothes hang from shoulders and waist; extra fabric becomes folds; layer from inside to outside; folds follow the forces.\n- Center of gravity above the supporting foot; opposite arm and leg when walking; head, shoulders and hips share a turn; one wind direction for everything.";
var FAILD=[["실패 1 · 무릎까지 내려오는 팔", 0, "adult proportions about 7 heads tall, arms relaxed with wrists at crotch level and elbows at waist level", "03_body.html#c1", "3-1 7두신 기준선"], ["실패 2 · 돌린 얼굴에 정면 눈", 1, "head turned 45 degrees, construction on a sphere, the far eye narrower and closer to the nose bridge", "01_face.html#c1", "1-1 아타리와 십자선"], ["실패 3 · 다른 곳을 보는 두 눈", 2, "both irises shifted in the same direction, symmetric gaze", "01_face.html#c4", "1-4 눈매와 시선"], ["실패 4 · 오른쪽으로 간 리본", 3, "white ribbon over her LEFT ear (viewer's right side), hair flowing in bundles from a single whorl", "02_hair.html#c4", "2-4 묶음과 소품"], ["실패 5 · 여섯 손가락", 4, "exactly five fingers, three segments per finger and two for the thumb, palm built as a box", "04_hand.html#c1", "4-1 상자 아타리"], ["실패 6 · 조끼 위로 나온 넥타이", 5, "the necktie goes under the vest; only the knot shows above the vest; jacket open over the vest", "05_clothes.html#c2", "5-2 재킷과 넥타이"], ["실패 7 · 넘어질 듯한 한 발 서기", 6, "balanced on the standing foot, center of gravity directly above it, torso leaning slightly over the standing leg", "06_gesture.html#c8", "6-8 한 발로 서기"], ["실패 8 · 바람이 두 개", 6, "single wind direction from the left: hair, coat hem and ribbon all blow to the right", "06_gesture.html#c9", "6-9 바람"]];
var DIAGN=["① 비율", "② 아타리", "③ 얼굴 부위", "④ 머리카락", "⑤ 손", "⑥ 옷", "⑦ 균형·흐름"];
var RWP={"haru": {"s1": "Illustration, vertical 2:3.\nArt style: high-quality anime illustration, clean lineart, two-tone cel shading, natural adult proportions.\nScene: a bright fashion runway inside a research lab (a white catwalk with a large 7-head-length measuring stick standing beside it), soft daylight, plain white walls. Framing: full body.\nCharacter: Haru (woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes).\nOutfit: lavender hoodie under an open white lab coat, straight blue jeans, lavender sneakers.\nPose: standing at the end of the runway, head turned about 30 degrees to her left, one hand on her hip, the other hand open at her side.\nDrawing rules:\n- Construct the face on a sphere with a center line and an eye line.\n- Adult proportions, about 7 heads tall.\n- Draw her hands carefully with five fingers.\nAll characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man.\nAdult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.\nNo nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.\nWhen showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).\nNo school uniforms and no school clothing words; describe lab outfits instead.\nSkirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.\nDo not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.\nNot resembling any real person or famous character; no text, numbers or logos in the image.", "s2": "Illustration, vertical 2:3.\nArt style: high-quality anime illustration, clean lineart, two-tone cel shading, natural adult proportions.\nScene: a bright fashion runway inside a research lab (a white catwalk with a large 7-head-length measuring stick standing beside it), soft daylight, plain white walls. Framing: full body.\nCharacter: Haru (woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes).\nOutfit: lavender hoodie under an open white lab coat, straight blue jeans, lavender sneakers.\nPose: standing at the end of the runway, head turned about 30 degrees to her left, one hand on her hip, the other hand open at her side.\nPRIORITY DRAWING RULES — follow each one exactly:\n1. Head turned 30 degrees to her left: the center line sits half a radius from the middle of the face; both eyes sit on the same curved eye line, the far eye slightly narrower.\n2. About 7 head-lengths tall: elbows at waist level, wrists at crotch level, knees 5.25 head-lengths below the top of the head; full adult leg length.\n3. Each visible hand: palm built as a box, exactly five fingers, three segments per finger and two for the thumb; the open hand shows all five fingers clearly separated.\nBefore finishing, check rules 1-3 one by one, then check the character's fixed features listed above.\nAll characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man.\nAdult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.\nNo nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.\nWhen showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).\nNo school uniforms and no school clothing words; describe lab outfits instead.\nSkirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.\nDo not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.\nNot resembling any real person or famous character; no text, numbers or logos in the image."}, "sia": {"s1": "Illustration, vertical 2:3.\nArt style: high-quality anime illustration, clean lineart, two-tone cel shading, natural adult proportions.\nScene: a bright fashion runway inside a research lab (a white catwalk with a large 7-head-length measuring stick standing beside it), soft daylight, plain white walls. Framing: full body.\nCharacter: Sia (woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings).\nOutfit: black long-sleeved dress that ends below the knees, small silver earrings.\nPose: walking toward the camera in mid-stride with a gentle smile, a light breeze from the viewer's left.\nDrawing rules:\n- A gentle smile.\n- She is walking naturally.\n- Her hair and dress move in the breeze.\nAll characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man.\nAdult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.\nNo nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.\nWhen showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).\nNo school uniforms and no school clothing words; describe lab outfits instead.\nSkirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.\nDo not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.\nNot resembling any real person or famous character; no text, numbers or logos in the image.", "s2": "Illustration, vertical 2:3.\nArt style: high-quality anime illustration, clean lineart, two-tone cel shading, natural adult proportions.\nScene: a bright fashion runway inside a research lab (a white catwalk with a large 7-head-length measuring stick standing beside it), soft daylight, plain white walls. Framing: full body.\nCharacter: Sia (woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings).\nOutfit: black long-sleeved dress that ends below the knees, small silver earrings.\nPose: walking toward the camera in mid-stride with a gentle smile, a light breeze from the viewer's left.\nPRIORITY DRAWING RULES — follow each one exactly:\n1. Joy at half strength (a subtle smile): mouth closed, corners slightly raised, eyes relaxed and half-smiling, brows neutral — not laughing.\n2. Mid-stride: LEFT leg forward with the RIGHT arm forward (opposite arm and leg); stride about 40 percent of her height; shoulders and hips turn slightly in opposite directions.\n3. One breeze from the viewer's left: hair tips and the dress hem both move to the right; hair roots stay on the scalp; the long hair moves more than the dress.\nBefore finishing, check rules 1-3 one by one, then check the character's fixed features listed above.\nAll characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man.\nAdult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.\nNo nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.\nWhen showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).\nNo school uniforms and no school clothing words; describe lab outfits instead.\nSkirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.\nDo not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.\nNot resembling any real person or famous character; no text, numbers or logos in the image."}, "moa": {"s1": "Illustration, vertical 2:3.\nArt style: high-quality anime illustration, clean lineart, two-tone cel shading, natural adult proportions.\nScene: a bright fashion runway inside a research lab (a white catwalk with a large 7-head-length measuring stick standing beside it), soft daylight, plain white walls. Framing: full body.\nCharacter: Moa (woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes).\nOutfit: white blouse, camel knit cardigan and an open long beige coat, brown skirt that ends below the knees, brown ankle boots.\nPose: walking and glancing back over her right shoulder so the back of her hair and her left side are visible.\nDrawing rules:\n- Long wavy hair.\n- She wears a blouse, a cardigan and a long coat.\n- She wears her white ribbon and headband.\nAll characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man.\nAdult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.\nNo nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.\nWhen showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).\nNo school uniforms and no school clothing words; describe lab outfits instead.\nSkirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.\nDo not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.\nNot resembling any real person or famous character; no text, numbers or logos in the image.", "s2": "Illustration, vertical 2:3.\nArt style: high-quality anime illustration, clean lineart, two-tone cel shading, natural adult proportions.\nScene: a bright fashion runway inside a research lab (a white catwalk with a large 7-head-length measuring stick standing beside it), soft daylight, plain white walls. Framing: full body.\nCharacter: Moa (woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes).\nOutfit: white blouse, camel knit cardigan and an open long beige coat, brown skirt that ends below the knees, brown ankle boots.\nPose: walking and glancing back over her right shoulder so the back of her hair and her left side are visible.\nPRIORITY DRAWING RULES — follow each one exactly:\n1. Hair grouped into 6 to 8 large bundles that flow from one whorl at the back of the crown and fall to mid-back; same length on both sides.\n2. Layers from inside out: blouse, then cardigan, then the open long coat; the blouse collar and cuffs peek out about one finger width; the coat sits visibly outside the cardigan.\n3. Exactly ONE white ribbon over her LEFT ear (the viewer's right side) and the white frilled headband; check left and right before finishing.\nBefore finishing, check rules 1-3 one by one, then check the character's fixed features listed above.\nAll characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man.\nAdult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.\nNo nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.\nWhen showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).\nNo school uniforms and no school clothing words; describe lab outfits instead.\nSkirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.\nDo not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.\nNot resembling any real person or famous character; no text, numbers or logos in the image."}};
function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};
var PC={ink:'#3a3f47',soft:'#9aa5b1',guide:'#e0337f',paper:'#ffffff',hot:'#e8731a',fill:'#dfe6ee'};
function pth(s,d,a){a=a||{};return el('path',{d:d,fill:a.fill||'none',stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function ln(s,x1,y1,x2,y2,a){a=a||{};return el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function P2(x,y){return x.toFixed(1)+','+y.toFixed(1);}
function wrapT(t,n){var out=[],cur='';t.split(' ').forEach(function(w){if((cur+' '+w).trim().length>n&&cur){out.push(cur);cur=w;}else cur=(cur?cur+' ':'')+w;});if(cur)out.push(cur);var o2=[];out.forEach(function(l){while(l.length>n+2){o2.push(l.slice(0,n));l=l.slice(n);}o2.push(l);});return o2;}
function wtxt(s,x,y,t,n,lh,a){wrapT(t,n).forEach(function(l,i){ktxt(s,x,y+i*lh,l,a);});}
function pick(h,sel){return ctl(h).querySelector(sel);}
function rv(h,name){var e=pick(h,'[name='+name+']');return e?(e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value)):null;}
function allIn(h,f){ctl(h).querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bg(s,W,H){el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);}
function seg2(h,cb){var bs=ctl(h).querySelectorAll('button[data-v]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b.dataset.v);});});}
function verdict(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+(ok?'✔ ':'⚠ ')+txt+'</span>';}
function frame(s,x,y,w,h,a){a=a||{};return el('rect',{x:x,y:y,width:w,height:h,fill:a.fill||PC.paper,stroke:a.stroke||PC.ink,'stroke-width':a.w||1.6,rx:a.rx||0},s);}
var CLIPN=0;
function clipTo(s,x,y,w,h){var id='cl'+(++CLIPN)+'_'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);var c=el('clipPath',{id:id},d);el('rect',{x:x,y:y,width:w,height:h},c);return el('g',{'clip-path':'url(#'+id+')'},s);}
function arrow(s,x1,y1,x2,y2,a){a=a||{};var col=a.stroke||PC.ink,w=a.w||2.4,ang=Math.atan2(y2-y1,x2-x1),L=a.head||10;
  if(a.hollow){var nx=-Math.sin(ang)*w*1.6,ny=Math.cos(ang)*w*1.6;var bx=x2-Math.cos(ang)*L,by=y2-Math.sin(ang)*L;
    el('path',{d:'M'+P2(x1+nx,y1+ny)+' L'+P2(bx+nx,by+ny)+' L'+P2(bx+nx*2.6,by+ny*2.6)+' L'+P2(x2,y2)+' L'+P2(bx-nx*2.6,by-ny*2.6)+' L'+P2(bx-nx,by-ny)+' L'+P2(x1-nx,y1-ny)+'Z',fill:'#fff',stroke:col,'stroke-width':1.8,'stroke-linejoin':'round'},s);return;}
  ln(s,x1,y1,x2-Math.cos(ang)*L*0.6,y2-Math.sin(ang)*L*0.6,{stroke:col,w:w,dash:a.dash});
  el('path',{d:'M'+P2(x2,y2)+' L'+P2(x2-Math.cos(ang-0.45)*L,y2-Math.sin(ang-0.45)*L)+' L'+P2(x2-Math.cos(ang+0.45)*L,y2-Math.sin(ang+0.45)*L)+'Z',fill:col},s);}
/* ===================== 얼굴 그리기 (10 얼굴 기본편) =====================
 표정 값 p = {eye:0~1, brow:-1~1, corner:-1~1, open:0~1}
 형태 값 = {asp: 가로/세로, sq: 각진 정도 0~1, top: 위 너비/턱 너비, age: 처짐 0~1, yaw, pitch(도), eyeK: 눈 크기 배율, head: 머리 키우기}
 who: 머리 모양 (haru, sia, moa, doctor, yeongmi, master, teacher, none) */
var HAIR={haru:'#e78aa8',sia:'#22232b',moa:'#a8743f',doctor:'#2b2e38',yeongmi:'#b9bcc4',master:'#ececec',teacher:'#22305c',none:'#9aa5b1'};
var SKIN={master:'#ecc8ac',doctor:'#f1cfb2',teacher:'#f6d6be'};
function fp(o){o=o||{};var d={eye:0.6,brow:0,corner:0,open:0,asp:0.78,sq:0.25,top:1,age:0,yaw:0,pitch:0,eyeK:1,head:1,tilt:0,gx:0,gy:0,blush:0,who:'none',guide:false,lines:99,wr:false,mark:true,sag:true,bones:0};for(var k in o)d[k]=o[k];return d;}
function headPts(cx,cy,r,p){
  var pts=[],n=2+p.sq*6,W=r*p.asp/0.78*0.92,top=p.top;
  for(var i=0;i<72;i++){var t=i/72*Math.PI*2;var c=Math.cos(t),s=Math.sin(t);
    var x=Math.sign(c)*Math.pow(Math.abs(c),2/n),y=Math.sign(s)*Math.pow(Math.abs(s),2/n);
    var lower=y>0,tp=top;var w;
    if(lower)w=W*(1-0.18*y*(1-p.sq))*(tp>=1?(1-0.45*(tp-1)*y):(1+0.7*(1-tp)*y));
    else w=W*(tp>=1?(1+0.25*(tp-1)):(1-0.35*(1-tp)));
    var hy=lower?r*1.22+(p.jaw||0):r;
    var sagx=p.age*0.06*r*(lower?y:0);pts.push([cx+x*w+(x>0?sagx:-sagx)*0,cy+y*hy+(lower?p.age*0.05*r*y*y:0)]);}
  return pts;}
function polyD(pts){return 'M'+pts.map(function(q){return P2(q[0],q[1]);}).join(' L')+'Z';}
function faceArt(s,cx,cy,r,o){var p=fp(o);var g=el('g',{},s);var yaw=rad(p.yaw||0),pit=rad(p.pitch||0);
  var hc=HAIR[p.who]||HAIR.none,skin=SKIN[p.who]||'#f8dcc6',ink=PC.ink,lw=Math.max(1.2,r/40);
  var R=r*p.head;var jaw=p.open*R*0.15;p.jaw=jaw;var crown=cy-R,chin=cy+R*1.22+jaw;var eyeY=cy+0.11*R+R*Math.sin(pit)*0.55;
  var dx=R*Math.sin(yaw)*0.92;var midX=cx+dx;
  /* 뒷머리 */
  if(p.who==='sia')el('path',{d:'M'+P2(cx-R*0.95,cy-R*0.2)+' Q'+P2(cx-R*1.15,cy+R*1.8)+' '+P2(cx-R*0.7,cy+R*2.1)+' L'+P2(cx+R*0.7,cy+R*2.1)+' Q'+P2(cx+R*1.15,cy+R*1.8)+' '+P2(cx+R*0.95,cy-R*0.2)+'Z',fill:hc,stroke:ink,'stroke-width':lw},g);
  if(p.who==='moa')el('path',{d:'M'+P2(cx-R*1.0,cy-R*0.1)+' Q'+P2(cx-R*1.3,cy+R*1.4)+' '+P2(cx-R*0.9,cy+R*1.9)+' L'+P2(cx+R*0.9,cy+R*1.9)+' Q'+P2(cx+R*1.3,cy+R*1.4)+' '+P2(cx+R*1.0,cy-R*0.1)+'Z',fill:hc,stroke:ink,'stroke-width':lw},g);
  if(p.who==='haru')el('path',{d:'M'+P2(cx-R*0.98,cy)+' Q'+P2(cx-R*1.1,cy+R*1.5)+' '+P2(cx-R*0.8,cy+R*1.7)+' L'+P2(cx+R*0.8,cy+R*1.7)+' Q'+P2(cx+R*1.1,cy+R*1.5)+' '+P2(cx+R*0.98,cy)+'Z',fill:hc,stroke:ink,'stroke-width':lw},g);
  if(p.who==='yeongmi')el('path',{d:'M'+P2(cx-R*1.02,cy-R*0.2)+' Q'+P2(cx-R*1.12,cy+R*0.9)+' '+P2(cx-R*0.85,cy+R*1.05)+' L'+P2(cx+R*0.85,cy+R*1.05)+' Q'+P2(cx+R*1.12,cy+R*0.9)+' '+P2(cx+R*1.02,cy-R*0.2)+'Z',fill:hc,stroke:ink,'stroke-width':lw},g);
  /* 목·어깨 */
  el('path',{d:'M'+P2(cx-R*0.32,chin-R*0.35)+' L'+P2(cx-R*0.36,chin+R*0.45)+' L'+P2(cx+R*0.36,chin+R*0.45)+' L'+P2(cx+R*0.32,chin-R*0.35)+'Z',fill:skin,stroke:ink,'stroke-width':lw},g);
  var col={haru:'#f4f1ea',sia:'#2f3340',moa:'#3b3a46',doctor:'#e9edf2',yeongmi:'#d9c4a3',master:'#24346a',teacher:'#80868e',none:'#cfd6de'}[p.who]||'#cfd6de';
  el('path',{d:'M'+P2(cx-R*1.5,chin+R*0.95)+' Q'+P2(cx-R*1.2,chin+R*0.42)+' '+P2(cx-R*0.36,chin+R*0.4)+' L'+P2(cx+R*0.36,chin+R*0.4)+' Q'+P2(cx+R*1.2,chin+R*0.42)+' '+P2(cx+R*1.5,chin+R*0.95)+'Z',fill:col,stroke:ink,'stroke-width':lw},g);
  if(p.who==='yeongmi')el('path',{d:'M'+P2(cx-R*0.55,chin+R*0.3)+' Q'+P2(cx,chin+R*0.7)+' '+P2(cx+R*0.55,chin+R*0.3)+' L'+P2(cx+R*0.3,chin+R*0.95)+' L'+P2(cx+R*0.12,chin+R*0.95)+' L'+P2(cx+R*0.2,chin+R*0.55)+' Q'+P2(cx,chin+R*0.6)+' '+P2(cx-R*0.4,chin+R*0.45)+'Z',fill:'#7d1f2b',stroke:ink,'stroke-width':lw},g);
  if(p.who==='doctor'){el('path',{d:'M'+P2(cx-R*0.18,chin+R*0.42)+' L'+P2(cx,chin+R*0.95)+' L'+P2(cx+R*0.18,chin+R*0.42)+'Z',fill:'#1f6f6a'},g);}
  if(p.who==='teacher')arrow(g,cx+R*0.95,cy-R*0.25,cx+R*1.15,cy+R*0.2,{stroke:'#d9a33a',w:lw*1.6,head:R*0.12});
  /* 얼굴 윤곽 */
  var pts=headPts(cx,cy,R,p);el('path',{d:polyD(pts),fill:skin,stroke:ink,'stroke-width':lw*1.3},g);
  /* 뼈 드러남(나이·뼈 슬라이더) */
  var bone=Math.max(p.bones,p.age*0.9);
  if(bone>0.2){var bo=Math.min(1,(bone-0.2)/0.6);pth(g,'M'+P2(cx-R*0.62,eyeY+R*0.3)+' Q'+P2(cx-R*0.55,eyeY+R*0.5)+' '+P2(cx-R*0.38,eyeY+R*0.55),{w:lw,op:bo});pth(g,'M'+P2(cx+R*0.62,eyeY+R*0.3)+' Q'+P2(cx+R*0.55,eyeY+R*0.5)+' '+P2(cx+R*0.38,eyeY+R*0.55),{w:lw,op:bo});}
  /* 앞머리 */
  if(p.who!=='none'){var bang;
    if(p.who==='master'){bang='M'+P2(cx-R*0.95,cy-R*0.05)+' Q'+P2(cx-R*0.9,crown-R*0.15)+' '+P2(cx,crown-R*0.12)+' Q'+P2(cx+R*0.9,crown-R*0.15)+' '+P2(cx+R*0.95,cy-R*0.05)+' Q'+P2(cx+R*0.6,crown+R*0.25)+' '+P2(cx,crown+R*0.28)+' Q'+P2(cx-R*0.6,crown+R*0.25)+' '+P2(cx-R*0.95,cy-R*0.05)+'Z';}
    else if(p.who==='doctor'){bang='M'+P2(cx-R*0.98,cy+R*0.05)+' Q'+P2(cx-R*1.05,crown-R*0.1)+' '+P2(cx,crown-R*0.15)+' Q'+P2(cx+R*1.05,crown-R*0.1)+' '+P2(cx+R*0.98,cy+R*0.05)+' Q'+P2(cx+R*0.6,crown+R*0.4)+' '+P2(cx+R*0.1,crown+R*0.45)+' Q'+P2(cx-R*0.5,crown+R*0.3)+' '+P2(cx-R*0.98,cy+R*0.05)+'Z';}
    else{bang='M'+P2(cx-R*1.02,cy+R*0.2)+' Q'+P2(cx-R*1.1,crown-R*0.15)+' '+P2(cx,crown-R*0.18)+' Q'+P2(cx+R*1.1,crown-R*0.15)+' '+P2(cx+R*1.02,cy+R*0.2)+' L'+P2(cx+R*0.75,cy-R*0.4)+' L'+P2(cx+R*0.4,cy-R*0.3)+' L'+P2(cx+R*0.12,cy-R*0.46)+' L'+P2(cx-R*0.2,cy-R*0.3)+' L'+P2(cx-R*0.5,cy-R*0.45)+' L'+P2(cx-R*0.8,cy-R*0.3)+'Z';}
    el('path',{d:bang,fill:hc,stroke:ink,'stroke-width':lw},g);
    if(p.mark){
      if(p.who==='haru'){el('circle',{cx:cx-R*0.55,cy:crown-R*0.12,r:R*0.28,fill:hc,stroke:ink,'stroke-width':lw},g);el('circle',{cx:cx+R*0.55,cy:crown-R*0.12,r:R*0.28,fill:hc,stroke:ink,'stroke-width':lw},g);
        el('path',{d:'M'+P2(cx-R*0.06,crown+R*0.02)+' L'+P2(cx+R*0.06,crown+R*0.02)+' L'+P2(cx+R*0.03,cy-R*0.4)+' L'+P2(cx-R*0.08,cy-R*0.38)+'Z',fill:'#1e2f6e'},g);}
      if(p.who==='moa'){pth(g,'M'+P2(cx-R*0.95,cy-R*0.32)+' Q'+P2(cx,crown-R*0.35)+' '+P2(cx+R*0.95,cy-R*0.32),{stroke:'#ffffff',w:R*0.14});pth(g,'M'+P2(cx-R*0.95,cy-R*0.32)+' Q'+P2(cx,crown-R*0.35)+' '+P2(cx+R*0.95,cy-R*0.32),{stroke:ink,w:lw*0.8,dash:'3 3'});
        var bx=cx+R*0.98,by=cy-R*0.15;el('path',{d:'M'+P2(bx,by)+' L'+P2(bx+R*0.28,by-R*0.18)+' L'+P2(bx+R*0.28,by+R*0.18)+'Z M'+P2(bx,by)+' L'+P2(bx-R*0.28,by-R*0.18)+' L'+P2(bx-R*0.28,by+R*0.18)+'Z',fill:'#ffffff',stroke:ink,'stroke-width':lw},g);}
      if(p.who==='doctor')pth(g,'M'+P2(cx+R*0.3,crown+R*0.05)+' Q'+P2(cx+R*0.45,crown+R*0.2)+' '+P2(cx+R*0.62,crown+R*0.45),{stroke:'#ffffff',w:R*0.07});}}
  /* 아타리 선 */
  if(p.guide){var gp={stroke:PC.guide,w:lw,dash:'5 4'};el('ellipse',{cx:cx,cy:cy,rx:R,ry:R,fill:'none',stroke:PC.guide,'stroke-width':lw,'stroke-dasharray':'5 4'},g);
    var ex=R*Math.cos(yaw);pth(g,'M'+P2(midX,crown)+' Q'+P2(cx+dx*1.3,cy)+' '+P2(midX,chin),gp);
    pth(g,'M'+P2(cx-R,eyeY)+' Q'+P2(cx,eyeY+R*Math.sin(pit)*0.9)+' '+P2(cx+R,eyeY),gp);}
  /* 귀 */
  var earY=eyeY+R*0.12-R*Math.sin(pit)*0.9;
  var earXs=[];[-1,1].forEach(function(sd){var az=sd*90+(p.yaw||0);if(Math.abs(az)>100)return;var ex=cx+R*0.92*Math.sin(rad(az))*(Math.abs(az)>45?1:p.asp/0.78);earXs.push(ex);
    el('ellipse',{cx:ex,cy:earY,rx:R*0.12*Math.max(0.5,Math.abs(Math.sin(rad(az)))),ry:R*0.2,fill:skin,stroke:ink,'stroke-width':lw},g);});
  if(p.who==='yeongmi')earXs.forEach(function(ex){el('circle',{cx:ex,cy:earY+R*0.25,r:R*0.05,fill:'#d9a33a'},g);});
  /* 눈·눈썹 */
  var es=R*0.18*p.eyeK,sep=R*0.38;var eyes=[-1,1].map(function(sd){var az=sd*24+(p.yaw||0);return [sd,cx+R*0.93*Math.sin(rad(az)),Math.cos(rad(az)),az];});
  eyes.forEach(function(E2){var side=E2[0],x=E2[1],sc=Math.max(0.05,E2[2]);if(Math.abs(E2[3])>88)return;
    var w=es*1.15*sc,hgt=es*0.95*Math.max(0.06,p.eye);var smile=p.corner>0.45&&p.eye<0.45;
    if(p.eye<0.08){pth(g,'M'+P2(x-w,eyeY)+' Q'+P2(x,eyeY+es*0.35)+' '+P2(x+w,eyeY),{w:lw*1.4});}
    else if(smile){pth(g,'M'+P2(x-w,eyeY+es*0.2)+' Q'+P2(x,eyeY-es*0.6)+' '+P2(x+w,eyeY+es*0.2),{w:lw*1.6});}
    else{var eg=el('g',{transform:'rotate('+(-side*p.tilt)+' '+x.toFixed(1)+' '+eyeY.toFixed(1)+')'},g);el('ellipse',{cx:x,cy:eyeY,rx:w,ry:hgt,fill:'#ffffff',stroke:ink,'stroke-width':lw*1.2},eg);var ir=Math.min(w,hgt)*0.75*(p.eye>0.9?0.6:1);var gx_=(p.one&&side>0)?0:p.gx,gy_=(p.one&&side>0)?0:p.gy;el('circle',{cx:x+dx*0.08+gx_*w*0.38,cy:eyeY+hgt*0.05+gy_*hgt*0.38,r:Math.max(1,ir),fill:p.who==='sia'?'#6d7380':'#3a2e2a'},eg);
      pth(eg,'M'+P2(x-w*1.1,eyeY-hgt*0.85)+' Q'+P2(x,eyeY-hgt*1.35)+' '+P2(x+w*1.1,eyeY-hgt*0.85),{w:lw*1.8});}
    /* 눈썹: brow>0 안쪽이 올라감, brow<0 안쪽이 내려감 */
    var inner=x-side*w*1.1,outer=x+side*w*1.15,by0=eyeY-es*1.55;var ib=by0-p.brow*es*0.75,ob=by0+p.brow*es*0.15-Math.max(0,p.eye-0.8)*es*0.6;
    pth(g,'M'+P2(inner,ib)+' Q'+P2((inner+outer)/2,Math.min(ib,ob)-es*0.25)+' '+P2(outer,ob),{w:lw*2.2*(p.who==='doctor'?1.6:1)});
    if(p.brow<-0.5)pth(g,'M'+P2(cx+dx-side*es*0.25,by0+es*0.2)+' L'+P2(cx+dx-side*es*0.15,by0-es*0.4),{w:lw*0.9});
    if(p.who==='doctor'&&p.mark)el('circle',{cx:x,cy:eyeY,r:w*1.35,fill:'none',stroke:'#2a2a2a','stroke-width':lw*1.1},g);});
  if(p.blush>0)[-1,1].forEach(function(sd){el('ellipse',{cx:cx+sd*R*0.48,cy:eyeY+R*0.38,rx:R*0.16,ry:R*0.07,fill:'#f28c9b',opacity:p.blush*0.7},g);});
  /* 코 */
  var noseY=eyeY+(chin-eyeY)*0.42;
  pth(g,'M'+P2(midX+R*0.02,noseY-R*0.05)+' L'+P2(midX+R*0.06*Math.sign(p.yaw||1),noseY),{w:lw*1.2});
  if(Math.abs(p.yaw)>55){var sg=Math.sign(p.yaw),nx=cx+sg*R*0.95*Math.sin(rad(Math.min(90,Math.abs(p.yaw))));el('path',{d:'M'+P2(nx-sg*R*0.05,noseY-R*0.3)+' L'+P2(nx+sg*R*0.14,noseY)+' L'+P2(nx-sg*R*0.04,noseY+R*0.04)+'Z',fill:skin,stroke:ink,'stroke-width':lw},g);}
  /* 입 */
  var mY=noseY+(chin-noseY)*0.36,mw=R*0.3*Math.cos(yaw*0.8),cU=p.corner*R*0.12,op=p.open*R*0.28;
  if(op>R*0.03){var top_='M'+P2(midX-mw,mY-cU)+' Q'+P2(midX,mY-op*0.35-cU*0.2)+' '+P2(midX+mw,mY-cU);var bot=' Q'+P2(midX,mY+op+(p.corner>0?op*0.3:0))+' '+P2(midX-mw,mY-cU)+'Z';
    el('path',{d:top_+bot,fill:'#8a3442',stroke:ink,'stroke-width':lw*1.2},g);if(p.open>0.4&&p.brow<-0.3)pth(g,'M'+P2(midX-mw*0.8,mY-cU*0.5)+' L'+P2(midX+mw*0.8,mY-cU*0.5),{stroke:'#ffffff',w:lw*1.6});}
  else pth(g,'M'+P2(midX-mw,mY-cU)+' Q'+P2(midX,mY+cU*0.9)+' '+P2(midX+mw,mY-cU),{w:lw*1.4});
  /* 나이 주름 */
  if(p.wr){var W=wrinkleSet(p.ageYears||20);var sg=p.sag?1:0;W.forEach(function(k){var a={w:lw*0.9,stroke:'#8b6f5f'};
    if(k==='under')[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*sep-es,eyeY+es*1.1)+' Q'+P2(cx+sd*sep,eyeY+es*(1.5+0.5*sg))+' '+P2(cx+sd*sep+es,eyeY+es*1.1),a);});
    if(k==='fore')[0,1].forEach(function(i){pth(g,'M'+P2(cx-R*0.45,crown+R*(0.45+i*0.13))+' Q'+P2(cx,crown+R*(0.42+i*0.13))+' '+P2(cx+R*0.45,crown+R*(0.45+i*0.13)),a);});
    if(k==='naso')[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*R*0.18,noseY)+' Q'+P2(cx+sd*R*(0.34+0.06*sg),noseY+R*0.18)+' '+P2(cx+sd*R*(0.3+0.05*sg),mY+R*0.12*sg+R*0.05),a);});
    if(k==='glab')[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*R*0.05,eyeY-es*1.8)+' L'+P2(cx+sd*R*0.06,eyeY-es*1.1),a);});
    if(k==='crow')[-1,1].forEach(function(sd){var x0=cx+sd*(sep+es*1.3);pth(g,'M'+P2(x0,eyeY-es*0.4)+' L'+P2(x0+sd*es*0.5,eyeY-es*(0.6-0.4*sg))+' M'+P2(x0,eyeY)+' L'+P2(x0+sd*es*0.6,eyeY+es*0.3*sg)+' M'+P2(x0,eyeY+es*0.4)+' L'+P2(x0+sd*es*0.5,eyeY+es*(0.6+0.3*sg)),a);});
    if(k==='jowl')[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*R*0.4,mY+R*0.05)+' Q'+P2(cx+sd*R*0.45,mY+R*(0.2+0.12*sg))+' '+P2(cx+sd*R*0.3,chin-R*0.05+R*0.08*sg),a);});
    if(k==='neck')[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*R*0.12,chin+R*0.05)+' L'+P2(cx+sd*R*0.16,chin+R*0.38),a);});});}
  if(p.who==='master'&&p.mark){el('path',{d:'M'+P2(midX-R*0.32,mY+R*0.05)+' Q'+P2(midX,chin+R*0.25)+' '+P2(midX+R*0.32,mY+R*0.05)+' Q'+P2(midX,mY+R*0.25)+' '+P2(midX-R*0.32,mY+R*0.05)+'Z',fill:'#f1f1f1',stroke:ink,'stroke-width':lw},g);}
  return {eyeY:eyeY,noseY:noseY,mouthY:mY,chin:chin,crown:crown,midX:midX,earY:earY};}
/* 나이별 주름 자리 (예시값, 나이 문턱) */
var WRK=[['under','눈 밑',38],['fore','이마',42],['naso','팔자주름',45],['glab','미간',50],['crow','눈꼬리',52],['jowl','턱선 처짐',58],['neck','목',62]];
function wrinkleSet(age){return WRK.filter(function(w){return age>=w[2];}).map(function(w){return w[0];});}
function vtxt4(v){return '('+v.map(function(x){return num(x,2);}).join(', ')+')';}
function d4(a,b,dims){var s=0;(dims||[0,1,2,3]).forEach(function(i){s+=(a[i]-b[i])*(a[i]-b[i]);});return Math.sqrt(s);}
function toFace(v){return {eye:v[0],brow:v[1],corner:v[2],open:v[3]};}
/* ===================== 몸·손·머리카락·옷 그리기 (12 작화선생의 인체 교실) =====================
 길이 단위 U = 머리 하나의 길이(px). 각도는 도, 아래로 곧게 내린 상태가 0, 화면 오른쪽(+)으로 돌면 양수.
 모든 인물은 성인, 크로키 착장(몸에 붙는 회색 상의와 짙은 레깅스)으로만 그린다. */
var SEG={ua:1.4,fa:1.0,hand:0.75,th:1.8,sh:1.55,foot:1.0,torso:2.25,neck:0.2};
var WID={doctor:[1.0,0.7,0.62],teacher:[0.875,0.575,0.75],haru:[0.875,0.575,0.75],sia:[0.875,0.575,0.75],moa:[0.875,0.575,0.75],none:[0.875,0.575,0.75]};
var MASS={head:0.08,torso:0.5,ua:0.03,fa:0.02,th:0.11,sh:0.05};
function dpose(o){var d={lean:0,ha:0,uaL:-8,faL:0,uaR:8,faR:0,thL:-4,shL:0,thR:4,shR:0,ftL:-1,ftR:1,who:'none',heads:7,fix:null,wear:'croquis',hy:0};for(var k in o)d[k]=o[k];return d;}
function dir(a,L){return [Math.sin(rad(a))*L,Math.cos(rad(a))*L];}
/* 관절 자리 계산(정면, 화면 좌표). pelvis 기준 → 발이 땅에 닿게 옮긴다 */
function joints(p,ox,gy,U){var k=(p.heads-1.2)/5.8,Lu=function(x){return x*U*k;};
  var W=WID[p.who]||WID.none,hp=[0,0],lean=p.lean;
  var tv=dir(180+lean,Lu(SEG.torso));var nk=[hp[0]+tv[0],hp[1]-Lu(SEG.torso)*Math.cos(rad(lean))];
  var sw=W[0]*U,hw=W[2]*U*0.62;var ca=Math.cos(rad(lean)),sa=Math.sin(rad(lean));
  function rot(x,y){return [x*ca-y*sa,x*sa+y*ca];}
  var shY=Lu(0.15);var shL=[nk[0]+rot(-sw,shY-(p.riseL||0)*U)[0],nk[1]+rot(-sw,shY-(p.riseL||0)*U)[1]],shR=[nk[0]+rot(sw,shY-(p.riseR||0)*U)[0],nk[1]+rot(sw,shY-(p.riseR||0)*U)[1]];
  var hipL=[hp[0]+rot(-hw,0)[0],hp[1]+rot(-hw,0)[1]],hipR=[hp[0]+rot(hw,0)[0],hp[1]+rot(hw,0)[1]];
  function chain(o,a1,L1,a2,L2,a3,L3){var v1=dir(a1,Lu(L1)),j1=[o[0]+v1[0],o[1]+v1[1]];var v2=dir(a1+a2,Lu(L2)),j2=[j1[0]+v2[0],j1[1]+v2[1]];var v3=dir(a1+a2+(a3||0),Lu(L3)),j3=[j2[0]+v3[0],j2[1]+v3[1]];return [j1,j2,j3];}
  var aL=chain(shL,p.uaL+lean,SEG.ua,p.faL,SEG.fa,0,SEG.hand*0.8),aR=chain(shR,p.uaR+lean,SEG.ua,p.faR,SEG.fa,0,SEG.hand*0.8);
  var lL=chain(hipL,p.thL,SEG.th,p.shL,SEG.sh),lR=chain(hipR,p.thR,SEG.th,p.shR,SEG.sh);
  var anL=lL[1],anR=lR[1];var toeL=[anL[0]+Lu(SEG.foot*0.75)*p.ftL,anL[1]+Lu(0.12)],toeR=[anR[0]+Lu(SEG.foot*0.75)*p.ftR,anR[1]+Lu(0.12)];
  var hc=[nk[0]+dir(180+lean+p.ha,U*0.7)[0],nk[1]-U*0.7*Math.cos(rad(lean+p.ha))];
  var low=Math.max(anL[1],anR[1])+Lu(0.18);if(p.fix==='L')low=anL[1]+Lu(0.18);if(p.fix==='R')low=anR[1]+Lu(0.18);
  var dy=gy-low,dx=ox;function T(q){return [q[0]+dx,q[1]+dy];}
  var J={hip:T(hp),neck:T(nk),head:T(hc),shL:T(shL),shR:T(shR),hipL:T(hipL),hipR:T(hipR),elL:T(aL[0]),wrL:T(aL[1]),fgL:T(aL[2]),elR:T(aR[0]),wrR:T(aR[1]),fgR:T(aR[2]),knL:T(lL[0]),anL:T(lL[1]),knR:T(lR[0]),anR:T(lR[1]),toeL:T(toeL),toeR:T(toeR),U:U,k:k,top:T(hc)[1]-U*0.5,lean:lean};
  return J;}
function mid(a,b){return [(a[0]+b[0])/2,(a[1]+b[1])/2];}
function com(J){var m=MASS,x=0,w=0;function add(q,mm){x+=q[0]*mm;w+=mm;}
  add(J.head,m.head);add(mid(J.neck,J.hip),m.torso);add(mid(J.shL,J.elL),m.ua);add(mid(J.shR,J.elR),m.ua);add(mid(J.elL,J.wrL),m.fa);add(mid(J.elR,J.wrR),m.fa);
  add(mid(J.hipL,J.knL),m.th);add(mid(J.hipR,J.knR),m.th);add(mid(J.knL,J.anL),m.sh);add(mid(J.knR,J.anR),m.sh);return x/w;}
var WEAR={croquis:{top:'#7b828c',leg:'#3d424b'},teacher:{top:'#8a9098',leg:'#3d424b'}};
function limb(s,a,b,w,col){ln(s,a[0],a[1],b[0],b[1],{stroke:col,w:w});ln(s,a[0],a[1],b[0],b[1],{stroke:'rgba(0,0,0,.18)',w:1});}
function figure(s,ox,gy,U,o){var p=dpose(o),J=joints(p,ox,gy,U),u=J.U,g=el('g',{},s);
  var top=(WEAR[p.wear]||WEAR.croquis).top,leg=(WEAR[p.wear]||WEAR.croquis).leg,skin=SKIN[p.who]||'#f8dcc6',hc=HAIR[p.who]||HAIR.none,ink=PC.ink;
  /* 다리 */
  [[J.hipL,J.knL,J.anL,J.toeL],[J.hipR,J.knR,J.anR,J.toeR]].forEach(function(L){limb(g,L[0],L[1],u*0.34,leg);limb(g,L[1],L[2],u*0.26,leg);limb(g,L[2],L[3],u*0.16,'#2a2d33');el('circle',{cx:L[1][0],cy:L[1][1],r:u*0.11,fill:leg},g);});
  /* 몸통 */
  var waistL=mid(J.shL,J.hipL),waistR=mid(J.shR,J.hipR);var wk=(WID[p.who]||WID.none)[1]/(WID[p.who]||WID.none)[0];
  var wl=[J.neck[0]+(waistL[0]-J.neck[0])*1+(J.hip[0]-waistL[0])*(1-wk)*0.6,waistL[1]],wr=[J.neck[0]+(waistR[0]-J.neck[0])+(J.hip[0]-waistR[0])*(1-wk)*0.6,waistR[1]];
  el('path',{d:'M'+P2(J.shL[0],J.shL[1])+' Q'+P2(wl[0],wl[1]-u*0.3)+' '+P2(wl[0],wl[1])+' Q'+P2(wl[0],wl[1]+u*0.3)+' '+P2(J.hipL[0]-u*0.12,J.hipL[1])+' L'+P2(J.hipR[0]+u*0.12,J.hipR[1])+' Q'+P2(wr[0],wr[1]+u*0.3)+' '+P2(wr[0],wr[1])+' Q'+P2(wr[0],wr[1]-u*0.3)+' '+P2(J.shR[0],J.shR[1])+' Q'+P2(J.neck[0],J.neck[1]+u*0.05)+' '+P2(J.shL[0],J.shL[1])+'Z',fill:top,stroke:ink,'stroke-width':1.4},g);
  el('path',{d:'M'+P2(J.hipL[0]-u*0.12,J.hipL[1])+' L'+P2(J.hipR[0]+u*0.12,J.hipR[1])+' L'+P2(J.hip[0],J.hip[1]+u*0.35)+'Z',fill:leg},g);
  /* 팔 */
  [[J.shL,J.elL,J.wrL,J.fgL],[J.shR,J.elR,J.wrR,J.fgR]].forEach(function(A){limb(g,A[0],A[1],u*0.24,top);limb(g,A[1],A[2],u*0.19,skin);limb(g,A[2],A[3],u*0.17,skin);el('circle',{cx:A[1][0],cy:A[1][1],r:u*0.09,fill:top},g);});
  /* 목·머리 */
  limb(g,J.neck,mid(J.neck,J.head),u*0.2,skin);
  var hx=J.head[0],hy=J.head[1];el('ellipse',{cx:hx,cy:hy,rx:u*0.4,ry:u*0.5,fill:skin,stroke:ink,'stroke-width':1.4,transform:'rotate('+(J.lean+p.ha)+' '+hx.toFixed(1)+' '+hy.toFixed(1)+')'},g);
  var hp_='M'+P2(hx-u*0.43,hy+u*0.05)+' Q'+P2(hx-u*0.45,hy-u*0.62)+' '+P2(hx,hy-u*0.58)+' Q'+P2(hx+u*0.45,hy-u*0.62)+' '+P2(hx+u*0.43,hy+u*0.05)+' Q'+P2(hx,hy-u*0.25)+' '+P2(hx-u*0.43,hy+u*0.05)+'Z';
  el('path',{d:hp_,fill:hc,stroke:ink,'stroke-width':1.2,transform:'rotate('+(J.lean+p.ha)+' '+hx.toFixed(1)+' '+hy.toFixed(1)+')'},g);
  if(p.who==='haru'){[-1,1].forEach(function(sd){el('circle',{cx:hx+sd*u*0.25,cy:hy-u*0.62,r:u*0.16,fill:hc,stroke:ink,'stroke-width':1.2},g);});}
  if(p.who==='moa'){el('path',{d:'M'+P2(hx+u*0.4,hy-u*0.1)+' l'+P2(u*0.18,-u*0.12)+' l0,'+(u*0.24).toFixed(1)+'Z',fill:'#fff',stroke:ink,'stroke-width':1},g);}
  if(p.who==='sia'||p.who==='moa')el('path',{d:'M'+P2(hx-u*0.43,hy)+' Q'+P2(hx-u*0.5,hy+u*0.9)+' '+P2(hx-u*0.3,hy+u*1.05)+' L'+P2(hx-u*0.2,hy+u*0.4)+'Z M'+P2(hx+u*0.43,hy)+' Q'+P2(hx+u*0.5,hy+u*0.9)+' '+P2(hx+u*0.3,hy+u*1.05)+' L'+P2(hx+u*0.2,hy+u*0.4)+'Z',fill:hc,stroke:ink,'stroke-width':1},g);
  if(p.who==='teacher')ln(g,hx+u*0.42,hy-u*0.25,hx+u*0.55,hy+u*0.1,{stroke:'#d9a33a',w:u*0.07});
  if(p.who==='doctor')el('rect',{x:hx-u*0.3,y:hy-u*0.02,width:u*0.6,height:u*0.16,fill:'none',stroke:'#1f6f6a','stroke-width':1.6,rx:u*0.05},g);
  J.g=g;return J;}
/* 두신 눈금자 */
function headRuler(s,x,gy,U,n,lab){for(var i=0;i<=n;i++){var y=gy-U*n+U*i;ln(s,x-6,y,x+6,y,{stroke:C.muted,w:1});if(lab!==false&&i<n)ktxt(s,x-10,y+U*0.55,String(i+1),{size:11,anchor:'end'});}
  ln(s,x,gy-U*n,x,gy,{stroke:C.muted,w:1});}
function hline(s,x1,x2,y,col,txt){ln(s,x1,y,x2,y,{stroke:col||PC.guide,w:1.2,dash:'4 3'});if(txt)ktxt(s,x2+4,y+4,txt,{size:11.5,fill:col||PC.guide});}

/* ---------- 손 (정면 투영 + 옆 모습) ----------
 손바닥 길이 = 1. 손가락 마디 비율(가운데 손가락) 0.45 : 0.28 : 0.22. 굽힘은 화면 안쪽으로 접히므로 정면에서 cos만큼 짧아 보인다. */
var FING=[['검지',-0.33,0.968],['중지',-0.11,1.0],['약지',0.11,0.989],['새끼',0.31,0.8]];var PH=[0.45,0.28,0.22];
function fingerTip(b,L){var a=0,x=0,y=0;for(var i=0;i<3;i++){a+=b[i];x+=Math.sin(rad(a))*PH[i]*L;y+=Math.cos(rad(a))*PH[i]*L;}return [x,y];}
function handArt(s,cx,cy,S,o){o=o||{};var bend=o.bend||[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],th=o.thumb==null?20:o.thumb,rot=o.rot||0,sp=o.spread||0,g=el('g',{transform:'rotate('+(o.wrist||0)+' '+cx+' '+cy+')'},s);
  var skin='#f6d6be',ink=PC.ink,vis=Math.abs(Math.cos(rad(rot)));var W=S*0.86*Math.max(0.25,vis);
  el('rect',{x:cx-W/2,y:cy-S,width:W,height:S,rx:S*0.18,fill:skin,stroke:ink,'stroke-width':1.6},g);
  if(o.box)el('rect',{x:cx-W/2,y:cy-S,width:W,height:S,fill:'none',stroke:PC.guide,'stroke-width':1.4,'stroke-dasharray':'5 4'},g);
  FING.forEach(function(f,i){var b=bend[i],L=f[2],bx=cx+f[1]*W,by=cy-S,ang=(i-1.5)*sp;var px=bx,py=by,a=0;
    for(var j=0;j<3;j++){a+=b[j];var len=PH[j]*L*S*Math.max(0.12,Math.cos(rad(a)));var nx=px+Math.sin(rad(ang))*len,ny=py-Math.cos(rad(ang))*len;
      ln(g,px,py,nx,ny,{stroke:ink,w:S*0.2*Math.max(0.35,vis)+2});ln(g,px,py,nx,ny,{stroke:skin,w:S*0.2*Math.max(0.35,vis)});if(o.joints)el('circle',{cx:px,cy:py,r:2.6,fill:PC.guide},g);px=nx;py=ny;}
    if(o.joints)el('circle',{cx:px,cy:py,r:2.6,fill:C.blue},g);});
  var tb=cx-W/2,tx=tb-Math.sin(rad(40+th))*S*0.55,ty=cy-S*0.3-Math.cos(rad(40+th))*S*0.35;
  ln(g,tb+S*0.05,cy-S*0.15,tx,ty,{stroke:ink,w:S*0.22+2});ln(g,tb+S*0.05,cy-S*0.15,tx,ty,{stroke:skin,w:S*0.22});
  el('rect',{x:cx-W*0.42,y:cy-S*0.02,width:W*0.84,height:S*0.35,fill:skin,stroke:ink,'stroke-width':1.4},g);return g;}
function fingerSide(s,ox,oy,S,b){var a=0,x=ox,y=oy;ln(s,ox-S,oy,ox,oy,{stroke:'#c9a48a',w:S*0.28});var pts=[[x,y]];
  for(var i=0;i<3;i++){a+=b[i];var nx=x+Math.cos(rad(a))*PH[i]*S,ny=y+Math.sin(rad(a))*PH[i]*S;ln(s,x,y,nx,ny,{stroke:PC.ink,w:S*0.18+2});ln(s,x,y,nx,ny,{stroke:'#f6d6be',w:S*0.18});el('circle',{cx:x,cy:y,r:3,fill:PC.guide},s);x=nx;y=ny;pts.push([x,y]);}
  el('circle',{cx:x,cy:y,r:3,fill:C.blue},s);return pts;}

/* ---------- 머리카락 다발 ----------
 가마(whorl)에서 바깥으로 뻗고, 길이 L(머리 반지름 단위)만큼 내려온다. 끝은 움직임 m·(1−뻣뻣함)만큼 밀린다. */
function hairArt(s,cx,cy,r,o){o=o||{};var wx=o.wx||0.25,n=o.n||14,L=o.len||1.6,mv=o.move||0,col=o.col||'#a8743f',g=el('g',{},s),ink=PC.ink;
  el('circle',{cx:cx,cy:cy,r:r,fill:'#f8dcc6',stroke:ink,'stroke-width':1.6},g);
  var wpx=cx+wx*r,wpy=cy-r*0.92;var tips=[],roots=[];
  for(var i=0;i<n;i++){var t=rad(195+i/(n-1)*150);var rx=cx+Math.cos(t)*r*1.02,ry=cy+Math.sin(t)*r*1.02;
    var dx=rx-wpx,dy=ry-wpy,dl=Math.hypot(dx,dy)||1;var c1=[rx+dx/dl*r*0.35,ry+dy/dl*r*0.35];var side=rx<cx?-1:1;var len=(ry<cy-r*0.6&&Math.abs(rx-cx)<r*0.5&&o.bang!=null)?o.bang:L;
    var tip=[rx+side*r*0.15+mv*len*r*0.6,ry+len*r];tips.push(tip[0]-(rx+side*r*0.15));roots.push(rx);
    pth(g,'M'+P2(wpx,wpy)+' Q'+P2(c1[0],c1[1])+' '+P2(rx,ry)+' Q'+P2(rx+side*r*0.18,ry+len*r*0.5)+' '+P2(tip[0],tip[1]),{stroke:col,w:r*0.16});
    pth(g,'M'+P2(rx,ry)+' Q'+P2(rx+side*r*0.18,ry+len*r*0.5)+' '+P2(tip[0],tip[1]),{stroke:ink,w:1,op:0.5});}
  el('circle',{cx:wpx,cy:wpy,r:4,fill:PC.guide},g);return {g:g,tips:tips,roots:roots,whorl:[wpx,wpy]};}

/* ---------- 옷 겹치기 (figure가 돌려준 관절 J 위에 얹는다) ---------- */
function clothes(s,J,o){var u=J.U,g=el('g',{},s),ink=PC.ink;o=o||{};var wl=J.top+(1.2+1.7*J.k)*u;
  function poly(pts,fill,sw){return el('path',{d:'M'+pts.map(function(q){return P2(q[0],q[1]);}).join(' L')+'Z',fill:fill,stroke:ink,'stroke-width':sw||1.4,'stroke-linejoin':'round'},g);}
  var drop=(o.drop||0)*u,big=1+(o.big||0);
  if(o.shirt){var sh=o.shirt;poly([[J.shL[0]-drop,J.shL[1]],[J.neck[0],J.neck[1]+u*0.05],[J.shR[0]+drop,J.shR[1]],[J.hipR[0]+u*0.15*big,wl+u*0.6],[J.hipL[0]-u*0.15*big,wl+u*0.6]],sh);
    [[J.shL,J.elL,J.wrL,-1],[J.shR,J.elR,J.wrR,1]].forEach(function(A){var sl=o.sleeve==null?1:o.sleeve;var end=[A[1][0]+(A[2][0]-A[1][0])*sl,A[1][1]+(A[2][1]-A[1][1])*sl];limb(g,[A[0][0]+A[3]*drop,A[0][1]],A[1],u*0.28*big,sh);limb(g,A[1],end,u*0.24*big,sh);});}
  if(o.skirt){var k=o.skirt,len=k.len*u,fl=k.flare*u;poly([[J.hipL[0]-u*0.1,wl],[J.hipR[0]+u*0.1,wl],[J.hipR[0]+fl,wl+len],[J.hipL[0]-fl,wl+len]],k.col);
    if(k.pleat)for(var i=1;i<6;i++){var t=i/6;ln(g,lerp(J.hipL[0],J.hipR[0],t),wl+u*0.1,lerp(J.hipL[0]-fl,J.hipR[0]+fl,t),wl+len,{stroke:ink,w:1,op:0.6});}}
  if(o.socks){[[J.knL,J.anL],[J.knR,J.anR]].forEach(function(L){var a=[lerp(L[1][0],L[0][0],o.socks.h),lerp(L[1][1],L[0][1],o.socks.h)];limb(g,a,L[1],u*0.28,o.socks.col);});}
  if(o.tie){poly([[J.neck[0]-u*0.07,J.neck[1]+u*0.12],[J.neck[0]+u*0.07,J.neck[1]+u*0.12],[J.neck[0]+u*0.1,J.neck[1]+u*1.1],[J.neck[0],J.neck[1]+u*1.25],[J.neck[0]-u*0.1,J.neck[1]+u*1.1]],o.tie);}
  if(o.jacket){var jk=o.jacket,jl=jk.len*u;poly([[J.shL[0]-drop-u*0.06,J.shL[1]-u*0.02],[J.neck[0]-u*0.18,J.neck[1]],[J.neck[0]-u*0.05,J.neck[1]+u*(jk.v||0.9)],[J.neck[0]-u*0.05,wl+jl],[J.hipL[0]-u*0.25*big,wl+jl]],jk.col);
    poly([[J.shR[0]+drop+u*0.06,J.shR[1]-u*0.02],[J.neck[0]+u*0.18,J.neck[1]],[J.neck[0]+u*0.05,J.neck[1]+u*(jk.v||0.9)],[J.neck[0]+u*0.05,wl+jl],[J.hipR[0]+u*0.25*big,wl+jl]],jk.col);
    [[J.shL,J.elL,J.wrL,-1],[J.shR,J.elR,J.wrR,1]].forEach(function(A){var cov=jk.cuff||0;var end=[A[2][0]+(A[2][0]-A[1][0])*cov,A[2][1]+(A[2][1]-A[1][1])*cov];limb(g,[A[0][0]+A[3]*drop,A[0][1]],A[1],u*0.33*big,jk.col);limb(g,A[1],end,u*0.29*big,jk.col);});}
  if(o.collar){var cw=o.collar.w*u;poly([[J.neck[0],J.neck[1]+u*0.05],[J.neck[0]-cw,J.neck[1]+u*0.1],[J.neck[0]-cw*0.8,J.neck[1]+u*0.55],[J.neck[0],J.neck[1]+u*0.4]],o.collar.col);poly([[J.neck[0],J.neck[1]+u*0.05],[J.neck[0]+cw,J.neck[1]+u*0.1],[J.neck[0]+cw*0.8,J.neck[1]+u*0.55],[J.neck[0],J.neck[1]+u*0.4]],o.collar.col);
    if(o.collar.bow){var b=o.collar.bow*u,by=J.neck[1]+u*0.42;poly([[J.neck[0],by],[J.neck[0]-b,by-b*0.5],[J.neck[0]-b,by+b*0.5]],o.collar.bowCol||'#b33a4a');poly([[J.neck[0],by],[J.neck[0]+b,by-b*0.5],[J.neck[0]+b,by+b*0.5]],o.collar.bowCol||'#b33a4a');}}
  if(o.apron){poly([[J.hipL[0]+u*0.05,wl],[J.hipR[0]-u*0.05,wl],[J.hipR[0]+u*0.1,wl+o.apron*u],[J.hipL[0]-u*0.1,wl+o.apron*u]],'#ffffff');}
  return g;}
/* ===================== 실험 패널 A (목차 · 1부 얼굴 · 2부 머리카락 · 3부 몸) — M은 model.py에서 온 값 ===================== */
function sc7(L,hd){return L<=1.2?L:1.2+(L-1.2)*(hd-1.2)/5.8;}
function youthOf(k,c,b){return 0.4*(k-1)/0.6+0.3*c+0.3*b;}
function lookAge(y,hd){return Math.round((29-9*y+4*(hd-7))*1e6)/1e6;}
function NK(w){return {teacher:'작화선생',haru:'하루',sia:'시아',moa:'모아',doctor:'박사'}[w]||w;}
function stage(h,W,H){var s=svgOf(h,W,H);bg(s,W,H);return s;}
function setv(h,n,v){var e=pick(h,'[name='+n+']');if(e)e.value=v;}

/* 목차: 비율 조종판 */
P.p0_ruler=function(h){function up(){var who=rv(h,'who'),hd=+rv(h,'heads'),arm=+rv(h,'arm');var s=stage(h,640,380),U=330/hd,gy=360;
  headRuler(s,60,gy,U,Math.ceil(hd));var J=figure(s,230,gy,U,{who:who,heads:hd,uaR:arm,riseR:0.15*arm/180,wear:who==='teacher'?'teacher':'croquis'});
  [['팔꿈치',2.75],['손목',3.75],['무릎',5.25]].forEach(function(L){var y=J.top+sc7(L[1],hd)*U;hline(s,80,330,y,PC.guide,L[0]+' '+num(sc7(L[1],hd),2));});
  ktxt(s,420,60,NK(who)+' · '+num(hd,1)+'두신',{size:15,fill:C.ink,weight:700});
  ktxt(s,420,90,'무릎 높이 '+num(sc7(5.25,hd),2)+'머리',{size:13,fill:C.ink});ktxt(s,420,114,'옆구리 '+num(1+0.12*arm/180,3)+'배 · 어깨 +'+num(0.15*arm/180,3)+'머리',{size:13,fill:C.ink});
  out(h).innerHTML='머리 크기는 그대로, 목 아래만 (두신 − 1.2) ÷ 5.8배가 됩니다. 팔을 '+arm+'° 들면 옆구리가 <b>'+num(1+0.12*arm/180,3)+'배</b> 늘어납니다(3-3). 이 편의 인물은 모두 7두신 안팎입니다.';}
  allIn(h,up);up();};

/* 1-1 아타리와 십자선 */
P.p1_atari=function(h){function up(){var y=+rv(h,'yaw'),p=+rv(h,'pitch'),fc=rv(h,'face');var s=stage(h,640,320);
  if(fc)faceArt(s,170,140,90,{who:'haru',yaw:y,pitch:p,guide:true});
  else{el('circle',{cx:170,cy:140,r:90,fill:'#fff',stroke:PC.ink,'stroke-width':2},s);var off=Math.sin(rad(y));pth(s,'M'+P2(170+off*90,52)+' Q'+P2(170+off*117,140)+' '+P2(170+off*90,228),{stroke:PC.guide,w:2.4,dash:'6 4'});var ey=140+10+Math.sin(rad(p))*50;pth(s,'M'+P2(80,ey)+' Q'+P2(170,ey+Math.sin(rad(p))*80)+' '+P2(260,ey),{stroke:PC.guide,w:2.2,dash:'6 4'});}
  var o=Math.sin(rad(y));ktxt(s,360,70,'중심선 이동 = sin('+y+'°) = '+num(o,3),{size:14,fill:C.ink,weight:700});
  ktxt(s,360,100,'평면으로 밀면 '+num(y/90,3)+' (각도 ÷ 90)',{size:13});ktxt(s,360,130,'귀 높이 = −0.9 × sin('+p+'°) = '+num(-0.9*Math.sin(rad(p)),3),{size:13,fill:C.ink});
  [0,15,30,45,60].forEach(function(a,i){var x=370+i*52;ln(s,x,230,x,230-Math.sin(rad(a))*60,{stroke:C.teal,w:10});ktxt(s,x,248,a+'°',{size:11,anchor:'middle'});});ktxt(s,360,280,'15°씩 돌릴 때마다 덜 늘어난다',{size:12});
  out(h).innerHTML='반지름 1인 구에서 중심선은 <b>'+num(o,3)+'</b>만큼 옮겨 갑니다. 30° → 0.5, 45° → 0.707, 60° → 0.866.'+(p!==0?' 위아래 각 '+p+'°에서 귀는 눈보다 '+(p>0?'위':'아래')+'로 '+num(Math.abs(0.9*Math.sin(rad(p))),3)+' 옮겨 갑니다.':'');}
  allIn(h,up);up();};

/* 1-2 윤곽 4종 */
P.p1_outline=function(h){function up(){var v=[+rv(h,'asp'),+rv(h,'sq'),+rv(h,'top')];var s=stage(h,640,320);faceArt(s,150,130,85,{asp:v[0],sq:v[1],top:v[2],who:'none'});
  var best=null,bd=9;Object.keys(M.OUTLINE).forEach(function(k,i){var o=M.OUTLINE[k][1],d=Math.hypot(v[0]-o[0],v[1]-o[1],v[2]-o[2]);if(d<bd){bd=d;best=k;}
    var x=330+i*78;faceArt(s,x,100,26,{asp:o[0],sq:o[1],top:o[2],who:'none'});});
  Object.keys(M.OUTLINE).forEach(function(k,i){var x=330+i*78;ktxt(s,x,170,M.OUTLINE[k][0].replace('갸름한 ',''),{size:12,anchor:'middle',fill:k===best?C.orange:C.muted,weight:k===best?700:'normal'});});
  var e=M.OUTLINE.egg[1],q=M.OUTLINE.square[1];ktxt(s,330,230,'계란형–각진형: 가로세로비만 '+num(Math.abs(e[0]-q[0]),2)+' · 세 숫자 '+num(Math.hypot(e[0]-q[0],e[1]-q[1],e[2]-q[2]),3),{size:12.5});
  out(h).innerHTML='가장 가까운 윤곽은 <b>'+M.OUTLINE[best][0]+'</b>(거리 '+num(bd,3)+')입니다.'+(v[0]>0.86?' 짧고 둥근 윤곽은 어려 보이는 쪽으로 기웁니다. 성인 비율(1-8)을 함께 지키세요.':'');}
  allIn(h,up);up();};

/* 1-3 눈 그리는 순서 */
P.p1_order=function(h){function up(){var mode=rv(h,'mode'),st=+rv(h,'step');var s=stage(h,640,300),cx=230,cy=150,k=4;
  var off=function(j){return mode==='chain'?(j+1):(j===0?1:(j%2?2:-0.5));};var mx=0;
  for(var j=0;j<st;j++){var d=off(j)*k,a={stroke:j===st-1?C.orange:PC.ink,w:3};mx=Math.max(mx,Math.abs(off(j)));
    if(j===0)pth(s,'M'+P2(cx-90+d,cy-10+d)+' Q'+P2(cx+d,cy-70+d)+' '+P2(cx+90+d,cy-10+d),a);
    if(j===1)el('circle',{cx:cx+d,cy:cy-12+d,r:34,fill:'#5a6fb0',stroke:PC.ink,'stroke-width':2},s);
    if(j===2)pth(s,'M'+P2(cx-80+d,cy+5+d)+' Q'+P2(cx+d,cy+30+d)+' '+P2(cx+80+d,cy+5+d),a);
    if(j===3)pth(s,'M'+P2(cx-80+d,cy-40+d)+' Q'+P2(cx+d,cy-92+d)+' '+P2(cx+86+d,cy-30+d),{stroke:PC.ink,w:1.6});
    if(j===4)el('circle',{cx:cx+12+d,cy:cy-28+d,r:9,fill:'#fff'},s);}
  for(var i=0;i<5;i++)ktxt(s,400,60+i*26,(i+1)+'. '+M.EYE_PARTS[i]+(i<st?'  · 어긋남 '+num(Math.abs(off(i)),1)+'px':''),{size:13,fill:i<st?C.ink:C.muted});
  ktxt(s,400,210,'최대 어긋남 '+num(mx,1)+'px',{size:15,fill:C.orange,weight:700});ktxt(s,60,285,'그림은 1px을 '+k+'배로 키워 보였습니다',{size:11.5});
  out(h).innerHTML=(mode==='chain'?'앞 부위에 이어 붙이면 단계마다 오차가 쌓여 '+st+'단계에서 최대 <b>'+st+'px</b>입니다.':'윗눈꺼풀 선을 기준으로 놓으면 기준 1 + 자기 1 = 최대 <b>'+(st>1?2:1)+'px</b>입니다.');}
  allIn(h,up);up();};

/* 1-4 눈매와 시선 */
P.p1_eyes=function(h){function up(){var t=M.EYES[rv(h,'type')],g=+rv(h,'gaze'),one=rv(h,'one'),a=rad(g*45);var gx=Math.cos(a),gy=-Math.sin(a);var s=stage(h,640,320);
  faceArt(s,170,140,92,{who:'moa',eye:t[2],tilt:t[1],gx:gx,gy:gy,one:one});
  arrow(s,450,150,450+gx*70,150+gy*70,{stroke:C.orange,w:3,head:12});el('circle',{cx:450,cy:150,r:72,fill:'none',stroke:C.grid,'stroke-width':1.5},s);
  ktxt(s,450,60,'시선: '+M.GAZE[g][0],{size:14,anchor:'middle',fill:C.ink,weight:700});
  ktxt(s,450,260,'가로 '+num(M.GAZE_K*gx,3)+' · 세로 '+num(-M.GAZE_K*gy,3)+' (눈 너비 기준)',{size:12.5,anchor:'middle'});ktxt(s,450,282,'눈매 '+t[0]+' · 기울기 '+t[1]+'° · 높이 '+t[2],{size:12.5,anchor:'middle'});
  out(h).innerHTML=one?verdict(false,'한쪽 눈만 움직이면 시선이 흩어져 보입니다. 두 눈은 같은 방향으로 옮깁니다.'):'두 눈동자를 <b>'+M.GAZE[g][0]+'</b>으로 가로 '+num(M.GAZE_K*gx,3)+', 세로 '+num(-M.GAZE_K*gy,3)+'만큼 옮겼습니다.'+(g%2?' 대각선이라 0.38 × cos 45° ≈ 0.269씩 나눠 가집니다.':'');}
  allIn(h,up);up();};

/* 1-5 코와 입 */
P.p1_mouth=function(h){function up(){var v=rv(h,'v'),nose=rv(h,'nose');var m=v==='rest'?['다문 입',1,0]:M.MOUTH[v];var s=stage(h,640,300),cx=170,cy=140;
  el('ellipse',{cx:cx,cy:cy,rx:95,ry:120,fill:'#f8dcc6',stroke:PC.ink,'stroke-width':2},s);
  if(nose==='dot')el('circle',{cx:cx+4,cy:cy+10,r:3,fill:PC.ink},s);if(nose==='tri')el('path',{d:'M'+P2(cx+2,cy-15)+' L'+P2(cx+12,cy+14)+' L'+P2(cx-2,cy+14)+'Z',fill:'#e2b89c'},s);if(nose==='side')pth(s,'M'+P2(cx+2,cy-30)+' L'+P2(cx+14,cy+12)+' L'+P2(cx+2,cy+16),{w:2});
  var mw=40*m[1],mh=34*m[2];if(mh<2)pth(s,'M'+P2(cx-mw,cy+55)+' L'+P2(cx+mw,cy+55),{w:3});else el('ellipse',{cx:cx,cy:cy+58,rx:mw,ry:mh/2+2,fill:'#8a3442',stroke:PC.ink,'stroke-width':2},s);
  var keys=['a','i','u','e','o'];keys.forEach(function(k,i){var q=M.MOUTH[k],x=330+i*60;el('rect',{x:x-q[1]*22,y:150-q[2]*40,width:q[1]*44,height:q[2]*40,fill:k===v?C.orange:C.grid},s);ktxt(s,x,175,q[0],{size:13,anchor:'middle'});});
  ktxt(s,330,80,'막대 = 폭 × 벌림',{size:12.5});
  out(h).innerHTML='<b>'+m[0]+'</b>: 폭 '+num(m[1],2)+', 벌림 '+num(m[2],2)+'. 가장 넓은 입은 이(1.15), 가장 좁은 입은 우(0.55)입니다.';}
  allIn(h,up);up();};

/* 1-6 얼굴 각도 9방향 */
P.p1_angle=function(h){function up(){var y=+rv(h,'yaw'),p=+rv(h,'pitch');var s=stage(h,640,330);faceArt(s,160,150,90,{who:'sia',yaw:y,pitch:p,guide:true});
  [20,0,-20].forEach(function(pp,r){[-45,0,45].forEach(function(yy,c){var x=380+c*80,yv=60+r*95;if(pp===p&&yy===y)el('rect',{x:x-36,y:yv-40,width:72,height:88,fill:'none',stroke:C.orange,'stroke-width':2.4,rx:8},s);faceArt(s,x,yv,24,{who:'sia',yaw:yy,pitch:pp});});});
  var ear=-0.9*Math.sin(rad(p));
  out(h).innerHTML=(y===90?'옆얼굴(90°)은 중심선이 윤곽까지 가서 코끝과 턱이 윤곽선이 됩니다. ':'중심선 이동 '+num(Math.sin(rad(y)),3)+'. ')+(p===0?'눈높이에서는 귀가 눈과 같은 높이입니다.':'귀는 눈보다 <b>'+num(Math.abs(ear),3)+'</b> '+(p>0?'위':'아래')+'에 보입니다 (0.9 × sin '+Math.abs(p)+'°).');}
  allIn(h,up);up();};

/* 1-7 표정 9종 + 12종 변주 */
function variantV(b,k){var n=M.EXPR.neutral[1],B=M.EXPR[b][1];return B.map(function(x,i){var v=n[i]+k*(x-n[i]);return clamp(v,(i===1||i===2)?-1:0,1);});}
P.p1_expr=function(h){function up(){var b=rv(h,'base'),k=+rv(h,'k'),who=rv(h,'who');var v=variantV(b,k);var s=stage(h,640,320);faceArt(s,160,140,88,Object.assign(toFace(v),{who:who}));
  var best=null,bd=9;M.VARIANT.forEach(function(q){if(q[1]!==b)return;var d=Math.abs(q[2]-k);if(d<bd){bd=d;best=q;}});
  M.NINE.forEach(function(e,i){var x=340+(i%3)*95,yv=55+Math.floor(i/3)*95;faceArt(s,x,yv,22,toFace(M.EXPR[e][1]));ktxt(s,x,yv+50,M.EXPR[e][0],{size:11.5,anchor:'middle',fill:e===b?C.orange:C.muted,weight:e===b?700:'normal'});});
  var name=(best&&bd<=0.2)?best[0]:(Math.abs(k-1)<0.13?M.EXPR[b][0]:M.EXPR[b][0]+' (세기 '+num(k,2)+')');
  out(h).innerHTML='무표정 + '+num(k,2)+' × ('+M.EXPR[b][0]+' − 무표정) = '+vtxt4(v)+' → <b>'+name+'</b>'+(k>1.1?' · 끝에 닿은 숫자는 더 세지지 않습니다. 땀·눈물 같은 단서를 더하세요.':'');}
  allIn(h,up);up();};

/* 1-8 볼·귀·홍조와 나이 */
P.p1_age=function(h){var wsel=pick(h,'[name=who]');wsel.addEventListener('change',function(){var f=M.FACE[wsel.value];setv(h,'eyeK',f[1]);setv(h,'cheek',f[2]);setv(h,'blush',f[3]);setv(h,'heads',7);up();});
  function up(){var w=rv(h,'who'),k=+rv(h,'eyeK'),c=+rv(h,'cheek'),b=+rv(h,'blush'),hd=+rv(h,'heads');var y=youthOf(k,c,b),age=lookAge(y,hd);var s=stage(h,640,340);
    faceArt(s,150,130,80,{who:w,eyeK:k,blush:b,asp:0.72+0.18*c,sq:0.3*(1-c),eye:0.55+0.15*c});
    var U=300/Math.max(hd,6.5);headRuler(s,330,325,U,Math.ceil(hd),false);figure(s,400,325,U,{who:w,heads:hd,wear:w==='teacher'?'teacher':'croquis'});
    ktxt(s,470,60,'얼굴 어림 '+num(y,3),{size:14,fill:C.ink,weight:700});ktxt(s,470,88,'인상 나이 '+num(age,1)+'세',{size:16,fill:age<M.ADULT_MIN?C.red:C.green,weight:700});
    ktxt(s,470,116,'두신 '+num(hd,1),{size:13});
    out(h).innerHTML='얼굴 어림 = 0.4 × '+num((k-1)/0.6,3)+' + 0.3 × '+num(c,2)+' + 0.3 × '+num(b,2)+' = '+num(y,3)+' → 인상 나이 = 29 − 9 × '+num(y,3)+' + 4 × ('+num(hd,1)+' − 7) = <b>'+num(age,1)+'세</b>(예시 식). '+(age<M.ADULT_MIN?verdict(false,'20세 아래로 읽힙니다. 이 편에서 쓰지 않는 조합입니다. 두신을 7로 되돌리세요.'):verdict(true,'성인으로 읽힙니다.'));}
  allIn(h,up);up();};

/* 2-1 가마와 다발 */
P.p2_whorl=function(h){function up(){var wx=+rv(h,'wx'),n=+rv(h,'n');var s=stage(h,640,320);var R_=hairArt(s,180,150,90,{wx:wx,n:n,len:1.3});
  var L=R_.roots.filter(function(x){return x<R_.whorl[0];}).length,Rr=R_.roots.length-L;
  ktxt(s,360,90,'왼쪽으로 흐르는 다발 '+L+'개',{size:14,fill:C.ink});ktxt(s,360,120,'오른쪽으로 흐르는 다발 '+Rr+'개',{size:14,fill:C.ink});ktxt(s,360,160,'분홍 점 = 가마',{size:12.5,fill:PC.guide});
  out(h).innerHTML='가마가 '+(wx>0.05?'오른쪽':wx<-0.05?'왼쪽':'가운데')+'에 있어 '+(L>Rr?'왼쪽':L<Rr?'오른쪽':'양쪽 고르게')+'으로 흐르는 다발이 많습니다. 다발 수를 바꿔도 흐름의 방향은 그대로입니다.';}
  allIn(h,up);up();};

/* 2-2 길이 3종 앞·옆·뒤 */
P.p2_len=function(h){function up(){var L=M.HAIRLEN[rv(h,'len')],view=rv(h,'view'),who=rv(h,'who');var s=stage(h,640,340),U=70,cx=200,top=30,col=HAIR[who]||'#a8743f';
  var endY=top+L[1]*U,r=U*0.45;var wide=view==='back'?1.15:view==='side'?0.75:0.95;
  el('path',{d:'M'+P2(cx-r*wide,top+r)+' Q'+P2(cx-r*1.3*wide,(top+endY)/2)+' '+P2(cx-r*1.1*wide,endY)+' L'+P2(cx+r*1.1*wide,endY)+' Q'+P2(cx+r*1.3*wide,(top+endY)/2)+' '+P2(cx+r*wide,top+r)+'Z',fill:col,stroke:PC.ink,'stroke-width':1.5,opacity:view==='front'?0.55:1},s);
  el('path',{d:'M'+P2(cx-U*0.9,top+U*1.35)+' Q'+P2(cx,top+U*1.15)+' '+P2(cx+U*0.9,top+U*1.35)+' L'+P2(cx+U*0.95,top+U*3.6)+' L'+P2(cx-U*0.95,top+U*3.6)+'Z',fill:'#cfd6de',stroke:PC.ink,'stroke-width':1.2,opacity:view==='back'?0.5:1},s);
  if(view!=='back')el('ellipse',{cx:cx+(view==='side'?10:0),cy:top+U*0.5,rx:r*(view==='side'?0.85:0.9),ry:U*0.5,fill:'#f8dcc6',stroke:PC.ink,'stroke-width':1.5},s);
  el('circle',{cx:cx,cy:top+r*0.9,r:r*1.02,fill:col,stroke:PC.ink,'stroke-width':1.5,opacity:view==='back'?1:0.0},s);
  hline(s,60,360,endY,PC.guide,'끝 '+num(L[1],2)+'머리');headRuler(s,60,top+4*U,U,4);
  ['front','side','back'].forEach(function(v,i){ktxt(s,440,80+i*30,(v==='front'?'앞':v==='side'?'옆':'뒤')+': 끝 '+num(L[1],2)+'머리',{size:13,fill:v===view?C.orange:C.muted,weight:v===view?700:'normal'});});
  out(h).innerHTML='<b>'+L[0]+'</b>는 앞·옆·뒤 모두 정수리에서 <b>'+num(L[1],2)+'머리</b>에서 끝납니다. 바뀌는 것은 덮는 넓이뿐입니다.';}
  allIn(h,up);up();};

/* 2-3 앞머리 */
P.p2_bang=function(h){function up(){var b=rv(h,'bang'),who=rv(h,'who'),B=M.BANG[b];var s=stage(h,640,320),cx=160,cy=150,R=88,col=HAIR[who]||'#555';
  el('path',{d:'M'+P2(cx-R*1.05,cy)+' Q'+P2(cx-R*1.2,cy+R*1.6)+' '+P2(cx-R*0.8,cy+R*1.8)+' L'+P2(cx+R*0.8,cy+R*1.8)+' Q'+P2(cx+R*1.2,cy+R*1.6)+' '+P2(cx+R*1.05,cy)+'Z',fill:col,stroke:PC.ink,'stroke-width':1.4},s);
  faceArt(s,cx,cy,R,{who:'none'});var top=cy-R*1.05,d;
  if(b==='straight')d='M'+P2(cx-R,cy-R*0.05)+' Q'+P2(cx,top-R*0.3)+' '+P2(cx+R,cy-R*0.05)+' L'+P2(cx+R*0.8,cy-R*0.35)+' L'+P2(cx-R*0.8,cy-R*0.35)+'Z';
  if(b==='short')d='M'+P2(cx-R,cy-R*0.2)+' Q'+P2(cx,top-R*0.3)+' '+P2(cx+R,cy-R*0.2)+' L'+P2(cx+R*0.8,cy-R*0.62)+' L'+P2(cx-R*0.8,cy-R*0.62)+'Z';
  if(b==='side')d='M'+P2(cx-R,cy+R*0.1)+' Q'+P2(cx-R*0.6,top-R*0.3)+' '+P2(cx+R,cy-R*0.3)+' L'+P2(cx+R*0.95,cy-R*0.1)+' Q'+P2(cx,cy-R*0.75)+' '+P2(cx-R*0.75,cy-R*0.1)+'Z';
  if(b==='center')d='M'+P2(cx,top+R*0.05)+' Q'+P2(cx-R*0.9,cy-R*0.6)+' '+P2(cx-R*0.95,cy+R*0.2)+' L'+P2(cx-R*1.05,cy-R*0.3)+' Q'+P2(cx-R*0.8,top-R*0.2)+' '+P2(cx,top-R*0.12)+' Q'+P2(cx+R*0.8,top-R*0.2)+' '+P2(cx+R*1.05,cy-R*0.3)+' L'+P2(cx+R*0.95,cy+R*0.2)+' Q'+P2(cx+R*0.9,cy-R*0.6)+' '+P2(cx,top+R*0.05)+'Z';
  if(b==='up')d='M'+P2(cx-R*1.02,cy-R*0.2)+' Q'+P2(cx,top-R*0.35)+' '+P2(cx+R*1.02,cy-R*0.2)+' Q'+P2(cx,top-R*0.05)+' '+P2(cx-R*1.02,cy-R*0.2)+'Z';
  el('path',{d:d,fill:col,stroke:PC.ink,'stroke-width':1.4},s);
  ['차분함','활발함','어른스러움'].forEach(function(t,i){var x=360,y=90+i*50;ktxt(s,x,y-8,t+' '+num(B[1][i],2),{size:13,fill:C.ink});el('rect',{x:x,y:y,width:220,height:12,fill:C.grid,rx:6},s);el('rect',{x:x,y:y,width:220*B[1][i],height:12,fill:[C.teal,C.orange,C.navy][i],rx:6},s);});
  out(h).innerHTML='<b>'+B[0]+'</b>: 차분함 '+B[1][0]+', 활발함 '+B[1][1]+', 어른스러움 '+B[1][2]+'.'+(b==='short'?' 짧은 앞머리는 어려 보이는 쪽으로 기웁니다. 성인 비율을 함께 지키세요.':'');}
  allIn(h,up);up();};

/* 2-4 묶는 머리와 소품 */
P.p2_tie=function(h){function up(){var t=+rv(h,'h'),rib=rv(h,'ribbon'),flip=rv(h,'flip');var s=stage(h,640,320),cx=180,cy=150,R=80,col=HAIR.moa;
  var ang=rad(200-t*110);var tx=cx+Math.cos(ang)*R*1.02,ty=cy+Math.sin(ang)*R*1.02;var ex=tx-R*(0.5+0.5*t)*1.0,ey=ty+R*(1.6-0.9*t);
  pth(s,'M'+P2(tx,ty)+' Q'+P2(tx-R*0.9,ty-R*0.1*t)+' '+P2(ex,ey),{stroke:col,w:R*0.35});pth(s,'M'+P2(tx,ty)+' Q'+P2(tx-R*0.9,ty-R*0.1*t)+' '+P2(ex,ey),{stroke:PC.ink,w:1,op:0.5});
  faceArt(s,cx,cy,R,{who:'moa',mark:false});el('circle',{cx:tx,cy:ty,r:7,fill:PC.guide},s);
  for(var i=0;i<5;i++){var a=rad(-160+i*35);pth(s,'M'+P2(cx+Math.cos(a)*R*0.95,cy+Math.sin(a)*R*0.95)+' Q'+P2((cx+tx)/2,(cy+ty)/2-10)+' '+P2(tx,ty),{stroke:PC.ink,w:1,op:0.45});}
  if(rib){var sx=flip?-1:1,bx=cx+sx*R*0.98,by=cy-R*0.15;el('path',{d:'M'+P2(bx,by)+' L'+P2(bx+16,by-11)+' L'+P2(bx+16,by+11)+'Z M'+P2(bx,by)+' L'+P2(bx-16,by-11)+' L'+P2(bx-16,by+11)+'Z',fill:'#fff',stroke:PC.ink,'stroke-width':1.6},s);}
  ktxt(s,380,80,'묶는 높이 '+num(t,2)+' → 활발함 '+num(t,2),{size:14,fill:C.ink,weight:700});ktxt(s,380,110,'분홍 점 = 묶은 자리 (모든 결이 모인다)',{size:12.5,fill:PC.guide});
  ktxt(s,380,140,'리본: '+(rib?(flip?'오른쪽 귀 위 (화면 왼쪽)':'왼쪽 귀 위 (화면 오른쪽)'):'없음'),{size:13,fill:flip?C.red:C.ink});
  out(h).innerHTML='묶는 높이 '+num(t,2)+'(예시: 활발함 = 묶는 높이). '+(flip?verdict(false,'리본 좌우가 바뀌어 모아로 덜 보입니다. 고정값은 왼쪽 귀 위입니다.'):verdict(true,'리본이 왼쪽 귀 위에 그대로 있습니다.'));}
  allIn(h,up);up();};

/* 2-5 움직임 */
P.p2_move=function(h){function up(){var m=+rv(h,'m'),lk=rv(h,'len'),whole=rv(h,'whole');var L=M.HAIRLEN[lk][1];var s=stage(h,640,330),r=70,cx=170,cy=110,sw=L*m*(1-M.STIFF.hair);
  if(whole){var g=el('g',{transform:'translate('+(sw*r*0.6).toFixed(1)+',0)'},s);hairArt(g,cx,cy,r,{len:L*1.6,move:0,col:HAIR.moa});el('circle',{cx:cx,cy:cy,r:r,fill:'#f8dcc6',stroke:PC.ink,'stroke-width':1.6},s);}
  else hairArt(s,cx,cy,r,{len:L*1.6,move:m*(1-M.STIFF.hair),col:HAIR.moa});
  arrow(s,40,40,110,40,{stroke:C.teal,w:3});ktxt(s,40,30,'바람',{size:12});
  Object.keys(M.HAIRLEN).forEach(function(k,i){var v=M.HAIRLEN[k][1]*m*(1-M.STIFF.hair);var y=90+i*46;ktxt(s,370,y-8,M.HAIRLEN[k][0]+' '+num(v,3),{size:13,fill:k===lk?C.orange:C.ink,weight:k===lk?700:'normal'});el('rect',{x:370,y:y,width:Math.min(240,v*90),height:12,fill:k===lk?C.orange:C.grid,rx:6},s);});
  out(h).innerHTML='끝의 흔들림 = '+num(L,2)+' × '+num(m,2)+' × (1 − 0.2) = <b>'+num(sw,3)+'머리</b>.'+(whole?' '+verdict(false,'뿌리까지 밀려 머리카락이 머리에서 떨어져 보입니다.'):' 뿌리는 붙어 있고 끝이 움직입니다.');}
  allIn(h,up);up();};

/* 3-1 7두신 */
P.p3_heads=function(h){function up(){var w=rv(h,'who'),hd=+rv(h,'heads'),land=rv(h,'land');var s=stage(h,640,400),U=370/8,gy=385;headRuler(s,60,gy,U,Math.ceil(hd));
  var J=figure(s,220,gy,U,{who:w,heads:hd,wear:w==='teacher'?'teacher':'croquis'});
  if(land)M.LAND.forEach(function(L,i){if([1,2,4,7,8,10,12].indexOf(i)<0)return;var y=J.top+sc7(L[1],hd)*U,col=(i===7||i===8)?PC.guide:C.blue;hline(s,80,340,y,col,'');ktxt(s,344,y+4+(i===7?-3:i===8?9:0),L[0]+' '+num(sc7(L[1],hd),2),{size:11.5,fill:col});});
  out(h).innerHTML=NK(w)+' · '+num(hd,1)+'두신: 팔꿈치 '+num(sc7(2.75,hd),2)+' · 손목 '+num(sc7(3.75,hd),2)+' · 다리 시작 '+num(sc7(3.6,hd),2)+' · 무릎 <b>'+num(sc7(5.25,hd),2)+'</b>머리. 팔을 내리면 팔꿈치 ≈ 허리, 손목 ≈ 다리 시작입니다.';}
  allIn(h,up);up();};

/* 3-2 단단한 곳과 부드러운 곳 */
P.p3_hardsoft=function(h){function up(){var b=+rv(h,'bend'),rub=rv(h,'rubber');var s=stage(h,640,320),w=24,E=[250,210],S0=[70,210],Lf=150;
  var d=[Math.cos(rad(-b)),Math.sin(rad(-b))],no=[-d[1],d[0]],nd=[0,1];var F=[E[0]+d[0]*Lf,E[1]+d[1]*Lf];
  var bis=[no[0]+nd[0],no[1]+nd[1]],bl=Math.hypot(bis[0],bis[1])||1;bis=[bis[0]/bl,bis[1]/bl];var k=Math.min(2.2,1/Math.max(0.2,Math.cos(rad(b/2))));var cor=[E[0]+bis[0]*w*k,E[1]+bis[1]*w*k];
  limb(s,S0,E,w*2,'#f6d6be');limb(s,E,F,w*1.8,'#f6d6be');el('circle',{cx:E[0],cy:E[1],r:w,fill:'#f6d6be'},s);
  var fo=[F[0]+no[0]*w*0.9,F[1]+no[1]*w*0.9],fi=[F[0]-no[0]*w*0.9,F[1]-no[1]*w*0.9],inn=[E[0]-bis[0]*w*0.5,E[1]-bis[1]*w*0.5];
  if(rub){pth(s,'M'+P2(S0[0],S0[1]+w)+' Q'+P2(cor[0],cor[1])+' '+P2(fo[0],fo[1]),{w:3});}
  else{pth(s,'M'+P2(S0[0],S0[1]+w)+' L'+P2(cor[0],cor[1])+' L'+P2(fo[0],fo[1]),{w:3});el('circle',{cx:cor[0],cy:cor[1],r:6,fill:PC.guide},s);
    pth(s,'M'+P2(inn[0]-6,inn[1]-4)+' l-10,-6 M'+P2(inn[0]+2,inn[1]-8)+' l-6,-10',{w:1.6,stroke:'#8b6f5f'});}
  pth(s,'M'+P2(S0[0],S0[1]-w)+' Q'+P2(inn[0],inn[1])+' '+P2(fi[0],fi[1]),{w:3});
  ktxt(s,410,90,'굽힌 각 '+b+'°',{size:14,fill:C.ink,weight:700});ktxt(s,410,120,'바깥 꼭짓점 각 = 180 − '+b+' = '+(180-b)+'°',{size:13,fill:C.ink});ktxt(s,410,150,'분홍 점 = 뼈가 만든 꼭짓점',{size:12.5,fill:PC.guide});
  out(h).innerHTML=rub?verdict(false,'곡선 하나로 그리면 꼭짓점이 사라져 팔이 고무처럼 휘어 보입니다.'):'바깥은 꼭짓점 <b>'+(180-b)+'°</b>, 안쪽은 살이 겹친 주름입니다. 많이 굽힐수록 바깥이 뾰족해집니다.';}
  allIn(h,up);up();};

/* 3-3 팔을 들면 */
P.p3_raise=function(h){function up(){var a=+rv(h,'arm'),w=rv(h,'who'),st=rv(h,'stiff');var s=stage(h,640,380),U=46,gy=365;var rise=st?0:0.15*a/180;
  var J=figure(s,220,gy,U,{who:w,uaR:a,faR:a>120?10:0,riseR:rise,wear:w==='teacher'?'teacher':'croquis'});
  var wy=(J.hipR[1]+J.shR[1])/2+U*0.25;ln(s,J.shR[0]+U*0.5,J.shR[1],J.shR[0]+U*0.5,wy,{stroke:PC.guide,w:3});ln(s,J.shL[0]-U*0.5,J.shL[1],J.shL[0]-U*0.5,wy,{stroke:C.blue,w:3});
  var k=st?1:1+0.12*a/180;ktxt(s,400,80,'든 쪽 옆구리 ×'+num(k,3),{size:14,fill:PC.guide,weight:700});ktxt(s,400,108,'반대쪽 ×1',{size:13,fill:C.blue});ktxt(s,400,136,'어깨 +'+num(rise,3)+'머리',{size:13,fill:C.ink});
  out(h).innerHTML=st?verdict(false,'옆구리를 고정하면 겨드랑이가 꺾여 팔이 몸에 꽂힌 듯 보입니다.'):'팔을 '+a+'° 들면 옆구리 <b>'+num(k,3)+'배</b>, 어깨 +'+num(rise,3)+'머리. 180°에서 1.12배, 90°에서 1.06배입니다.';}
  allIn(h,up);up();};

/* 3-4 다리 아타리와 발 (옆에서) */
P.p3_leg=function(h){function up(){var th=+rv(h,'th'),shn=+rv(h,'sh'),ft=rv(h,'foot');var s=stage(h,640,340),U=80,gx=200,gy=320;
  var hh=1.8*Math.cos(rad(th))+1.55*Math.cos(rad(shn))+0.2;var an=[gx,gy-0.2*U],kn=[an[0]-Math.sin(rad(shn))*1.55*U,an[1]-Math.cos(rad(shn))*1.55*U],hp=[kn[0]+Math.sin(rad(th))*1.8*U,kn[1]-Math.cos(rad(th))*1.8*U];
  ln(s,40,gy,600,gy,{stroke:C.muted,w:2});ln(s,gx+60,gy-0.2*U,gx+60,gy-3.55*U,{stroke:C.grid,w:16});ktxt(s,gx+60,gy-3.55*U-8,'곧게 3.55',{size:11.5,anchor:'middle'});
  limb(s,hp,kn,26,'#3d424b');limb(s,kn,an,20,'#3d424b');if(ft)limb(s,an,[an[0]+U,gy-0.05*U],12,'#2a2d33');[hp,kn,an].forEach(function(q){el('circle',{cx:q[0],cy:q[1],r:6,fill:PC.guide},s);});
  hline(s,gx-120,gx+120,hp[1],C.orange,'');ktxt(s,380,80,'고관절 높이 '+num(hh,3)+'머리',{size:15,fill:C.orange,weight:700});ktxt(s,380,108,'= 1.8 × cos '+th+'° + 1.55 × cos '+shn+'° + 0.2',{size:12.5,fill:C.ink});ktxt(s,380,134,'내려온 양 '+num(3.55-hh,3)+'머리',{size:13,fill:C.ink});if(ft)ktxt(s,380,160,'발 길이 ≈ 머리 하나',{size:12.5});
  out(h).innerHTML='넓적다리 '+th+'°, 정강이 '+shn+'° → 고관절 <b>'+num(hh,3)+'머리</b> (곧게 선 3.55보다 '+num(3.55-hh,3)+' 낮음). 발은 땅에 두고 정강이 → 넓적다리 순으로 올라갑니다.';}
  allIn(h,up);up();};

/* 3-5 앉기 4종 (옆에서) */
P.p3_sit=function(h){function up(){var p=rv(h,'pose'),w=rv(h,'who'),sh=rv(h,'shrink');var S_=M.SIT[p],seat=S_[1];var s=stage(h,640,360),U=48,gx=160,gy=340;
  var tor=sh?0.75:1;var hy=gy-seat*U;ln(s,30,gy,610,gy,{stroke:C.muted,w:2});
  if(p==='chair'||p==='cross'){el('rect',{x:gx-40,y:hy,width:90,height:8,fill:'#b79b7a'},s);ln(s,gx-35,hy,gx-35,gy,{stroke:'#b79b7a',w:5});ln(s,gx+45,hy,gx+45,gy,{stroke:'#b79b7a',w:5});}
  var hp=[gx,hy];var kn=p==='kneel'?[gx+1.7*U,gy-0.3*U]:p==='side'?[gx+1.5*U,gy-0.35*U]:[gx+1.8*U,hp[1]-(p==='cross'?0.35*U:0)];var an=p==='kneel'?[gx+0.1*U,gy-0.2*U]:p==='side'?[gx-0.2*U,gy-0.2*U]:[kn[0]+(p==='cross'?0.4*U:0),gy-0.2*U];
  limb(s,hp,kn,22,'#3d424b');limb(s,kn,an,17,'#3d424b');
  var nk=[gx,hp[1]-2.25*U*tor];limb(s,hp,nk,40,'#7b828c');ln(s,nk[0],nk[1],nk[0],nk[1]-0.2*U*tor,{stroke:'#f6d6be',w:12});var hc=[gx,nk[1]-0.7*U];el('ellipse',{cx:hc[0],cy:hc[1],rx:0.4*U,ry:0.5*U,fill:'#f6d6be',stroke:PC.ink,'stroke-width':1.4},s);el('path',{d:'M'+P2(hc[0]-0.42*U,hc[1])+' Q'+P2(hc[0],hc[1]-0.75*U)+' '+P2(hc[0]+0.42*U,hc[1])+'Z',fill:HAIR[w]||'#555'},s);
  var top=hc[1]-0.5*U,ht=(gy-top)/U;hline(s,gx-100,gx+260,top,C.orange,'');headRuler(s,40,gy,U,6);
  ktxt(s,420,80,S_[0],{size:14,fill:C.ink,weight:700});ktxt(s,420,108,'앉은 키 '+num(ht,2)+'머리',{size:15,fill:sh?C.red:C.orange,weight:700});ktxt(s,420,134,'= 자리 '+num(seat,2)+' + 윗몸 '+num(3.45*tor,2),{size:12.5,fill:C.ink});ktxt(s,420,160,'선 키의 '+num(100*ht/7,1)+'%',{size:12.5});
  out(h).innerHTML=sh?verdict(false,'윗몸까지 줄이면 머리가 커 보여 어려 보입니다. 이 편의 기준선을 벗어납니다.'):'<b>'+S_[0]+'</b>: 앉은 키 = '+num(seat,2)+' + 3.45 = <b>'+num(seat+3.45,2)+'머리</b>. 윗몸 길이는 서 있을 때와 같습니다.';}
  allIn(h,up);up();};

/* 3-6 나이 저울 */
P.p3_agescale=function(h){function up(){var hd=+rv(h,'heads'),big=rv(h,'bigface');var s=stage(h,640,380),U=300/Math.max(hd,6.5),gy=330;headRuler(s,30,gy,U,Math.ceil(hd),false);var warn=0,txt=[];
  ['teacher','haru','sia','moa'].forEach(function(w,i){var f=M.FACE[w],y=big?1:youthOf(f[1],f[2],f[3]),age=lookAge(y,hd);if(age<M.ADULT_MIN)warn++;
    figure(s,110+i*145,gy,U,{who:w,heads:hd,wear:w==='teacher'?'teacher':'croquis'});ktxt(s,110+i*145,gy+22,NK(w)+' '+num(age,1)+'세',{size:13,anchor:'middle',fill:age<M.ADULT_MIN?C.red:C.ink,weight:700});txt.push(NK(w)+' '+num(age,1));});
  out(h).innerHTML='두신 '+num(hd,1)+': '+txt.join(' · ')+'세 (예시 식). '+(warn?verdict(false,warn+'명이 20세 아래로 읽힙니다. 이 편에서 쓰지 않는 조합입니다. 두신을 7로 되돌리세요.'):verdict(true,'모두 성인으로 읽힙니다. 나이 차이는 얼굴과 옷으로 납니다.'));}
  allIn(h,up);up();};
/* ===================== 실험 패널 B (4부 손 · 5부 옷 · 6부 몸짓 · 7부 진단 · 9부 규칙) ===================== */
function FIG(s,w,o,ox,gy,U){o=o||{};o.who=w;if(!o.wear)o.wear=w==='teacher'?'teacher':'croquis';return figure(s,ox||200,gy||370,U||46,o);}

/* 4-1 상자 아타리 */
P.p4_box=function(h){function up(){var s=stage(h,640,330);handArt(s,200,275,108,{box:rv(h,'box'),joints:rv(h,'joints'),spread:+rv(h,'spread')});
  ['검지 0.92','중지 0.95','약지 0.94','새끼 0.76'].forEach(function(t,i){ktxt(s,400,80+i*28,t+' (손바닥 = 1)',{size:13,fill:i===1?C.orange:C.ink,weight:i===1?700:'normal'});});
  ktxt(s,400,210,'마디 비율 0.45 : 0.28 : 0.22',{size:13});ktxt(s,400,236,'손 길이 ≈ 머리 × 0.75',{size:13});
  out(h).innerHTML='손바닥 상자의 윗변에 손가락 뿌리를 놓고, 끝을 이으면 가운데 손가락이 가장 높은 호가 됩니다. 손가락은 넷 × 마디 셋, 엄지는 마디 둘 — 모두 다섯입니다.';}
  allIn(h,up);up();};

/* 4-2 손가락 굽힘 */
function tipJS(b){var a=0,x=0,y=0;for(var i=0;i<3;i++){a+=b[i];x+=Math.sin(rad(a))*M.PH[i];y+=Math.cos(rad(a))*M.PH[i];}return [x,y];}
P.p4_bend=function(h){function up(){var b=[+rv(h,'b1'),+rv(h,'b2'),+rv(h,'b3')];var s=stage(h,640,330);fingerSide(s,200,120,200,b);ktxt(s,40,90,'← 손바닥',{size:12});
  handArt(s,480,280,90,{bend:[b,b,b,b],thumb:b[0]>60?60:20});var t=tipJS(b);
  out(h).innerHTML='끝의 자리: 손가락 방향으로 <b>'+num(t[1],3)+'</b>, 손바닥 쪽으로 <b>'+num(t[0],3)+'</b> (손바닥 = 1). '+(t[1]<0?'끝이 손가락 뿌리 뒤로 돌아와 손바닥 안쪽에 닿습니다 — 주먹입니다.':'곧게 펴면 0.95 앞에 있습니다.');}
  allIn(h,up);up();};

/* 4-3 손목 */
P.p4_wrist=function(h){function up(){var w=+rv(h,'wrist'),r=+rv(h,'rot');var s=stage(h,640,330);ln(s,200,330,200,260,{stroke:'#f6d6be',w:44});handArt(s,200,265,120,{wrist:w,rot:r});
  var v=Math.cos(rad(r));el('rect',{x:400,y:120,width:180,height:22,fill:C.grid,rx:6},s);el('rect',{x:400,y:120,width:180*Math.abs(v),height:22,fill:C.teal,rx:6},s);ktxt(s,400,110,'보이는 손등 너비 cos '+r+'° = '+num(v,3),{size:13,fill:C.ink});
  out(h).innerHTML='손목을 '+r+'° 돌리면 손등이 <b>'+num(Math.abs(v),3)+'</b>만큼 보입니다(30° 0.866 · 60° 0.5 · 90° 0). 꺾기 '+w+'°는 손 전체를 기울일 뿐 너비는 바꾸지 않습니다.';}
  allIn(h,up);up();};

/* 4-4 손 포즈 12종 */
var F0=[0,0,0],FF=[90,90,60];
var POSEB=[[[F0,F0,F0,F0],20,4],[[FF,FF,FF,FF],70,0],[[F0,FF,FF,FF],60,0],[[F0,F0,FF,FF],60,10],[[FF,FF,FF,FF],-40,0],[[[50,50,30],[50,50,30],[50,50,30],[50,50,30]],50,0],
  [[[30,30,10],[45,40,20],FF,FF],40,0],[[[20,20,10],[20,20,10],[20,20,10],[20,20,10]],30,2],[[F0,F0,F0,F0],25,12],[[F0,F0,F0,FF],70,4],[[[15,15,5],[15,15,5],[15,15,5],[15,15,5]],30,4],[[F0,F0,F0,F0],15,3]];
P.p4_pose=function(h){function up(){var i=+rv(h,'pose'),q=POSEB[i];var s=stage(h,640,330);handArt(s,220,270,120,{bend:q[0],thumb:q[1],spread:q[2],joints:true});
  ktxt(s,420,90,M.HAND_POSE[i],{size:16,fill:C.ink,weight:700});ktxt(s,420,124,'따로 보이는 손가락 '+M.POSE_VIS[i]+'개 (예시)',{size:14,fill:C.orange,weight:700});
  q[0].forEach(function(b,k){ktxt(s,420,160+k*24,['검지','중지','약지','새끼'][k]+' '+b.join(' · ')+'°',{size:12.5});});
  out(h).innerHTML='<b>'+M.HAND_POSE[i]+'</b>: 따로 보이는 손가락 '+M.POSE_VIS[i]+'개. 뜻을 전하는 손가락은 다른 손가락과 겹치지 않게 그립니다.';}
  allIn(h,up);up();};

/* 5-1 셔츠 */
P.p5_shirt=function(h){function up(){var e=+rv(h,'e'),w=rv(h,'who');var s=stage(h,640,380),J=FIG(s,w,{},200);clothes(s,J,{shirt:'#eef3f8',drop:0.5*e,big:e*0.8,sleeve:1});
  var n=Math.round(e*12);for(var i=0;i<n;i++){var x=lerp(J.hipL[0],J.hipR[0],(i+0.5)/n);pth(s,'M'+P2(x,J.hipL[1]-J.U*0.55)+' q4,10 0,20',{w:1.2,stroke:'#8796a8'});}
  ktxt(s,400,80,'여유율 '+num(e,2),{size:15,fill:C.ink,weight:700});ktxt(s,400,110,'어깨 솔기 내려옴 0.5 × '+num(e,2)+' = '+num(0.5*e,3)+'머리',{size:13});ktxt(s,400,136,'남는 천 2.2 × '+num(e,2)+' = '+num(2.2*e,3)+'머리',{size:13});
  out(h).innerHTML='여유율 '+num(e,2)+' → 솔기 <b>'+num(0.5*e,3)+'</b>머리 내려옴, 허리에 남는 천 <b>'+num(2.2*e,3)+'</b>머리. 남는 천이 허리에서 주름이 됩니다(01 옷장 편).';}
  allIn(h,up);up();};

/* 5-2 재킷과 넥타이 겹침 순서 */
var ORDS=[['shirt','tie','vest','jacket'],['shirt','vest','tie','jacket'],['shirt','tie','jacket','vest'],['tie','shirt','vest','jacket']];
var LNAME={shirt:'셔츠',tie:'넥타이',vest:'조끼',jacket:'재킷'};
function vestOn(s,J){var u=J.U;el('path',{d:'M'+P2(J.shL[0]+u*0.25,J.shL[1]+u*0.1)+' L'+P2(J.neck[0]-u*0.05,J.neck[1]+u*0.7)+' L'+P2(J.neck[0]+u*0.05,J.neck[1]+u*0.7)+' L'+P2(J.shR[0]-u*0.25,J.shR[1]+u*0.1)+' L'+P2(J.hipR[0],J.top+3.0*u)+' L'+P2(J.hipL[0],J.top+3.0*u)+'Z',fill:'#3b4256',stroke:PC.ink,'stroke-width':1.4},s);}
P.p5_layer=function(h){function up(){var o=ORDS[+rv(h,'ord')];var s=stage(h,640,380),J=FIG(s,'sia',{},200);
  o.forEach(function(k){if(k==='shirt')clothes(s,J,{shirt:'#ffffff',sleeve:1});if(k==='tie')clothes(s,J,{tie:'#7d1f2b'});if(k==='vest')vestOn(s,J);if(k==='jacket')clothes(s,J,{jacket:{col:'#2c3a5a',len:0.6,v:1.3}});});
  var bad=[];if(o.indexOf('tie')>o.indexOf('vest'))bad.push('넥타이가 조끼 위로 나와 매단 장식처럼 보입니다');if(o.indexOf('vest')>o.indexOf('jacket'))bad.push('조끼가 재킷 밖에 입혀졌습니다');if(o.indexOf('tie')<o.indexOf('shirt'))bad.push('넥타이가 셔츠 안에 갇혔습니다');
  o.forEach(function(k,i){ktxt(s,420,80+i*30,(i+1)+'. '+LNAME[k],{size:14,fill:C.ink});});
  out(h).innerHTML=bad.length?verdict(false,bad.join(' · ')):verdict(true,'셔츠 → 넥타이 → 조끼 → 재킷. 앞에 오는 선이 뒤의 선을 끊습니다.');}
  allIn(h,up);up();};

/* 5-3 큰 깃 */
P.p5_collar=function(h){function up(){var w=+rv(h,'w'),b=+rv(h,'bow'),who=rv(h,'who');var s=stage(h,640,380),J=FIG(s,who,{},200);clothes(s,J,{shirt:'#fbf7ef',collar:{w:w,col:'#ffffff',bow:b}});
  var r=w/0.875;ktxt(s,400,80,'깃 비율 '+num(w,2)+' ÷ 0.875 = '+num(r,3),{size:14,fill:r>0.9?C.red:C.ink,weight:700});ktxt(s,400,110,'리본 '+num(b,2)+'머리',{size:13});
  out(h).innerHTML='깃 비율 <b>'+num(r,3)+'</b>. '+(r>0.9?verdict(false,'0.9를 넘어 어깨선이 깃에 묻힙니다(예시 기준).'):verdict(true,'어깨선이 보입니다.'))+(b>0.25?' 리본이 커서 목이 짧아 보입니다.':'');}
  allIn(h,up);up();};

/* 5-4 치마·양말·신발 끝선 */
var SKCOL={pleat:'#5a6a8a',aline:'#7a5a4a',straight:'#4a4a52'};
P.p5_skirt=function(h){function up(){var t=rv(h,'type'),L=M.SKIRT[rv(h,'len')],K=M.SOCK[rv(h,'sock')];var s=stage(h,640,400),J=FIG(s,'sia',{},200,385,52);
  clothes(s,J,{socks:{h:(6.8-K[1])/1.55,col:'#ffffff'}});clothes(s,J,{shirt:'#ffffff',sleeve:1,skirt:{len:L[1],flare:t==='aline'?0.35*L[1]/2.35:t==='pleat'?0.25*L[1]/2.35:0.05,col:SKCOL[t],pleat:t==='pleat'}});
  var a=2.9+L[1],b=K[1],g1=b-a,g2=7-b;[[a,'치마 끝 '+num(a,2)],[b,'양말 끝 '+num(b,2)],[7,'바닥 7']].forEach(function(q,i){hline(s,90,330,J.top+q[0]*J.U,[C.orange,C.blue,C.muted][i],q[1]);});
  ktxt(s,430,90,'치마–양말 간격 '+num(g1,2),{size:14,fill:g1<0?C.red:C.ink,weight:700});ktxt(s,430,120,'양말–바닥 '+num(g2,2),{size:14,fill:C.ink});
  out(h).innerHTML='치마 끝 '+num(a,2)+', 양말 끝 '+num(b,2)+' → 간격 <b>'+num(g1,2)+'</b>, 양말–바닥 '+num(g2,2)+'. '+(g1<0?verdict(false,'음수: 양말 끝이 치마에 덮여 보이지 않습니다.'):g1<0.2?'끝선이 너무 가까워 다리가 끊겨 보입니다.':'끝선 세 개가 리듬을 만듭니다.');}
  allIn(h,up);up();};

/* 5-5 겹쳐 입기 */
P.p5_layers=function(h){function up(){var n=+rv(h,'n'),cuff=rv(h,'cuff'),same=rv(h,'same');var s=stage(h,640,300),x0=60,y0=150,cols=['#ffffff','#c9d6e8','#d8b98a','#5a6a8a'];
  el('rect',{x:x0,y:y0-26,width:330,height:52,fill:'#f6d6be',stroke:PC.ink,'stroke-width':1.4,rx:24},s);ktxt(s,x0+340,y0+5,'손',{size:12});
  for(var i=n-1;i>=0;i--){var t=same?0:(i+1)*0.04*150,len=330-(cuff&&!same?(n-1-i)*14:0)-40;el('rect',{x:x0-10,y:y0-30-t,width:len,height:60+2*t,fill:cols[i],stroke:PC.ink,'stroke-width':1.4,rx:12},s);}
  ktxt(s,430,80,'겹 '+n+' · 한쪽 '+num(0.04*n,2)+'머리',{size:14,fill:C.ink,weight:700});ktxt(s,430,108,'양쪽 '+num(0.08*n,2)+'머리',{size:13});ktxt(s,60,280,'팔을 자른 단면 · 두께는 보이게 키웠습니다',{size:11.5});
  out(h).innerHTML=same?verdict(false,'모두 같은 윤곽이면 몇 겹을 입었는지 읽히지 않습니다.'):n+'겹이면 바깥 옷이 한쪽 <b>'+num(0.04*n,2)+'</b>머리 커집니다.'+(cuff?' 안쪽 소매 끝이 바깥 소매에서 조금씩 보입니다.':'');}
  allIn(h,up);up();};

/* 5-6 코트 */
P.p5_coat=function(h){function up(){var k=+rv(h,'s'),w=rv(h,'who'),body=rv(h,'body');var s=stage(h,640,390);var g=el('g',body?{transform:'translate(200,0) scale('+(1+0.12*k)+',1) translate(-200,0)'}:{},s);
  var J=FIG(g,w,{},200,375,48);clothes(g,J,{jacket:{col:'#8a7a63',len:3.3,v:1.6,cuff:body?0:0.15*k},drop:body?0:0.12*k,big:body?0:0.08*k});
  ktxt(s,420,80,'크기 단계 '+k,{size:15,fill:C.ink,weight:700});ktxt(s,420,110,'어깨 내려옴 '+num(0.12*k,2)+'머리',{size:13});ktxt(s,420,136,'소매가 손등을 덮는 비율 '+num(20*k,0)+'%',{size:13});
  out(h).innerHTML=body?verdict(false,'몸까지 키우면 큰 옷이 아니라 큰 사람이 됩니다.'):'단계 '+k+' → 어깨 <b>'+num(0.12*k,2)+'</b>머리 내려옴, 소매가 손등의 <b>'+num(20*k,0)+'%</b>를 덮습니다. 몸은 그대로입니다.';}
  allIn(h,up);up();};

/* 5-7 점퍼스커트와 볼레로 */
P.p5_jumper=function(h){function up(){var bl=+rv(h,'bl'),strap=rv(h,'strap'),w=rv(h,'who');var s=stage(h,640,390),J=FIG(s,w,{},200,375,48),u=J.U;
  clothes(s,J,{shirt:'#ffffff',sleeve:1});var wl=J.top+2.9*u,ch=J.top+2.2*u;
  if(strap){ln(s,J.shL[0]+u*0.35,J.shL[1],J.neck[0]-u*0.32,ch,{stroke:'#3b4a6b',w:6});ln(s,J.shR[0]-u*0.35,J.shR[1],J.neck[0]+u*0.32,ch,{stroke:'#3b4a6b',w:6});}
  el('rect',{x:J.neck[0]-u*0.38,y:ch,width:u*0.76,height:wl-ch,fill:'#3b4a6b',stroke:PC.ink,'stroke-width':1.2},s);
  el('path',{d:'M'+P2(J.hipL[0]-u*0.1,strap?wl:wl+u*0.5)+' L'+P2(J.hipR[0]+u*0.1,strap?wl:wl+u*0.5)+' L'+P2(J.hipR[0]+u*0.35,J.top+5.3*u)+' L'+P2(J.hipL[0]-u*0.35,J.top+5.3*u)+'Z',fill:'#3b4a6b',stroke:PC.ink,'stroke-width':1.4},s);
  clothes(s,J,{jacket:{col:'#c9a0a8',len:bl-2.9,v:0.6}});hline(s,90,330,wl,C.blue,'허리 2.9');hline(s,90,330,J.top+bl*u,C.orange,'볼레로 끝 '+bl);
  var d=2.9-bl;out(h).innerHTML=(d>0?'볼레로가 허리보다 <b>'+num(d,2)+'</b> 위에서 끝나 허리가 보입니다.':verdict(false,'볼레로가 허리를 '+num(-d,2)+' 덮어 재킷처럼 보입니다.'))+(strap?'':' '+verdict(false,'어깨끈이 없으면 점퍼스커트가 흘러내리는 치마처럼 보입니다.'));}
  allIn(h,up);up();};

/* 5-8 메이드복 */
P.p5_maid=function(h){function up(){var sk=+rv(h,'skirt'),ap=+rv(h,'apron'),hd=rv(h,'head');var s=stage(h,640,400),J=FIG(s,'moa',{},200,385,48),u=J.U;
  clothes(s,J,{shirt:'#2d2a3a',sleeve:1,skirt:{len:sk,flare:0.45,col:'#2d2a3a'}});clothes(s,J,{apron:ap});
  if(hd){var hp_='M'+P2(J.head[0]-u*0.42,J.head[1]-u*0.3)+' Q'+P2(J.head[0],J.head[1]-u*0.75)+' '+P2(J.head[0]+u*0.42,J.head[1]-u*0.3);pth(s,hp_,{stroke:PC.ink,w:9});pth(s,hp_,{stroke:'#fff',w:6});}
  var d=sk-ap;ktxt(s,420,80,'치마 '+num(sk,2)+' · 앞치마 '+num(ap,2),{size:14,fill:C.ink,weight:700});ktxt(s,420,110,'앞치마가 '+(d>=0?num(d,2)+' 짧음':num(-d,2)+' 김'),{size:14,fill:d>=0.3?C.green:C.red});
  out(h).innerHTML=(d>=0.3?verdict(true,'앞치마가 '+num(d,2)+' 짧아 아래로 원피스가 보입니다.'):verdict(false,'앞치마가 치마보다 0.3 이상 짧아야 원피스가 보입니다(예시).'))+(sk<3.25?' 이 편은 종아리 길이(3.25) 이상의 클래식 메이드복만 다룹니다.':'');}
  allIn(h,up);up();};

/* 5-9 옷 주름 4종 */
P.p5_folds=function(h){function up(){var k=rv(h,'kind'),f=+rv(h,'f'),n=Math.round(2+4*f);var s=stage(h,640,320),x0=60,y0=40,W=320,H=240;
  el('rect',{x:x0,y:y0,width:W,height:H,fill:'#e8eef6',stroke:PC.ink,'stroke-width':1.6,rx:6},s);var a={w:2,stroke:'#5b6d88'};
  for(var i=0;i<n;i++){var t=(i+1)/(n+1);
    if(k==='pull'){pth(s,'M'+P2(x0+20,y0+H-20-t*60)+' L'+P2(x0+W-20-t*60,y0+20),a);}
    if(k==='press'){var y=y0+H-30-i*(H-60)/n;pth(s,'M'+P2(x0+20,y)+' l40,-10 l40,10 l40,-10 l40,10 l40,-10 l40,10 l40,-10',a);}
    if(k==='hang'){pth(s,'M'+P2(x0+20,y0+20)+' Q'+P2(x0+W/2,y0+20+t*H*1.4)+' '+P2(x0+W-20,y0+20),a);}
    if(k==='twist'){pth(s,'M'+P2(x0+t*W,y0+10)+' C'+P2(x0+t*W+80,y0+H*0.35)+' '+P2(x0+t*W-80,y0+H*0.65)+' '+P2(x0+t*W,y0+H-10),a);}}
  if(k==='pull'){el('circle',{cx:x0+20,cy:y0+H-20,r:7,fill:PC.guide},s);el('circle',{cx:x0+W-20,cy:y0+20,r:7,fill:PC.guide},s);}
  if(k==='hang'){el('circle',{cx:x0+20,cy:y0+20,r:7,fill:PC.guide},s);el('circle',{cx:x0+W-20,cy:y0+20,r:7,fill:PC.guide},s);}
  var nm={pull:'당김 — 두 점을 잇는 곧은 주름',press:'눌림 — 쌓이는 지그재그',hang:'늘어짐 — 두 받침 사이 U자',twist:'비틀림 — 나선'}[k];
  ktxt(s,410,80,nm,{size:13.5,fill:C.ink,weight:700});ktxt(s,410,110,'주름 개수 = 2 + 4 × '+num(f,2)+' → '+n,{size:13});
  out(h).innerHTML=nm+'. 세기 '+num(f,2)+'에서 주름 <b>'+n+'개</b>(예시 식). 분홍 점은 힘의 출발점입니다.';}
  allIn(h,up);up();};

/* 6-1 머리 묶기 */
P.p6_tie=function(h){function up(){var a=+rv(h,'arm'),w=rv(h,'who');var s=stage(h,640,390);var J=FIG(s,w,{uaL:-a,uaR:a,faL:190,faR:-190,riseL:0.15*a/180,riseR:0.15*a/180},220,375,48);
  hline(s,100,340,J.shR[1],C.blue,'어깨');el('circle',{cx:J.elR[0],cy:J.elR[1],r:7,fill:PC.guide},s);el('circle',{cx:J.elL[0],cy:J.elL[1],r:7,fill:PC.guide},s);
  var up_=(J.shR[1]-J.elR[1])/J.U;ktxt(s,430,80,'팔꿈치가 어깨보다 '+num(up_,2)+'머리 '+(up_>0?'위':'아래'),{size:13.5,fill:up_>0?C.green:C.red,weight:700});ktxt(s,430,110,'옆구리 '+num(1+0.12*a/180,3)+'배',{size:13});
  out(h).innerHTML='팔을 '+a+'° 들면 팔꿈치가 어깨보다 '+num(up_,2)+'머리 '+(up_>0?'위':'아래')+'에 오고, 옆구리는 <b>'+num(1+0.12*a/180,3)+'배</b> 늘어납니다(3-3).';}
  allIn(h,up);up();};

/* 6-2 귀에 걸기 */
P.p6_ear=function(h){function up(){var t=+rv(h,'tilt'),w=rv(h,'who');var s=stage(h,640,320);var g=el('g',{transform:'rotate('+t+' 170 260)'},s);faceArt(g,170,140,80,{who:w});
  var d=Math.sin(rad(t));handArt(s,262,200-d*40,46,{wrist:-25,bend:[[20,10,0],[20,10,0],[70,70,40],[70,70,40]],thumb:40});
  ktxt(s,400,90,'고개 기울기 '+t+'°',{size:14,fill:C.ink,weight:700});ktxt(s,400,118,'귀가 손 쪽으로 sin '+t+'° = '+num(d,3)+'머리',{size:13});
  out(h).innerHTML='고개를 '+t+'° 기울이면 귀가 손 쪽으로 <b>'+num(d,3)+'</b>머리 내려옵니다(목에서 귀까지 1머리). 손이 덜 올라가도 되어 어깨가 편해 보입니다.';}
  allIn(h,up);up();};

/* 6-3 안경 벗기 (박사) */
P.p6_glasses=function(h){function up(){var o=+rv(h,'off'),g=rv(h,'g');var s=stage(h,640,320),cx=170,cy=140,R=86;var eye=0.6-0.2*o;faceArt(s,cx,cy,R,{who:'doctor',mark:false,eye:eye});
  var gx=o*R*1.3,gy=o*R*0.7,ey=cy+0.11*R,col=g==='square'?'#1f8f84':'#2a2a2a';var gg=el('g',{transform:'translate('+gx.toFixed(1)+','+gy.toFixed(1)+')'},s);
  [-1,1].forEach(function(sd){var x=cx+R*0.93*Math.sin(rad(sd*24));if(g==='square')el('rect',{x:x-R*0.22,y:ey-R*0.16,width:R*0.44,height:R*0.32,rx:4,fill:'none',stroke:col,'stroke-width':3},gg);else el('circle',{cx:x,cy:ey,r:R*0.22,fill:'none',stroke:col,'stroke-width':3},gg);});
  ln(gg,cx-R*0.16,ey,cx+R*0.16,ey,{stroke:col,w:2.5});ln(gg,cx+R*0.6,ey,cx+R*0.95,ey-4,{stroke:col,w:2.5});
  if(o>0.05)handArt(s,cx+R*0.95+gx,ey+R*0.55+gy,42,{wrist:-70,bend:[[10,10,0],[60,60,40],[80,80,50],[80,80,50]],thumb:60});
  ktxt(s,400,90,'벗은 정도 '+num(o,2),{size:14,fill:C.ink,weight:700});ktxt(s,400,118,'눈 뜨기 0.6 − 0.2 × '+num(o,2)+' = '+num(eye,2),{size:13});ktxt(s,400,146,g==='square'?'청록 사각 안경 = 기분 좋은 장면':'둥근 안경 = 평소',{size:13,fill:col});
  out(h).innerHTML='엄지와 검지로 안경다리를 잡고 앞으로 뺍니다. 벗은 정도 '+num(o,2)+' → 눈 뜨기 <b>'+num(eye,2)+'</b>(예시). 박사의 안경은 장면의 기분에 맞춰 고르고, 한 장면 안에서는 바꾸지 않습니다.';}
  allIn(h,up);up();};

/* 6-4 뒤돌아보기 */
P.p6_turn=function(h){function up(){var T=+rv(h,'total'),nk=rv(h,'neck');var n=nk?T:Math.min(T,70),t=nk?0:Math.min(T-n,40),p=T-n-t;var s=stage(h,640,320),cx=170,cy=170;
  [[p,'골반',C.blue,90],[p+t,'어깨',C.teal,110],[p+t+n,'머리',C.orange,60]].forEach(function(q,i){var a=rad(-90+q[0]);ln(s,cx-Math.cos(a)*q[3],cy-Math.sin(a)*q[3],cx+Math.cos(a)*q[3],cy+Math.sin(a)*q[3],{stroke:q[2],w:8-i*2});ktxt(s,cx+Math.cos(a)*q[3]+6,cy+Math.sin(a)*q[3],q[1],{size:12,fill:q[2]});});
  ktxt(s,cx,300,'위에서 본 세 선 (위 = 처음 향한 쪽)',{size:11.5,anchor:'middle'});
  [['목',n,70],['몸통',t,40],['골반·발',p,180]].forEach(function(q,i){var y=90+i*46;ktxt(s,380,y-8,q[0]+' '+q[1]+'°',{size:13,fill:(q[0]==='목'&&q[1]>70)?C.red:C.ink});el('rect',{x:380,y:y,width:220,height:12,fill:C.grid,rx:6},s);el('rect',{x:380,y:y,width:Math.min(220,220*q[1]/180),height:12,fill:(q[0]==='목'&&q[1]>70)?C.red:C.teal,rx:6},s);});
  out(h).innerHTML=nk&&T>70?verdict(false,'목만 '+T+'° 돌리면 한계(70°)를 넘어 목이 꺾여 보입니다.'):T+'° = 목 <b>'+n+'</b> + 몸통 <b>'+t+'</b> + 골반·발 <b>'+p+'</b>.';}
  allIn(h,up);up();};

/* 6-5 걷기 (옆에서) */
P.p6_walk=function(h){function up(){var ph=rad(+rv(h,'ph')),same=rv(h,'same'),w=rv(h,'who');var s=stage(h,640,340),U=44,hx=200,hy=320-3.55*U;var lg=25*Math.sin(ph),am=(same?20:-20)*Math.sin(ph);
  ln(s,20,320,620,320,{stroke:C.muted,w:2});var nk=[hx,hy-2.25*U];
  function leg(a,col){var kn=[hx+Math.sin(rad(a))*1.8*U,hy+Math.cos(rad(a))*1.8*U];var an=[kn[0]+Math.sin(rad(a-8))*1.55*U,kn[1]+Math.cos(rad(a-8))*1.55*U];limb(s,[hx,hy],kn,18,col);limb(s,kn,an,14,col);limb(s,an,[an[0]+0.8*U,an[1]+4],9,'#2a2d33');}
  function arm(a,col){var sh=[hx,nk[1]+0.15*U];var el_=[sh[0]+Math.sin(rad(a))*1.4*U,sh[1]+Math.cos(rad(a))*1.4*U];var wr=[el_[0]+Math.sin(rad(a+15))*1.0*U,el_[1]+Math.cos(rad(a+15))*1.0*U];limb(s,sh,el_,13,col);limb(s,el_,wr,11,col);}
  leg(-lg,'#9aa3ad');arm(-am,'#b6bec8');limb(s,[hx,hy],nk,34,'#7b828c');el('ellipse',{cx:hx+4,cy:nk[1]-0.7*U,rx:0.4*U,ry:0.5*U,fill:'#f6d6be',stroke:PC.ink,'stroke-width':1.3},s);el('path',{d:'M'+P2(hx-0.45*U,nk[1]-0.65*U)+' Q'+P2(hx,nk[1]-1.45*U)+' '+P2(hx+0.42*U,nk[1]-0.75*U)+'Z',fill:HAIR[w]},s);
  leg(lg,'#3d424b');arm(am,'#5d646e');
  ktxt(s,400,80,'앞쪽 다리 '+num(lg,1)+'° · 앞쪽 팔 '+num(am,1)+'°',{size:13.5,fill:C.ink,weight:700});ktxt(s,400,108,'보폭 2 × 3.35 × sin 25° ≈ 2.83머리',{size:13});ktxt(s,400,134,'진한 색 = 화면 쪽 팔다리',{size:12});
  out(h).innerHTML=same?verdict(false,'같은 쪽 팔다리가 함께 나가 로봇처럼 걷습니다.'):'다리가 '+num(lg,1)+'°일 때 같은 쪽 팔은 '+num(am,1)+'° — 반대로 흔들립니다. 보폭은 약 <b>2.83머리</b>(키의 40%)입니다.';}
  allIn(h,up);up();};

/* 6-6 휴대폰과 이어폰 (옆에서) */
P.p6_phone=function(h){function up(){var hd=+rv(h,'head'),w=rv(h,'who'),bud=rv(h,'buds');var s=stage(h,640,330),U=70,ex=150,ey=90;var need=Math.atan2(1.85,0.9)*180/Math.PI;
  var px=ex+0.9*U,py=ey+1.85*U;el('rect',{x:px-8,y:py-26,width:16,height:40,fill:'#2b2e38',rx:3,transform:'rotate(-30 '+px+' '+py+')'},s);
  var g=el('g',{transform:'rotate('+hd+' '+(ex-10)+' '+(ey+0.6*U)+')'},s);el('ellipse',{cx:ex-10,cy:ey,rx:0.42*U,ry:0.5*U,fill:'#f6d6be',stroke:PC.ink,'stroke-width':1.4},g);el('path',{d:'M'+P2(ex-0.55*U,ey+0.1*U)+' Q'+P2(ex-0.3*U,ey-0.8*U)+' '+P2(ex+0.3*U,ey-0.25*U)+'Z',fill:HAIR[w]},g);
  if(bud)el('circle',{cx:ex-0.22*U,cy:ey+0.05*U,r:5,fill:'#fff',stroke:PC.ink},g);el('circle',{cx:ex+0.2*U,cy:ey,r:3,fill:PC.ink},g);
  var gaze=hd+25,ok=gaze>=need-0.5;var gl=2.4*U;ln(s,ex+0.2*U,ey,ex+0.2*U+Math.cos(rad(gaze))*gl,ey+Math.sin(rad(gaze))*gl,{stroke:ok?C.green:C.red,w:2,dash:'6 4'});
  ktxt(s,380,80,'필요한 시선 '+num(need,1)+'°',{size:14,fill:C.ink,weight:700});ktxt(s,380,108,'눈 25° + 고개 '+hd+'° = '+(hd+25)+'°',{size:13,fill:ok?C.green:C.red});
  out(h).innerHTML='가슴 높이 휴대폰까지 시선은 <b>'+num(need,1)+'°</b> 아래입니다. 눈이 25°를 맡으니 고개는 '+num(need-25,1)+'° 이상 숙여야 합니다. '+(ok?verdict(true,'시선이 화면에 닿습니다.'):verdict(false,'시선이 휴대폰 위를 지나갑니다.'));}
  allIn(h,up);up();};

/* 6-7 손잡이 잡기 (옆에서) */
P.p6_strap=function(h){function up(){var a=+rv(h,'acc'),hold=rv(h,'hold'),w=rv(h,'who');var lean=-12*a;var s=stage(h,640,340),U=42,ax=220,gy=320;
  ln(s,20,gy,620,gy,{stroke:C.muted,w:2});ln(s,80,40,560,40,{stroke:'#9aa5b1',w:6});var hip=[ax+Math.sin(rad(lean))*3.35*U,gy-0.2*U-Math.cos(rad(lean))*3.35*U];
  limb(s,[ax,gy-0.2*U],hip,20,'#3d424b');var nk=[hip[0]+Math.sin(rad(lean))*2.25*U,hip[1]-Math.cos(rad(lean))*2.25*U];limb(s,hip,nk,34,'#7b828c');
  el('ellipse',{cx:nk[0]+Math.sin(rad(lean))*0.7*U,cy:nk[1]-0.7*U,rx:0.4*U,ry:0.5*U,fill:'#f6d6be',stroke:PC.ink,'stroke-width':1.3},s);
  if(hold){var st=[nk[0]+a*-30,54];ln(s,st[0],40,st[0],st[1],{stroke:'#9aa5b1',w:3});limb(s,[nk[0],nk[1]+0.15*U],st,12,'#f6d6be');}
  limb(s,[ax-6,gy-6],[ax+0.8*U,gy-4],10,'#2a2d33');
  var comx=(ax+(hip[0]-ax)*0.5)*0.35+((hip[0]+nk[0])/2)*0.65,inFoot=comx>ax-0.3*U&&comx<ax+0.8*U;ln(s,comx,gy-3.2*U,comx,gy,{stroke:PC.guide,w:2,dash:'5 4'});el('rect',{x:ax-0.3*U,y:gy-4,width:1.1*U,height:8,fill:C.green,opacity:0.5},s);
  ktxt(s,400,80,'몸 기울기 '+num(lean,1)+'° ('+(lean<0?'뒤로':lean>0?'앞으로':'곧게')+')',{size:13.5,fill:C.ink,weight:700});
  var ok=hold||inFoot;out(h).innerHTML='가속 '+num(a,1)+' → 기울기 12° × '+num(-a,1)+' = <b>'+num(lean,1)+'°</b>. '+(ok?verdict(true,hold?'손잡이를 잡은 팔이 줄처럼 몸을 받칩니다.':'무게 중심이 발 위에 있습니다.'):verdict(false,'손잡이 없이 무게 중심이 발 밖으로 나가 넘어짐.'));}
  allIn(h,up);up();};

/* 6-8 한 발 서기 — 정면, 왼발(화면 왼쪽)로 선다 */
function balanceState(lift,lean,arm,who){var J=joints(dpose({who:who||'moa',thL:7,shL:0,thR:lift,shR:-lift*0.6,lean:-lean,uaL:-8-arm,fix:'L'}),0,0,46);var x=com(J),f=J.anL[0];return {J:J,x:x,f:f,ok:Math.abs(x-f)<=0.15*46,off:(x-f)/46};}
P.p6_balance=function(h){function up(){var l=+rv(h,'lift'),le=+rv(h,'lean'),w=rv(h,'who');var s=stage(h,640,390);var b=balanceState(l,le,0,w);
  var J=figure(s,230,375,46,{who:w,thL:7,shL:0,thR:l,shR:-l*0.6,lean:-le,fix:'L',wear:w==='teacher'?'teacher':'croquis'});var x=com(J),f=J.anL[0];
  el('rect',{x:f-0.15*46,y:372,width:0.3*46,height:8,fill:C.green},s);ln(s,x,60,x,380,{stroke:PC.guide,w:2,dash:'5 4'});el('circle',{cx:x,cy:(J.neck[1]+J.hip[1])/2,r:6,fill:PC.guide},s);
  ktxt(s,420,80,'무게 중심 − 서 있는 발 = '+num(b.off,3)+'머리',{size:13.5,fill:b.ok?C.green:C.red,weight:700});ktxt(s,420,108,'발 안쪽 범위 ±0.15머리 (예시)',{size:12.5});
  out(h).innerHTML=b.ok?verdict(true,'선다 — 무게 중심이 서 있는 발 위에 있습니다.'):verdict(false,'넘어짐 — 무게 중심이 발에서 '+num(Math.abs(b.off),3)+'머리 벗어났습니다. '+(b.off>0?'몸을 서 있는 발 쪽(−)으로 기울여 보세요.':'너무 많이 기울였습니다.'));}
  allIn(h,up);up();};

/* 6-9 바람 */
P.p6_wind=function(h){function up(){var wv=+rv(h,'w'),d=+rv(h,'dir'),rev=rv(h,'rev'),who=rv(h,'who');var s=stage(h,640,360),r=46,cx=200,cy=80;
  var hs=2.6*wv*(1-M.STIFF.hair),cs=2.0*wv*(1-M.STIFF.coat),cd=rev?-d:d;
  var top=cy+r*1.3;el('path',{d:'M'+P2(cx-r*0.9,top)+' L'+P2(cx+r*0.9,top)+' L'+P2(cx+r*1.2+cd*cs*r*0.6,top+r*5)+' L'+P2(cx-r*1.2+cd*cs*r*0.6,top+r*5)+'Z',fill:'#8a7a63',stroke:PC.ink,'stroke-width':1.5},s);
  var g=el('g',{transform:d<0?'translate('+(2*cx)+',0) scale(-1,1)':''},s);hairArt(g,cx,cy,r,{len:2.6,move:wv*(1-M.STIFF.hair),col:HAIR[who]||'#555',n:12});
  arrow(s,d>0?40:600,30,d>0?120:520,30,{stroke:C.teal,w:3});ktxt(s,d>0?40:520,22,'바람',{size:12});
  ktxt(s,400,90,'머리카락 2.6 × '+num(wv,2)+' × 0.8 = '+num(hs,2),{size:13,fill:C.ink});ktxt(s,400,118,'코트 자락 2.0 × '+num(wv,2)+' × 0.4 = '+num(cs,2),{size:13,fill:C.ink});
  out(h).innerHTML=rev&&wv>0?verdict(false,'코트만 반대로 날려 한 장면에 바람이 두 개입니다.'):'바람 '+num(wv,2)+': 머리카락 <b>'+num(hs,2)+'</b>, 코트 <b>'+num(cs,2)+'</b>머리. 방향은 같고, 무거운 코트가 덜 날립니다.';}
  allIn(h,up);up();};

/* 6-10 웅크려 앉기 (옆에서) */
P.p6_squat=function(h){function up(){var d=+rv(h,'d'),heel=rv(h,'heel'),sh_=rv(h,'short');var s=stage(h,640,340),U=70,gx=200,gy=320,k=sh_?0.75:1;var th=85*d,shn=40*d;
  var lim=30,over=!heel&&shn>lim;var an=[gx,gy-0.2*U],kn=[an[0]+Math.sin(rad(shn))*1.55*U*k,an[1]-Math.cos(rad(shn))*1.55*U*k],hp=[kn[0]-Math.sin(rad(th))*1.8*U*k,kn[1]-Math.cos(rad(th))*1.8*U*k];
  ln(s,20,gy,620,gy,{stroke:C.muted,w:2});limb(s,hp,kn,26,'#3d424b');limb(s,kn,an,20,over?C.red:'#3d424b');limb(s,an,heel?[an[0]+U*0.8,gy-3]:[an[0]+U*0.85,gy-3],12,'#2a2d33');if(!heel)limb(s,an,[an[0]-0.1*U,gy-3],12,'#2a2d33');[hp,kn,an].forEach(function(q){el('circle',{cx:q[0],cy:q[1],r:6,fill:PC.guide},s);});
  var hh=(gy-hp[1])/U;ktxt(s,400,80,'고관절 '+num(hh,3)+'머리',{size:15,fill:C.orange,weight:700});ktxt(s,400,108,'정강이 '+num(shn,0)+'° · 무릎이 발끝보다 '+(kn[0]>an[0]+0.05*U?'앞':'뒤'),{size:13});ktxt(s,400,134,'발목 한계(발뒤꿈치를 댈 때) '+lim+'° (예시)',{size:12.5});
  out(h).innerHTML=sh_?verdict(false,'다리를 줄이면 몸이 작아져 어려 보입니다. 다리는 접기만 합니다.'):'넓적다리 '+num(th,0)+'°, 정강이 '+num(shn,0)+'° → 고관절 <b>'+num(hh,3)+'</b>머리. '+(over?verdict(false,'발뒤꿈치를 댄 채로는 정강이를 '+lim+'° 넘게 기울이기 어렵습니다(예시). 발뒤꿈치를 드세요.'):verdict(true,heel?'발뒤꿈치를 들어 정강이를 깊이 기울였습니다.':'발목 한계 안입니다.'));}
  allIn(h,up);up();};

/* 7-1 진단 순서 */
P.p7_diag=function(h){function up(){var i=+rv(h,'case'),F=FAILD[i];var s=stage(h,640,330);ktxt(s,30,30,F[0],{size:14,fill:C.ink,weight:700});
  DIAGN.forEach(function(d,k){var y=60+k*36,st=k<F[1]?'pass':k===F[1]?'fail':'skip';el('rect',{x:30,y:y,width:280,height:28,rx:8,fill:st==='pass'?'#e8f6ec':st==='fail'?'#fdeceb':'#f4f6f8'},s);
    ktxt(s,44,y+19,d+(st==='pass'?'  ✔ 통과':st==='fail'?'  ✘ 처음 걸림':'  · 고친 뒤 다시 보기'),{size:13,fill:st==='fail'?C.red:st==='pass'?C.green:C.muted,weight:st==='fail'?700:'normal'});});
  wtxt(s,340,80,'고치는 문장 조각: '+F[2],34,20,{size:12.5,fill:C.ink});
  out(h).innerHTML='처음 걸리는 곳은 <b>'+DIAGN[F[1]]+'</b>입니다. 연결된 원리: <a href="'+F[3]+'">'+F[4]+'</a>. 이 문장 조각만 넣어 다시 요청하거나 그 부분만 부분 수정합니다.';}
  allIn(h,up);up();};

/* 9-1 규칙 없이와 규칙 넣고 (예시 결과) */
var RULECMP={cafe:[[0,1,1,0,1,0,0],[1,1,1,1,0,1,1]],walk:[[0,1,1,0,1,1,0],[1,1,1,1,0,1,1]],maid:[[0,1,1,0,1,0,1],[1,1,1,1,1,1,1]]};
P.p9_compare=function(h){function up(){var on=rv(h,'rules'),sc=rv(h,'scene');var R_=RULECMP[sc];var s=stage(h,640,320);
  ['규칙 없이','규칙 넣고'].forEach(function(t,c){var x=60+c*290;ktxt(s,x,34,t+' — 통과 '+R_[c].reduce(function(a,b){return a+b;},0)+'/7',{size:14,fill:c===(on?1:0)?C.orange:C.muted,weight:700});
    DIAGN.forEach(function(d,k){var y=50+k*36;el('rect',{x:x,y:y,width:250,height:28,rx:8,fill:R_[c][k]?'#e8f6ec':'#fdeceb',opacity:c===(on?1:0)?1:0.45},s);ktxt(s,x+12,y+19,d+(R_[c][k]?'  ✔':'  ✘'),{size:13,fill:R_[c][k]?C.green:C.red});});});
  var a=R_[on?1:0].reduce(function(x,y){return x+y;},0);out(h).innerHTML=(on?'규칙서를 붙이면':'규칙서 없이')+' 진단 일곱 단계 가운데 <b>'+a+'/7</b> 통과(이야기 속 예시). 규칙서가 주로 막는 실패는 ① 비율 · ④ 소품 좌우 · ⑥ 옷입니다.';}
  allIn(h,up);up();};

/* 9-2 규칙서 구조 */
P.p9_struct=function(h){var J=RULES_JSON;function up(){var k=+rv(h,'sec');var L=[J.baseline.map(function(x){return x.ko;}),J.characters.map(function(x){return x.name+' — '+x.ko;}),J.ratios.map(function(x){return x.name+': '+x.ko;}),J.principles.map(function(x){return x.part+': '+x.ko;}),J.failure_patterns.map(function(x){return x.check+': '+x.ko;}),J.checklist][k];
  h.innerHTML='<ol style="margin:6px 0;padding-left:22px">'+L.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ol>';
  out(h).innerHTML='이 묶음에는 <b>'+L.length+'</b>줄이 있습니다. 기준선은 '+J.baseline.length+'줄, 캐릭터 고정값은 '+J.characters.length+'명, 점검 질문은 '+J.checklist.length+'개입니다.';}
  allIn(h,up);up();};

/* 9-3 전문과 내려받기 */
function dlText(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
function copyText(t,btn){var done=function(){if(btn){var o=btn.textContent;btn.textContent='복사했습니다';setTimeout(function(){btn.textContent=o;},1200);}};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,done);else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}ta.remove();done();}}
P.p9_full=function(h){var pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;max-height:360px;overflow:auto;background:#16212b;color:#e8eef5;border-radius:8px;padding:12px;font-size:13px';pre.textContent=RULES_MD;h.appendChild(pre);
  ctl(h).querySelectorAll('button[data-dl]').forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-dl');if(k==='md')dlText('DRAWING_RULES.md',RULES_MD,'text/markdown');if(k==='json')dlText('drawing_rules.json',JSON.stringify(RULES_JSON,null,2),'application/json');if(k==='copy')copyText(RULES_EN,b);out(h).innerHTML=k==='copy'?'영어 묶음을 복사했습니다. 요청문 앞에 붙여 넣으세요.':'내려받았습니다.';});});
  out(h).innerHTML='규칙서 전문입니다. 사람용(마크다운)과 도구용(JSON)을 같은 원본에서 만듭니다.';};

/* 9-4 규칙 시험대 */
var RTEST=[['성인 나이',/adult|twenties|thirties|성인/i,1],['두신',/heads? tall|7 heads|seven heads|두신/i,1],['노출 막기',/modest|no nudity|no revealing|노출/i,1],['캐릭터 고정값',/left ear|two (round )?buns|navy streak|round glasses|pencil/i,1],
  ['각도·포즈',/degree|three-quarter|view|turned|°/i,1],['옷 순서',/ under | over |layer/i,1],['글자 없음',/no text/i,1],['어려 보이는 낱말 빼기',/cute|little|petite|chibi|childlike|school ?uniform|schoolgirl|교복/i,0]];
function rtest(t){var t2=t.split(RULES_EN).join('');return RTEST.map(function(r){var m=r[1].test(r[2]?t:t2);return [r[0],r[2]?m:!m,r[2]?0:1];});}
P.p9_test=function(h){var ta=pick(h,'textarea');function up(){var R_=rtest(ta.value),n=R_.filter(function(x){return x[1];}).length;
  h.innerHTML='<div class="board">'+R_.map(function(x){return '<div class="'+(x[1]?'good':'bad')+'"><span>'+x[0]+'</span><b>'+(x[1]?'통과':(x[2]===1?'걸림':'빠짐'))+'</b></div>';}).join('')+'</div>';
  out(h).innerHTML='점검 <b>'+n+'/8</b> 통과. '+(n===8?verdict(true,'낱말 점검은 모두 통과입니다. 결과 그림은 7부 진단 순서로 다시 봅니다.'):'빠진 항목: '+R_.filter(function(x){return !x[1];}).map(function(x){return x[0];}).join(', '));}
  ta.addEventListener('input',up);ctl(h).querySelector('button[data-v=rules]').addEventListener('click',function(){if(ta.value.indexOf('DRAWING RULES')<0)ta.value=RULES_EN+'\n\n'+ta.value;up();});up();};

/* 복사 버튼 (프롬프트 상자) */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.btn.copy');if(!b)return;var p=b.parentNode.querySelector('pre');if(p)copyText(p.textContent,b);});

/* 9부 런웨이: 1세트와 2세트 프롬프트 비교 */
P.p9_runway=function(h){function up(){var m=rv(h,'m');var a=RWP[m].s1.split('\n'),b=RWP[m].s2.split('\n');
  var row=function(L,o,cls){return L.map(function(x){var same=o.indexOf(x)>=0;return '<div style="padding:2px 8px;border-radius:4px;'+(same?'color:#7a8794':'background:'+cls+';font-weight:500')+'">'+x.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</div>';}).join('');};
  h.innerHTML='<div class="pair"><div><h4>1세트 — 카드 그대로</h4><div style="font:12.5px/1.55 ui-monospace,monospace">'+row(a,b,'#fdeceb')+'</div></div><div><h4>2세트 — 보강판</h4><div style="font:12.5px/1.55 ui-monospace,monospace">'+row(b,a,'#e8f6ec')+'</div></div></div>';
  var ch=b.filter(function(x){return a.indexOf(x)<0;}).length;out(h).innerHTML='바뀐 줄 <b>'+ch+'</b>개(색칠). 인물·옷·자세·기준선 줄은 두 세트가 같습니다(회색).';}
  allIn(h,up);up();};
/* ===================== 8부 실전 연습장 (12 작화선생의 인체 교실) ===================== */
function practice(){var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'ruler');
  rulerDesk();exprDesk();layerDesk();balDesk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}
function qv(S,n){var e=S.querySelector('[name='+n+']');return e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value);}
function envChange(e){return e&&e.target&&e.target.closest&&e.target.closest('.ctl-env');}

/* 비율 자 */
function rulerDesk(){var S=document.getElementById('ruler');if(!S)return;var touched=false,hit={},models={};var T={el:2.75,wr:3.75,cr:3.6,kn:5.25},NM={el:'팔꿈치',wr:'손목',cr:'다리 시작',kn:'무릎'};
  function upd(e){if(e&&!envChange(e))touched=true;var w=qv(S,'who');var ok={};Object.keys(T).forEach(function(k){ok[k]=Math.abs(qv(S,k)-T[k])<=0.1+1e-9;});var all=ok.el&&ok.wr&&ok.cr&&ok.kn;
    if(touched){if(ok.el&&ok.wr)hit.a=1;if(all){hit.b=1;models[w]=1;}}
    board(S.querySelector('.board'),Object.keys(T).map(function(k){return [NM[k]+' '+num(qv(S,k),2),ok[k]?'맞음':'±0.1 안으로',ok[k]];}));
    var s=sv(S,'.g1',430,380,'내가 놓은 관절'),U=50,gy=365;headRuler(s,40,gy,U,7);figure(s,200,gy,U,{who:w,wear:w==='teacher'?'teacher':'croquis'});
    Object.keys(T).forEach(function(k){var y=gy-7*U+qv(S,k)*U;hline(s,60,320,y,ok[k]?C.green:PC.guide,NM[k]);});
    var s2=sv(S,'.g2',430,380,'정답 기준선');headRuler(s2,40,gy,U,7);figure(s2,200,gy,U,{who:w,wear:w==='teacher'?'teacher':'croquis'});Object.keys(T).forEach(function(k){hline(s2,60,320,gy-7*U+T[k]*U,C.blue,NM[k]+' '+T[k]);});
    say(S.querySelector('.talk'),[all?['teacher','e01','작화선생','네 관절이 제자리에 왔어요. 팔꿈치 ≈ 허리, 손목 ≈ 다리 시작을 기억하세요.']:['jupanbot','e16','주판봇','팔을 내리면 팔꿈치는 허리(2.9) 근처, 손목은 다리 시작(3.6) 근처예요!']]);
    missions(S.querySelector('.missions'),[!!hit.a,!!hit.b,Object.keys(models).length>=2],touched);}
  wire(S,upd);upd();}

/* 표정·눈매 조율대 */
function exprDesk(){var S=document.getElementById('expr');if(!S)return;var touched=false,hit={};
  function near(v){var b=null,bd=9;M.NINE.forEach(function(k){var d=d4(v,M.EXPR[k][1]);if(d<bd){bd=d;b=k;}});return [b,bd];}
  function upd(e){if(e&&!envChange(e))touched=true;var t=qv(S,'target'),ty=M.EYES[qv(S,'type')],v=[qv(S,'eye'),qv(S,'brow'),qv(S,'corner'),qv(S,'open')];var d=d4(v,M.EXPR[t][1]),n=near(v);var ok=d<=0.25&&n[0]===t;if(ok&&touched)hit[t]=1;
    board(S.querySelector('.board'),[['목표 '+M.EXPR[t][0]+'까지 '+num(d,3),d<=0.25?'맞음':'0.25 이하로',d<=0.25],['가장 가까운 표정: '+M.EXPR[n[0]][0],n[0]===t?'맞음':'아직',n[0]===t],['맞힌 표정 수',Object.keys(hit).length+'/8',Object.keys(hit).length>=5]]);
    var s=sv(S,'.g1',430,300,'내 표정');faceArt(s,215,130,80,Object.assign(toFace(v),{who:'haru',tilt:ty[1]}));ktxt(s,215,285,'내 표정 '+vtxt4(v),{size:12.5,anchor:'middle',fill:C.ink});
    var s2=sv(S,'.g2',430,300,'목표');faceArt(s2,215,130,80,Object.assign(toFace(M.EXPR[t][1]),{who:'haru',tilt:ty[1]}));ktxt(s2,215,285,'목표: '+M.EXPR[t][0]+' '+vtxt4(M.EXPR[t][1]),{size:12.5,anchor:'middle'});
    say(S.querySelector('.talk'),[ok?['teacher','e01','작화선생',M.EXPR[t][0]+'로 읽혀요. 눈매('+ty[0]+')는 표정과 따로 정합니다.']:['fruitfly','e09','초파리 연구원','가장 많이 다른 숫자부터 움직여 봐. 놀람과 두려움은 눈썹 안쪽과 입꼬리가 갈라.']]);
    missions(S.querySelector('.missions'),[!!hit.joy,!!(hit.surprise&&hit.fear),Object.keys(hit).length>=5],touched);}
  wire(S,upd);upd();}

/* 겹쳐 입기 공방 */
var LSET={a:['shirt','tie','vest','jacket'],b:['blouse','jumper','bolero','coat']};var LNM={shirt:'셔츠',tie:'넥타이',vest:'조끼',jacket:'재킷',blouse:'블라우스',jumper:'점퍼스커트',bolero:'볼레로',coat:'코트'};
function layerDesk(){var S=document.getElementById('layer');if(!S)return;var touched=false,hit={};
  function upd(e){if(e&&!envChange(e))touched=true;var st=qv(S,'set'),ans=LSET[st],mine=[0,1,2,3].map(function(i){return qv(S,'s'+i);});var ok=mine.map(function(m,i){return m===ans[i];});var all=ok.every(Boolean);if(all&&touched)hit[st]=1;
    board(S.querySelector('.board'),mine.map(function(m,i){return [(i+1)+'번째: '+(LNM[m]||'—'),ok[i]?'맞음':'아직',ok[i]];}));
    var s=sv(S,'.g1',430,380,'내 순서로 입힌 모습'),J=figure(s,215,365,46,{who:st==='a'?'sia':'haru'});mine.forEach(function(m){wearItem(s,J,m);});
    var s2=sv(S,'.g2',430,380,'바른 순서'),J2=figure(s2,215,365,46,{who:st==='a'?'sia':'haru'});ans.forEach(function(m){wearItem(s2,J2,m);});
    say(S.querySelector('.talk'),[all?['sia','e10','시아','안에서 밖으로, 바른 순서예요. 앞에 오는 선이 뒤의 선을 끊어요.']:['jupanbot','e16','주판봇','입는 차례대로 놓아 보세요. 나중에 입은 옷이 앞에 옵니다.']]);
    missions(S.querySelector('.missions'),[!!hit.a,!!hit.b,!!(hit.a&&hit.b)],touched);}
  wire(S,upd);upd();}
function wearItem(s,J,m){var u=J.U;if(m==='shirt')clothes(s,J,{shirt:'#ffffff',sleeve:1});if(m==='blouse')clothes(s,J,{shirt:'#fbf7ef',sleeve:1,collar:{w:0.6,col:'#fff'}});if(m==='tie')clothes(s,J,{tie:'#7d1f2b'});if(m==='vest')vestOn(s,J);
  if(m==='jacket')clothes(s,J,{jacket:{col:'#2c3a5a',len:0.6,v:1.3}});if(m==='bolero')clothes(s,J,{jacket:{col:'#c9a0a8',len:-0.6,v:0.6}});if(m==='coat')clothes(s,J,{jacket:{col:'#8a7a63',len:3.0,v:1.6,cuff:0.15},drop:0.12});
  if(m==='jumper'){var wl=J.top+2.9*u;el('path',{d:'M'+P2(J.neck[0]-u*0.38,J.top+2.2*u)+' L'+P2(J.neck[0]+u*0.38,J.top+2.2*u)+' L'+P2(J.hipR[0]+u*0.1,wl)+' L'+P2(J.hipR[0]+u*0.35,J.top+5.3*u)+' L'+P2(J.hipL[0]-u*0.35,J.top+5.3*u)+' L'+P2(J.hipL[0]-u*0.1,wl)+'Z',fill:'#3b4a6b',stroke:PC.ink,'stroke-width':1.4},s);}}

/* 균형 저울 */
function balDesk(){var S=document.getElementById('bal');if(!S)return;var touched=false,hit={};
  function upd(e){if(e&&!envChange(e))touched=true;var l=+qv(S,'lift'),w=qv(S,'who'),le=qv(S,'lean'),ar=qv(S,'arm');var b=balanceState(l,le,ar,w);if(b.ok&&touched)hit[l]=1;
    board(S.querySelector('.board'),[['든 다리 '+l+'°','',true],['무게 중심 − 발 '+num(b.off,3),b.ok?'선다':'넘어짐',b.ok],['선 각도',Object.keys(hit).length+'/3',Object.keys(hit).length===3]]);
    var s=sv(S,'.g1',430,390,'내 자세'),J=figure(s,215,375,46,{who:w,thL:7,shL:0,thR:l,shR:-l*0.6,lean:-le,uaL:-8-ar,fix:'L',wear:w==='teacher'?'teacher':'croquis'});var x=com(J),f=J.anL[0];
    el('rect',{x:f-0.15*46,y:372,width:0.3*46,height:8,fill:C.green},s);ln(s,x,60,x,385,{stroke:PC.guide,w:2,dash:'5 4'});
    var s2=sv(S,'.g2',430,390,'무게 중심 저울');ln(s2,40,200,390,200,{stroke:C.muted,w:2});el('rect',{x:215-0.15*300,y:190,width:0.3*300,height:20,fill:C.green,opacity:0.4},s2);el('circle',{cx:215+clamp(b.off,-0.6,0.6)*300,cy:200,r:10,fill:PC.guide},s2);ktxt(s2,215,240,'초록 = 서 있는 발 · 분홍 = 무게 중심',{size:12.5,anchor:'middle'});
    say(S.querySelector('.talk'),[b.ok?['moa','e14','모아','섰어요! 몸이 서 있는 발 쪽으로 살짝 기울었어요.']:['fruitfly','e09','초파리 연구원','분홍 점이 초록 안에 들어오게 몸을 서 있는 발 쪽(−)으로 기울여 봐. 반대 팔을 벌려도 도움이 돼.']]);
    missions(S.querySelector('.missions'),[!!hit[30],!!hit[60],!!(hit[30]&&hit[60]&&hit[90])],touched);}
  wire(S,upd);upd();}
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='개념 찾기 (예: 거리, 평균, 보간)';inp.setAttribute('aria-label','지식 색인 검색');
  var TY={Concept:'개념',Method:'방법',Analogy:'비유',Application:'쓰임',OpenQuestion:'열린 질문'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">이웃: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">설명 보러 가기 →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+n.definition.ko.replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='실험을 불러오지 못했습니다.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
