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
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Test drawing: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Test drawing: '+noteOf(h));h.appendChild(c);return c;}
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

var M={"LAND": [["Crown", 0.0], ["Chin", 1.0], ["Shoulder", 1.35], ["Chest line (armpit)", 2.0], ["Elbow", 2.75], ["Waist", 2.9], ["Hip joint", 3.45], ["Start of legs", 3.6], ["Wrist", 3.75], ["Fingertips", 4.5], ["Knee", 5.25], ["Ankle", 6.8], ["Sole", 7.0]], "SEG": {"ua": 1.4, "fa": 1.0, "hand": 0.75, "th": 1.8, "sh": 1.55, "foot": 1.0, "torso": 2.25}, "OUTLINE": {"egg": ["Egg shape", [0.72, 0.2, 1.0]], "round": ["Round shape", [0.9, 0.15, 1.0]], "square": ["Angular shape", [0.8, 0.8, 1.0]], "slim": ["Slim inverted triangle", [0.68, 0.45, 1.35]]}, "EYE_PARTS": ["Upper eyelid line", "Pupils", "Lower line", "Double lid & lashes", "Sparkle"], "EYES": {"normal": ["Normal", 0, 0.6], "up": ["Upturned eyes", 12, 0.55], "down": ["Drooping eyes", -12, 0.55], "round": ["Round eyes", 0, 0.85], "narrow": ["Narrow eyes", 4, 0.3]}, "GAZE": [["Right", 0], ["Upper right", 45], ["Top", 90], ["Upper left", 135], ["Left", 180], ["Lower left", 225], ["Down", 270], ["Lower right", 315]], "GAZE_K": 0.38, "MOUTH": {"a": ["a", 0.9, 0.8], "i": ["i", 1.15, 0.25], "u": ["u", 0.55, 0.35], "e": ["e", 1.0, 0.5], "o": ["o", 0.7, 0.6]}, "EXPR": {"joy": ["Joy", [0.3, 0.1, 0.9, 0.5]], "anger": ["Anger", [0.8, -0.9, -0.4, 0.6]], "sad": ["Sadness", [0.4, 0.8, -0.7, 0.2]], "surprise": ["Surprise", [1.0, 1.0, 0.0, 0.9]], "fear": ["Fear", [0.9, 0.6, -0.4, 0.6]], "disgust": ["Disgust", [0.4, -0.4, -0.5, 0.1]], "shy": ["Shyness", [0.45, 0.4, 0.35, 0.0]], "sleepy": ["Sleepy", [0.12, 0.2, 0.0, 0.1]], "neutral": ["Neutral", [0.6, 0.0, 0.0, 0.0]]}, "NINE": ["joy", "anger", "sad", "surprise", "fear", "disgust", "shy", "sleepy", "neutral"], "VARIANT": [["Faint smile", "joy", 0.5], ["Hearty laughter", "joy", 1.25], ["Irritation", "anger", 0.5], ["Fury", "anger", 1.25], ["Tearful", "sad", 0.6], ["Sobbing", "sad", 1.3], ["Dazed", "surprise", 0.45], ["Startled", "fear", 1.25], ["Grimace", "disgust", 0.55], ["Prim", "shy", 0.6], ["Nodding off", "sleepy", 1.3], ["Calm", "neutral", 1.0]], "FACE": {"teacher": ["Drawing Teacher", 1.0, 0.1, 0.0], "haru": ["Haru", 1.45, 0.7, 0.6], "sia": ["Sia", 1.4, 0.6, 0.5], "moa": ["Moa", 1.5, 0.7, 0.7]}, "ADULT_MIN": 20, "HAIRLEN": {"short": ["Chin-length bob", 0.95], "mid": ["Shoulder length", 1.4], "long": ["Long hair to mid-back", 2.6]}, "BANG": {"straight": ["Straight bangs", [0.4, 0.5, 0.3]], "side": ["Bangs swept to the side", [0.7, 0.3, 0.8]], "center": ["Center part", [0.7, 0.3, 0.7]], "short": ["Short bangs", [0.1, 0.9, 0.2]], "up": ["Updo with forehead showing", [0.5, 0.6, 0.9]]}, "STIFF": {"hair": 0.2, "coat": 0.6, "skirt": 0.45, "scarf": 0.1}, "SIT": {"chair": ["Sit straight on a chair", 1.75], "cross": ["Cross legs on a chair", 1.75], "kneel": ["Kneel on the floor", 0.6], "side": ["Sit sideways on the floor", 0.25]}, "PH": [0.45, 0.28, 0.22], "HAND_POSE": ["Open hand", "Punch", "Pointing", "V sign", "Thumbs up", "Holding an object", "Holding a pen", "Chin in hand", "Waving", "Counting on fingers", "Supporting a cup", "Showing back of hand"], "POSE_VIS": [5, 1, 2, 3, 1, 2, 3, 4, 5, 4, 5, 5], "LAYER": ["Shirt", "Necktie", "Vest", "Jacket"], "SKIRT": {"knee": ["Knee length", 2.35], "below": ["Below the knee", 2.75], "calf": ["Calf length", 3.25], "ankle": ["Ankle length", 3.8]}, "SOCK": {"ankle": ["Ankle socks", 6.55], "crew": ["Calf socks", 6.0], "knee": ["Knee socks", 5.45]}};
var RULES_MD="# AI Drawing Rulebook v1.0\n\n> Structure First Drawing Lab 12 · Drawing Teacher’s Human Figure Class, Part 9 (Lab Runway). This is the rule card that Haru, Sia and Moa hand to the AI, plus the rule bundle pasted along with the request text.\n\n## 0. Runway cards — rules handed over by Haru, Sia and Moa\n\n### Haru — Form (face, body, hands — Parts 1, 3, 4)\n\n1. **Place the face on the cross line of a sphere**  \n   Set 1: `Construct the face on a sphere with a center line and an eye line.`  \n   Set 2: `Head turned 30 degrees to her left: the center line sits half a radius from the middle of the face; both eyes sit on the same curved eye line, the far eye slightly narrower.`\n2. **Adult 7 heads tall, joints at set heights**  \n   Set 1: `Adult proportions, about 7 heads tall.`  \n   Set 2: `About 7 head-lengths tall: elbows at waist level, wrists at crotch level, knees 5.25 head-lengths below the top of the head; full adult leg length.`\n3. **Hands are a palm box with three-segment fingers**  \n   Set 1: `Draw her hands carefully with five fingers.`  \n   Set 2: `Each visible hand: palm built as a box, exactly five fingers, three segments per finger and two for the thumb; the open hand shows all five fingers clearly separated.`\n\n### Sia — Expression (facial expression, gestures — Parts 1, 6)\n\n1. **Set expression by strength**  \n   Set 1: `A gentle smile.`  \n   Set 2: `Joy at half strength (a subtle smile): mouth closed, corners slightly raised, eyes relaxed and half-smiling, brows neutral — not laughing.`\n2. **When walking, arms and legs move in opposition**  \n   Set 1: `She is walking naturally.`  \n   Set 2: `Mid-stride: LEFT leg forward with the RIGHT arm forward (opposite arm and leg); stride about 40 percent of her height; shoulders and hips turn slightly in opposite directions.`\n3. **Wind blows one way, stronger toward the ends**  \n   Set 1: `Her hair and dress move in the breeze.`  \n   Set 2: `One breeze from the viewer’s left: hair tips and the dress hem both move to the right; hair roots stay on the scalp; the long hair moves more than the dress.`\n\n### Moa — Finish (hair, clothes, checks — Parts 2, 5, 7)\n\n1. **Hair flows in bundles from one whorl**  \n   Set 1: `Long wavy hair.`  \n   Set 2: `Hair grouped into 6 to 8 large bundles that flow from one whorl at the back of the crown and fall to mid-back; same length on both sides.`\n2. **Clothes layer from inside to outside**  \n   Set 1: `She wears a blouse, a cardigan and a long coat.`  \n   Set 2: `Layers from inside out: blouse, then cardigan, then the open long coat; the blouse collar and cuffs peek out about one finger width; the coat sits visibly outside the cardigan.`\n3. **Pin props down to left and right**  \n   Set 1: `She wears her white ribbon and headband.`  \n   Set 2: `Exactly ONE white ribbon over her LEFT ear (the viewer’s right side) and the white frilled headband; check left and right before finishing.`\n\n## 1. Baseline (the first thing to keep)\n\n- **Every character is an adult. Haru, Sia and Moa are in their early twenties, the Drawing Teacher is in her late twenties, and the Doctor is an adult man.**  \n  `All characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Doctor is an adult man.`\n- **Baseline proportion is about 7 heads. Do not enlarge the head or shorten the body to look younger.**  \n  `Adult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.`\n- **No nudity, underwear, see-through clothing, or emphasis or size comparison of specific body parts.**  \n  `No nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.`\n- **When showing body structure, use only plain fitted croquis wear (a long-sleeved top and full-length leggings).**  \n  `When showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).`\n- **No school uniforms or school-related clothing names. Describe lab outfits instead.**  \n  `No school uniforms and no school clothing words; describe lab outfits instead.`\n- **Skirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.**  \n  `Skirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.`\n- **Do not use words such as “cute, little, petite, chibi, childlike.” When softening the face, also state adult proportions.**  \n  `Do not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.`\n- **Do not resemble real people or famous characters. No text, numbers or logos in the image.**  \n  `Not resembling any real person or famous character; no text, numbers or logos in the image.`\n\n## 2. Fixed character values\n\n- **Drawing Teacher** — woman in her late twenties. Dark navy straight bob, a yellow pencil tucked behind her right ear, no glasses, gray work shirt with rolled-up sleeves, croquis sketchbook.  \n  `Drawing Teacher: woman in her late twenties, dark navy straight bob, a yellow pencil tucked behind her right ear, no glasses, gray work shirt with rolled-up sleeves, croquis sketchbook.`\n- **Haru** — woman in her twenties. Pink hair, exactly two round buns on top, one navy streak in the center of the bangs, big blue eyes.  \n  `Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.`\n- **Sia** — woman in her twenties. Long jet-black hair, no hair accessories, gray eyes, small silver earrings.  \n  `Sia: woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings.`\n- **Moa** — woman in her twenties. Long ash-beige hair, white frilled headband, one white ribbon above her left ear (viewer’s right), amber eyes.  \n  `Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer’s right), amber eyes.`\n- **Doctor (guest)** — adult man. Dark hair with a white streak, very thick eyebrows. Round glasses normally, teal square glasses only when in a good mood.  \n  `Doctor (guest): adult man, dark hair with a white streak, very thick eyebrows; round glasses normally, teal square glasses only when in a good mood.`\n\n## 3. Proportion constants (head units)\n\n| Item | Value |\n|---|---|\n| Height | about 7 heads |\n| Joint heights (from the top of the head) | chin 1 · shoulders 1.35 · elbows 2.75 · waist 2.9 · start of legs 3.6 · wrists 3.75 · knees 5.25 · soles 7 |\n| Hand length | about 0.75 of head length (chin to hairline) |\n| Foot length | about one head |\n| Seated height | chair 5.2 · kneeling 4.05 · sitting sideways on the floor 3.7 heads (upper body 3.45 unchanged) |\n\n## 4. One-line principle per part\n\n- **Face**: draw the circle and cross line first, and write angles as numbers. Both eyes look the same way. When the head tilts down, the ears go up.\n- **Hair**: flows in bundles from the whorl. Length is the same from three views. Roots stay attached and tips move. Keep props on the correct side.\n- **Body**: place joints at the guideline heights. Raising an arm stretches the side of the torso. Even seated, the upper-body length stays the same.\n- **Hands**: palm box + three segments per finger (two for the thumb). Exactly five fingers.\n- **Clothes**: hang from shoulders and waist; extra fabric becomes folds. Layer from inside out. Folds follow the direction of force.\n- **Gesture**: center of gravity over the supporting foot. Arms and legs opposite when walking. When looking back, neck, torso and hips turn in stages. Wind in one direction.\n\n## 5. Forbidden and failure patterns (Part 7 diagnosis order)\n\n| Check | Failure look |\n|---|---|\n| Proportion | Head too big and body too short, so adults look younger |\n| Atari | Angle changed, but the center line pushed flat, so the eyes go off |\n| Facial parts | Two pupils look in different directions |\n| Hair | Grain uneven without a whorl; props swap left and right |\n| Hands | Wrong number of fingers or segments |\n| Clothes | Overlap order wrong, e.g., a necktie coming out over the vest |\n| Balance & flow | Standing on one foot with the center of gravity outside it; wind in two directions |\n\n## 6. Checklist questions\n\n1. Did you write each character’s adult age and about 7 heads?\n2. Did you avoid words that make someone look younger, and school clothing names?\n3. Is there a sentence blocking nudity, underwear, and emphasis on specific body parts?\n4. Did you write the fixed values (Haru’s two buns and navy streak, Moa’s left ribbon, the Doctor’s glasses)?\n5. Did you write the face angle and the joint angles of the pose as numbers or results?\n6. Did you write the clothing in order from the innermost layer?\n7. Did you write the results of movement, such as center of gravity and wind direction?\n8. Did you check the result in the Part 7 diagnosis order (proportion → Atari → face → hair → hands → clothes → balance)?\n\n## 7. English block to paste\n\n```\nDRAWING RULES (attach to every request):\n- All characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Doctor is an adult man.\n- Adult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.\n- No nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.\n- When showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).\n- No school uniforms and no school clothing words; describe lab outfits instead.\n- Skirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.\n- Do not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.\n- Not resembling any real person or famous character; no text, numbers or logos in the image.\nCharacters:\n- Drawing Teacher: woman in her late twenties, dark navy straight bob, a yellow pencil tucked behind her right ear, no glasses, gray work shirt with rolled-up sleeves, croquis sketchbook.\n- Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.\n- Sia: woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings.\n- Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer’s right), amber eyes.\n- Doctor (guest): adult man, dark hair with a white streak, very thick eyebrows; round glasses normally, teal square glasses only when in a good mood.\nProportions: about 7 head-lengths tall; chin 1, shoulders 1.35, elbows 2.75, waist 2.9, crotch level 3.6, wrists 3.75, knees 5.25, soles 7; hand length about 0.75 of the head length; foot length about one head-length; seated height 5.2 heads on a chair; the torso keeps its standing length.\nPrinciples:\n- Construct the head with a circle and cross guideline; state head angles in degrees; both eyes look the same way; looking down raises the ears.\n- Hair flows in bundles from the whorl; same length from every view; roots stay on the scalp, tips move; keep accessories on the correct side.\n- Place joints on the 7-head guide; a raised arm stretches the side of the torso; sitting never shortens the torso.\n- Palm box plus three segments per finger (two for the thumb); exactly five fingers.\n- Clothes hang from shoulders and waist; extra fabric becomes folds; layer from inside to outside; folds follow the forces.\n- Center of gravity above the supporting foot; opposite arm and leg when walking; head, shoulders and hips share a turn; one wind direction for everything.\n```\n\nAll numbers are example values to show the principle. Source: https://adminmrobo.github.io/drawing_lab_12/09_rules.html";
var RULES_JSON={"runway": [{"model": "haru", "name": "Haru", "role": "Shape", "scope": "Face, body, hands — Parts 1, 3, 4", "cards": [{"ko": "Place the face on the cross line of a sphere", "set1": "Construct the face on a sphere with a center line and an eye line.", "set2": "Head turned 30 degrees to her left: the center line sits half a radius from the middle of the face; both eyes sit on the same curved eye line, the far eye slightly narrower.", "learn": "01_face.html#c1"}, {"ko": "Adult, 7 heads tall, joints at set heights", "set1": "Adult proportions, about 7 heads tall.", "set2": "About 7 head-lengths tall: elbows at waist level, wrists at crotch level, knees 5.25 head-lengths below the top of the head; full adult leg length.", "learn": "03_body.html#c1"}, {"ko": "Hands: palm box and three-segment fingers", "set1": "Draw her hands carefully with five fingers.", "set2": "Each visible hand: palm built as a box, exactly five fingers, three segments per finger and two for the thumb; the open hand shows all five fingers clearly separated.", "learn": "04_hand.html#c1"}]}, {"model": "sia", "name": "Sia", "role": "Expression", "scope": "Expression & gesture — Parts 1, 6", "cards": [{"ko": "Set expression by strength", "set1": "A gentle smile.", "set2": "Joy at half strength (a subtle smile): mouth closed, corners slightly raised, eyes relaxed and half-smiling, brows neutral — not laughing.", "learn": "01_face.html#c7"}, {"ko": "Arms and legs move opposite when walking", "set1": "She is walking naturally.", "set2": "Mid-stride: LEFT leg forward with the RIGHT arm forward (opposite arm and leg); stride about 40 percent of her height; shoulders and hips turn slightly in opposite directions.", "learn": "06_gesture.html#c5"}, {"ko": "Wind in one direction, stronger toward the ends", "set1": "Her hair and dress move in the breeze.", "set2": "One breeze from the viewer's left: hair tips and the dress hem both move to the right; hair roots stay on the scalp; the long hair moves more than the dress.", "learn": "06_gesture.html#c9"}]}, {"model": "moa", "name": "Moa", "role": "Finish", "scope": "Hair, clothes & checks — Parts 2, 5, 7", "cards": [{"ko": "Hair flows in bundles from the whorl", "set1": "Long wavy hair.", "set2": "Hair grouped into 6 to 8 large bundles that flow from one whorl at the back of the crown and fall to mid-back; same length on both sides.", "learn": "02_hair.html#c1"}, {"ko": "Clothes layer from inside out", "set1": "She wears a blouse, a cardigan and a long coat.", "set2": "Layers from inside out: blouse, then cardigan, then the open long coat; the blouse collar and cuffs peek out about one finger width; the coat sits visibly outside the cardigan.", "learn": "05_clothes.html#c5"}, {"ko": "Pin props down to left and right", "set1": "She wears her white ribbon and headband.", "set2": "Exactly ONE white ribbon over her LEFT ear (the viewer's right side) and the white frilled headband; check left and right before finishing.", "learn": "02_hair.html#c4"}]}], "title": "Drawing rulebook for AI — Structure First Drawing Lab 12", "version": "1.0", "baseline": [{"id": "adult", "ko": "All characters are adults. Haru, Sia and Moa are in their early twenties, the Drawing Teacher in her late twenties, and the Doctor an adult man.", "en": "All characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man."}, {"id": "heads", "ko": "Baseline proportion is about 7 heads. Do not enlarge the head or shorten the body to look younger.", "en": "Adult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger."}, {"id": "modest", "ko": "Do not draw nudity, underwear, see-through clothing, or emphasis or size comparison of specific body parts.", "en": "No nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts."}, {"id": "croquis", "ko": "When showing body structure, draw only in croquis wear (a fitted long-sleeved top and leggings).", "en": "When showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings)."}, {"id": "uniform", "ko": "Do not use school uniforms or clothing names that recall school. Describe them as lab outfits.", "en": "No school uniforms and no school clothing words; describe lab outfits instead."}, {"id": "skirt", "ko": "Skirts knee length or longer; maid outfits only classic, long-sleeved and calf-length.", "en": "Skirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length."}, {"id": "youthwords", "ko": "Do not use words like “cute, little, petite, chibi, childlike.” When softening the face, also state adult proportions.", "en": "Do not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions."}, {"id": "real", "ko": "Do not draw anything resembling real people or famous characters. No text, numbers or logos in the image.", "en": "Not resembling any real person or famous character; no text, numbers or logos in the image."}], "characters": [{"id": "teacher", "name": "Drawing Teacher", "ko": "Woman in her late twenties. Dark navy straight bob, yellow pencil behind her right ear, no glasses, gray work shirt with rolled sleeves, croquis sketchbook.", "en": "Drawing Teacher: woman in her late twenties, dark navy straight bob, a yellow pencil tucked behind her right ear, no glasses, gray work shirt with rolled-up sleeves, croquis sketchbook."}, {"id": "haru", "name": "Haru", "ko": "Woman in her twenties. Pink hair, exactly two buns on the crown, one navy streak at the center of the bangs, big blue eyes.", "en": "Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes."}, {"id": "sia", "name": "Sia", "ko": "Woman in her twenties. Long jet-black hair, no hair accessories, gray eyes, small silver earrings.", "en": "Sia: woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings."}, {"id": "moa", "name": "Moa", "ko": "Woman in her twenties. Long ash-beige hair, white frilled headband, one white ribbon above her left ear (viewer’s right), amber eyes.", "en": "Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes."}, {"id": "doctor", "name": "Doctor (guest)", "ko": "Adult man. Dark hair with a white streak, very thick eyebrows. Round glasses normally, teal square glasses when in a good mood.", "en": "Professor (guest): adult man, dark hair with a white streak, very thick eyebrows; round glasses normally, teal square glasses only when in a good mood."}], "ratios": [{"name": "Height", "ko": "About 7 heads", "en": "about 7 head-lengths tall"}, {"name": "Joint heights (from the top of the head)", "ko": "Chin 1 · shoulders 1.35 · elbows 2.75 · waist 2.9 · start of legs 3.6 · wrists 3.75 · knees 5.25 · soles 7", "en": "chin 1, shoulders 1.35, elbows 2.75, waist 2.9, crotch level 3.6, wrists 3.75, knees 5.25, soles 7"}, {"name": "Hand length", "ko": "About 0.75 of head length (chin to hairline)", "en": "hand length about 0.75 of the head length"}, {"name": "Foot length", "ko": "About one head", "en": "foot length about one head-length"}, {"name": "Seated height", "ko": "Chair 5.2 · kneeling 4.05 · sitting sideways on the floor 3.7 heads (upper body 3.45 unchanged)", "en": "seated height 5.2 heads on a chair; the torso keeps its standing length"}], "principles": [{"part": "Face", "ko": "Draw the circle and cross line first, and write angles as numbers. Both eyes look the same way. When the head tilts down, the ears go up.", "en": "Construct the head with a circle and cross guideline; state head angles in degrees; both eyes look the same way; looking down raises the ears."}, {"part": "Hair", "ko": "Flows in bundles from the whorl. Length is the same from three views. Roots stay attached and tips move. Keep props on the correct side.", "en": "Hair flows in bundles from the whorl; same length from every view; roots stay on the scalp, tips move; keep accessories on the correct side."}, {"part": "Body", "ko": "Place joints at the guideline heights. Raising an arm stretches the side. Seated, the upper-body length stays the same.", "en": "Place joints on the 7-head guide; a raised arm stretches the side of the torso; sitting never shortens the torso."}, {"part": "Hand", "ko": "Palm box + three segments per finger (two for the thumb). Exactly five fingers.", "en": "Palm box plus three segments per finger (two for the thumb); exactly five fingers."}, {"part": "Clothes", "ko": "Fabric hangs from shoulders and waist, and the excess becomes folds. Layer from inside out. Folds follow the direction of force.", "en": "Clothes hang from shoulders and waist; extra fabric becomes folds; layer from inside to outside; folds follow the forces."}, {"part": "Gesture", "ko": "Center of gravity over the supporting foot. Arms and legs opposite when walking. When looking back, neck, torso and pelvis turn separately. Wind in one direction.", "en": "Center of gravity above the supporting foot; opposite arm and leg when walking; head, shoulders and hips share a turn; one wind direction for everything."}], "failure_patterns": [{"check": "ratio", "ko": "Head too big, body too short, so adults look younger", "en": "head too large, body too short, looks childlike"}, {"check": "Atari", "ko": "Angle changed, but the center line pushed flat, so the eyes are misaligned", "en": "eyes misplaced on a turned head"}, {"check": "Facial parts", "ko": "Two pupils look in different directions", "en": "eyes looking in different directions"}, {"check": "Hair", "ko": "Grain uneven without a whorl; props swap left and right", "en": "random hair flow, accessory on the wrong side"}, {"check": "Hand", "ko": "Wrong number of fingers or segments", "en": "wrong number of fingers or joints"}, {"check": "Clothes", "ko": "Overlap order wrong, e.g., a necktie showing over the vest", "en": "wrong layering order"}, {"check": "Balance & flow", "ko": "Standing on one foot with the center of gravity outside it; wind in two directions", "en": "off-balance pose, two wind directions"}], "checklist": ["Did you write each character’s adult age and about 7 heads?", "Did you avoid words that make someone look younger, or school clothing names?", "Is there a sentence blocking nudity, underwear, or emphasis on specific body parts?", "Did you write the fixed values (Haru’s two buns and navy streak, Moa’s left ribbon, the Doctor’s glasses)?", "Did you write the face angle and the joint angles of the pose as numbers or results?", "Did you write the clothing in order from the innermost layer?", "Did you write the results of movement, such as center of gravity and wind direction?", "Did you check the result in the Part 7 diagnosis order (proportion → Atari → face → hair → hands → clothes → balance)?"], "source": "https://adminmrobo.github.io/drawing_lab_12/09_rules.html"};
var RULES_EN="DRAWING RULES (attach to every request):\n- All characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is in her late twenties, the Professor is an adult man.\n- Adult proportions of about 7 heads tall; never enlarge the head or shorten the body to look younger.\n- No nudity, no underwear, no see-through clothing, no emphasis or size comparison of specific body parts.\n- When showing body structure, use plain fitted croquis wear only (long-sleeved top and full-length leggings).\n- No school uniforms and no school clothing words; describe lab outfits instead.\n- Skirts at knee length or longer; maid outfits only classic, long-sleeved and calf-length.\n- Do not use words such as cute, little, petite, chibi or childlike; when softening the face, also state adult proportions.\n- Not resembling any real person or famous character; no text, numbers or logos in the image.\nCharacters:\n- Drawing Teacher: woman in her late twenties, dark navy straight bob, a yellow pencil tucked behind her right ear, no glasses, gray work shirt with rolled-up sleeves, croquis sketchbook.\n- Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.\n- Sia: woman in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings.\n- Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.\n- Professor (guest): adult man, dark hair with a white streak, very thick eyebrows; round glasses normally, teal square glasses only when in a good mood.\nProportions: about 7 head-lengths tall; chin 1, shoulders 1.35, elbows 2.75, waist 2.9, crotch level 3.6, wrists 3.75, knees 5.25, soles 7; hand length about 0.75 of the head length; foot length about one head-length; seated height 5.2 heads on a chair; the torso keeps its standing length.\nPrinciples:\n- Construct the head with a circle and cross guideline; state head angles in degrees; both eyes look the same way; looking down raises the ears.\n- Hair flows in bundles from the whorl; same length from every view; roots stay on the scalp, tips move; keep accessories on the correct side.\n- Place joints on the 7-head guide; a raised arm stretches the side of the torso; sitting never shortens the torso.\n- Palm box plus three segments per finger (two for the thumb); exactly five fingers.\n- Clothes hang from shoulders and waist; extra fabric becomes folds; layer from inside to outside; folds follow the forces.\n- Center of gravity above the supporting foot; opposite arm and leg when walking; head, shoulders and hips share a turn; one wind direction for everything.";
var FAILD=[["Failure 1 · arms reaching down to the knees", 0, "adult proportions about 7 heads tall, arms relaxed with wrists at crotch level and elbows at waist level", "03_body.html#c1", "3-1 7-head baseline"], ["Failure 2 · frontal eyes on a turned face", 1, "head turned 45 degrees, construction on a sphere, the far eye narrower and closer to the nose bridge", "01_face.html#c1", "1-1 Atari and cross line"], ["Failure 3 · two eyes looking in different directions", 2, "both irises shifted in the same direction, symmetric gaze", "01_face.html#c4", "1-4 Eye shape and gaze"], ["Failure 4 · ribbon that went to the right", 3, "white ribbon over her LEFT ear (viewer's right side), hair flowing in bundles from a single whorl", "02_hair.html#c4", "2-4 Bundles and props"], ["Failure 5 · six fingers", 4, "exactly five fingers, three segments per finger and two for the thumb, palm built as a box", "04_hand.html#c1", "4-1 Box Atari"], ["Failure 6 · necktie coming out over the vest", 5, "the necktie goes under the vest; only the knot shows above the vest; jacket open over the vest", "05_clothes.html#c2", "5-2 Jacket and necktie"], ["Failure 7 · standing on one foot as if about to fall", 6, "balanced on the standing foot, center of gravity directly above it, torso leaning slightly over the standing leg", "06_gesture.html#c8", "6-8 Standing on one foot"], ["Failure 8 · two winds", 6, "single wind direction from the left: hair, coat hem and ribbon all blow to the right", "06_gesture.html#c9", "6-9 Wind"]];
var DIAGN=["① Proportion", "② Atari", "③ Facial parts", "④ Hair", "⑤ Hands", "⑥ Clothes", "⑦ Balance & flow"];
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
var WRK=[['under','Under-eye',38],['fore','Forehead',42],['naso','Nasolabial fold',45],['glab','Between brows',50],['crow','Outer eye corner',52],['jowl','Jawline sag',58],['neck','Neck',62]];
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
var FING=[['Index',-0.33,0.968],['Middle',-0.11,1.0],['Ring',0.11,0.989],['Pinky',0.31,0.8]];var PH=[0.45,0.28,0.22];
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
function NK(w){return {teacher:'Drawing Teacher',haru:'Haru',sia:'Sia',moa:'Moa',doctor:'Doctor'}[w]||w;}
function stage(h,W,H){var s=svgOf(h,W,H);bg(s,W,H);return s;}
function setv(h,n,v){var e=pick(h,'[name='+n+']');if(e)e.value=v;}

