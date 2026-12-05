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
