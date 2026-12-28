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