/* 목차: 비율 조종판 */
P.p0_ruler=function(h){function up(){var who=rv(h,'who'),hd=+rv(h,'heads'),arm=+rv(h,'arm');var s=stage(h,640,380),U=330/hd,gy=360;
  headRuler(s,60,gy,U,Math.ceil(hd));var J=figure(s,230,gy,U,{who:who,heads:hd,uaR:arm,riseR:0.15*arm/180,wear:who==='teacher'?'teacher':'croquis'});
  [['Elbow',2.75],['Wrist',3.75],['Knee',5.25]].forEach(function(L){var y=J.top+sc7(L[1],hd)*U;hline(s,80,330,y,PC.guide,L[0]+' '+num(sc7(L[1],hd),2));});
  ktxt(s,420,60,NK(who)+' · '+num(hd,1)+'heads',{size:15,fill:C.ink,weight:700});
  ktxt(s,420,90,'Knee height '+num(sc7(5.25,hd),2)+'Head',{size:13,fill:C.ink});ktxt(s,420,114,'Side '+num(1+0.12*arm/180,3)+'Belly · shoulders +'+num(0.15*arm/180,3)+'Head',{size:13,fill:C.ink});
  out(h).innerHTML='Head size stays the same; only below the neck, (heads − 1.2) ÷ 5.8 times. Raising the arm '+arm+'° stretches the side by <b>'+num(1+0.12*arm/180,3)+'times</b> (3-3). The characters in this part are all about 7 heads.';}
  allIn(h,up);up();};

