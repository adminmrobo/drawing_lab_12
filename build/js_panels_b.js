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
function rtest(t){var t2=t.split(RULES_EN).join('');return RTEST.map(function(r){var m=r[1].test(r[2]?t:t2);return [r[0],r[2]?m:!m];});}
P.p9_test=function(h){var ta=pick(h,'textarea');function up(){var R_=rtest(ta.value),n=R_.filter(function(x){return x[1];}).length;
  h.innerHTML='<div class="board">'+R_.map(function(x){return '<div class="'+(x[1]?'good':'bad')+'"><span>'+x[0]+'</span><b>'+(x[1]?'통과':(x[0].indexOf('낱말')>=0?'걸림':'빠짐'))+'</b></div>';}).join('')+'</div>';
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
