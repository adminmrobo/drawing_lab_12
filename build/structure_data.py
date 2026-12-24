# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
TEA = "the Art Teacher, an adult woman in her late thirties, chin-length dark navy bob, a small yellow pencil-shaped hairpin on the viewer's right, calm narrow eyes"
def P(c,*d,w=5): return [("path",q,c,w) for q in d]
def L(c,*p,w=3): return [("line",list(q),c,w) for q in p]
META = dict(repo="drawing_lab_12", series="구조 먼저 그리기 연구실 12 · 작화선생의 인체 교실", short="작화선생의 인체 교실", h1="구조 분해 — 모델의 자세에서 뼈대를 꺼낸다",
 desc="모델이 선 그림 6장에서 관절과 기울기를 꺼내 겹쳐 보고, 그 구조를 문장으로 옮겨 다른 인물로 다시 만듭니다.",
 lead="몸에 붙는 연습복을 입은 그림은 관절의 자리가 잘 보입니다. 서기, 딛기, 뻗기, 앉기를 하나씩 뼈대로 바꾸고, 같은 뼈대에 다른 인물을 세워 봅니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 색은 인물을 기준으로 한 왼쪽과 오른쪽입니다. 점선은 목 아래에서 바닥으로 내린 선입니다.",
 note="옷이 얇아 관절이 잘 보이지만, 골반과 어깨 관절은 몸속에 있어 짐작한 자리입니다. 머리 길이는 머리카락 겉선에서 턱까지 쟀습니다.",
 key=[("RA","오른팔"),("LA","왼팔"),("RL","오른다리"),("LL","왼다리"),("T","몸통"),("N","머리와 목"),("sun","시선")],
 guide_en="It is a stick-figure skeleton: gray oval = head, green = shoulders and hips, yellow = the character's right arm, red = left arm, purple = right leg, blue = left leg, thin gray lines = props.",
 foot="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 관절 위치는 자동 추출이 아니라 그림을 보고 직접 짚었습니다.")
def tl(J): return [("어깨선", tilt(J["Rs"],J["Ls"]), ""), ("골반선", tilt(J["Rh"],J["Lh"]), "")]
def sup(J,a,b): return ("목에서 내린 선", f"두 발 너비의 {(J['neck'][0]-a)/(b-a)*100:.0f}% 지점", "화면 왼쪽 발끝이 0%, 오른쪽 발끝이 100%입니다.")
def ang(a,b,c):
    u=(a[0]-b[0],a[1]-b[1]);v=(c[0]-b[0],c[1]-b[1]); return math.degrees(math.acos((u[0]*v[0]+u[1]*v[1])/(math.hypot(*u)*math.hypot(*v))))