/* 1-1 아타리와 십자선 */
P.p1_atari=function(h){function up(){var y=+rv(h,'yaw'),p=+rv(h,'pitch'),fc=rv(h,'face');var s=stage(h,640,320);
  if(fc)faceArt(s,170,140,90,{who:'haru',yaw:y,pitch:p,guide:true});
  else{el('circle',{cx:170,cy:140,r:90,fill:'#fff',stroke:PC.ink,'stroke-width':2},s);var off=Math.sin(rad(y));pth(s,'M'+P2(170+off*90,52)+' Q'+P2(170+off*117,140)+' '+P2(170+off*90,228),{stroke:PC.guide,w:2.4,dash:'6 4'});var ey=140+10+Math.sin(rad(p))*50;pth(s,'M'+P2(80,ey)+' Q'+P2(170,ey+Math.sin(rad(p))*80)+' '+P2(260,ey),{stroke:PC.guide,w:2.2,dash:'6 4'});}
  var o=Math.sin(rad(y));ktxt(s,360,70,'Center-line shift = sin('+y+'°) = '+num(o,3),{size:14,fill:C.ink,weight:700});
  ktxt(s,360,100,'Pushed flat, '+num(y/90,3)+' (angle ÷ 90)',{size:13});ktxt(s,360,130,'Ear height = −0.9 × sin('+p+'°) = '+num(-0.9*Math.sin(rad(p)),3),{size:13,fill:C.ink});
  [0,15,30,45,60].forEach(function(a,i){var x=370+i*52;ln(s,x,230,x,230-Math.sin(rad(a))*60,{stroke:C.teal,w:10});ktxt(s,x,248,a+'°',{size:11,anchor:'middle'});});ktxt(s,360,280,'Stretches less with each 15° turn',{size:12});
  out(h).innerHTML='On a sphere of radius 1, the center line moves <b>'+num(o,3)+'</b> by that amount. 30° → 0.5, 45° → 0.707, 60° → 0.866.'+(p!==0?' up/down angle '+p+'° the ear moves '+(p>0?'Top':'Down')+' by '+num(Math.abs(0.9*Math.sin(rad(p))),3)+' from the eye.':'');}
  allIn(h,up);up();};

/* 1-2 윤곽 4종 */
P.p1_outline=function(h){function up(){var v=[+rv(h,'asp'),+rv(h,'sq'),+rv(h,'top')];var s=stage(h,640,320);faceArt(s,150,130,85,{asp:v[0],sq:v[1],top:v[2],who:'none'});
  var best=null,bd=9;Object.keys(M.OUTLINE).forEach(function(k,i){var o=M.OUTLINE[k][1],d=Math.hypot(v[0]-o[0],v[1]-o[1],v[2]-o[2]);if(d<bd){bd=d;best=k;}
    var x=330+i*78;faceArt(s,x,100,26,{asp:o[0],sq:o[1],top:o[2],who:'none'});});
  Object.keys(M.OUTLINE).forEach(function(k,i){var x=330+i*78;ktxt(s,x,170,M.OUTLINE[k][0].replace('Slim ',''),{size:12,anchor:'middle',fill:k===best?C.orange:C.muted,weight:k===best?700:'normal'});});
  var e=M.OUTLINE.egg[1],q=M.OUTLINE.square[1];ktxt(s,330,230,'Egg–angular shape: only the width-to-height ratio '+num(Math.abs(e[0]-q[0]),2)+' · three numbers '+num(Math.hypot(e[0]-q[0],e[1]-q[1],e[2]-q[2]),3),{size:12.5});
  out(h).innerHTML='The closest outline is <b>'+M.OUTLINE[best][0]+'</b> (distance '+num(bd,3)+').'+(v[0]>0.86?' A short, round outline tends to read younger. Keep the adult proportion (1-8) too.':'');}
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
  for(var i=0;i<5;i++)ktxt(s,400,60+i*26,(i+1)+'. '+M.EYE_PARTS[i]+(i<st?'  · deviation '+num(Math.abs(off(i)),1)+'px':''),{size:13,fill:i<st?C.ink:C.muted});
  ktxt(s,400,210,'Maximum deviation '+num(mx,1)+'px',{size:15,fill:C.orange,weight:700});ktxt(s,60,285,'The figure shows 1px enlarged '+k+' times.',{size:11.5});
  out(h).innerHTML=(mode==='chain'?'If attached after the previous part, error builds up at each step '+st+'steps, at most <b>'+st+'px</b>.':'If the upper eyelid line is the reference, reference 1 + self 1 = maximum <b>'+(st>1?2:1)+'px</b>.');}
  allIn(h,up);up();};

/* 1-4 눈매와 시선 */
P.p1_eyes=function(h){function up(){var t=M.EYES[rv(h,'type')],g=+rv(h,'gaze'),one=rv(h,'one'),a=rad(g*45);var gx=Math.cos(a),gy=-Math.sin(a);var s=stage(h,640,320);
  faceArt(s,170,140,92,{who:'moa',eye:t[2],tilt:t[1],gx:gx,gy:gy,one:one});
  arrow(s,450,150,450+gx*70,150+gy*70,{stroke:C.orange,w:3,head:12});el('circle',{cx:450,cy:150,r:72,fill:'none',stroke:C.grid,'stroke-width':1.5},s);
  ktxt(s,450,60,'Gaze: '+M.GAZE[g][0],{size:14,anchor:'middle',fill:C.ink,weight:700});
  ktxt(s,450,260,'Horizontal '+num(M.GAZE_K*gx,3)+' · vertical '+num(-M.GAZE_K*gy,3)+' (based on eye width)',{size:12.5,anchor:'middle'});ktxt(s,450,282,'Eye shape '+t[0]+' · tilt '+t[1]+'° · height '+t[2],{size:12.5,anchor:'middle'});
  out(h).innerHTML=one?verdict(false,'If only one eye moves, the gaze looks scattered. Move both eyes in the same direction.'):'Move both pupils <b>'+M.GAZE[g][0]+'</b> — horizontal '+num(M.GAZE_K*gx,3)+', vertical '+num(-M.GAZE_K*gy,3)+' by that amount.'+(g%2?' diagonal, so each shares 0.38 × cos 45° ≈ 0.269.':'');}
  allIn(h,up);up();};

/* 1-5 코와 입 */
P.p1_mouth=function(h){function up(){var v=rv(h,'v'),nose=rv(h,'nose');var m=v==='rest'?['Closed mouth',1,0]:M.MOUTH[v];var s=stage(h,640,300),cx=170,cy=140;
  el('ellipse',{cx:cx,cy:cy,rx:95,ry:120,fill:'#f8dcc6',stroke:PC.ink,'stroke-width':2},s);
  if(nose==='dot')el('circle',{cx:cx+4,cy:cy+10,r:3,fill:PC.ink},s);if(nose==='tri')el('path',{d:'M'+P2(cx+2,cy-15)+' L'+P2(cx+12,cy+14)+' L'+P2(cx-2,cy+14)+'Z',fill:'#e2b89c'},s);if(nose==='side')pth(s,'M'+P2(cx+2,cy-30)+' L'+P2(cx+14,cy+12)+' L'+P2(cx+2,cy+16),{w:2});
  var mw=40*m[1],mh=34*m[2];if(mh<2)pth(s,'M'+P2(cx-mw,cy+55)+' L'+P2(cx+mw,cy+55),{w:3});else el('ellipse',{cx:cx,cy:cy+58,rx:mw,ry:mh/2+2,fill:'#8a3442',stroke:PC.ink,'stroke-width':2},s);
  var keys=['a','i','u','e','o'];keys.forEach(function(k,i){var q=M.MOUTH[k],x=330+i*60;el('rect',{x:x-q[1]*22,y:150-q[2]*40,width:q[1]*44,height:q[2]*40,fill:k===v?C.orange:C.grid},s);ktxt(s,x,175,q[0],{size:13,anchor:'middle'});});
  ktxt(s,330,80,'Bar = width × spread',{size:12.5});
  out(h).innerHTML='<b>'+m[0]+'</b>: width '+num(m[1],2)+', spread '+num(m[2],2)+'. The widest mouth is i (1.15), the narrowest is u (0.55).';}
  allIn(h,up);up();};

/* 1-6 얼굴 각도 9방향 */
P.p1_angle=function(h){function up(){var y=+rv(h,'yaw'),p=+rv(h,'pitch');var s=stage(h,640,330);faceArt(s,160,150,90,{who:'sia',yaw:y,pitch:p,guide:true});
  [20,0,-20].forEach(function(pp,r){[-45,0,45].forEach(function(yy,c){var x=380+c*80,yv=60+r*95;if(pp===p&&yy===y)el('rect',{x:x-36,y:yv-40,width:72,height:88,fill:'none',stroke:C.orange,'stroke-width':2.4,rx:8},s);faceArt(s,x,yv,24,{who:'sia',yaw:yy,pitch:pp});});});
  var ear=-0.9*Math.sin(rad(p));
  out(h).innerHTML=(y===90?'In profile (90°), the center line runs to the outline, so the nose tip and chin become the outline. ':'Center-line shift '+num(Math.sin(rad(y)),3)+'. ')+(p===0?'At eye level, the ear is at the same height as the eye.':'The ear appears <b>'+num(Math.abs(ear),3)+'</b> '+(p>0?'Top':'Down')+' than the eye (0.9 × sin '+Math.abs(p)+'°).');}
  allIn(h,up);up();};

/* 1-7 표정 9종 + 12종 변주 */
function variantV(b,k){var n=M.EXPR.neutral[1],B=M.EXPR[b][1];return B.map(function(x,i){var v=n[i]+k*(x-n[i]);return clamp(v,(i===1||i===2)?-1:0,1);});}
P.p1_expr=function(h){function up(){var b=rv(h,'base'),k=+rv(h,'k'),who=rv(h,'who');var v=variantV(b,k);var s=stage(h,640,320);faceArt(s,160,140,88,Object.assign(toFace(v),{who:who}));
  var best=null,bd=9;M.VARIANT.forEach(function(q){if(q[1]!==b)return;var d=Math.abs(q[2]-k);if(d<bd){bd=d;best=q;}});
  M.NINE.forEach(function(e,i){var x=340+(i%3)*95,yv=55+Math.floor(i/3)*95;faceArt(s,x,yv,22,toFace(M.EXPR[e][1]));ktxt(s,x,yv+50,M.EXPR[e][0],{size:11.5,anchor:'middle',fill:e===b?C.orange:C.muted,weight:e===b?700:'normal'});});
  var name=(best&&bd<=0.2)?best[0]:(Math.abs(k-1)<0.13?M.EXPR[b][0]:M.EXPR[b][0]+' (intensity '+num(k,2)+')');
  out(h).innerHTML='Expressionless + '+num(k,2)+' × ('+M.EXPR[b][0]+' − expressionless) = '+vtxt4(v)+' → <b>'+name+'</b>'+(k>1.1?' · Numbers that reach the end are not counted further. Add cues such as sweat or tears.':'');}
  allIn(h,up);up();};

/* 1-8 볼·귀·홍조와 나이 */
P.p1_age=function(h){var wsel=pick(h,'[name=who]');wsel.addEventListener('change',function(){var f=M.FACE[wsel.value];setv(h,'eyeK',f[1]);setv(h,'cheek',f[2]);setv(h,'blush',f[3]);setv(h,'heads',7);up();});
  function up(){var w=rv(h,'who'),k=+rv(h,'eyeK'),c=+rv(h,'cheek'),b=+rv(h,'blush'),hd=+rv(h,'heads');var y=youthOf(k,c,b),age=lookAge(y,hd);var s=stage(h,640,340);
    faceArt(s,150,130,80,{who:w,eyeK:k,blush:b,asp:0.72+0.18*c,sq:0.3*(1-c),eye:0.55+0.15*c});
    var U=300/Math.max(hd,6.5);headRuler(s,330,325,U,Math.ceil(hd),false);figure(s,400,325,U,{who:w,heads:hd,wear:w==='teacher'?'teacher':'croquis'});
    ktxt(s,470,60,'Estimated face age '+num(y,3),{size:14,fill:C.ink,weight:700});ktxt(s,470,88,'Impression age '+num(age,1)+' years',{size:16,fill:age<M.ADULT_MIN?C.red:C.green,weight:700});
    ktxt(s,470,116,'heads '+num(hd,1),{size:13});
    out(h).innerHTML='Estimated face age = 0.4 × '+num((k-1)/0.6,3)+' + 0.3 × '+num(c,2)+' + 0.3 × '+num(b,2)+' = '+num(y,3)+' → impression age = 29 − 9 × '+num(y,3)+' + 4 × ('+num(hd,1)+' − 7) = <b>'+num(age,1)+' years</b> (example formula). '+(age<M.ADULT_MIN?verdict(false,'Reads as under 20. This part does not use this combination. Set heads tall back to 7.'):verdict(true,'Reads as an adult.'));}
  allIn(h,up);up();};

/* 2-1 가마와 다발 */
P.p2_whorl=function(h){function up(){var wx=+rv(h,'wx'),n=+rv(h,'n');var s=stage(h,640,320);var R_=hairArt(s,180,150,90,{wx:wx,n:n,len:1.3});
  var L=R_.roots.filter(function(x){return x<R_.whorl[0];}).length,Rr=R_.roots.length-L;
  ktxt(s,360,90,'leftward-flowing bundle '+L+'total',{size:14,fill:C.ink});ktxt(s,360,120,'rightward-flowing bundle '+Rr+'total',{size:14,fill:C.ink});ktxt(s,360,160,'pink dot = whorl',{size:12.5,fill:PC.guide});
  out(h).innerHTML='The whorl is on the '+(wx>0.05?'Right':wx<-0.05?'Left':'Center')+' side, and most bundles flow '+(L>Rr?'Left':L<Rr?'Right':'evenly on both sides')+'. Changing the number of bundles keeps the flow direction the same.';}
  allIn(h,up);up();};

