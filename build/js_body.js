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