J1=dict(nose=(293,100),neck=(295,145),Rs=(225,175),Ls=(368,175),Re=(212,290),Rw=(200,405),Le=(380,290),Lw=(385,405),Rh=(250,395),Lh=(338,395),Rk=(253,600),Lk=(345,600),Ra=(262,810),La=(365,810))
J2=dict(nose=(298,105),neck=(305,148),Rs=(240,180),Ls=(372,180),Re=(155,240),Rw=(212,318),Le=(392,285),Lw=(322,225),Rh=(255,392),Lh=(350,385),Rk=(130,493),Lk=(345,590),Ra=(212,700),La=(355,810))
J3=dict(nose=(303,192),neck=(305,230),Rs=(254,236),Ls=(362,252),Re=(240,145),Rw=(233,50),Le=(372,352),Lw=(388,470),Rh=(262,445),Lh=(345,445),Rk=(272,620),Lk=(331,620),Ra=(275,815),La=(332,815))
J4=dict(nose=(265,110),neck=(318,150),Rs=(320,188),Ls=(328,188),Le=(322,305),Lw=(318,415),Rh=(318,430),Lh=(340,425),Rk=(158,465),Lk=(350,600),Ra=(195,690),La=(375,825))
J5=dict(nose=(308,118),neck=(315,168),Rs=(245,205),Ls=(405,205),Re=(232,345),Rw=(212,452),Le=(395,360),Lw=(300,455),Rh=(300,480),Lh=(385,490),Rk=(178,520),Lk=(240,530),Ra=(180,795),La=(268,800))
J6=dict(nose=(290,245),neck=(330,355),Rs=(150,400),Ls=(540,390),Re=(120,640),Rw=(105,820),Le=(545,665),Lw=(215,585))
FIT="a plain gray fitted long-sleeved top and dark leggings"
ITEMS=[
dict(id="stand",key="st12_stand",img="c3_1_teacher",name="바로 선 작화선생 — 머리 길이로 세는 키",lead="모든 자세의 기준이 되는 그림입니다. 여기서 비율을 먼저 재 둡니다.",**{"from":("03_body.html","3부")},
 s=[("body",J1,(293,66,42,59),873)],n=[("키 ÷ 머리 길이",f"{(873-8)/(125-8):.1f}배",""),("다리가 차지하는 길이",f"키의 {(873-415)/(873-8)*100:.0f}%","다리가 갈라지는 곳에서 발바닥까지 쟀습니다."),("어깨 너비 ÷ 골반 너비",f"{D(J1['Rs'],J1['Ls'])/D(J1['Rh'],J1['Lh']):.1f}배","관절 사이로 쟀습니다. 겉 너비로 재면 차이가 더 작습니다."),*tl(J1)],
 pr=[("자세","정면을 보고 곧게 섭니다.","Pose: standing straight, facing the camera, arms relaxed at the sides, feet hip-width apart."),("비율","키는 머리 일곱 개 반쯤입니다.","Proportion: about 7.5 heads tall, legs slightly more than half of the total height."),("구도","머리끝부터 발끝까지 담습니다.","Framing: full body, head to toe inside the frame, camera at waist height, no lens distortion.")],
 fix=("팔이 몸에 가까워 허리선이 팔과 붙어 보입니다. 팔과 허리 사이를 조금 띄우면 겉모양이 또렷합니다.","A small clear gap of background is visible between each arm and the waist."),
 to="하루로 옮기기",who=HARU+", wearing "+FIT+" and sneakers",ref="haru_anime_base.png",why="인물이 바뀌어도 키와 다리 비율이 그대로인지 봅니다."),
dict(id="step",key="st12_step",img="c3_2_moa",name="상자를 딛은 모아 — 한쪽 무릎이 오르면",lead="한 발을 상자에 올리면 무릎이 접히고 몸의 무게가 두 발로 나뉩니다.",**{"from":("03_body.html","3부")},
 s=[("body",J2,(300,72,44,60),880)]+P("out","M80,762 L232,772 L284,752 M80,762 L80,860 L232,873 L284,850 L284,752 M232,772 L232,873",w=3),
 g=[("body",dict(J2,Rh=(255,376)),(300,72,44,60),880)]+P("out","M80,762 L232,772 L284,752 M80,762 L80,860 L232,873 L284,850 L284,752 M232,772 L232,873",w=3),
 n=[("올린 다리의 무릎 각도",f"{ang(J2['Rh'],J2['Rk'],J2['Ra']):.0f}°","180°면 곧게 편 다리입니다."),*tl(J2),sup(J2,137,372)],
 pr=[("자세","오른발을 상자에 올리고 왼다리로 섭니다.","Pose: standing on the left leg, right foot resting on a low box, right knee bent and pointing to the viewer's left."),("팔","오른손은 허리에, 왼팔은 공책을 안습니다.","Arms: right hand on the hip with the elbow out, left arm holding a notebook against the chest."),("구도","상자까지 다 담습니다.","Framing: full body with the whole box inside the frame.")],
 fix=("골반이 발을 올린 쪽으로 조금 내려가 보입니다. 발을 높이 디디면 그쪽 골반도 함께 올라가는 편이 자연스럽습니다.","The hip on the raised-foot side is lifted slightly higher than the other hip."),
 to="시아로 옮기기",who=SIA+", wearing "+FIT+" and black flat shoes",ref="sia_anime_base.png",why="접힌 무릎의 각도와 허리에 얹은 손이 유지되는지 봅니다."),
dict(id="raise",key="st12_raise",img="c3_3_sia",name="한 팔을 든 시아 — 어깨도 함께 오른다",lead="팔만 올라가는 것이 아니라 어깨선이 함께 기웁니다.",**{"from":("03_body.html","3부")},
 s=[("body",J3,(303,162,40,54),880)]+P("RA","M233,50 L222,10"),
 n=[("어깨선",tilt(J3["Rs"],J3["Ls"]),"든 팔 쪽 어깨가 올라갑니다."),("골반선",tilt(J3["Rh"],J3["Lh"]),""),("든 손의 높이",f"정수리보다 머리 {(109-5)/106:.1f}개 위","")],
 pr=[("자세","오른팔을 곧게 위로 뻗습니다.","Pose: standing, right arm stretched straight up beside the head, left arm relaxed, feet together."),("기울기","든 팔 쪽 어깨가 올라갑니다.","Tilt: the shoulder of the raised arm is clearly higher, the hips stay level."),("옆구리","든 쪽은 길어지고 반대쪽은 짧아집니다.","Torso: the side under the raised arm is stretched long, the other side is slightly compressed.")],
 fix=("옆구리가 늘어난 차이가 옷 위로는 약합니다.","The top is pulled into long diagonal folds from the opposite hip up to the raised shoulder."),
 to="작화선생으로 옮기기",who=TEA+", wearing "+FIT+" and black flat shoes",ref="ref_teacher_sheet.png",why="어깨선의 기울기가 문장만으로도 나오는지, 구조도가 있어야 나오는지 비교합니다."),
dict(id="climb",key="st12_climb",img="c3_4_haru",name="옆에서 본 하루 — 허벅지는 수평 가까이",lead="옆에서 보면 허벅지와 정강이의 각도를 바로 잴 수 있습니다. 가려진 오른팔은 그리지 않았습니다.",**{"from":("03_body.html","3부")},
 s=[("body",J4,(300,76,42,62),880)]+P("out","M65,738 L250,732 L250,870 L65,876 Z",w=3),
 n=[("올린 다리의 무릎 각도",f"{ang(J4['Rh'],J4['Rk'],J4['Ra']):.0f}°",""),("올린 허벅지",f"수평에서 {math.degrees(math.atan2(35,160)):.0f}° 내려감",""),("디딘 다리의 무릎 각도",f"{ang(J4['Lh'],J4['Lk'],J4['La']):.0f}°","180°에 가까우면 곧게 버티는 다리입니다."),sup(J4,107,400)],
 pr=[("자세","옆을 보고 오른발을 상자에 올립니다.","Pose: exact side view facing the viewer's left, right foot on a box, right thigh almost horizontal, left leg straight on the floor."),("몸통","등을 곧게 세웁니다.","Torso: upright, not leaning forward, the visible arm hanging straight down."),("구도","온몸과 상자를 담습니다.","Framing: full body side view with the whole box inside the frame, camera at hip height.")],
 fix=("몸무게가 어느 발에 있는지 조금 모호합니다. 골반을 디딘 발 바로 위에 두면 분명해집니다.","The weight is clearly on the straight left leg, with the hips directly above that foot."),
 to="모아로 옮기기",who=MOA+", wearing "+FIT+" and brown loafers",ref="moa_anime_base.png",why="옆모습에서 앞뒤 다리가 뒤바뀌지 않는지 봅니다."),
dict(id="seat",key="st12_seat",img="c3_5_teacher",name="앉은 작화선생 — 짧아지는 허벅지",lead="비스듬히 앞에서 보면 허벅지가 이쪽으로 뻗어 짧게 보입니다.",**{"from":("03_body.html","3부")},
 s=[("body",J5,(308,80,44,69),0)]+P("out","M215,562 L432,548 M215,565 L205,805 M368,565 L362,835 M440,550 L478,803 M420,330 L455,335 L455,470 M440,470 L440,545",w=3),
 n=[("왼 허벅지 ÷ 왼 정강이",f"{D(J5['Lh'],J5['Lk'])/D(J5['Lk'],J5['La']):.2f}배","실제로는 두 길이가 비슷합니다. 짧을수록 보는 사람 쪽으로 뻗은 것입니다."),*tl(J5),("앉은 키",f"머리 {(490-10)/138:.1f}개","머리끝에서 골반까지입니다.")],
 pr=[("자세","무릎을 붙이고 바르게 앉습니다.","Pose: sitting upright on a simple chair, body turned in three-quarter view to the viewer's left, knees together, both feet flat on the floor."),("팔","두 손을 허벅지에 얹습니다.","Arms: both hands resting on the thighs, elbows slightly bent."),("앞뒤","허벅지는 짧게, 정강이는 길게 그립니다.","Depth: the thighs are foreshortened toward the viewer, the shins are vertical at full length.")],
 fix=("등이 등받이에서 떨어져 있는데 기댄 것인지 아닌지 읽기 어렵습니다.","She sits on the front half of the seat with a clear gap between her back and the backrest."),
 to="하루로 옮기기",who=HARU+", wearing "+FIT+" and sneakers",ref="haru_anime_base.png",why="허벅지가 짧게 보이는 비율이 유지되는지 봅니다."),
dict(id="watch",key="st12_watch",img="c4_3_teacher",name="시계를 보는 작화선생 — 시선이 손목으로",lead="팔의 뼈대와 시선이 한곳에서 만나면 무엇을 하는지 바로 읽힙니다.",**{"from":("04_hand.html","4부")},
 s=[("body",J6,(293,165,100,150),0)]+P("LA","M215,585 L125,570 L85,600 L90,650")+P("out","M225,550 L250,555 L245,612 L218,608 Z M150,400 L160,770 L420,770 L440,560",w=3)+[("line",[(285,225),(238,535)],"sun",6,"",True)],
 n=[("아래팔 기울기",f"수평에서 {math.degrees(math.atan2(665-585,545-215)):.0f}°","손목이 팔꿈치보다 높습니다."),("눈에서 시계까지",f"머리 길이의 {D((285,205),(235,580))/300:.1f}배",""),("팔꿈치 각도",f"{ang(J6['Ls'],J6['Le'],J6['Lw']):.0f}°","")],
 pr=[("자세","왼팔을 배 앞에 가로로 들어 시계를 봅니다.","Pose: left forearm raised horizontally in front of the stomach to check a wristwatch, hand relaxed and slightly bent down."),("시선","고개를 숙이고 눈이 시계를 향합니다.","Gaze: head tilted down, both eyes looking directly at the watch face."),("구도","머리부터 허리까지 담습니다.","Framing: upper body from the head to the belt, front view.")],
 fix=("고개는 숙였지만 눈동자가 시계보다 조금 앞을 봅니다.","The irises sit at the bottom of the eyes, clearly aimed at the watch."),
 to="박사로 옮기기",who=DOC+", wearing a white lab coat over a black vest, white shirt and black tie",ref="doctor_sheet.png",why="안경을 쓴 인물에서도 시선이 시계에 닿는지 봅니다."),
]
FR = {"watch":None,"step":None,"stand":None,"climb":None}
for _i in ITEMS: _i["fr"] = FR.get(_i["id"], "Framing: full body, head to toe inside the frame.")
# 결과
RES = {
  'stand': ('=', '두 그림이 거의 같습니다. 곧게 선 자세는 문장만으로도 충분했습니다. 팔과 허리 사이에 틈을 두라는 문장도 둘 다 지켜졌습니다.'),
  'step': ('=', '접힌 무릎, 허리에 얹은 손, 공책을 안은 팔이 둘 다 맞습니다. 상자의 크기와 자리는 B가 구조도와 거의 겹칩니다. 발을 올린 쪽 골반이 함께 올라간 모습도 B에서 더 잘 보입니다.'),
  'raise': ('=', '두 그림 모두 든 팔 쪽 어깨가 올라가고, 골반에서 어깨까지 비스듬한 주름이 생겼습니다. 옷은 A가 맞습니다. B는 붙는 연습복이 아니라 기준 그림의 셔츠를 입었습니다.'),
  'climb': ('B', 'B는 상자의 높이와 허벅지의 각도가 구조도와 거의 겹칩니다. A는 상자가 더 높아져 무릎이 골반보다 위로 올라갔습니다. 앞뒤 다리는 둘 다 뒤바뀌지 않았습니다.'),
  'seat': ('=', '허벅지가 짧게 보이는 비율과 허벅지에 얹은 두 손이 둘 다 나왔습니다. 의자는 A가 더 자연스럽습니다. B는 구조도의 의자 선이 너무 간단해 등받이가 판자처럼 되었습니다.'),
  'watch': ('=', '둘 다 눈이 분명히 시계를 향합니다. 원래 그림에서 아쉬웠던 점이 고쳐졌습니다. 표정을 적지 않았더니 A에서는 박사가 혼자 웃고 있습니다. 구조도와 견주면 B의 팔이 조금 짧습니다.'),
}
for _i in ITEMS: _i["res"] = RES.get(_i["id"])
for _i in ITEMS:
    if _i["id"] in ['raise', 'seat']: _i["frb"] = False
META["found"] = ['여섯 장을 견주어 보니', '몸에 붙는 옷을 입은 자세는 문장만으로도 대부분 잘 나왔습니다. 자세를 어느 쪽 팔, 어느 쪽 다리인지까지 적은 덕분입니다.', '구조도는 상자 높이와 허벅지 각도처럼 숫자로 말하기 어려운 부분에서 차이를 만들었습니다. 반대로 소품을 너무 간단히 그리면 결과도 어설퍼집니다. 의자 같은 소품은 문장에 맡기는 편이 낫습니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']