/* 2-2 길이 3종 앞·옆·뒤 */
P.p2_len=function(h){function up(){var L=M.HAIRLEN[rv(h,'len')],view=rv(h,'view'),who=rv(h,'who');var s=stage(h,640,340),U=70,cx=200,top=30,col=HAIR[who]||'#a8743f';
  var endY=top+L[1]*U,r=U*0.45;var wide=view==='back'?1.15:view==='side'?0.75:0.95;
  el('path',{d:'M'+P2(cx-r*wide,top+r)+' Q'+P2(cx-r*1.3*wide,(top+endY)/2)+' '+P2(cx-r*1.1*wide,endY)+' L'+P2(cx+r*1.1*wide,endY)+' Q'+P2(cx+r*1.3*wide,(top+endY)/2)+' '+P2(cx+r*wide,top+r)+'Z',fill:col,stroke:PC.ink,'stroke-width':1.5,opacity:view==='front'?0.55:1},s);
  el('path',{d:'M'+P2(cx-U*0.9,top+U*1.35)+' Q'+P2(cx,top+U*1.15)+' '+P2(cx+U*0.9,top+U*1.35)+' L'+P2(cx+U*0.95,top+U*3.6)+' L'+P2(cx-U*0.95,top+U*3.6)+'Z',fill:'#cfd6de',stroke:PC.ink,'stroke-width':1.2,opacity:view==='back'?0.5:1},s);
  if(view!=='back')el('ellipse',{cx:cx+(view==='side'?10:0),cy:top+U*0.5,rx:r*(view==='side'?0.85:0.9),ry:U*0.5,fill:'#f8dcc6',stroke:PC.ink,'stroke-width':1.5},s);
  el('circle',{cx:cx,cy:top+r*0.9,r:r*1.02,fill:col,stroke:PC.ink,'stroke-width':1.5,opacity:view==='back'?1:0.0},s);
  hline(s,60,360,endY,PC.guide,'end '+num(L[1],2)+'Head');headRuler(s,60,top+4*U,U,4);
  ['front','side','back'].forEach(function(v,i){ktxt(s,440,80+i*30,(v==='front'?'in front':v==='side'?'Side':'behind')+': end '+num(L[1],2)+'Head',{size:13,fill:v===view?C.orange:C.muted,weight:v===view?700:'normal'});});
  out(h).innerHTML='<b>'+L[0]+'</b> at the front, side, and back all start at the crown <b>'+num(L[1],2)+'head</b> and end there. Only the covered area changes.';}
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
  ['Calmness','lively','mature'].forEach(function(t,i){var x=360,y=90+i*50;ktxt(s,x,y-8,t+' '+num(B[1][i],2),{size:13,fill:C.ink});el('rect',{x:x,y:y,width:220,height:12,fill:C.grid,rx:6},s);el('rect',{x:x,y:y,width:220*B[1][i],height:12,fill:[C.teal,C.orange,C.navy][i],rx:6},s);});
  out(h).innerHTML='<b>'+B[0]+'</b>: calm '+B[1][0]+', lively '+B[1][1]+', mature '+B[1][2]+'.'+(b==='short'?' Short bangs lean toward a younger look. Keep adult proportions too.':'');}
  allIn(h,up);up();};

/* 2-4 묶는 머리와 소품 */
P.p2_tie=function(h){function up(){var t=+rv(h,'h'),rib=rv(h,'ribbon'),flip=rv(h,'flip');var s=stage(h,640,320),cx=180,cy=150,R=80,col=HAIR.moa;
  var ang=rad(200-t*110);var tx=cx+Math.cos(ang)*R*1.02,ty=cy+Math.sin(ang)*R*1.02;var ex=tx-R*(0.5+0.5*t)*1.0,ey=ty+R*(1.6-0.9*t);
  pth(s,'M'+P2(tx,ty)+' Q'+P2(tx-R*0.9,ty-R*0.1*t)+' '+P2(ex,ey),{stroke:col,w:R*0.35});pth(s,'M'+P2(tx,ty)+' Q'+P2(tx-R*0.9,ty-R*0.1*t)+' '+P2(ex,ey),{stroke:PC.ink,w:1,op:0.5});
  faceArt(s,cx,cy,R,{who:'moa',mark:false});el('circle',{cx:tx,cy:ty,r:7,fill:PC.guide},s);
  for(var i=0;i<5;i++){var a=rad(-160+i*35);pth(s,'M'+P2(cx+Math.cos(a)*R*0.95,cy+Math.sin(a)*R*0.95)+' Q'+P2((cx+tx)/2,(cy+ty)/2-10)+' '+P2(tx,ty),{stroke:PC.ink,w:1,op:0.45});}
  if(rib){var sx=flip?-1:1,bx=cx+sx*R*0.98,by=cy-R*0.15;el('path',{d:'M'+P2(bx,by)+' L'+P2(bx+16,by-11)+' L'+P2(bx+16,by+11)+'Z M'+P2(bx,by)+' L'+P2(bx-16,by-11)+' L'+P2(bx-16,by+11)+'Z',fill:'#fff',stroke:PC.ink,'stroke-width':1.6},s);}
  ktxt(s,380,80,'Tie height '+num(t,2)+' → lively '+num(t,2),{size:14,fill:C.ink,weight:700});ktxt(s,380,110,'pink dot = tied spot (all strands gather)',{size:12.5,fill:PC.guide});
  ktxt(s,380,140,'Ribbon: '+(rib?(flip?'above the right ear (left on screen)':'above the left ear (right on screen)'):'None'),{size:13,fill:flip?C.red:C.ink});
  out(h).innerHTML='Tie height '+num(t,2)+'(example: lively = tie height). '+(flip?verdict(false,'The ribbon sides are swapped, so Moa looks less like Moa. The fixed spot is above the left ear.'):verdict(true,'The ribbon stays above the left ear.'));}
  allIn(h,up);up();};

/* 2-5 움직임 */
P.p2_move=function(h){function up(){var m=+rv(h,'m'),lk=rv(h,'len'),whole=rv(h,'whole');var L=M.HAIRLEN[lk][1];var s=stage(h,640,330),r=70,cx=170,cy=110,sw=L*m*(1-M.STIFF.hair);
  if(whole){var g=el('g',{transform:'translate('+(sw*r*0.6).toFixed(1)+',0)'},s);hairArt(g,cx,cy,r,{len:L*1.6,move:0,col:HAIR.moa});el('circle',{cx:cx,cy:cy,r:r,fill:'#f8dcc6',stroke:PC.ink,'stroke-width':1.6},s);}
  else hairArt(s,cx,cy,r,{len:L*1.6,move:m*(1-M.STIFF.hair),col:HAIR.moa});
  arrow(s,40,40,110,40,{stroke:C.teal,w:3});ktxt(s,40,30,'Wind',{size:12});
  Object.keys(M.HAIRLEN).forEach(function(k,i){var v=M.HAIRLEN[k][1]*m*(1-M.STIFF.hair);var y=90+i*46;ktxt(s,370,y-8,M.HAIRLEN[k][0]+' '+num(v,3),{size:13,fill:k===lk?C.orange:C.ink,weight:k===lk?700:'normal'});el('rect',{x:370,y:y,width:Math.min(240,v*90),height:12,fill:k===lk?C.orange:C.grid,rx:6},s);});
  out(h).innerHTML='Tip sway = '+num(L,2)+' × '+num(m,2)+' × (1 − 0.2) = <b>'+num(sw,3)+'head</b>.'+(whole?' '+verdict(false,'Roots are pushed back, so the hair looks detached from the head.'):' Roots stay attached and only the tips move.');}
  allIn(h,up);up();};

/* 3-1 7두신 */
P.p3_heads=function(h){function up(){var w=rv(h,'who'),hd=+rv(h,'heads'),land=rv(h,'land');var s=stage(h,640,400),U=370/8,gy=385;headRuler(s,60,gy,U,Math.ceil(hd));
  var J=figure(s,220,gy,U,{who:w,heads:hd,wear:w==='teacher'?'teacher':'croquis'});
  if(land)M.LAND.forEach(function(L,i){if([1,2,4,7,8,10,12].indexOf(i)<0)return;var y=J.top+sc7(L[1],hd)*U,col=(i===7||i===8)?PC.guide:C.blue;hline(s,80,340,y,col,'');ktxt(s,344,y+4+(i===7?-3:i===8?9:0),L[0]+' '+num(sc7(L[1],hd),2),{size:11.5,fill:col});});
  out(h).innerHTML=NK(w)+' · '+num(hd,1)+'Heads: elbow '+num(sc7(2.75,hd),2)+' · wrist '+num(sc7(3.75,hd),2)+' · leg start '+num(sc7(3.6,hd),2)+' · knee <b>'+num(sc7(5.25,hd),2)+'</b>head. With arms down, elbow ≈ waist and wrist ≈ leg start.';}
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
  ktxt(s,410,90,'bend angle '+b+'°',{size:14,fill:C.ink,weight:700});ktxt(s,410,120,'outer vertex angle = 180 − '+b+' = '+(180-b)+'°',{size:13,fill:C.ink});ktxt(s,410,150,'pink dot = vertex made by the bone',{size:12.5,fill:PC.guide});
  out(h).innerHTML=rub?verdict(false,'Drawn as one curve, the vertex disappears and the arm bends like rubber.'):'The outside is a vertex <b>'+(180-b)+'°</b>; the inside is a fold where flesh overlaps. The more it bends, the sharper the outside gets.';}
  allIn(h,up);up();};

/* 3-3 팔을 들면 */
P.p3_raise=function(h){function up(){var a=+rv(h,'arm'),w=rv(h,'who'),st=rv(h,'stiff');var s=stage(h,640,380),U=46,gy=365;var rise=st?0:0.15*a/180;
  var J=figure(s,220,gy,U,{who:w,uaR:a,faR:a>120?10:0,riseR:rise,wear:w==='teacher'?'teacher':'croquis'});
  var wy=(J.hipR[1]+J.shR[1])/2+U*0.25;ln(s,J.shR[0]+U*0.5,J.shR[1],J.shR[0]+U*0.5,wy,{stroke:PC.guide,w:3});ln(s,J.shL[0]-U*0.5,J.shL[1],J.shL[0]-U*0.5,wy,{stroke:C.blue,w:3});
  var k=st?1:1+0.12*a/180;ktxt(s,400,80,'flank on the raised side ×'+num(k,3),{size:14,fill:PC.guide,weight:700});ktxt(s,400,108,'other side ×1',{size:13,fill:C.blue});ktxt(s,400,136,'shoulder +'+num(rise,3)+'Head',{size:13,fill:C.ink});
  out(h).innerHTML=st?verdict(false,'Fixing the flank makes the armpit crease, so the arm looks stuck to the body.'):'Raise the arm '+a+'° and the flank <b>'+num(k,3)+'belly</b>, shoulder +'+num(rise,3)+'head. 1.12× at 180°, 1.06× at 90°.';}
  allIn(h,up);up();};

/* 3-4 다리 아타리와 발 (옆에서) */
P.p3_leg=function(h){function up(){var th=+rv(h,'th'),shn=+rv(h,'sh'),ft=rv(h,'foot');var s=stage(h,640,340),U=80,gx=200,gy=320;
  var hh=1.8*Math.cos(rad(th))+1.55*Math.cos(rad(shn))+0.2;var an=[gx,gy-0.2*U],kn=[an[0]-Math.sin(rad(shn))*1.55*U,an[1]-Math.cos(rad(shn))*1.55*U],hp=[kn[0]+Math.sin(rad(th))*1.8*U,kn[1]-Math.cos(rad(th))*1.8*U];
  ln(s,40,gy,600,gy,{stroke:C.muted,w:2});ln(s,gx+60,gy-0.2*U,gx+60,gy-3.55*U,{stroke:C.grid,w:16});ktxt(s,gx+60,gy-3.55*U-8,'straight 3.55',{size:11.5,anchor:'middle'});
  limb(s,hp,kn,26,'#3d424b');limb(s,kn,an,20,'#3d424b');if(ft)limb(s,an,[an[0]+U,gy-0.05*U],12,'#2a2d33');[hp,kn,an].forEach(function(q){el('circle',{cx:q[0],cy:q[1],r:6,fill:PC.guide},s);});
  hline(s,gx-120,gx+120,hp[1],C.orange,'');ktxt(s,380,80,'hip height '+num(hh,3)+'Head',{size:15,fill:C.orange,weight:700});ktxt(s,380,108,'= 1.8 × cos '+th+'° + 1.55 × cos '+shn+'° + 0.2',{size:12.5,fill:C.ink});ktxt(s,380,134,'hangs '+num(3.55-hh,3)+'Head',{size:13,fill:C.ink});if(ft)ktxt(s,380,160,'foot length ≈ one head',{size:12.5});
  out(h).innerHTML='thigh '+th+'°, shin '+shn+'° → hip <b>'+num(hh,3)+'head</b> (lower than the 3.55 of standing straight'+num(3.55-hh,3)+'). Feet stay on the floor; rise in order: shin → thigh.';}
  allIn(h,up);up();};

/* 3-5 앉기 4종 (옆에서) */
P.p3_sit=function(h){function up(){var p=rv(h,'pose'),w=rv(h,'who'),sh=rv(h,'shrink');var S_=M.SIT[p],seat=S_[1];var s=stage(h,640,360),U=48,gx=160,gy=340;
  var tor=sh?0.75:1;var hy=gy-seat*U;ln(s,30,gy,610,gy,{stroke:C.muted,w:2});
  if(p==='chair'||p==='cross'){el('rect',{x:gx-40,y:hy,width:90,height:8,fill:'#b79b7a'},s);ln(s,gx-35,hy,gx-35,gy,{stroke:'#b79b7a',w:5});ln(s,gx+45,hy,gx+45,gy,{stroke:'#b79b7a',w:5});}
  var hp=[gx,hy];var kn=p==='kneel'?[gx+1.7*U,gy-0.3*U]:p==='side'?[gx+1.5*U,gy-0.35*U]:[gx+1.8*U,hp[1]-(p==='cross'?0.35*U:0)];var an=p==='kneel'?[gx+0.1*U,gy-0.2*U]:p==='side'?[gx-0.2*U,gy-0.2*U]:[kn[0]+(p==='cross'?0.4*U:0),gy-0.2*U];
  limb(s,hp,kn,22,'#3d424b');limb(s,kn,an,17,'#3d424b');
  var nk=[gx,hp[1]-2.25*U*tor];limb(s,hp,nk,40,'#7b828c');ln(s,nk[0],nk[1],nk[0],nk[1]-0.2*U*tor,{stroke:'#f6d6be',w:12});var hc=[gx,nk[1]-0.7*U];el('ellipse',{cx:hc[0],cy:hc[1],rx:0.4*U,ry:0.5*U,fill:'#f6d6be',stroke:PC.ink,'stroke-width':1.4},s);el('path',{d:'M'+P2(hc[0]-0.42*U,hc[1])+' Q'+P2(hc[0],hc[1]-0.75*U)+' '+P2(hc[0]+0.42*U,hc[1])+'Z',fill:HAIR[w]||'#555'},s);
  var top=hc[1]-0.5*U,ht=(gy-top)/U;hline(s,gx-100,gx+260,top,C.orange,'');headRuler(s,40,gy,U,6);
  ktxt(s,420,80,S_[0],{size:14,fill:C.ink,weight:700});ktxt(s,420,108,'seated height '+num(ht,2)+'Head',{size:15,fill:sh?C.red:C.orange,weight:700});ktxt(s,420,134,'= seat '+num(seat,2)+'+ upper body '+num(3.45*tor,2),{size:12.5,fill:C.ink});ktxt(s,420,160,'of standing height '+num(100*ht/7,1)+'%',{size:12.5});
  out(h).innerHTML=sh?verdict(false,'Shrinking the upper body too makes the head look big and younger. This falls outside this part\'s baseline.'):'<b>'+S_[0]+'</b>: seated height = '+num(seat,2)+' + 3.45 = <b>'+num(seat+3.45,2)+'head</b>. Upper-body length stays the same as when standing.';}
  allIn(h,up);up();};

/* 3-6 나이 저울 */
P.p3_agescale=function(h){function up(){var hd=+rv(h,'heads'),big=rv(h,'bigface');var s=stage(h,640,380),U=300/Math.max(hd,6.5),gy=330;headRuler(s,30,gy,U,Math.ceil(hd),false);var warn=0,txt=[];
  ['teacher','haru','sia','moa'].forEach(function(w,i){var f=M.FACE[w],y=big?1:youthOf(f[1],f[2],f[3]),age=lookAge(y,hd);if(age<M.ADULT_MIN)warn++;
    figure(s,110+i*145,gy,U,{who:w,heads:hd,wear:w==='teacher'?'teacher':'croquis'});ktxt(s,110+i*145,gy+22,NK(w)+' '+num(age,1)+' years',{size:13,anchor:'middle',fill:age<M.ADULT_MIN?C.red:C.ink,weight:700});txt.push(NK(w)+' '+num(age,1));});
  out(h).innerHTML='heads '+num(hd,1)+': '+txt.join(' · ')+'years old (example formula). '+(warn?verdict(false,warn+'read as under 20. This part does not use this combination. Set heads tall back to 7.'):verdict(true,'All read as adults. Age differences show in the face and clothes.'));}
  allIn(h,up);up();};
/* ===================== 실험 패널 B (4부 손 · 5부 옷 · 6부 몸짓 · 7부 진단 · 9부 규칙) ===================== */
function FIG(s,w,o,ox,gy,U){o=o||{};o.who=w;if(!o.wear)o.wear=w==='teacher'?'teacher':'croquis';return figure(s,ox||200,gy||370,U||46,o);}

/* 4-1 상자 아타리 */
P.p4_box=function(h){function up(){var s=stage(h,640,330);handArt(s,200,275,108,{box:rv(h,'box'),joints:rv(h,'joints'),spread:+rv(h,'spread')});
  ['index 0.92','middle 0.95','ring 0.94','pinky 0.76'].forEach(function(t,i){ktxt(s,400,80+i*28,t+' (palm = 1)',{size:13,fill:i===1?C.orange:C.ink,weight:i===1?700:'normal'});});
  ktxt(s,400,210,'segment ratio 0.45 : 0.28 : 0.22',{size:13});ktxt(s,400,236,'hand length ≈ head × 0.75',{size:13});
  out(h).innerHTML='Place the finger roots on the top edge of the palm box and connect the tips: the middle finger forms the highest arc. Four fingers with three segments each, and the thumb with two — five in all.';}
  allIn(h,up);up();};

/* 4-2 손가락 굽힘 */
function tipJS(b){var a=0,x=0,y=0;for(var i=0;i<3;i++){a+=b[i];x+=Math.sin(rad(a))*M.PH[i];y+=Math.cos(rad(a))*M.PH[i];}return [x,y];}
P.p4_bend=function(h){function up(){var b=[+rv(h,'b1'),+rv(h,'b2'),+rv(h,'b3')];var s=stage(h,640,330);fingerSide(s,200,120,200,b);ktxt(s,40,90,'← palm',{size:12});
  handArt(s,480,280,90,{bend:[b,b,b,b],thumb:b[0]>60?60:20});var t=tipJS(b);
  out(h).innerHTML='Tip position: in the finger direction <b>'+num(t[1],3)+'</b>, toward the palm side <b>'+num(t[0],3)+'</b> (palm = 1). '+(t[1]<0?'The tip curls back behind the finger root and touches the inside of the palm — a fist.':'Straight fingers sit in front of 0.95.');}
  allIn(h,up);up();};

/* 4-3 손목 */
P.p4_wrist=function(h){function up(){var w=+rv(h,'wrist'),r=+rv(h,'rot');var s=stage(h,640,330);ln(s,200,330,200,260,{stroke:'#f6d6be',w:44});handArt(s,200,265,120,{wrist:w,rot:r});
  var v=Math.cos(rad(r));el('rect',{x:400,y:120,width:180,height:22,fill:C.grid,rx:6},s);el('rect',{x:400,y:120,width:180*Math.abs(v),height:22,fill:C.teal,rx:6},s);ktxt(s,400,110,'visible back-of-hand width cos '+r+'° = '+num(v,3),{size:13,fill:C.ink});
  out(h).innerHTML='Turn the wrist '+r+'° and the back of the hand shows <b>'+num(Math.abs(v),3)+'</b> (30° 0.866 · 60° 0.5 · 90° 0). Bending '+w+'° only tilts the whole hand and does not change its width.';}
  allIn(h,up);up();};

/* 4-4 손 포즈 12종 */
var F0=[0,0,0],FF=[90,90,60];
var POSEB=[[[F0,F0,F0,F0],20,4],[[FF,FF,FF,FF],70,0],[[F0,FF,FF,FF],60,0],[[F0,F0,FF,FF],60,10],[[FF,FF,FF,FF],-40,0],[[[50,50,30],[50,50,30],[50,50,30],[50,50,30]],50,0],
  [[[30,30,10],[45,40,20],FF,FF],40,0],[[[20,20,10],[20,20,10],[20,20,10],[20,20,10]],30,2],[[F0,F0,F0,F0],25,12],[[F0,F0,F0,FF],70,4],[[[15,15,5],[15,15,5],[15,15,5],[15,15,5]],30,4],[[F0,F0,F0,F0],15,3]];
P.p4_pose=function(h){function up(){var i=+rv(h,'pose'),q=POSEB[i];var s=stage(h,640,330);handArt(s,220,270,120,{bend:q[0],thumb:q[1],spread:q[2],joints:true});
  ktxt(s,420,90,M.HAND_POSE[i],{size:16,fill:C.ink,weight:700});ktxt(s,420,124,'visible fingers '+M.POSE_VIS[i]+' (example)',{size:14,fill:C.orange,weight:700});
  q[0].forEach(function(b,k){ktxt(s,420,160+k*24,['Index','Middle','Ring','Pinky'][k]+' '+b.join(' · ')+'°',{size:12.5});});
  out(h).innerHTML='<b>'+M.HAND_POSE[i]+'</b>: visible fingers '+M.POSE_VIS[i]+'. Fingers that carry the meaning are drawn so they do not overlap other fingers.';}
  allIn(h,up);up();};

/* 5-1 셔츠 */
P.p5_shirt=function(h){function up(){var e=+rv(h,'e'),w=rv(h,'who');var s=stage(h,640,380),J=FIG(s,w,{},200);clothes(s,J,{shirt:'#eef3f8',drop:0.5*e,big:e*0.8,sleeve:1});
  var n=Math.round(e*12);for(var i=0;i<n;i++){var x=lerp(J.hipL[0],J.hipR[0],(i+0.5)/n);pth(s,'M'+P2(x,J.hipL[1]-J.U*0.55)+' q4,10 0,20',{w:1.2,stroke:'#8796a8'});}
  ktxt(s,400,80,'Ease rate '+num(e,2),{size:15,fill:C.ink,weight:700});ktxt(s,400,110,'shoulder seam drop 0.5 × '+num(e,2)+' = '+num(0.5*e,3)+'Head',{size:13});ktxt(s,400,136,'extra cloth 2.2 × '+num(e,2)+' = '+num(2.2*e,3)+'Head',{size:13});
  out(h).innerHTML='Ease rate '+num(e,2)+' → seam <b>'+num(0.5*e,3)+'</b>head drop, extra cloth at the waist <b>'+num(2.2*e,3)+'</b>head. Extra cloth at the waist becomes folds (Part 01, wardrobe).';}
  allIn(h,up);up();};

/* 5-2 재킷과 넥타이 겹침 순서 */
var ORDS=[['shirt','tie','vest','jacket'],['shirt','vest','tie','jacket'],['shirt','tie','jacket','vest'],['tie','shirt','vest','jacket']];
var LNAME={shirt:'Shirt',tie:'Necktie',vest:'Vest',jacket:'Jacket'};
function vestOn(s,J){var u=J.U;el('path',{d:'M'+P2(J.shL[0]+u*0.25,J.shL[1]+u*0.1)+' L'+P2(J.neck[0]-u*0.05,J.neck[1]+u*0.7)+' L'+P2(J.neck[0]+u*0.05,J.neck[1]+u*0.7)+' L'+P2(J.shR[0]-u*0.25,J.shR[1]+u*0.1)+' L'+P2(J.hipR[0],J.top+3.0*u)+' L'+P2(J.hipL[0],J.top+3.0*u)+'Z',fill:'#3b4256',stroke:PC.ink,'stroke-width':1.4},s);}
P.p5_layer=function(h){function up(){var o=ORDS[+rv(h,'ord')];var s=stage(h,640,380),J=FIG(s,'sia',{},200);
  o.forEach(function(k){if(k==='shirt')clothes(s,J,{shirt:'#ffffff',sleeve:1});if(k==='tie')clothes(s,J,{tie:'#7d1f2b'});if(k==='vest')vestOn(s,J);if(k==='jacket')clothes(s,J,{jacket:{col:'#2c3a5a',len:0.6,v:1.3}});});
  var bad=[];if(o.indexOf('tie')>o.indexOf('vest'))bad.push('the tie sticks out above the vest, like a hanging ornament');if(o.indexOf('vest')>o.indexOf('jacket'))bad.push('the vest was put on outside the jacket');if(o.indexOf('tie')<o.indexOf('shirt'))bad.push('the tie is trapped inside the shirt');
  o.forEach(function(k,i){ktxt(s,420,80+i*30,(i+1)+'. '+LNAME[k],{size:14,fill:C.ink});});
  out(h).innerHTML=bad.length?verdict(false,bad.join(' · ')):verdict(true,'Shirt → tie → vest → jacket. The line in front cuts off the line behind.');}
  allIn(h,up);up();};

/* 5-3 큰 깃 */
P.p5_collar=function(h){function up(){var w=+rv(h,'w'),b=+rv(h,'bow'),who=rv(h,'who');var s=stage(h,640,380),J=FIG(s,who,{},200);clothes(s,J,{shirt:'#fbf7ef',collar:{w:w,col:'#ffffff',bow:b}});
  var r=w/0.875;ktxt(s,400,80,'collar ratio '+num(w,2)+' ÷ 0.875 = '+num(r,3),{size:14,fill:r>0.9?C.red:C.ink,weight:700});ktxt(s,400,110,'ribbon '+num(b,2)+'Head',{size:13});
  out(h).innerHTML='collar ratio <b>'+num(r,3)+'</b>. '+(r>0.9?verdict(false,'Above 0.9, the shoulder line sinks into the collar (example basis).'):verdict(true,'The shoulder line shows.'))+(b>0.25?' The ribbon is big, so the neck looks short.':'');}
  allIn(h,up);up();};

/* 5-4 치마·양말·신발 끝선 */
var SKCOL={pleat:'#5a6a8a',aline:'#7a5a4a',straight:'#4a4a52'};
P.p5_skirt=function(h){function up(){var t=rv(h,'type'),L=M.SKIRT[rv(h,'len')],K=M.SOCK[rv(h,'sock')];var s=stage(h,640,400),J=FIG(s,'sia',{},200,385,52);
  clothes(s,J,{socks:{h:(6.8-K[1])/1.55,col:'#ffffff'}});clothes(s,J,{shirt:'#ffffff',sleeve:1,skirt:{len:L[1],flare:t==='aline'?0.35*L[1]/2.35:t==='pleat'?0.25*L[1]/2.35:0.05,col:SKCOL[t],pleat:t==='pleat'}});
  var a=2.9+L[1],b=K[1],g1=b-a,g2=7-b;[[a,'skirt hem '+num(a,2)],[b,'sock top '+num(b,2)],[7,'floor 7']].forEach(function(q,i){hline(s,90,330,J.top+q[0]*J.U,[C.orange,C.blue,C.muted][i],q[1]);});
  ktxt(s,430,90,'skirt–sock gap '+num(g1,2),{size:14,fill:g1<0?C.red:C.ink,weight:700});ktxt(s,430,120,'sock–floor '+num(g2,2),{size:14,fill:C.ink});
  out(h).innerHTML='skirt hem '+num(a,2)+', sock top '+num(b,2)+' → gap <b>'+num(g1,2)+'</b>, sock–floor '+num(g2,2)+'. '+(g1<0?verdict(false,'Negative: the sock top is hidden under the skirt.'):g1<0.2?'Too close: the legs look cut off.':'Three hem lines set the rhythm.');}
  allIn(h,up);up();};

/* 5-5 겹쳐 입기 */
P.p5_layers=function(h){function up(){var n=+rv(h,'n'),cuff=rv(h,'cuff'),same=rv(h,'same');var s=stage(h,640,300),x0=60,y0=150,cols=['#ffffff','#c9d6e8','#d8b98a','#5a6a8a'];
  el('rect',{x:x0,y:y0-26,width:330,height:52,fill:'#f6d6be',stroke:PC.ink,'stroke-width':1.4,rx:24},s);ktxt(s,x0+340,y0+5,'Hand',{size:12});
  for(var i=n-1;i>=0;i--){var t=same?0:(i+1)*0.04*150,len=330-(cuff&&!same?(n-1-i)*14:0)-40;el('rect',{x:x0-10,y:y0-30-t,width:len,height:60+2*t,fill:cols[i],stroke:PC.ink,'stroke-width':1.4,rx:12},s);}
  ktxt(s,430,80,'Layers '+n+' · one side '+num(0.04*n,2)+'Head',{size:14,fill:C.ink,weight:700});ktxt(s,430,108,'both sides '+num(0.08*n,2)+'Head',{size:13});ktxt(s,60,280,'cross-section of the arm · thickness enlarged so it shows',{size:11.5});
  out(h).innerHTML=same?verdict(false,'If every layer has the same outline, you can\'t tell how many layers are worn.'):n+'With layers, the outer garment is one side <b>'+num(0.04*n,2)+'</b>head bigger.'+(cuff?' The inner sleeve end peeks out a little past the outer sleeve.':'');}
  allIn(h,up);up();};

/* 5-6 코트 */
P.p5_coat=function(h){function up(){var k=+rv(h,'s'),w=rv(h,'who'),body=rv(h,'body');var s=stage(h,640,390);var g=el('g',body?{transform:'translate(200,0) scale('+(1+0.12*k)+',1) translate(-200,0)'}:{},s);
  var J=FIG(g,w,{},200,375,48);clothes(g,J,{jacket:{col:'#8a7a63',len:3.3,v:1.6,cuff:body?0:0.15*k},drop:body?0:0.12*k,big:body?0:0.08*k});
  ktxt(s,420,80,'size step '+k,{size:15,fill:C.ink,weight:700});ktxt(s,420,110,'shoulder drop '+num(0.12*k,2)+'Head',{size:13});ktxt(s,420,136,'ratio the sleeve covers on the back of the hand '+num(20*k,0)+'%',{size:13});
  out(h).innerHTML=body?verdict(false,'If you enlarge the body too, it becomes a big person, not a big garment.'):'Step '+k+' → shoulder <b>'+num(0.12*k,2)+'</b>head drop, sleeve covers <b>'+num(20*k,0)+'%</b> of the back of the hand. The body stays the same.';}
  allIn(h,up);up();};

/* 5-7 점퍼스커트와 볼레로 */
P.p5_jumper=function(h){function up(){var bl=+rv(h,'bl'),strap=rv(h,'strap'),w=rv(h,'who');var s=stage(h,640,390),J=FIG(s,w,{},200,375,48),u=J.U;
  clothes(s,J,{shirt:'#ffffff',sleeve:1});var wl=J.top+2.9*u,ch=J.top+2.2*u;
  if(strap){ln(s,J.shL[0]+u*0.35,J.shL[1],J.neck[0]-u*0.32,ch,{stroke:'#3b4a6b',w:6});ln(s,J.shR[0]-u*0.35,J.shR[1],J.neck[0]+u*0.32,ch,{stroke:'#3b4a6b',w:6});}
  el('rect',{x:J.neck[0]-u*0.38,y:ch,width:u*0.76,height:wl-ch,fill:'#3b4a6b',stroke:PC.ink,'stroke-width':1.2},s);
  el('path',{d:'M'+P2(J.hipL[0]-u*0.1,strap?wl:wl+u*0.5)+' L'+P2(J.hipR[0]+u*0.1,strap?wl:wl+u*0.5)+' L'+P2(J.hipR[0]+u*0.35,J.top+5.3*u)+' L'+P2(J.hipL[0]-u*0.35,J.top+5.3*u)+'Z',fill:'#3b4a6b',stroke:PC.ink,'stroke-width':1.4},s);
  clothes(s,J,{jacket:{col:'#c9a0a8',len:bl-2.9,v:0.6}});hline(s,90,330,wl,C.blue,'waist 2.9');hline(s,90,330,J.top+bl*u,C.orange,'bolero hem '+bl);
  var d=2.9-bl;out(h).innerHTML=(d>0?'The bolero is <b>'+num(d,2)+'</b> in length, so it ends above the waist and the waist shows.':verdict(false,'The bolero '+num(-d,2)+'covers the waist and looks like a jacket.'))+(strap?'':' '+verdict(false,'Without shoulder straps, a jumper skirt looks like a skirt sliding down.'));}
  allIn(h,up);up();};

/* 5-8 메이드복 */
P.p5_maid=function(h){function up(){var sk=+rv(h,'skirt'),ap=+rv(h,'apron'),hd=rv(h,'head');var s=stage(h,640,400),J=FIG(s,'moa',{},200,385,48),u=J.U;
  clothes(s,J,{shirt:'#2d2a3a',sleeve:1,skirt:{len:sk,flare:0.45,col:'#2d2a3a'}});clothes(s,J,{apron:ap});
  if(hd){var hp_='M'+P2(J.head[0]-u*0.42,J.head[1]-u*0.3)+' Q'+P2(J.head[0],J.head[1]-u*0.75)+' '+P2(J.head[0]+u*0.42,J.head[1]-u*0.3);pth(s,hp_,{stroke:PC.ink,w:9});pth(s,hp_,{stroke:'#fff',w:6});}
  var d=sk-ap;ktxt(s,420,80,'skirt '+num(sk,2)+' · apron '+num(ap,2),{size:14,fill:C.ink,weight:700});ktxt(s,420,110,'the apron is '+(d>=0?num(d,2)+' short':num(-d,2)+' long'),{size:14,fill:d>=0.3?C.green:C.red});
  out(h).innerHTML=(d>=0.3?verdict(true,'the apron is '+num(d,2)+' shorter, so the dress shows below.'):verdict(false,'For the dress to show, the apron must be at least 0.3 shorter than the skirt (example).'))+(sk<3.25?' This part covers only classic maid outfits with hems at calf length (3.25) or longer.':'');}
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
  var nm={pull:'Pull — a straight crease joining two points',press:'Press — zigzags that pile up',hang:'Sag — U-shape between two supports',twist:'Twist — spiral'}[k];
  ktxt(s,410,80,nm,{size:13.5,fill:C.ink,weight:700});ktxt(s,410,110,'number of folds = 2 + 4 × '+num(f,2)+' → '+n,{size:13});
  out(h).innerHTML=nm+'. strength '+num(f,2)+' → folds at <b>'+n+'</b> count (example formula). The pink dot is where the force starts.';}
  allIn(h,up);up();};

/* 6-1 머리 묶기 */
P.p6_tie=function(h){function up(){var a=+rv(h,'arm'),w=rv(h,'who');var s=stage(h,640,390);var J=FIG(s,w,{uaL:-a,uaR:a,faL:190,faR:-190,riseL:0.15*a/180,riseR:0.15*a/180},220,375,48);
  hline(s,100,340,J.shR[1],C.blue,'Shoulder');el('circle',{cx:J.elR[0],cy:J.elR[1],r:7,fill:PC.guide},s);el('circle',{cx:J.elL[0],cy:J.elL[1],r:7,fill:PC.guide},s);
  var up_=(J.shR[1]-J.elR[1])/J.U;ktxt(s,430,80,'The elbow sits '+num(up_,2)+'head '+(up_>0?'Top':'Down'),{size:13.5,fill:up_>0?C.green:C.red,weight:700});ktxt(s,430,110,'Side '+num(1+0.12*a/180,3)+'Stomach',{size:13});
  out(h).innerHTML='Raise the arm '+a+'° when the arm is raised; the elbow sits '+num(up_,2)+'head '+(up_>0?'Top':'Down')+' the shoulder, and the flank <b>'+num(1+0.12*a/180,3)+'belly</b> stretches (3-3).';}
  allIn(h,up);up();};

/* 6-2 귀에 걸기 */
P.p6_ear=function(h){function up(){var t=+rv(h,'tilt'),w=rv(h,'who');var s=stage(h,640,320);var g=el('g',{transform:'rotate('+t+' 170 260)'},s);faceArt(g,170,140,80,{who:w});
  var d=Math.sin(rad(t));handArt(s,262,200-d*40,46,{wrist:-25,bend:[[20,10,0],[20,10,0],[70,70,40],[70,70,40]],thumb:40});
  ktxt(s,400,90,'head tilt '+t+'°',{size:14,fill:C.ink,weight:700});ktxt(s,400,118,'ear toward the hand, sin '+t+'° = '+num(d,3)+'Head',{size:13});
  out(h).innerHTML='Tilt the head '+t+'° and the ear toward the hand <b>'+num(d,3)+'</b>head lower (neck to ear is 1 head). The hand need not rise as high, so the shoulders look relaxed.';}
  allIn(h,up);up();};

/* 6-3 안경 벗기 (박사) */
P.p6_glasses=function(h){function up(){var o=+rv(h,'off'),g=rv(h,'g');var s=stage(h,640,320),cx=170,cy=140,R=86;var eye=0.6-0.2*o;faceArt(s,cx,cy,R,{who:'doctor',mark:false,eye:eye});
  var gx=o*R*1.3,gy=o*R*0.7,ey=cy+0.11*R,col=g==='square'?'#1f8f84':'#2a2a2a';var gg=el('g',{transform:'translate('+gx.toFixed(1)+','+gy.toFixed(1)+')'},s);
  [-1,1].forEach(function(sd){var x=cx+R*0.93*Math.sin(rad(sd*24));if(g==='square')el('rect',{x:x-R*0.22,y:ey-R*0.16,width:R*0.44,height:R*0.32,rx:4,fill:'none',stroke:col,'stroke-width':3},gg);else el('circle',{cx:x,cy:ey,r:R*0.22,fill:'none',stroke:col,'stroke-width':3},gg);});
  ln(gg,cx-R*0.16,ey,cx+R*0.16,ey,{stroke:col,w:2.5});ln(gg,cx+R*0.6,ey,cx+R*0.95,ey-4,{stroke:col,w:2.5});
  if(o>0.05)handArt(s,cx+R*0.95+gx,ey+R*0.55+gy,42,{wrist:-70,bend:[[10,10,0],[60,60,40],[80,80,50],[80,80,50]],thumb:60});
  ktxt(s,400,90,'removal level '+num(o,2),{size:14,fill:C.ink,weight:700});ktxt(s,400,118,'eye opening 0.6 − 0.2 × '+num(o,2)+' = '+num(eye,2),{size:13});ktxt(s,400,146,g==='square'?'teal square glasses = a happy scene':'round glasses = ordinary',{size:13,fill:col});
  out(h).innerHTML='Pinch the temples between thumb and index finger and pull forward. Removal level '+num(o,2)+' → eye opening <b>'+num(eye,2)+'</b> (example). Choose the Doctor\'s glasses to fit the scene\'s mood, and don\'t change them within one scene.';}
  allIn(h,up);up();};

/* 6-4 뒤돌아보기 */
P.p6_turn=function(h){function up(){var T=+rv(h,'total'),nk=rv(h,'neck');var n=nk?T:Math.min(T,70),t=nk?0:Math.min(T-n,40),p=T-n-t;var s=stage(h,640,320),cx=170,cy=170;
  [[p,'Hip',C.blue,90],[p+t,'Shoulder',C.teal,110],[p+t+n,'Head',C.orange,60]].forEach(function(q,i){var a=rad(-90+q[0]);ln(s,cx-Math.cos(a)*q[3],cy-Math.sin(a)*q[3],cx+Math.cos(a)*q[3],cy+Math.sin(a)*q[3],{stroke:q[2],w:8-i*2});ktxt(s,cx+Math.cos(a)*q[3]+6,cy+Math.sin(a)*q[3],q[1],{size:12,fill:q[2]});});
  ktxt(s,cx,300,'three lines seen from above (top = the direction it first faced)',{size:11.5,anchor:'middle'});
  [['Neck',n,70],['Torso',t,40],['pelvis·feet',p,180]].forEach(function(q,i){var y=90+i*46;ktxt(s,380,y-8,q[0]+' '+q[1]+'°',{size:13,fill:(q[0]==='Neck'&&q[1]>70)?C.red:C.ink});el('rect',{x:380,y:y,width:220,height:12,fill:C.grid,rx:6},s);el('rect',{x:380,y:y,width:Math.min(220,220*q[1]/180),height:12,fill:(q[0]==='Neck'&&q[1]>70)?C.red:C.teal,rx:6},s);});
  out(h).innerHTML=nk&&T>70?verdict(false,'neck only '+T+'° turn goes past the limit (70°), so the neck looks bent.'):T+'° = neck <b>'+n+'</b> + torso <b>'+t+'</b> + pelvis·feet <b>'+p+'</b>.';}
  allIn(h,up);up();};

/* 6-5 걷기 (옆에서) */
P.p6_walk=function(h){function up(){var ph=rad(+rv(h,'ph')),same=rv(h,'same'),w=rv(h,'who');var s=stage(h,640,340),U=44,hx=200,hy=320-3.55*U;var lg=25*Math.sin(ph),am=(same?20:-20)*Math.sin(ph);
  ln(s,20,320,620,320,{stroke:C.muted,w:2});var nk=[hx,hy-2.25*U];
  function leg(a,col){var kn=[hx+Math.sin(rad(a))*1.8*U,hy+Math.cos(rad(a))*1.8*U];var an=[kn[0]+Math.sin(rad(a-8))*1.55*U,kn[1]+Math.cos(rad(a-8))*1.55*U];limb(s,[hx,hy],kn,18,col);limb(s,kn,an,14,col);limb(s,an,[an[0]+0.8*U,an[1]+4],9,'#2a2d33');}
  function arm(a,col){var sh=[hx,nk[1]+0.15*U];var el_=[sh[0]+Math.sin(rad(a))*1.4*U,sh[1]+Math.cos(rad(a))*1.4*U];var wr=[el_[0]+Math.sin(rad(a+15))*1.0*U,el_[1]+Math.cos(rad(a+15))*1.0*U];limb(s,sh,el_,13,col);limb(s,el_,wr,11,col);}
  leg(-lg,'#9aa3ad');arm(-am,'#b6bec8');limb(s,[hx,hy],nk,34,'#7b828c');el('ellipse',{cx:hx+4,cy:nk[1]-0.7*U,rx:0.4*U,ry:0.5*U,fill:'#f6d6be',stroke:PC.ink,'stroke-width':1.3},s);el('path',{d:'M'+P2(hx-0.45*U,nk[1]-0.65*U)+' Q'+P2(hx,nk[1]-1.45*U)+' '+P2(hx+0.42*U,nk[1]-0.75*U)+'Z',fill:HAIR[w]},s);
  leg(lg,'#3d424b');arm(am,'#5d646e');
  ktxt(s,400,80,'front leg '+num(lg,1)+'° · front arm '+num(am,1)+'°',{size:13.5,fill:C.ink,weight:700});ktxt(s,400,108,'stride 2 × 3.35 × sin 25° ≈ 2.83 heads',{size:13});ktxt(s,400,134,'dark = limbs on the screen side',{size:12});
  out(h).innerHTML=same?verdict(false,'The same-side arm and leg move together, so the walk looks robotic.'):'When the leg is '+num(lg,1)+'°, the same-side arm is '+num(am,1)+'° — they swing the opposite way. Stride is about <b>2.83 heads</b> (40% of height).';}
  allIn(h,up);up();};

/* 6-6 휴대폰과 이어폰 (옆에서) */
P.p6_phone=function(h){function up(){var hd=+rv(h,'head'),w=rv(h,'who'),bud=rv(h,'buds');var s=stage(h,640,330),U=70,ex=150,ey=90;var need=Math.atan2(1.85,0.9)*180/Math.PI;
  var px=ex+0.9*U,py=ey+1.85*U;el('rect',{x:px-8,y:py-26,width:16,height:40,fill:'#2b2e38',rx:3,transform:'rotate(-30 '+px+' '+py+')'},s);
  var g=el('g',{transform:'rotate('+hd+' '+(ex-10)+' '+(ey+0.6*U)+')'},s);el('ellipse',{cx:ex-10,cy:ey,rx:0.42*U,ry:0.5*U,fill:'#f6d6be',stroke:PC.ink,'stroke-width':1.4},g);el('path',{d:'M'+P2(ex-0.55*U,ey+0.1*U)+' Q'+P2(ex-0.3*U,ey-0.8*U)+' '+P2(ex+0.3*U,ey-0.25*U)+'Z',fill:HAIR[w]},g);
  if(bud)el('circle',{cx:ex-0.22*U,cy:ey+0.05*U,r:5,fill:'#fff',stroke:PC.ink},g);el('circle',{cx:ex+0.2*U,cy:ey,r:3,fill:PC.ink},g);
  var gaze=hd+25,ok=gaze>=need-0.5;var gl=2.4*U;ln(s,ex+0.2*U,ey,ex+0.2*U+Math.cos(rad(gaze))*gl,ey+Math.sin(rad(gaze))*gl,{stroke:ok?C.green:C.red,w:2,dash:'6 4'});
  ktxt(s,380,80,'Needed gaze '+num(need,1)+'°',{size:14,fill:C.ink,weight:700});ktxt(s,380,108,'eyes 25° + head '+hd+'° = '+(hd+25)+'°',{size:13,fill:ok?C.green:C.red});
  out(h).innerHTML='Gaze to a phone at chest height is <b>'+num(need,1)+'°</b> down. The eyes take 25°, so the head must tilt '+num(need-25,1)+'° or more. '+(ok?verdict(true,'the gaze reaches the screen.'):verdict(false,'the gaze passes over the phone.'));}
  allIn(h,up);up();};

/* 6-7 손잡이 잡기 (옆에서) */
P.p6_strap=function(h){function up(){var a=+rv(h,'acc'),hold=rv(h,'hold'),w=rv(h,'who');var lean=-12*a;var s=stage(h,640,340),U=42,ax=220,gy=320;
  ln(s,20,gy,620,gy,{stroke:C.muted,w:2});ln(s,80,40,560,40,{stroke:'#9aa5b1',w:6});var hip=[ax+Math.sin(rad(lean))*3.35*U,gy-0.2*U-Math.cos(rad(lean))*3.35*U];
  limb(s,[ax,gy-0.2*U],hip,20,'#3d424b');var nk=[hip[0]+Math.sin(rad(lean))*2.25*U,hip[1]-Math.cos(rad(lean))*2.25*U];limb(s,hip,nk,34,'#7b828c');
  el('ellipse',{cx:nk[0]+Math.sin(rad(lean))*0.7*U,cy:nk[1]-0.7*U,rx:0.4*U,ry:0.5*U,fill:'#f6d6be',stroke:PC.ink,'stroke-width':1.3},s);
  if(hold){var st=[nk[0]+a*-30,54];ln(s,st[0],40,st[0],st[1],{stroke:'#9aa5b1',w:3});limb(s,[nk[0],nk[1]+0.15*U],st,12,'#f6d6be');}
  limb(s,[ax-6,gy-6],[ax+0.8*U,gy-4],10,'#2a2d33');
  var comx=(ax+(hip[0]-ax)*0.5)*0.35+((hip[0]+nk[0])/2)*0.65,inFoot=comx>ax-0.3*U&&comx<ax+0.8*U;ln(s,comx,gy-3.2*U,comx,gy,{stroke:PC.guide,w:2,dash:'5 4'});el('rect',{x:ax-0.3*U,y:gy-4,width:1.1*U,height:8,fill:C.green,opacity:0.5},s);
  ktxt(s,400,80,'Body tilt '+num(lean,1)+'° ('+(lean<0?'backward':lean>0?'forward':'Upright')+')',{size:13.5,fill:C.ink,weight:700});
  var ok=hold||inFoot;out(h).innerHTML='acceleration '+num(a,1)+' → tilt 12° × '+num(-a,1)+' = <b>'+num(lean,1)+'°</b>. '+(ok?verdict(true,hold?'The arm holding the strap supports the body like a rope.':'The center of mass sits over the foot.'):verdict(false,'Without the strap, the center of mass leaves the foot and you fall.'));}
  allIn(h,up);up();};

/* 6-8 한 발 서기 — 정면, 왼발(화면 왼쪽)로 선다 */
function balanceState(lift,lean,arm,who){var J=joints(dpose({who:who||'moa',thL:7,shL:0,thR:lift,shR:-lift*0.6,lean:-lean,uaL:-8-arm,fix:'L'}),0,0,46);var x=com(J),f=J.anL[0];return {J:J,x:x,f:f,ok:Math.abs(x-f)<=0.15*46,off:(x-f)/46};}
P.p6_balance=function(h){function up(){var l=+rv(h,'lift'),le=+rv(h,'lean'),w=rv(h,'who');var s=stage(h,640,390);var b=balanceState(l,le,0,w);
  var J=figure(s,230,375,46,{who:w,thL:7,shL:0,thR:l,shR:-l*0.6,lean:-le,fix:'L',wear:w==='teacher'?'teacher':'croquis'});var x=com(J),f=J.anL[0];
  el('rect',{x:f-0.15*46,y:372,width:0.3*46,height:8,fill:C.green},s);ln(s,x,60,x,380,{stroke:PC.guide,w:2,dash:'5 4'});el('circle',{cx:x,cy:(J.neck[1]+J.hip[1])/2,r:6,fill:PC.guide},s);
  ktxt(s,420,80,'center of mass − standing foot = '+num(b.off,3)+'Head',{size:13.5,fill:b.ok?C.green:C.red,weight:700});ktxt(s,420,108,'foot range ±0.15 heads (example)',{size:12.5});
  out(h).innerHTML=b.ok?verdict(true,'Stands — the center of mass is over the standing foot.'):verdict(false,'Falls — the center of mass moves off the foot by '+num(Math.abs(b.off),3)+'heads. '+(b.off>0?'Lean the body toward the standing foot (−).':'Leaned too far.'));}
  allIn(h,up);up();};

/* 6-9 바람 */
P.p6_wind=function(h){function up(){var wv=+rv(h,'w'),d=+rv(h,'dir'),rev=rv(h,'rev'),who=rv(h,'who');var s=stage(h,640,360),r=46,cx=200,cy=80;
  var hs=2.6*wv*(1-M.STIFF.hair),cs=2.0*wv*(1-M.STIFF.coat),cd=rev?-d:d;
  var top=cy+r*1.3;el('path',{d:'M'+P2(cx-r*0.9,top)+' L'+P2(cx+r*0.9,top)+' L'+P2(cx+r*1.2+cd*cs*r*0.6,top+r*5)+' L'+P2(cx-r*1.2+cd*cs*r*0.6,top+r*5)+'Z',fill:'#8a7a63',stroke:PC.ink,'stroke-width':1.5},s);
  var g=el('g',{transform:d<0?'translate('+(2*cx)+',0) scale(-1,1)':''},s);hairArt(g,cx,cy,r,{len:2.6,move:wv*(1-M.STIFF.hair),col:HAIR[who]||'#555',n:12});
  arrow(s,d>0?40:600,30,d>0?120:520,30,{stroke:C.teal,w:3});ktxt(s,d>0?40:520,22,'Wind',{size:12});
  ktxt(s,400,90,'hair 2.6 × '+num(wv,2)+' × 0.8 = '+num(hs,2),{size:13,fill:C.ink});ktxt(s,400,118,'coat hem 2.0 × '+num(wv,2)+' × 0.4 = '+num(cs,2),{size:13,fill:C.ink});
  out(h).innerHTML=rev&&wv>0?verdict(false,'Only the coat blows the other way, so the scene has two winds.'):'Wind '+num(wv,2)+': hair <b>'+num(hs,2)+'</b>, coat <b>'+num(cs,2)+'</b>heads. Direction matches; the heavy coat blows less.';}
  allIn(h,up);up();};

/* 6-10 웅크려 앉기 (옆에서) */
P.p6_squat=function(h){function up(){var d=+rv(h,'d'),heel=rv(h,'heel'),sh_=rv(h,'short');var s=stage(h,640,340),U=70,gx=200,gy=320,k=sh_?0.75:1;var th=85*d,shn=40*d;
  var lim=30,over=!heel&&shn>lim;var an=[gx,gy-0.2*U],kn=[an[0]+Math.sin(rad(shn))*1.55*U*k,an[1]-Math.cos(rad(shn))*1.55*U*k],hp=[kn[0]-Math.sin(rad(th))*1.8*U*k,kn[1]-Math.cos(rad(th))*1.8*U*k];
  ln(s,20,gy,620,gy,{stroke:C.muted,w:2});limb(s,hp,kn,26,'#3d424b');limb(s,kn,an,20,over?C.red:'#3d424b');limb(s,an,heel?[an[0]+U*0.8,gy-3]:[an[0]+U*0.85,gy-3],12,'#2a2d33');if(!heel)limb(s,an,[an[0]-0.1*U,gy-3],12,'#2a2d33');[hp,kn,an].forEach(function(q){el('circle',{cx:q[0],cy:q[1],r:6,fill:PC.guide},s);});
  var hh=(gy-hp[1])/U;ktxt(s,400,80,'hip '+num(hh,3)+'Head',{size:15,fill:C.orange,weight:700});ktxt(s,400,108,'shin '+num(shn,0)+'° · knee past the toes '+(kn[0]>an[0]+0.05*U?'in front':'behind'),{size:13});ktxt(s,400,134,'ankle limit (heels down) '+lim+'° (example)',{size:12.5});
  out(h).innerHTML=sh_?verdict(false,'Shrinking the legs makes the body smaller and younger. Legs can only fold.'):'thigh '+num(th,0)+'°, shin '+num(shn,0)+'° → hip <b>'+num(hh,3)+'</b>head. '+(over?verdict(false,'With heels down, the shin can\'t tilt past '+lim+'° (example). Lift the heels.'):verdict(true,heel?'Heels raised; the shin tilts deeply.':'Within the ankle limit.'));}
  allIn(h,up);up();};

/* 7-1 진단 순서 */
P.p7_diag=function(h){function up(){var i=+rv(h,'case'),F=FAILD[i];var s=stage(h,640,330);ktxt(s,30,30,F[0],{size:14,fill:C.ink,weight:700});
  DIAGN.forEach(function(d,k){var y=60+k*36,st=k<F[1]?'pass':k===F[1]?'fail':'skip';el('rect',{x:30,y:y,width:280,height:28,rx:8,fill:st==='pass'?'#e8f6ec':st==='fail'?'#fdeceb':'#f4f6f8'},s);
    ktxt(s,44,y+19,d+(st==='pass'?'  ✔ Pass':st==='fail'?'  ✘ First fail':'  · Re-check after fixing'),{size:13,fill:st==='fail'?C.red:st==='pass'?C.green:C.muted,weight:st==='fail'?700:'normal'});});
  wtxt(s,340,80,'Fix snippet: '+F[2],34,20,{size:12.5,fill:C.ink});
  out(h).innerHTML='The first fail is <b>'+DIAGN[F[1]]+'</b>. Linked principle: <a href="'+F[3]+'">'+F[4]+'</a>. Re-request with only this snippet, or partially edit just that part.';}
  allIn(h,up);up();};

/* 9-1 규칙 없이와 규칙 넣고 (예시 결과) */
var RULECMP={cafe:[[0,1,1,0,1,0,0],[1,1,1,1,0,1,1]],walk:[[0,1,1,0,1,1,0],[1,1,1,1,0,1,1]],maid:[[0,1,1,0,1,0,1],[1,1,1,1,1,1,1]]};
P.p9_compare=function(h){function up(){var on=rv(h,'rules'),sc=rv(h,'scene');var R_=RULECMP[sc];var s=stage(h,640,320);
  ['Without rule','With rule'].forEach(function(t,c){var x=60+c*290;ktxt(s,x,34,t+' — pass '+R_[c].reduce(function(a,b){return a+b;},0)+'/7',{size:14,fill:c===(on?1:0)?C.orange:C.muted,weight:700});
    DIAGN.forEach(function(d,k){var y=50+k*36;el('rect',{x:x,y:y,width:250,height:28,rx:8,fill:R_[c][k]?'#e8f6ec':'#fdeceb',opacity:c===(on?1:0)?1:0.45},s);ktxt(s,x+12,y+19,d+(R_[c][k]?'  ✔':'  ✘'),{size:13,fill:R_[c][k]?C.green:C.red});});});
  var a=R_[on?1:0].reduce(function(x,y){return x+y;},0);out(h).innerHTML=(on?'With the rulebook':'Without the rulebook')+' of the seven diagnostic steps, <b>'+a+'/7</b> pass (example from the story). The failures the rulebook mainly blocks are ① proportion · ④ prop left/right · ⑥ clothing.';}
  allIn(h,up);up();};

/* 9-2 규칙서 구조 */
P.p9_struct=function(h){var J=RULES_JSON;function up(){var k=+rv(h,'sec');var L=[J.baseline.map(function(x){return x.ko;}),J.characters.map(function(x){return x.name+' — '+x.ko;}),J.ratios.map(function(x){return x.name+': '+x.ko;}),J.principles.map(function(x){return x.part+': '+x.ko;}),J.failure_patterns.map(function(x){return x.check+': '+x.ko;}),J.checklist][k];
  h.innerHTML='<ol style="margin:6px 0;padding-left:22px">'+L.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ol>';
  out(h).innerHTML='This set has <b>'+L.length+'</b> lines. Baseline lines are '+J.baseline.length+' lines, character fixed values are '+J.characters.length+' people, checklist questions are '+J.checklist.length+' items.';}
  allIn(h,up);up();};

/* 9-3 전문과 내려받기 */
function dlText(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
function copyText(t,btn){var done=function(){if(btn){var o=btn.textContent;btn.textContent='Copied';setTimeout(function(){btn.textContent=o;},1200);}};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,done);else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}ta.remove();done();}}
P.p9_full=function(h){var pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;max-height:360px;overflow:auto;background:#16212b;color:#e8eef5;border-radius:8px;padding:12px;font-size:13px';pre.textContent=RULES_MD;h.appendChild(pre);
  ctl(h).querySelectorAll('button[data-dl]').forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-dl');if(k==='md')dlText('DRAWING_RULES.md',RULES_MD,'text/markdown');if(k==='json')dlText('drawing_rules.json',JSON.stringify(RULES_JSON,null,2),'application/json');if(k==='copy')copyText(RULES_EN,b);out(h).innerHTML=k==='copy'?'Copied the English set. Paste it in front of the request text.':'Downloaded.';});});
  out(h).innerHTML='Full rulebook. The human-readable Markdown and the tool-readable JSON are made from the same source.';};

/* 9-4 규칙 시험대 */
var RTEST=[['adult age',/adult|twenties|thirties|성인/i,1],['heads',/heads? tall|7 heads|seven heads|두신/i,1],['block exposure',/modest|no nudity|no revealing|노출/i,1],['character fixed values',/left ear|two (round )?buns|navy streak|round glasses|pencil/i,1],
  ['angle·pose',/degree|three-quarter|view|turned|°/i,1],['clothing order',/ under | over |layer/i,1],['no text',/no text/i,1],['remove words that make it look younger',/cute|little|petite|chibi|childlike|school ?uniform|schoolgirl|교복/i,0]];
function rtest(t){var t2=t.split(RULES_EN).join('');return RTEST.map(function(r){var m=r[1].test(r[2]?t:t2);return [r[0],r[2]?m:!m,r[2]?0:1];});}
P.p9_test=function(h){var ta=pick(h,'textarea');function up(){var R_=rtest(ta.value),n=R_.filter(function(x){return x[1];}).length;
  h.innerHTML='<div class="board">'+R_.map(function(x){return '<div class="'+(x[1]?'good':'bad')+'"><span>'+x[0]+'</span><b>'+(x[1]?'Pass':(x[2]===1?'Flagged':'Missing'))+'</b></div>';}).join('')+'</div>';
  out(h).innerHTML='Checklist <b>'+n+'/8</b> pass. '+(n===8?verdict(true,'All word checks pass. Check the result images again in the Part 7 diagnostic order.'):'Missing items: '+R_.filter(function(x){return !x[1];}).map(function(x){return x[0];}).join(', '));}
  ta.addEventListener('input',up);ctl(h).querySelector('button[data-v=rules]').addEventListener('click',function(){if(ta.value.indexOf('DRAWING RULES')<0)ta.value=RULES_EN+'\n\n'+ta.value;up();});up();};

/* 복사 버튼 (프롬프트 상자) */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.btn.copy');if(!b)return;var p=b.parentNode.querySelector('pre');if(p)copyText(p.textContent,b);});

/* 9부 런웨이: 1세트와 2세트 프롬프트 비교 */
P.p9_runway=function(h){function up(){var m=rv(h,'m');var a=RWP[m].s1.split('\n'),b=RWP[m].s2.split('\n');
  var row=function(L,o,cls){return L.map(function(x){var same=o.indexOf(x)>=0;return '<div style="padding:2px 8px;border-radius:4px;'+(same?'color:#7a8794':'background:'+cls+';font-weight:500')+'">'+x.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</div>';}).join('');};
  h.innerHTML='<div class="pair"><div><h4>Set 1 — card as is</h4><div style="font:12.5px/1.55 ui-monospace,monospace">'+row(a,b,'#fdeceb')+'</div></div><div><h4>Set 2 — reinforced</h4><div style="font:12.5px/1.55 ui-monospace,monospace">'+row(b,a,'#e8f6ec')+'</div></div></div>';
  var ch=b.filter(function(x){return a.indexOf(x)<0;}).length;out(h).innerHTML='Changed lines <b>'+ch+'</b> (colored). People, clothes, pose, and baseline lines are the same in both sets (gray).';}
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
function rulerDesk(){var S=document.getElementById('ruler');if(!S)return;var touched=false,hit={},models={};var T={el:2.75,wr:3.75,cr:3.6,kn:5.25},NM={el:'Elbow',wr:'Wrist',cr:'Start of legs',kn:'Knee'};
  function upd(e){if(e&&!envChange(e))touched=true;var w=qv(S,'who');var ok={};Object.keys(T).forEach(function(k){ok[k]=Math.abs(qv(S,k)-T[k])<=0.1+1e-9;});var all=ok.el&&ok.wr&&ok.cr&&ok.kn;
    if(touched){if(ok.el&&ok.wr)hit.a=1;if(all){hit.b=1;models[w]=1;}}
    board(S.querySelector('.board'),Object.keys(T).map(function(k){return [NM[k]+' '+num(qv(S,k),2),ok[k]?'Match':'within ±0.1',ok[k]];}));
    var s=sv(S,'.g1',430,380,'My joints'),U=50,gy=365;headRuler(s,40,gy,U,7);figure(s,200,gy,U,{who:w,wear:w==='teacher'?'teacher':'croquis'});
    Object.keys(T).forEach(function(k){var y=gy-7*U+qv(S,k)*U;hline(s,60,320,y,ok[k]?C.green:PC.guide,NM[k]);});
    var s2=sv(S,'.g2',430,380,'Answer baseline');headRuler(s2,40,gy,U,7);figure(s2,200,gy,U,{who:w,wear:w==='teacher'?'teacher':'croquis'});Object.keys(T).forEach(function(k){hline(s2,60,320,gy-7*U+T[k]*U,C.blue,NM[k]+' '+T[k]);});
    say(S.querySelector('.talk'),[all?['teacher','e01','Drawing Teacher','All four joints are in place. Remember: elbow ≈ waist, wrist ≈ start of leg.']:['jupanbot','e16','AbaBot','With arms down, the elbow is near the waist (2.9) and the wrist near the start of the leg (3.6)!']]);
    missions(S.querySelector('.missions'),[!!hit.a,!!hit.b,Object.keys(models).length>=2],touched);}
  wire(S,upd);upd();}

/* 표정·눈매 조율대 */
function exprDesk(){var S=document.getElementById('expr');if(!S)return;var touched=false,hit={};
  function near(v){var b=null,bd=9;M.NINE.forEach(function(k){var d=d4(v,M.EXPR[k][1]);if(d<bd){bd=d;b=k;}});return [b,bd];}
  function upd(e){if(e&&!envChange(e))touched=true;var t=qv(S,'target'),ty=M.EYES[qv(S,'type')],v=[qv(S,'eye'),qv(S,'brow'),qv(S,'corner'),qv(S,'open')];var d=d4(v,M.EXPR[t][1]),n=near(v);var ok=d<=0.25&&n[0]===t;if(ok&&touched)hit[t]=1;
    board(S.querySelector('.board'),[['Target '+M.EXPR[t][0]+'until '+num(d,3),d<=0.25?'Match':'at 0.25 or below',d<=0.25],['closest expression: '+M.EXPR[n[0]][0],n[0]===t?'Match':'Not yet',n[0]===t],['expressions matched',Object.keys(hit).length+'/8',Object.keys(hit).length>=5]]);
    var s=sv(S,'.g1',430,300,'My expression');faceArt(s,215,130,80,Object.assign(toFace(v),{who:'haru',tilt:ty[1]}));ktxt(s,215,285,'My expression '+vtxt4(v),{size:12.5,anchor:'middle',fill:C.ink});
    var s2=sv(S,'.g2',430,300,'Target');faceArt(s2,215,130,80,Object.assign(toFace(M.EXPR[t][1]),{who:'haru',tilt:ty[1]}));ktxt(s2,215,285,'Target: '+M.EXPR[t][0]+' '+vtxt4(M.EXPR[t][1]),{size:12.5,anchor:'middle'});
    say(S.querySelector('.talk'),[ok?['teacher','e01','Drawing Teacher',M.EXPR[t][0]+' is how it reads. The eye shape ('+ty[0]+') is set separately from the expression.']:['fruitfly','e09','Fruit Fly Researcher','Start with the numbers that differ most. Surprise and fear split at the inner brow and the mouth corners.']]);
    missions(S.querySelector('.missions'),[!!hit.joy,!!(hit.surprise&&hit.fear),Object.keys(hit).length>=5],touched);}
  wire(S,upd);upd();}

/* 겹쳐 입기 공방 */
var LSET={a:['shirt','tie','vest','jacket'],b:['blouse','jumper','bolero','coat']};var LNM={shirt:'Shirt',tie:'Necktie',vest:'Vest',jacket:'Jacket',blouse:'Blouse',jumper:'jumper skirt',bolero:'bolero',coat:'coat'};
function layerDesk(){var S=document.getElementById('layer');if(!S)return;var touched=false,hit={};
  function upd(e){if(e&&!envChange(e))touched=true;var st=qv(S,'set'),ans=LSET[st],mine=[0,1,2,3].map(function(i){return qv(S,'s'+i);});var ok=mine.map(function(m,i){return m===ans[i];});var all=ok.every(Boolean);if(all&&touched)hit[st]=1;
    board(S.querySelector('.board'),mine.map(function(m,i){return [(i+1)+'th: '+(LNM[m]||'—'),ok[i]?'Match':'Not yet',ok[i]];}));
    var s=sv(S,'.g1',430,380,'Outfit in my order'),J=figure(s,215,365,46,{who:st==='a'?'sia':'haru'});mine.forEach(function(m){wearItem(s,J,m);});
    var s2=sv(S,'.g2',430,380,'Correct order'),J2=figure(s2,215,365,46,{who:st==='a'?'sia':'haru'});ans.forEach(function(m){wearItem(s2,J2,m);});
    say(S.querySelector('.talk'),[all?['sia','e10','Sia','Inside to outside, the correct order. The line in front cuts off the line behind.']:['jupanbot','e16','AbaBot','Place them in the order they\'re put on. The garment put on later comes to the front.']]);
    missions(S.querySelector('.missions'),[!!hit.a,!!hit.b,!!(hit.a&&hit.b)],touched);}
  wire(S,upd);upd();}
function wearItem(s,J,m){var u=J.U;if(m==='shirt')clothes(s,J,{shirt:'#ffffff',sleeve:1});if(m==='blouse')clothes(s,J,{shirt:'#fbf7ef',sleeve:1,collar:{w:0.6,col:'#fff'}});if(m==='tie')clothes(s,J,{tie:'#7d1f2b'});if(m==='vest')vestOn(s,J);
  if(m==='jacket')clothes(s,J,{jacket:{col:'#2c3a5a',len:0.6,v:1.3}});if(m==='bolero')clothes(s,J,{jacket:{col:'#c9a0a8',len:-0.6,v:0.6}});if(m==='coat')clothes(s,J,{jacket:{col:'#8a7a63',len:3.0,v:1.6,cuff:0.15},drop:0.12});
  if(m==='jumper'){var wl=J.top+2.9*u;el('path',{d:'M'+P2(J.neck[0]-u*0.38,J.top+2.2*u)+' L'+P2(J.neck[0]+u*0.38,J.top+2.2*u)+' L'+P2(J.hipR[0]+u*0.1,wl)+' L'+P2(J.hipR[0]+u*0.35,J.top+5.3*u)+' L'+P2(J.hipL[0]-u*0.35,J.top+5.3*u)+' L'+P2(J.hipL[0]-u*0.1,wl)+'Z',fill:'#3b4a6b',stroke:PC.ink,'stroke-width':1.4},s);}}

/* 균형 저울 */
function balDesk(){var S=document.getElementById('bal');if(!S)return;var touched=false,hit={};
  function upd(e){if(e&&!envChange(e))touched=true;var l=+qv(S,'lift'),w=qv(S,'who'),le=qv(S,'lean'),ar=qv(S,'arm');var b=balanceState(l,le,ar,w);if(b.ok&&touched)hit[l]=1;
    board(S.querySelector('.board'),[['raised leg '+l+'°','',true],['center of mass − foot '+num(b.off,3),b.ok?'stands':'falls',b.ok],['standing angle',Object.keys(hit).length+'/3',Object.keys(hit).length===3]]);
    var s=sv(S,'.g1',430,390,'My pose'),J=figure(s,215,375,46,{who:w,thL:7,shL:0,thR:l,shR:-l*0.6,lean:-le,uaL:-8-ar,fix:'L',wear:w==='teacher'?'teacher':'croquis'});var x=com(J),f=J.anL[0];
    el('rect',{x:f-0.15*46,y:372,width:0.3*46,height:8,fill:C.green},s);ln(s,x,60,x,385,{stroke:PC.guide,w:2,dash:'5 4'});
    var s2=sv(S,'.g2',430,390,'Center-of-mass scale');ln(s2,40,200,390,200,{stroke:C.muted,w:2});el('rect',{x:215-0.15*300,y:190,width:0.3*300,height:20,fill:C.green,opacity:0.4},s2);el('circle',{cx:215+clamp(b.off,-0.6,0.6)*300,cy:200,r:10,fill:PC.guide},s2);ktxt(s2,215,240,'Green = standing foot · Pink = center of mass',{size:12.5,anchor:'middle'});
    say(S.querySelector('.talk'),[b.ok?['moa','e14','Moa','You\'re standing! Your body leans slightly toward the standing foot.']:['fruitfly','e09','Fruit Fly Researcher','Lean toward the standing foot (−) so the pink dot moves into the green. Spreading the opposite arm helps too.']]);
    missions(S.querySelector('.missions'),[!!hit[30],!!hit[60],!!(hit[30]&&hit[60]&&hit[90])],touched);}
  wire(S,upd);upd();}
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Find the concept (e.g., distance, mean, interpolation)';inp.setAttribute('aria-label','Search the knowledge index');
  var TY={Concept:'Concept',Method:'Method',Analogy:'Analogy',Application:'Use',OpenQuestion:'Open questions'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Neighbors: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">See the explanation →</a></div>';}).join('');}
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

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Could not load the experiment.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ---------- 외국어판: 그림 안 글자가 상자·옆 글자·그림 밖으로 넘치면 글자 크기만 줄인다 ---------- */
(function(){
  var T=0;
  function bb(e){try{return e.getBBox();}catch(x){return null;}}
  function shrink(t,k){var b=+t.dataset.fs0||parseFloat(getComputedStyle(t).fontSize)||12;t.dataset.fs0=b;var c=parseFloat(t.style.fontSize)||b;t.style.fontSize=Math.max(b*0.55,c*k).toFixed(2)+'px';}
  function one(svg){
    var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width||!svg.getClientRects().length)return;
    var ts=[].slice.call(svg.querySelectorAll('text')).filter(function(t){return !t.closest('[transform],defs')&&t.textContent.trim().length>1;});if(!ts.length)return;
    var rs=[].slice.call(svg.querySelectorAll('rect')).filter(function(r){return !r.closest('[transform],defs');}).map(bb).filter(function(r){return r&&r.width>24&&r.height>12&&r.height<90&&r.width<vb.width*0.8;});
    ts.forEach(function(t){t.style.fontSize='';
      var b=bb(t);if(!b||!b.width)return;
      var L=vb.x+2,R=vb.x+vb.width-2,an=getComputedStyle(t).textAnchor,x=an==='middle'?b.x+b.width/2:an==='end'?b.x+b.width:b.x;
      var room=an==='middle'?2*Math.min(x-L,R-x):an==='end'?x-L:R-x;if(room>20&&b.width>room)shrink(t,room/b.width);
      b=bb(t);var cy=b.y+b.height/2;
      rs.forEach(function(r){if(cy<r.y||cy>r.y+r.height||x<r.x-1||x>r.x+r.width+1)return;if(an!=='middle'&&b.width>r.width*2.2)return;
        var w=an==='middle'?2*Math.min(x-r.x,r.x+r.width-x)-4:an==='end'?x-r.x-3:r.x+r.width-x-3;
        if(w>r.width*0.5&&b.width>w){shrink(t,w/b.width);b=bb(t);}});
    });
    for(var n=0;n<3;n++){var B=ts.map(bb),hit=false;
      for(var i=0;i<ts.length;i++)for(var j=i+1;j<ts.length;j++){var p=B[i],q=B[j];if(!p||!q)continue;
        var oy=Math.min(p.y+p.height,q.y+q.height)-Math.max(p.y,q.y),ox=Math.min(p.x+p.width,q.x+q.width)-Math.max(p.x,q.x);
        if(oy>Math.min(p.height,q.height)*0.5&&ox>-4&&ox<Math.min(p.width,q.width)*0.9){var k=Math.max(0.7,1-(ox+6)/(p.width+q.width));shrink(ts[i],k);shrink(ts[j],k);B[i]=bb(ts[i]);B[j]=bb(ts[j]);hit=true;}}
      if(!hit)break;}
  }
  function run(){T=0;document.querySelectorAll('svg[viewBox]').forEach(function(s){if(s.querySelector('text'))one(s);});}
  function ask(){if(!T)T=requestAnimationFrame(run);}
  ['input','change','click'].forEach(function(e){document.addEventListener(e,ask);});
  window.addEventListener('load',function(){ask();setTimeout(ask,400);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
  if('IntersectionObserver' in window)document.addEventListener('DOMContentLoaded',function(){var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;}))ask();});document.querySelectorAll('.panel,.scene').forEach(function(p){o.observe(p);});});
})();
