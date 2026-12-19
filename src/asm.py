import re
import os
B=os.path.dirname(os.path.abspath(__file__))+'/'
old=open(B+'game_v4.js',encoding='utf-8').read()
a=old.index('const L3=');b=old.index('// drawing');c=old.index('const M=520')
head=old[:a];mid=old[b:c]
lg=open(B+'logic.js',encoding='utf-8').read();tl=open(B+'tail.js',encoding='utf-8').read()
def R(s,x,y,n=1):
    assert s.count(x)==n,(s.count(x),x[:70])
    return s.replace(x,y)

# ---------- logic
lg=R(lg,"function show(id){for(","function show(id){if(id){tq.length=0}for(")
lg=R(lg,"{t:'Собери 35 монет',f:()=>ls.coins>=35}","{t:'Собери 45 монет',f:()=>ls.coins>=45}")
lg=R(lg,"if(coins>=100)award('rich')","if(coins>=150)award('rich')")
lg=R(lg,"['rich','100 монет']","['rich','150 монет']")
lg=R(lg,"['park','Парковка в рамку'],","['park','Парковка в рамку'],['thermo','Термос спас'],['mand','Мандаринка'],['snowman','Снеговик'],")
lg=R(lg,"let tmL=0,tmR=0;","let tmL=0,tmR=0,shield=0,trk=[],pedT=1,fwT=0;")
lg=R(lg,"ents=[];parts=[];pops=[];fly=[];rowAcc=0;courT=2.5;","ents=[];parts=[];pops=[];fly=[];trk=[];shield=0;fwT=0;rowAcc=0;courT=2.5;")
lg=R(lg," else if(r<.7)for(let i=0;i<3;i++)ents.push({t:'coin',"," else if(r<.15&&!shield)ents.push({t:'thr',x:LANES[free],y:-170});\n else if(r<.18)ents.push({t:'mnd',x:LANES[free],y:-170});\n else if(r<.7)for(let i=0;i<3;i++)ents.push({t:'coin',")
lg=R(lg," const r=tgt!=null?.5:Math.random();"," if(!quiet&&Math.random()<.07)ents.push({t:'snm',x:Math.random()<.5?51:339,y:-90});\n const r=tgt!=null?.5:Math.random();")
lg=R(lg,"v:g.v0*.42,c:pick(CARS),jam:1})","v:g.v0*.42,c:pick(CARS),vt:pick(VT),jam:1})")
lg=R(lg,"v:speed*.42,c:pick(CARS)})","v:speed*.42,c:pick(CARS),vt:pick(VT)})")
lg=R(lg,"const pick=a=>","const VT=['car','car','car','bus','truck'];\nconst pick=a=>")
lg=R(lg,"function startTurn(e){snapTurn();","function startTurn(e){snapTurn();trk=[];")
lg=R(lg,"function bump(k){sus--;","function bump(k){if(shield){shield=0;shake=.2;bounce=.3;beep(300,.2,'triangle',.06);burst(vx,vanY()-40,'star',14,240);pop(vx,vanY()-110,'Термос спас!');award('thermo');say('a','Термос на месте, кофе цел');return}\n sus--;")
lg=R(lg,"  if(e.t==='kid'&&!e.thrown)","  if(e.t==='snm'&&!e.hat){e.hat=1;coins+=3;award('snowman');addCombo();pop(e.x,e.y-34,'+3 Шляпа слетела');parts.push({k:'hat',x:e.x,y:e.y,vx:rnd(-120,120),vy:-260,t:.8,r:5})}\n  if(e.t==='kid'&&!e.thrown)")
lg=R(lg,"function drift(dt){for(const q of parts){","function drift(dt){if(fwT>0){fwT-=dt;if(Math.random()<dt*7){const a=rnd(40,350),b=rnd(140,H*.55),c=pick(['#FF5A4F','#FFC93C','#4FD08A','#5FB4FF','#FF8AD8','#fff']);beep(rnd(300,700),.25,'triangle',.03);for(let i=0;i<28;i++){const q=rnd(0,6.28),v=rnd(40,210);parts.push({k:'fw',x:a,y:b,vx:Math.cos(q)*v,vy:Math.sin(q)*v,t:rnd(.6,1.2),r:rnd(1.8,3.4),c})}}}\n for(const q of parts){if(q.k==='fw'){q.vy+=150*dt;q.vx*=.985}")
lg=R(lg,"function parkStep(dt){const vy=vanY();speed=park.stop?190*Math.max(0,1-park.t2/.5):190;off+=speed*dt;","function parkStep(dt){const vy=vanY();speed=park.stop?190*Math.max(0,1-park.t2/.5):190;off+=speed*dt;for(const q of trk)q.y+=speed*dt;trk.push({x:vx,y:vy+58});trk=trk.filter(q=>q.y<H+30);")
lg=R(lg,"if(park.t2>1.2){","if(park.t2>(leg===RUN.length-1?2.8:1.2)){")
lg=R(lg,"function doPark(auto){","function doPark(auto){if(leg===RUN.length-1){fwT=2.4;say('m','Бабу, салют!')}\n ")
lg=R(lg,"const car=ents.find(e=>e.t==='car'&&e.y<vy+130)","const car=ents.find(e=>e.t==='car'&&e.y<vy+165)")
lg=R(lg," const tx=LANES[lane];tilt=skid>0?"," pedT-=dt;if(pedT<=0&&speed>60){pedT=rnd(1.1,2.6);ents.push({t:'ped',x:pick([52,60,331,343]),y:-40,v:pick([-1,1])*rnd(25,50),c:pick(['#E0483D','#2F6FDE','#1FA37A','#8E5BD0','#3A4055','#F26A12']),h:pick(['#F4F6FB','#FFC93C','#2B3566','#E0483D']),ph:rnd(0,6),dog:Math.random()<.22})}\n for(const q of trk)q.y+=d;trk.push({x:vx,y:vy+58});if(trk.length>90)trk.shift();\n const tx=LANES[lane];tilt=skid>0?")
lg=R(lg,"  case'cour':case'tram':case'bridge':case'bay':break;","  case'cour':case'tram':case'bridge':case'bay':case'ped':case'snm':break;\n  case'thr':if(near&&dy<74){e.gone=true;shield=1;pop(vx,vy-90,'Термос: щит');tune([520,780,1040]);say('a','Держу термос, можно одну яму')}break;\n  case'mnd':if(near&&dy<74){e.gone=true;coins+=5*mult;ls.coins+=5*mult;award('mand');pop(vx,vy-90,'+'+5*mult+' Мандаринка');burst(e.x,e.y,'star',10,200);tune([988,1319])}break;")
lg=R(lg,"if(!e.done){if(dx<44&&dy<108){e.done=true;bump('car')","if(!e.done){const hl=e.vt==='car'?108:134;if(dx<44&&dy<hl){e.done=true;bump('car')")
lg=R(lg,"else if(e.y>vy+125){e.done=true;dodge++;streak++;addCombo()}}break;","else if(e.y>vy+hl+17){e.done=true;dodge++;streak++;addCombo()}}break;")
lg=R(lg,"dusk:i===2||night,","dusk:i===2||night,night,")

# ---------- draw mid
a=mid.index('function house(');b=mid.index('function snowStrip(')
mid=mid[:a]+'''function poly(pts,f){x.fillStyle=f;x.beginPath();pts.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.fill()}
function house(a,b,w,h,c){const cx=a+w/2,i=2,t=b+i,bt=b+h-i,l=a+i,r=a+w-i,k=w*.42;shOn(.45,14);R(a,b,w,h,3,c);x.restore();
 poly([[l,t],[cx,t+k],[cx,bt-k],[l,bt]],'#FBFDFF');poly([[r,t],[cx,t+k],[cx,bt-k],[r,bt]],'#C6D2E6');poly([[l,t],[r,t],[cx,t+k]],'#E8EEF8');poly([[l,bt],[r,bt],[cx,bt-k]],'#D7E0EF');
 x.strokeStyle=c;x.globalAlpha=.4;x.lineWidth=1;for(let y=t+k;y<bt-k;y+=9){x.beginPath();x.moveTo(l+2,y);x.lineTo(cx-2,y+2);x.moveTo(r-2,y);x.lineTo(cx+2,y+2);x.stroke()}x.globalAlpha=1;
 x.strokeStyle='rgba(105,120,152,.65)';x.lineWidth=1.2;x.beginPath();x.moveTo(cx,t+k);x.lineTo(cx,bt-k);x.moveTo(l,t);x.lineTo(cx,t+k);x.lineTo(r,t);x.moveTo(l,bt);x.lineTo(cx,bt-k);x.lineTo(r,bt);x.stroke();
 x.strokeStyle=c;x.lineWidth=2.5;x.strokeRect(a+1.2,b+1.2,w-2.4,h-2.4);
 R(cx+4,b+31,9,9,1,'rgba(40,50,85,.35)');R(cx+2,b+28,9,9,1.5,'#6F7786');R(cx+4,b+30,5,5,1,'#1B1E28');R(cx+1,b+27,11,2.5,1,'#F7FAFD')}
function snowman(a,b,nohat){O(a+3,b+4,12,'rgba(12,18,45,.25)');O(a,b,11.5,RG(a-3,b-3,2,13,'#FFFFFF','#DCE6F3'));O(a,b,7.5,RG(a-2,b-2,1,9,'#FFFFFF','#E3EBF6'));O(a,b,4.6,'#FFFFFF');
 P('M'+(a-11)+' '+b+' l-7 -4 M'+(a+11)+' '+b+' l7 -3',0,'#5C6472',1.6);if(!nohat){O(a,b,3.6,'#3A4055');O(a,b,2.2,'#5C6AA8')}P('M'+a+' '+(b+1)+' l6 3',0,'#F26A12',2.2);O(a-1.6,b-1,.8,'#14161D');O(a+1.8,b-1.6,.8,'#14161D')}
'''+mid[b:]
mid=R(mid," if(yard){for(let i=0;i<4;i++){house(3,20+i*224,40,130,BLD[i%3]);tree(23,198+i*224)}\n  house(354,60,34,150,BLD[1]);house(354,508,34,150,BLD[2]);tree(371,300);tree(371,760);",
 """ bg.ch=[];
 if(yard){for(let i=0;i<4;i++){house(3,20+i*224,40,130,BLD[i%3]);bg.ch.push([29,52+i*224]);if(i===1)snowman(23,198+i*224);else tree(23,198+i*224)}
  for(let k=0;k<9;k++)O(23+Math.cos(k*2.4)*(6+k*1.5),198+3*224+Math.sin(k*2.4)*(6+k*1.5),2,['#FF5A4F','#FFC93C','#5FB4FF','#fff'][k%4]);
  house(354,60,34,150,BLD[1]);house(354,508,34,150,BLD[2]);bg.ch.push([377,92],[377,540]);tree(371,760);
  x.save();x.translate(371,318);x.scale(.56,.56);carS(CARS[3]);x.restore();R(363,305,16,22,5,'rgba(255,255,255,.9)');snowman(371,410);
  shOn(.4,8);R(327,236,20,56,3,'#5E7FA6');x.restore();R(329,238,16,52,2,LG(329,0,345,0,'#CFE6F7','#8FBDE2'));R(327,262,20,3,0,'#5E7FA6');O(336,304,4,'#E0483D');O(336,304,2.2,'#F0C29E');O(341,316,4,'#2F6FDE');O(341,316,2.2,'#F4F6FB');""")
mid=R(mid," else for(let i=0;i<7;i++)tree(i%2?27:18,64+i*128);\n x=o;return bg}",
 """ else{for(let i=0;i<7;i++)tree(i%2?27:18,64+i*128);
  for(const b of[130,514]){R(34,b,6,24,2,'rgba(12,18,45,.25)');R(32,b-2,6,24,2,'#5C6AA8');R(33,b,4,20,1,'#7F8CC6')}
  x.fillStyle='#2A2F3D';for(let y=0;y<TH;y+=16)x.fillRect(349,y,4,2.5);
  for(const[a,b]of[[374,190],[367,640]]){O(a,b,5.5,'#3F6E94');O(a,b,3.5,'#1F4466');O(a+10,b+2,5,'#E0483D',4);O(a+10,b+2,2.6,'#F0C29E');P('M'+(a+8)+' '+b+' L'+a+' '+b,0,'#14161D',.9)}
  x.fillStyle='rgba(120,150,185,.5)';for(let k=0;k<14;k++){x.fillRect(360+k%2*5,300+k*9,3,5)}}
 for(let i=0;i<8;i++){const lx=i%2?330:60,ly=100+i*112,d=i%2?-1:1;O(lx+2,ly+3,4,'rgba(12,18,45,.3)');P('M'+lx+' '+ly+' h'+d*16,0,'#2A2F3D',2.5);O(lx,ly,3.5,'#1B1E28');R(lx+d*14-4,ly-3,8,6,2,'#E9EEF5')}
 for(const[mx,my]of[[LANES[0]+9,300],[LANES[N-1]-7,720]]){O(mx,my,9,'#20232D');x.strokeStyle='#4A5062';x.lineWidth=1.5;x.beginPath();x.arc(mx,my,9,0,7);x.moveTo(mx-6,my);x.lineTo(mx+6,my);x.moveTo(mx,my-6);x.lineTo(mx,my+6);x.stroke()}
 x.globalAlpha=.75;LANES.forEach((c,i)=>{const y=140+i*(N>3?170:230);P('M'+c+' '+(y+44)+' V'+(y+8)+' M'+(c-9)+' '+(y+18)+' L'+c+' '+y+' L'+(c+9)+' '+(y+18),0,'#E9EDF3',5)});x.globalAlpha=1;
 for(const c of LANES)dots(60,c-11,c+11,'#343946',.4,.8,2.2);
 x=o;return bg}""")
a=mid.index('function lights(){');b=mid.index('function hole()')
mid=mid[:a]+'''function lights(){const base=off%TH;
 for(const o of[base-TH,base])for(let i=0;i<8;i++){const d=i%2?-1:1,a=(i%2?330:60)+d*14,b=o+100+i*112;if(b<-90||b>H+90)continue;x.fillStyle=RG(a+d*8,b,3,88,'rgba(255,226,150,.6)','rgba(255,226,150,.17)','rgba(255,226,150,0)');x.fillRect(a-95,b-95,190,190);O(a,b,3.2,'#FFF6D0')}
 const col=['#FF5A4F','#FFC93C','#4FD08A','#5FB4FF'];
 for(let y=(off+60)%390-390;y<H+30;y+=390){x.strokeStyle='#14161D';x.lineWidth=1.5;x.beginPath();x.moveTo(62,y);x.quadraticCurveTo(195,y+36,328,y);x.stroke();
  for(let i=0;i<11;i++){const t=(i+.5)/11,a=62+266*t,b=y+72*t*(1-t),tw=.5+.5*Math.sin(T*4+i*1.9);x.globalAlpha=.12+.3*tw;O(a,b+4,7+4*tw,col[i%4]);x.globalAlpha=.55+.45*tw;O(a,b+4,3.5,col[i%4]);x.globalAlpha=1;O(a-1,b+3,1.2,'#fff')}}
}
'''+mid[b:]

# ---------- tail
tl=R(tl," car:e=>{x.rotate((e.lx-e.x)*.004);spr('car'+e.c[0],100,140,()=>carS(e.c));if(e.brake){x.fillStyle=RG(0,44,2,30,'rgba(255,60,40,.75)','rgba(255,60,40,0)');x.fillRect(-40,20,80,54)}",
 """ car:e=>{const hl=e.vt==='car'?46:74;x.rotate((e.lx-e.x)*.004);
  if(RUN[leg].dusk){x.fillStyle=LG(0,-hl-80,0,-hl,'rgba(255,241,191,0)','rgba(255,241,191,.26)');x.beginPath();x.moveTo(-16,-hl);x.lineTo(-36,-hl-80);x.lineTo(36,-hl-80);x.lineTo(16,-hl);x.fill()}
  if(e.vt==='bus')spr('bus',120,190,busS);else if(e.vt==='truck')spr('truck',120,190,truckS);else spr('car'+e.c[0],100,140,()=>carS(e.c));
  if(RUN[leg].dusk)for(const a of[-15,15]){x.fillStyle=RG(a,hl,1,13,'rgba(255,70,50,.7)','rgba(255,70,50,0)');x.fillRect(a-14,hl-14,28,28)}
  if(e.brake){x.fillStyle=RG(0,hl,2,32,'rgba(255,60,40,.75)','rgba(255,60,40,0)');x.fillRect(-42,hl-26,84,58)}""")
tl=R(tl,"{const s=e.lx>e.x?1:-1;O(s*24,-40,5,'#FFB020');O(s*24,40,5,'#FFB020')}},\n kid:kidDraw};","{const s=e.lx>e.x?1:-1;O(s*24,-hl+6,5,'#FFB020');O(s*24,hl-6,5,'#FFB020')}},\n kid:kidDraw,ped:pedDraw,snm:e=>snowman(0,0,e.hat),thr:()=>spr('thr',56,56,thrS),mnd:()=>{x.rotate(Math.sin(T*3)*.2);spr('mnd',56,56,mndS)}};")
tl=R(tl,"const DR2={","""function busS(){const w=27,h=74;shOn(.5,10);R(-w,-h,2*w,2*h,9,'#C98A00');x.restore();R(-w-4,-h+22,5,9,2,'#B38600');R(w-1,-h+22,5,9,2,'#B38600');
 R(-w,-h,2*w,2*h,9,LG(-w,0,w,0,'#C98A00','#FFC93C','#FFE27A','#FFC93C','#C98A00'));R(-w+4,-h+7,2*w-8,20,5,LG(0,-h+7,0,-h+27,'#34506F','#9CC8EA'));P('M'+(-w+8)+' '+(-h+10)+' l12 -1 l-4 15 l-8 1 z','rgba(255,255,255,.3)');
 R(-w+3,-h+32,2*w-6,2*h-46,5,LG(-w,0,w,0,'#E2B93C','#FFF0B0','#E2B93C'));for(const y of[-22,24]){R(-9,y,18,14,3,'#B38600');R(-7,y+2,14,10,2,'#FFE9A0')}
 P('M-18 -36 q10 -3 22 -2 q-4 9 -14 8 z M4 50 q10 -3 16 2 q-3 6 -10 5 z M-20 6 q6 -2 8 4 q-3 6 -8 3 z','rgba(255,255,255,.9)');
 R(-w+5,h-11,2*w-10,6,3,'#34506F');R(-w+2,-h+1,9,4,2,'#FFF6D0');R(w-11,-h+1,9,4,2,'#FFF6D0');R(-w+2,h-5,8,4,2,'#FF4A3D');R(w-10,h-5,8,4,2,'#FF4A3D')}
function truckS(){const w=28;shOn(.5,10);R(-w,-30,2*w,104,4,'#8A93A1');R(-w+3,-74,2*w-6,46,8,'#1F4690');x.restore();R(-w-2,-60,5,9,2,'#1F4690');R(w-3,-60,5,9,2,'#1F4690');
 R(-w+3,-74,2*w-6,46,8,LG(-w,0,w,0,'#1F4690','#4C7FDB','#6593E6','#4C7FDB','#1F4690'));R(-w+7,-67,2*w-14,15,4,LG(0,-67,0,-52,'#34506F','#9CC8EA'));R(-w+8,-48,2*w-16,15,4,'#6593E6');
 R(-w,-30,2*w,104,4,LG(-w,0,w,0,'#AEB6C4','#E9EEF5','#F7FAFD','#E9EEF5','#A9B1BD'));for(const y of[-12,8,28,48])P('M'+(-w+3)+' '+y+' H'+(w-3),0,'rgba(120,130,146,.5)',1.2);
 P('M-20 -22 q14 -4 26 0 q-4 12 -16 10 z M2 40 q12 -3 20 3 q-4 9 -14 7 z','rgba(255,255,255,.92)');x.strokeStyle='#7A8392';x.lineWidth=1;x.strokeRect(-w+.5,-29.5,2*w-1,103);
 R(-w+5,-75,9,4,2,'#FFF6D0');R(w-14,-75,9,4,2,'#FFF6D0');R(-w+1,70,8,4,2,'#FF4A3D');R(w-9,70,8,4,2,'#FF4A3D')}
function thrS(){shOn(.4,6);R(-17,-17,34,34,8,'#1F56B8');x.restore();R(-15,-15,30,30,7,LG(-15,-15,15,15,'#5FB4FF','#2F6FDE'));R(-7,-6,14,17,3,'#F7FAFD');R(-9,-11,18,6,2.5,'#E0483D');P('M7 -2 h4 q3 0 3 4 q0 4 -3 4 h-4',0,'#F7FAFD',2.2);P('M-3 -2 v9',0,'#C9D6E6',2)}
function mndS(){shOn(.4,5);O(0,1,12,'#D85A0C');x.restore();O(0,1,12,RG(-4,-4,1,15,'#FFC06A','#FF8A1F','#E86A0C'));P('M0 -10 q6 -7 11 -3 q-4 5 -11 3 z','#2F9A62');O(-4,-3,2.4,'rgba(255,255,255,.55)');O(0,-9,1.6,'#155C37')}
function pedDraw(e){const s=Math.sin(T*9+e.ph)*4,d=e.v>0?-1:1;O(2,3,6.5,'rgba(12,18,45,.28)',5);O(-2.6,d*s*.9,2.2,'#22252F',3.2);O(2.6,-d*s*.9,2.2,'#22252F',3.2);O(0,0,6.2,e.c,4.6);O(-6.2,-d*s*.5,1.9,e.c);O(6.2,d*s*.5,1.9,e.c);O(0,d*-.6,3.7,e.h);
 if(e.dog){P('M5 0 L10 '+(d*8),0,'#14161D',.8);O(10,d*11+s*.3,2.8,'#F4F6FB',4.4);O(10,d*15+s*.3,2.1,'#C9CFD8')}}
const DR2={""")
tl=R(tl," for(const t of['ice','hole','cone','coin','kit','mag','pig','cat','kid','car','cour','tram'])",
 """ if(!noVan&&trk.length>1)for(const a of[-19,19]){x.strokeStyle='rgba(10,12,20,.2)';x.lineWidth=7;x.lineCap='round';x.lineJoin='round';x.beginPath();trk.forEach((q,i)=>i?x.lineTo(q.x+a,q.y):x.moveTo(q.x+a,q.y));x.stroke()}
 if(bg.ch)for(const o of[off%TH-TH,off%TH])for(const[cx,cy]of bg.ch){const b=o+cy;if(b<-40||b>H+60)continue;for(let k=0;k<3;k++){const ph=(T*.33+k/3+cx*.013)%1;O(cx+ph*18+Math.sin(T+k)*2,b-ph*30,3+ph*8,'rgba(238,243,250,'+(.55*(1-ph)).toFixed(2)+')')}}
 for(const t of['ice','hole','cone','coin','kit','mag','thr','mnd','pig','cat','snm','ped','kid','car','cour','tram'])""")
tl=R(tl," if(g.dusk)for(let y=off%260-260;y<H+20;y+=260){O(60,y,4,'#1B1E28');O(330,y+130,4,'#1B1E28')}\n","")
tl=R(tl,"  if(mult>2){","  if(shield){x.fillStyle='rgba(95,180,255,.13)';x.strokeStyle='rgba(120,195,255,'+(.6+.3*Math.sin(T*6)).toFixed(2)+')';x.lineWidth=4;x.beginPath();x.ellipse(vx,vy,50,88,0,0,7);x.fill();x.stroke()}\n  if(mult>2){")
tl=R(tl,"x.scale(b,2-b)}spr('van',130,200,van);x.restore()}","x.scale(b,2-b)}spr('van',130,200,van);if(g.snow>30){x.strokeStyle='#14161D';x.lineWidth=1.7;x.lineCap='round';for(const px of[-13,5]){const a=-1.25+Math.sin(T*4.5)*.7;x.beginPath();x.moveTo(px,-13);x.lineTo(px+Math.cos(a)*17,-13+Math.sin(a)*17);x.stroke()}}x.restore()}")
tl=R(tl,"  else if(q.k==='ball'){","  else if(q.k==='hat'){x.save();x.translate(q.x,q.y);x.rotate(T*12);R(-5,-5,10,10,3,'#3A4055');x.restore()}\n  else if(q.k==='ball'){")
tl=R(tl," if(g.dusk){x.fillStyle='rgba(30,34,105,.36)';x.fillRect(-EX,-MT,W+2*EX,H+MT);lights()}}"," if(g.dusk){x.fillStyle='rgba(30,34,105,'+(g.night||g.endless?.36:.18+.22*Math.min(1,legT/g.dur)).toFixed(2)+')';x.fillRect(-EX,-MT,W+2*EX,H+MT);lights()}}")
tl=R(tl," const n=g.snow;x.fillStyle='rgba(255,255,255,.9)';",""" for(const q of parts)if(q.k==='fw'){x.globalAlpha=Math.min(1,q.t*1.8);O(q.x,q.y,q.r,q.c);x.globalAlpha*=.4;O(q.x-q.vx*.03,q.y-q.vy*.03,q.r*.8,q.c);x.globalAlpha=1}
 if(!g.dusk&&g.snow<20){x.fillStyle=RG(30,170,10,460,'rgba(255,236,170,.22)','rgba(255,236,170,0)');x.fillRect(0,0,W,H)}
 if(g.snow>=55){x.strokeStyle='rgba(255,255,255,.17)';x.lineWidth=2;for(let i=0;i<10;i++){const b=(T*560+i*137)%(H+200)-100,a=(T*250+i*97)%(W+200)-100;x.beginPath();x.moveTo(a,b);x.lineTo(a+32,b+72);x.stroke()}}
 const n=g.snow;x.fillStyle='rgba(255,255,255,.9)';""")
tl=R(tl," if(!e.missed){const tx=LANES[e.tg];x.lineWidth=6;"," for(const[a,b,c]of[[63,y+h+12,'#4FD08A'],[327,y-h-12,'#4FD08A'],[63,y-h-12,'#FF5A4F'],[327,y+h+12,'#FF5A4F']]){O(a+1.5,b+2,6,'rgba(12,18,45,.3)');O(a,b,6,'#14161D');x.fillStyle=RG(a,b,1,13,c,'rgba(0,0,0,0)');x.globalAlpha=.5;x.fillRect(a-13,b-13,26,26);x.globalAlpha=1;O(a,b,3.2,c)}\n if(!e.missed){const tx=LANES[e.tg];x.lineWidth=6;")
tl=R(tl,"const STP={","const STP={thermo:()=>{x.scale(1.4,1.4);thrS()},mand:()=>{x.scale(2,2);mndS()},snowman:()=>{x.scale(2.1,2.1);snowman(0,0)},")

# ---------- audio
lg=R(lg,"Math.random()<.07)ents.push({t:'snm'","Math.random()<.02)ents.push({t:'snm'")
lg=R(lg,"o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}","o.connect(g);g.connect(master);o.start();o.stop(ac.currentTime+d)}catch(e){}}")
lg=R(lg,"let tmL=0,tmR=0,","let master=null,eng=null,nbuf=null,musT=0,musI=0,tmL=0,tmR=0,")
lg=R(lg,"mode='play';show('');hud();beep(110,.5,'sawtooth',.04);","mode='play';show('');hud();music(0);ignition();")
lg=R(lg,"function home(){mode='title';","function home(){mode='title';music(1);")
lg=R(lg,"if(sus<=0){if(endless)return overX();","if(k==='car')carHorn(1);if(sus<=0){if(endless)return overX();")
lg=R(lg,"ls.yield=1;award('yield');pop(e.x,e.y-70,'Уступаю!')","ls.yield=1;award('yield');setTimeout(()=>carHorn(0),250);pop(e.x,e.y-70,'Уступаю!')")
lg=R(lg,"if(e.jam)pop(e.x,e.y-70,'Некуда!');","if(e.jam){pop(e.x,e.y-70,'Некуда!');setTimeout(()=>carHorn(1),200)}")
lg=R(lg,"tramDone=true;tramNext=legT+rnd(34,50);ents.push({t:'tram',x:-210,y:-90});","tramDone=true;tramNext=legT+rnd(34,50);ents.push({t:'tram',x:-210,y:-90});setTimeout(tramBell,700);")
lg=R(lg,"e.brake=dx<40&&e.y<vy&&vy-e.y<260;","e.brake=dx<40&&e.y<vy&&vy-e.y<260;if(!e.snd&&e.y>vy-40){e.snd=1;whoosh(e.vt,(e.x-vx)/130)}if(e.jam&&!e.hk&&e.y>vy-300&&Math.random()<.004){e.hk=1;carHorn(0)}")
lg=R(lg,"if(jam>0){jamRow-=dt;","if(jam>0){if(Math.random()<dt*.5)carHorn(Math.random()<.4);jamRow-=dt;")
tl=R(tl,"function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}",
"""function audio(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=sound?1:0;master.connect(ac.destination);
  nbuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const o1=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),ns=ac.createBufferSource(),nf=ac.createBiquadFilter(),ng=ac.createGain(),lfo=ac.createOscillator(),lg2=ac.createGain();
  o1.type='sawtooth';o2.type='square';o1.frequency.value=52;o2.frequency.value=26;f.type='lowpass';f.frequency.value=320;f.Q.value=3;g.gain.value=0;o1.connect(f);o2.connect(f);f.connect(g);g.connect(master);
  lfo.frequency.value=11;lg2.gain.value=.012;lfo.connect(lg2);lg2.connect(g.gain);
  ns.buffer=nbuf;ns.loop=true;nf.type='bandpass';nf.frequency.value=700;nf.Q.value=.5;ng.gain.value=0;ns.connect(nf);nf.connect(ng);ng.connect(master);
  o1.start();o2.start();lfo.start();ns.start();eng={o1,o2,f,g,nf,ng,lfo}}ac.resume()}catch(e){}}
function engUp(){if(!eng||!ac)return;const t=ac.currentTime,pl=mode==='play',idle=mode==='title'||mode==='stop'||mode==='end',sp=pl?speed:0,gear=sp<1?0:(sp%95)/95,fr=pl?46+sp*.075+gear*26+(skid>0?18:0):38;
 eng.o1.frequency.setTargetAtTime(fr,t,.08);eng.o2.frequency.setTargetAtTime(fr/2,t,.08);eng.f.frequency.setTargetAtTime(260+sp*1.6,t,.1);eng.lfo.frequency.setTargetAtTime(9+sp*.03,t,.1);
 eng.g.gain.setTargetAtTime(pl?.05+Math.min(.03,sp/14000):idle?.014:0,t,.15);eng.ng.gain.setTargetAtTime(pl?Math.min(.05,sp/7000)+(skid>0?.06:0):0,t,.1);eng.nf.frequency.setTargetAtTime(500+sp*2.2+(skid>0?1400:0),t,.1)}
function noise(d,f0,f1,v,q,pan){if(!sound||!ac)return;try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;s.buffer=nbuf;f.type='bandpass';f.Q.value=q||1;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.3);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);let out=g;if(pan!=null&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p);out=p}out.connect(master);s.start(t,Math.random());s.stop(t+d+.05)}catch(e){}}
function tone(f0,f1,d,ty,v,pan){if(!sound||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.25);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);let out=g;if(pan!=null&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p);out=p}out.connect(master);o.start(t);o.stop(t+d+.05)}catch(e){}}
function whoosh(vt,pan){const big=vt!=='car';noise(big?.9:.6,big?900:1500,big?180:320,big?.16:.11,.8,pan);tone(big?92:150,big?58:96,big?.9:.6,'sawtooth',big?.05:.035,pan);if(vt==='truck')tone(46,40,.9,'square',.04,pan)}
function carHorn(long){const b=pick([[392,494],[330,415],[440,554]]),d=long?.55:.16;for(const f of b)tone(f,f*.99,d,'square',.035,rnd(-.6,.6))}
function tramBell(){for(const d of[0,260])setTimeout(()=>{tone(1560,1540,.5,'triangle',.06);tone(2340,2320,.35,'sine',.03)},d);noise(2.6,260,140,.09,.6)}
function ignition(){for(let i=0;i<5;i++)setTimeout(()=>{tone(150,110,.09,'sawtooth',.05);noise(.09,900,500,.05,2)},i*95);setTimeout(()=>{tone(60,120,.7,'sawtooth',.07);noise(.7,400,1200,.06,.7)},520)}
const TUNE=[659,784,988,784,659,784,880,0,587,698,880,698,587,784,988,0,659,784,1047,988,880,784,659,0,587,659,784,659,587,523,494,0],BASS=[131,0,0,0,196,0,0,0,147,0,0,0,196,0,0,0,131,0,0,0,165,0,0,0,147,0,0,0,196,0,0,0];
function music(on){clearInterval(musT);musT=0;if(!on||!ac)return;musI=0;musT=setInterval(()=>{if(mode!=='title'){clearInterval(musT);musT=0;return}const i=musI++%32;if(TUNE[i]){tone(TUNE[i],TUNE[i],.34,'triangle',.035);tone(TUNE[i]*2,TUNE[i]*2,.18,'sine',.012)}if(BASS[i])tone(BASS[i],BASS[i],.55,'sine',.05);if(i%4===2)noise(.05,6000,5000,.012,3)},170)}
addEventListener('pointerdown',ev=>{const first=!ac;if(mode==='title'&&first){audio();music(1)}if(ev.target.closest&&ev.target.closest('button')&&mode!=='play')beep(700,.05,'triangle',.04)},true);""")
tl=R(tl,"$('mute').onclick=ev=>{ev.stopPropagation();sound=!sound;","$('mute').onclick=ev=>{ev.stopPropagation();sound=!sound;if(master)master.gain.value=sound?1:0;")
tl=R(tl,"T+=dt;if(mode==='play')step(dt);draw();","T+=dt;if(mode==='play')step(dt);engUp();draw();")

# ---------- v7: brands, names, bubbles on top
lg=R(lg,"const duo=(l,r)=>{say(l[0],l[1]);setTimeout(()=>say('b',r),700)};","const duo=(l,r)=>{if(l[0]==='a')r=r.replace('Бушка','Аня');say(l[0],l[1]);setTimeout(()=>say('b',r),700)};")
lg=R(lg,"['a','Все пристегнулись?']]","['m','Бабу, теперь домой?']]")
lg=R(lg,"say('a','Термос на месте, кофе цел');return}","say('a','Термос на месте, кофе цел');return}",1)
lg=R(lg,"['scoot','Самокатчик'],","['scoot','Самокатчик'],['bolt','Курьер Bolt'],['rocket','Курьер Rocket'],")
lg=R(lg,"const e={t:'cour',v:0,y:-60,s:.78,flip:false,k:k||'n'},wide=LANES.length>3;","const rb=Math.random(),e={t:'cour',v:0,y:-60,s:.78,flip:false,k:k||'n',b:k?'g':rb<.13?'b':rb<.22?'r':'g'},wide=LANES.length>3;")
lg=R(lg," if(g.tram)c.push({t:'Бибикни трамваю',f:()=>ls.tram});"," if(g.tram)c.push({t:'Бибикни трамваю',f:()=>ls.tram});c.push({t:'Найди курьера Bolt или Rocket',f:()=>ls.rare});")
tl=R(tl,"pop(b.x,b.y-44,w===5?'+5 курьеров':w===2?'+2 курьера':'+1 курьер');","pop(b.x,b.y-44,w===5?'+5 курьеров':w===2?'+2 курьера':b.b==='b'?'+1 Bolt':b.b==='r'?'+1 Rocket':'+1 курьер');")
tl=R(tl,"  else{say('m','Бабу, уже '+cour+'!');","  else if(b.b==='b'){ls.rare=1;award('bolt');say('m','Бабу, зелёный! Это Bolt')}\n  else if(b.b==='r'){ls.rare=1;award('rocket');say('m','Бабу, фиолетовый! Это Rocket')}\n  else{say('m','Бабу, уже '+cour+'!');")
tl=R(tl,"const STP={","const STP={bolt:()=>courier({b:'b',s:.8}),rocket:()=>courier({b:'r',s:.8}),")
mid=R(mid,"function courier(e){const gold=e.k==='gold',sc=e.k==='scoot';","const BR={b:['#5BE59A','#1FA85C','#0E6B38','Bolt','#34D186'],r:['#A77BFF','#6A35D9','#43208F','Rocket','#A77BFF']};\nfunction courier(e){const gold=e.k==='gold',sc=e.k==='scoot',br=BR[e.b];")
mid=R(mid,"O(0,-7,10.5,sc?RG(-3,-10,1,12,'#5A92F0','#2F6FDE'):RG(-3,-10,1,12,'#3CC79A','#178A66'),9);","O(0,-7,10.5,br?RG(-3,-10,1,12,'#5C6472','#2A2F3D'):sc?RG(-3,-10,1,12,'#5A92F0','#2F6FDE'):RG(-3,-10,1,12,'#3CC79A','#178A66'),9);")
mid=R(mid,"R(-17,-3,34,30,5,e.hit?'#FFE08A':gold?LG(-17,-3,17,27,'#FFE27A','#FFB300'):LG(-17,-3,17,27,'#FFD860','#F5B81F'));x.strokeStyle=gold?'#fff':'#C98A00';","R(-17,-3,34,30,5,br?LG(-17,-3,17,27,br[0],br[1]):e.hit?'#FFE08A':gold?LG(-17,-3,17,27,'#FFE27A','#FFB300'):LG(-17,-3,17,27,'#FFD860','#F5B81F'));x.strokeStyle=br?br[2]:gold?'#fff':'#C98A00';")
mid=R(mid,"if(e.hit){P(e.flip?'M-7 -12 l5 5 l9 -10':'M-7 12 l5 5 l9 -10',0,'#1F7A4A',4)}","if(e.hit){P(e.flip?'M-7 -12 l5 5 l9 -10':'M-7 12 l5 5 l9 -10',0,br?'#fff':'#1F7A4A',4)}")
mid=R(mid,"else{x.fillStyle='#1B2140';x.font='800 10px Rubik,sans-serif';x.textAlign='center';x.fillText(gold?'×5':'Glovo',0,e.flip?-8:20);","else{x.fillStyle=br?'#fff':'#1B2140';x.font='800 '+(e.b==='r'?8.5:10)+'px Rubik,sans-serif';x.textAlign='center';x.fillText(gold?'×5':br?br[3]:'Glovo',0,e.flip?-8:20);")
mid=R(mid,"x.strokeStyle=gold?'#fff':'#FFC93C';x.lineWidth=gold?4:3;","x.strokeStyle=gold?'#fff':br?br[4]:'#FFC93C';x.lineWidth=gold?4:3;")

# ---------- v8: family phone calls
lg=R(lg,"let W=390,H=844,","""const av=(l,c)=>'<svg role="img" aria-label="'+l+'" width="44" height="44" viewBox="0 0 44 44" style="flex:none"><circle cx="22" cy="22" r="22" fill="'+c+'"/><text x="22" y="30" text-anchor="middle" font-family="Unbounded,Rubik,sans-serif" font-weight="900" font-size="22" fill="#fff">'+l+'</text><circle cx="35" cy="35" r="9" fill="#1F7A4A" stroke="#fff" stroke-width="2"/><path d="M31.5 31.5 q0 7 7 7 l1 -2.4 l-2.4 -1.2 l-1 1 q-2 -.8 -2.6 -2.6 l1 -1 l-1.2 -2.4 z" fill="#fff"/></svg>';
Object.assign(AV,{n:av('Н','#E0483D'),l:av('Л','#2F6FDE'),k:av('М','#F26A12'),d:av('Д','#8E5BD0'),o:av('Н','#1FA37A')});
const CALLS=[['n','Нана','Вы там поели?',['b','Нана, Бушка съела всё, что нашла']],['n','Нана','Мари в шапке?',['m','Нана, в шапке! Почти']],['n','Нана','Купите хлеб на обратном пути',['b','Нана, уже записал. В голове']],
 ['l','Лаша','Папа, вы где?',['b','Дзо, считаем курьеров, не отвлекай']],['l','Лаша','Папа, передай привет Ане',['a','Которой Ане? Нас в семье две']],['l','Лаша','Папа, бусик ещё едет?',['b','Дзо, бусик переживёт нас всех']],
 ['k','Мамука','Брат, мангал горит, вы где?',['b','Мамука, без нас не начинайте']],['k','Мамука','Бабу, шашлык сам себя не съест',['m','Дядя Мамука, мы уже едем!']],['k','Мамука','Брат, сколько ям сегодня собрал?',['b','Мамука, ни одной. Почти']],
 ['d','Дарья','Мамука третий раз переворачивает мясо, приезжайте',['a','Дарья, держите его, мы скоро']],['o','Нино','Мари, сколько курьеров насчитала?',['m',0]],['o','Нино','Мари, привези мне мандаринку',['m','Нино, если Бабу не съест']]];
let callT=14,callQ=[];
function call(){if(!callQ.length)callQ=CALLS.slice().sort(()=>Math.random()-.5);const c=callQ.pop();for(let i=0;i<4;i++)setTimeout(()=>beep(i%2?1480:1320,.07,'sine',.05),i*90);
 setTimeout(()=>{say(c[0],c[1]+': '+c[2]);setTimeout(()=>say(c[3][0],c[3][1]||'Нино, уже '+cour+'!'),c[3][0]==='b'?1200:2300)},420)}
let W=390,H=844,""")
lg=R(lg," pedT-=dt;if(pedT<=0&&speed>60){"," callT-=dt;if(callT<=0&&!cr&&!tr&&jam<=0){callT=rnd(17,27);call()}\n pedT-=dt;if(pedT<=0&&speed>60){")
lg=R(lg,"if(c0<90&&coins>=90)say('m','Бабу, мы богаты')","if(c0<70&&coins>=70)say('b','Это Мамуке на шашлык');if(c0<120&&coins>=120)say('m','Бабу, мы богаты')")
lg=R(lg,"$('eIce').textContent=c?'Монет хватило бы на '+c+' какао. Бабу всё равно заплатил сам.':'Монет не хватило даже на какао. Бабу всё равно купил.';","$('eIce').textContent=(c?'Монет хватило бы на '+c+' какао. Бабу всё равно заплатил сам.':'Монет не хватило даже на какао. Бабу всё равно купил.')+' Дома ждёт Нана, а Мамука уже звонил: в следующее воскресенье шашлык, Дарья и Нино ждут, Лаша с Аней тоже будут.';")
lg=R(lg,"duo(L.start[i]||L.start[2],","callT=rnd(11,16);duo(L.start[i]||L.start[2],")
tl=R(tl,"window.__g={","window.__g={call,")

# ---------- v9: Mamuka runs out
lg=R(lg,"['kyiv','10 км до Киева']","['mamuka','Мамука с шампуром'],['kyiv','10 км до Киева']")
lg=R(lg,"let callT=14,callQ=[];","let callT=14,callQ=[],mamDone=0,mamNext=40;")
lg=R(lg,"jamAt:i===jl?.48:0,","jamAt:i===jl?.48:0,mamAt:i===ml?rnd(.3,.56):0,")
lg=R(lg,"jl=Math.random()*3|0;","jl=Math.random()*3|0,ml=Math.random()*3|0;")
lg=R(lg,"callT=rnd(11,16);duo(","callT=rnd(11,16);mamDone=0;mamNext=40;duo(")
lg=R(lg," const tr=ents.find(e=>e.t==='tram');\n if(tr){",""" const mm=ents.find(e=>e.t==='mam');
 if(mm){if(mm.ph===0&&mm.y>vy-335){mm.ph=1;say('m','Бабу, это же дядя Мамука!');for(let i=0;i<3;i++)setTimeout(()=>tone(500+i*160,760+i*160,.16,'sawtooth',.05),i*130)}
  else if(mm.ph===1){mm.x+=250*dt;if(mm.x>=vx){mm.x=vx;mm.ph=2;mm.w=6;setTimeout(()=>say('b','Мамука, брат! Сначала парк, вечером у тебя'),1500);setTimeout(()=>say('a','Никитос работает, заберём по дороге'),3600)}}
  else if(mm.ph===2){mm.w-=dt;if(mm.w<=0){mm.ph=3;coins+=10;pop(mm.x,mm.y-110,'+10 Шашлык в дорогу');award('mamuka');tune([659,784,988,1319])}}
  else if(mm.ph===3){mm.x+=290*dt;if(mm.x>440)mm.gone=true}
  if(!(mm.ph===3&&mm.x>330)){if(mm.y>vy-215)f=0;else if(mm.y>vy-370)f=.45}}
 const tr=ents.find(e=>e.t==='tram');
 if(tr){""")
lg=R(lg,"spawnRow(!!car||!!tr||!!cr,carLane,cr?cr.tg:null)}","spawnRow(!!car||!!tr||!!cr||!!mm,carLane,cr?cr.tg:null)}")
lg=R(lg," if(g.jamAt&&!jamDone&&"," if((endless?legT>mamNext:g.mamAt&&!mamDone&&p>g.mamAt)&&!car&&!tr&&noX&&jam<=0&&!mm){mamDone=1;mamNext=legT+rnd(55,80);ents.push({t:'mam',x:24,y:-90,ph:0,t0:0})}\n if(g.jamAt&&!jamDone&&")
lg=R(lg,"carT-=dt;if(carT<=0&&!tr&&!car&&!cr&&jam<=0&&","carT-=dt;if(carT<=0&&!tr&&!car&&!cr&&!mm&&jam<=0&&")
lg=R(lg,"if((endless?legT>tramNext:!tramDone&&p>.42)&&!car&&noX&&!tr){","if((endless?legT>tramNext:!tramDone&&p>.42)&&!car&&noX&&!tr&&!mm){")
lg=R(lg,"if(g.jamAt&&!jamDone&&p>g.jamAt&&!car&&!tr&&noX){","if(g.jamAt&&!jamDone&&p>g.jamAt&&!car&&!tr&&noX&&!mm){")
lg=R(lg,"&&!car&&!tr&&noX){if(endless)nextTurn=legT+rnd(20,30);","&&!car&&!tr&&noX&&!mm){if(endless)nextTurn=legT+rnd(20,30);")
lg=R(lg,"case'bay':case'ped':case'snm':break;","case'bay':case'ped':case'snm':case'mam':break;")
lg=R(lg,"  if(e.t==='kid'&&!e.thrown){e.thrown=1;","  if(e.t==='mam'&&e.ph>0)pop(e.x,e.y-110,'Гамарджоба, брат!');\n  if(e.t==='kid'&&!e.thrown){e.thrown=1;")
tl=R(tl,"const DR2={","""function mamDraw(e){const run=e.ph===1||e.ph===3,s=Math.sin(T*(run?17:9)),j=e.ph===2?Math.abs(Math.sin(T*7))*3.5:0;x.scale(1.75,1.75);O(2,5,9.5,'rgba(12,18,45,.32)',7);x.translate(0,-j);x.rotate(e.ph===2||e.ph===0?Math.PI:Math.PI/2);
 O(-3.2,s*5.5,2.7,'#22252F',4.2);O(3.2,-s*5.5,2.7,'#22252F',4.2);
 const lx=-13,ly=-7+s*3.5,rx=13,ry=-7-s*3.5;P('M-7 0 L'+lx+' '+ly+' M7 0 L'+rx+' '+ry,0,'#C7392F',4);
 O(0,0,8.8,RG(-2,-2,1,10,'#F0655A','#C7392F'),6.2);R(-4,-5,8,10,2,'rgba(255,255,255,.9)');
 P('M'+(lx-1)+' '+(ly+5)+' L'+(lx-5)+' '+(ly-24),0,'#C9CFD8',1.5);for(let i=0;i<4;i++){const u=.28+i*.19,a=lx-1-4*u,b=ly+5-29*u;R(a-3.2,b-2.4,6.4,4.8,1.6,i%2?'#C9553A':'#8E2F22');if(i<3)O(a-.7,b-3.6,1.5,'#F7FAFD',1)}O(lx,ly,2.4,'#E8B48C');
 R(rx-1.9,ry-4,3.8,8,1.3,LG(rx-2,0,rx+2,0,'#155C37','#2F9A62','#155C37'));R(rx-.9,ry-8,1.8,4.6,.8,'#1F7A4A');R(rx-1.1,ry-8.8,2.2,1.5,.6,'#FFC93C');R(rx-1.9,ry+1.6,3.8,2,0,'#F4F6FB');O(rx,ry-.4,2.5,'#E8B48C',2);
 O(0,1.2,4.9,'#1B1E28',4.1);O(0,-1.5,3.8,'#E8B48C',3);P('M-2.6 -3.2 q2.6 -1.6 5.2 0',0,'#1B1E28',1.5)}
const DR2={mam:e=>{x.save();mamDraw(e);x.restore();if(e.ph===1||e.ph===2){const w=206,a=Math.max(8-e.x,Math.min(W-w-8-e.x,-w/2)),k=Math.min(1,(e.t0=(e.t0||0)+.12));x.save();x.translate(0,-74);x.scale(k,k);shOn(.35,8);R(a,-50,w,50,14,'#fff');x.restore();poly([[-9,-2],[9,-2],[0,12]],'#fff');x.fillStyle='#1B2140';x.font='800 15px Rubik,sans-serif';x.textAlign='center';x.fillText('Едем ко мне,',a+w/2,-29);x.fillText('берите Никитоса!',a+w/2,-11);x.restore()}},""")
tl=R(tl,"'snm','ped','kid','car','cour','tram'])","'snm','ped','kid','car','cour','tram','mam'])")
tl=R(tl,"const STP={","const STP={mamuka:()=>{x.scale(1.05,1.05);x.translate(0,4);mamDraw({ph:2})},")
tl=R(tl,"window.__g={","window.__g={mam(){ents.push({t:'mam',x:24,y:-90,ph:0,t0:0})},")

# ---------- v10: roadworks obstacle, Mamuka photo and look
a=mid.index('function cone(){');b=mid.index('function coin(){')
mid=mid[:a]+"""function cone(){shOn(.4,6);R(-27,-17,54,36,6,'#1B1E28');x.restore();R(-27,-17,54,36,6,RG(0,0,4,34,'#0E1016','#23262F','#3A3F4C'));
 for(let i=0;i<26;i++)O(rnd(-23,23),rnd(-13,15),rnd(.8,2),i%2?'#5C6472':'#8A93A1');O(14,-4,9,'#6F7786',6);O(12,-6,6,'#8A93A1',4);
 for(const y of[-27,19]){x.save();x.shadowColor='rgba(12,18,45,.45)';x.shadowBlur=4*SC;x.shadowOffsetY=3*SC;R(-31,y,62,10,2.5,'#F7FAFD');x.restore();x.save();x.beginPath();x.roundRect(-31,y,62,10,2.5);x.clip();x.fillStyle='#E0483D';for(let a=-40;a<40;a+=14){x.beginPath();x.moveTo(a,y+10);x.lineTo(a+7,y+10);x.lineTo(a+13,y);x.lineTo(a+6,y);x.fill()}x.restore();R(-31,y+3,3,9,1,'#5C6472');R(28,y+3,3,9,1,'#5C6472')}
 for(const a of[-33,33]){O(a+1,2,5.5,'rgba(12,18,45,.3)');O(a,0,5.5,RG(a-1,-1,1,6,'#FF9A4A','#F26A12'));O(a,0,3.4,'#F4F6FB');O(a,0,1.8,'#F26A12')}}
"""+mid[b:]
mid=R(mid,"cone:()=>spr('cone',76,50,cone),","cone:()=>{spr('cone',96,84,cone);const k=T*3%1<.5;for(const[a,b]of[[-28,-22],[28,24]]){x.fillStyle=RG(a,b,1,11,'rgba(255,176,32,'+(k?.9:.25)+')','rgba(255,176,32,0)');x.fillRect(a-11,b-11,22,22);O(a,b,2.6,k?'#FFD24D':'#B38600')}},")
lg=R(lg,"cone:['Конус сам виноват','Ремонт дороги, а чинить теперь бусик'],","cone:['Забор сам выскочил','Ремонт дороги, а чинить теперь бусик','Они копают, а виноват я'],")
tl=R(tl,"O(0,0,8.8,RG(-2,-2,1,10,'#F0655A','#C7392F'),6.2);R(-4,-5,8,10,2,'rgba(255,255,255,.9)');","O(0,0,8.8,RG(-2,-2,1,10,'#C9D0DA','#8F98A6'),6.2);")
tl=R(tl,"P('M-7 0 L'+lx+' '+ly+' M7 0 L'+rx+' '+ry,0,'#C7392F',4);","P('M-7 0 L'+lx+' '+ly+' M7 0 L'+rx+' '+ry,0,'#9AA3B0',4);")
tl=R(tl,"O(0,1.2,4.9,'#1B1E28',4.1);O(0,-1.5,3.8,'#E8B48C',3);P('M-2.6 -3.2 q2.6 -1.6 5.2 0',0,'#1B1E28',1.5)}","O(0,1.2,4.9,'#A9B1BD',4.1);O(0,-1.5,3.8,'#E8B48C',3);P('M-3 -2.6 q3 -3.4 6 0',0,'#C9CFD8',2.2)}")
tl=R(tl,"const DR2={mam:e=>{","const mamI=new Image();mamI.src='MAMSRC';\nconst DR2={mam:e=>{")
tl=R(tl,"const w=206,a=Math.max(8-e.x,Math.min(W-w-8-e.x,-w/2))","const w=236,a=Math.max(8-e.x,Math.min(W-w-8-e.x,-w/2))")
tl=R(tl,"x.fillText('Едем ко мне,',a+w/2,-29);x.fillText('берите Никитоса!',a+w/2,-11);x.restore()}},","x.fillText('Едем ко мне,',a+w/2+22,-29);x.fillText('берите Никитоса!',a+w/2+22,-11);if(mamI.complete&&mamI.naturalWidth){x.beginPath();x.arc(a+29,-25,19,0,7);x.clip();x.drawImage(mamI,a+10,-44,38,38)}x.restore()}},")

# ---------- v11: Mamuka guaranteed in the first leg
lg=R(lg,"mamAt:i===ml?rnd(.3,.56):0,","mamAt:i===0?rnd(.24,.3):i===ml?rnd(.3,.5):0,")
lg=R(lg,"ml=Math.random()*3|0;","ml=Math.random()<.5?1+(Math.random()*2|0):-1;")
lg=R(lg,"carT-=dt;if(carT<=0&&!tr&&!car&&!cr&&!mm&&jam<=0&&","const mw=!endless&&g.mamAt&&!mamDone&&p>g.mamAt-.05;\n carT-=dt;if(carT<=0&&!mw&&!tr&&!car&&!cr&&!mm&&jam<=0&&")

# ---------- v12: new van, 2.5D world, cinematic animation pack
lg=R(lg,"pedT=1,fwT=0;","pedT=1,fwT=0,cine=0,cineIn=0,introNS=0,pitch=0,pSpeed=0,lastTurn=-9,slowT=0,flashW=0,zoom=1,handM=0,handA=0,handB=0;")
lg=R(lg,"mode='play';show('');hud();music(0);ignition();","slowT=0;zoom=1;pitch=0;mode='play';show('');hud();music(0);if(i===0){cine=2.7;cineIn=0;intro=0;introNS=1}else{introNS=0;ignition()}")
lg=R(lg," if(intro>0)intro-=dt;const iu=Math.max(0,intro/1.5);voff=280*iu*iu;const vy=vanY();",""" if(cine>0){cine-=dt;speed=0;voff=0;if(cine<.6&&!cineIn){cineIn=1;beep(140,.08,'square',.07);setTimeout(ignition,160)}drift(dt);hud();if(cine<=0)intro=1.3;return}
 if(intro>0)intro-=dt;const iu=Math.max(0,intro/1.5);voff=introNS?0:280*iu*iu;const vy=vanY();""")
lg=R(lg,"const d=speed*dt;off+=d;rowAcc+=d;gap=290-40*p;","const d=speed*dt;off+=d;rowAcc+=d;gap=290-40*p;pitch+=(Math.max(-1,Math.min(1,(speed-pSpeed)/Math.max(dt,.001)*.003))-pitch)*Math.min(1,dt*7);pSpeed=speed;if(sus===1&&Math.random()<dt*14)parts.push({k:'smoke',x:vx+rnd(-9,9),y:vy-68,vx:rnd(-14,14),vy:30,t:.9,r:rnd(3,6)});")
lg=R(lg,"  default:if(e.done)break;\n","  default:if(e.done)break;\n   if(!e.nm&&dy<24&&dx>=36&&dx<74&&T-lastTurn<.6){e.nm=1;nearMiss()}\n")
lg=R(lg,"if(!e.done){const hl=e.vt==='car'?108:134;","if(!e.done&&!e.nm&&dy<50&&dx>=44&&dx<82&&T-lastTurn<.6){e.nm=1;nearMiss()}if(!e.done){const hl=e.vt==='car'?108:134;")
lg=R(lg,"function scatter(e){","function nearMiss(){slowT=.55;flashW=.3;coins+=3*mult;ls.coins+=3*mult;ls.near=(ls.near||0)+1;addCombo();award('close');pop(vx,vanY()-120,'Впритирку! +'+3*mult);noise(.5,2400,500,.12,1.2);tone(900,300,.5,'sine',.05)}\nfunction confetti(n){const e=$('end');e.querySelectorAll('.cf').forEach(c=>c.remove());for(let i=0;i<n*7;i++){const c=document.createElement('i');c.className='cf';c.style.cssText='left:'+rnd(2,96).toFixed(1)+'%;background:'+pick(['#FFC93C','#E0483D','#4FD08A','#5FB4FF','#fff'])+';animation-delay:'+rnd(0,1.4).toFixed(2)+'s';e.appendChild(c)}}\nfunction scatter(e){")
lg=R(lg,"['kyiv','10 км до Киева']","['close','Впритирку'],['kyiv','10 км до Киева']")
lg=R(lg,"c.push({t:'Найди курьера Bolt или Rocket',f:()=>ls.rare});","c.push({t:'Найди курьера Bolt или Rocket',f:()=>ls.rare},{t:'Проскочи впритирку мимо препятствия',f:()=>ls.near});")
lg=R(lg,"shake-=dt;skid-=dt;mag-=dt;ring-=dt;honkCd-=dt;splat-=dt;flash-=dt;bounce-=dt}","shake-=dt;skid-=dt;mag-=dt;ring-=dt;honkCd-=dt;splat-=dt;flash-=dt;bounce-=dt;flashW-=dt;handM-=dt;handB-=dt}")
lg=R(lg,"honkCd=.35;honks++;ring=.45;","honkCd=.35;honks++;ring=.45;handB=.8;")
lg=R(lg,"if(!fin){toast('★ '+m.t);tune([880,1320])}","if(!fin){toast('★ '+m.t);tune([880,1320]);fly.push({x:vx,y:vanY()-110,t:0,k:'star',tx:213+i*22,ty:98})}")
lg=R(lg,"if(leg===RUN.length-1){fwT=2.4;say('m','Бабу, салют!')}","if(leg===RUN.length-1){fwT=3.6;say('m','Бабу, салют!');ents.push({t:'nana',x:12,y:vanY()-30,w:0})}")
lg=R(lg,"(leg===RUN.length-1?2.8:1.2)","(leg===RUN.length-1?4.4:1.2)")
lg=R(lg," drift(dt);hud();if(park.stop){park.t2+=dt;"," const nn=ents.find(e=>e.t==='nana');if(nn){nn.w+=dt;if(nn.x<60)nn.x+=64*dt}\n drift(dt);hud();if(park.stop){park.t2+=dt;")
lg=R(lg,"mm.x=vx;mm.ph=2;mm.w=6;","mm.x=vx;mm.ph=2;mm.w=6;burst(mm.x,mm.y+12,'spray',12,150);")
lg=R(lg," show('end');setTimeout(()=>tune([523,659,784,1047]"," show('end');if(tot>=5)confetti(tot);setTimeout(()=>tune([523,659,784,1047]")
lg=R(lg,"d.className='st'+(has?' has':'');","d.className='st'+(has?' has':'');d.style.animationDelay=i*35+'ms';")
tl=R(tl,"if(b){b.hit=true;","if(b){b.hit=true;handM=.7;handA=Math.atan2(b.y-vanY(),b.x-vx);")
tl=R(tl,"if(n!==lane){lane=n;","if(n!==lane){lane=n;lastTurn=T;")
tl=R(tl,"if(mode!=='play'||skid>0||turnA||intro>.4)return;","if(mode!=='play'||skid>0||turnA||intro>.4||cine>0)return;")
tl=R(tl,"T+=dt;if(mode==='play')step(dt);engUp();draw();","T+=dt;slowT-=dt;const mz=ents.some(e=>e.t==='mam'&&(e.ph===1||e.ph===2));zoom+=((1+(mz?.1:0)+(slowT>0?.06:0))-zoom)*Math.min(1,dt*5);if(mode==='play')step(dt*(slowT>0?.35:1));engUp();draw();")
tl=R(tl,"clean:()=>{x.scale(.42,.42);van()}","clean:()=>{x.scale(.36,.36);van()},close:()=>txt('1 см','#FFC93C',19)")
tl=R(tl," cour:e=>{x.rotate(Math.sin(T*7+e.x)*.05);courier(e)},"," cour:e=>{const k=Math.sin(T*11+e.x),s=e.s;if(e.k!=='scoot'){O(-6*s,k*5*s,2.4*s,'#22252F',3.4*s);O(6*s,-k*5*s,2.4*s,'#22252F',3.4*s)}x.save();x.rotate(Math.sin(T*7+e.x)*.05);courier(e);x.restore();if(e.hit){const w=Math.sin(T*14)*5;P('M'+(11*s)+' '+(-8*s)+' L'+(21*s)+' '+((-17+w)*s),0,'#178A66',3.2*s);O(21*s,(-17+w)*s,2.7*s,'#F0C29E')}},\n nana:nanaDraw,")
tl=R(tl,"P('M'+(lx-1)+' '+(ly+5)+' L'","x.save();x.translate(lx,ly);x.rotate(s*.22);x.translate(-lx,-ly);P('M'+(lx-1)+' '+(ly+5)+' L'")
tl=R(tl,"O(lx,ly,2.4,'#E8B48C');","x.restore();O(lx,ly,2.4,'#E8B48C');")
tl=R(tl,"'cour','tram','mam'])","'cour','tram','mam','nana'])")
tl=R(tl,"function mamDraw(e){","""function nanaDraw(e){const walk=e.x<60,s=Math.sin(T*(walk?11:9));x.save();x.scale(1.55,1.55);O(2,4,8.5,'rgba(12,18,45,.3)',6.5);x.rotate(Math.PI/2);
 if(walk){O(-3,s*4.5,2.5,'#22252F',3.8);O(3,-s*4.5,2.5,'#22252F',3.8)}
 const ay=walk?-4+s*3:-9+s*5;P('M-7 0 L-12 '+ay+' M7 0 L12 '+(walk?-4-s*3:-3),0,'#7A46C4',3.6);O(-12,ay,2.3,'#F0C29E');O(0,0,8,RG(-2,-2,1,9,'#A77BFF','#7A46C4'),6);O(0,1.3,4.8,'#5C6472',4);O(0,-1.4,3.6,'#F0C29E',2.9);x.restore();
 if(e.w>1.1){const w=118,a=8-e.x;x.save();x.translate(0,-66);shOn(.35,8);R(a,-46,w,46,12,'#fff');x.restore();poly([[-6,-2],[8,-2],[1,10]],'#fff');x.fillStyle='#1B2140';x.font='800 14px Rubik,sans-serif';x.textAlign='center';x.fillText('С приездом!',a+w/2,-27);x.fillText('Ужин готов',a+w/2,-10);x.restore()}}
function vanDraw(g){const vy=vanY(),steer=Math.max(-.45,Math.min(.45,(LANES[lane]-vx)*.02)),dmg=sus===1&&mode==='play';
 x.save();x.translate(vx,vy+(speed>0?Math.sin(T*33)*.45:0)-pitch*3);x.rotate(tilt+(dmg?Math.sin(T*9)*.012:0));if(bounce>0){const b=1+Math.sin(bounce*34)*.06*bounce/.35;x.scale(b,2-b)}x.scale(1,1-Math.abs(pitch)*.025);
 for(const[a,b,f]of[[-30,-50,1],[30,-50,1],[-30,46,0],[30,46,0]]){x.save();x.translate(a,b);if(f)x.rotate(steer);R(-3.6,-12,7.2,24,3,'#0E1016');x.restore()}
 if(handB>0){x.save();x.translate(-29,-27);x.rotate(Math.PI-.25+Math.sin(T*18)*.35);P('M0 0 L15 0',0,'#2F6FDE',5);O(17.5,0,3.2,'#E8B48C');x.restore()}
 if(handM>0){const lf=Math.cos(handA)<0;x.save();x.translate(lf?-29:29,-24);x.rotate(handA-tilt);P('M0 0 L15 0',0,'#19B5A5',4.6);O(17.5,0,2.9,'#F0C29E');x.restore()}
 spr('van',130,200,van);
 if(g.snow>30){x.strokeStyle='#0E1016';x.lineWidth=1.7;x.lineCap='round';for(const px of[-13,5]){const a=-1.25+Math.sin(T*4.5)*.7;x.beginPath();x.moveTo(px,-17);x.lineTo(px+Math.cos(a)*18,-17+Math.sin(a)*18);x.stroke()}}
 if(mode==='play'&&(pitch<-.22||speed<1&&cine<=0)){x.fillStyle=RG(0,70,2,32,'rgba(255,50,35,.65)','rgba(255,50,35,0)');x.fillRect(-42,48,84,56)}
 if(dmg&&T*2.4%1<.5)for(const[a,b]of[[-26,-71],[26,-71],[-27,69],[27,69]]){x.fillStyle=RG(a,b,1,14,'rgba(255,170,30,.95)','rgba(255,170,30,0)');x.fillRect(a-14,b-14,28,28)}
 x.restore()}
function mamDraw(e){""")
a=tl.index("  x.save();x.translate(vx,vy+(speed>0?");b=tl.index(" for(const q of parts){const a=Math.min(1,q.t*2.5);")
tl=tl[:a]+"  vanDraw(g)}\n"+tl[b:]
tl=R(tl,"x.save();x.translate(vx,vy);x.rotate(tilt);spr('van',130,200,van);x.restore()}","vanDraw(g)}")
tl=R(tl," if(g.dusk){x.fillStyle='rgba(30,34,105,'",""" if(cine>.6){const u=Math.min(1,(2.7-cine)/1.95),kx=34+(vx-70)*u,ky=vy-80+56*u;x.save();x.translate(kx,ky);x.scale(1.4,1.4);x.rotate(-.9);pedDraw({v:1,ph:0,c:'#19B5A5',h:'#6B4A32'});x.restore()}
 if(!g.dusk)for(let i=0;i<16;i++){const tw=Math.sin(T*2.6+i*1.7);if(tw>.5){const a=i%2?6+(i*37)%36:(kind==='yard'?354+(i*29)%32:8+(i*31)%34),b=((i*131)+off)%(H+40)-20;x.globalAlpha=(tw-.5)*2;star(a,b,3.4,4,.3,0,'#fff');x.globalAlpha=1}}
 if(leg===0&&!g.dusk&&!g.endless){x.fillStyle='rgba(255,190,150,'+(.045*(1-Math.min(1,legT/g.dur))).toFixed(3)+')';x.fillRect(-EX,-MT,W+2*EX,H+MT)}
 if(g.dusk){x.fillStyle='rgba(30,34,105,'""")
tl=R(tl,"x.fillRect(-EX,-MT,W+2*EX,H+MT);lights()}}","x.fillRect(-EX,-MT,W+2*EX,H+MT);lights();if(bg.win)for(const o of[off%TH-TH,off%TH])for(const[a,b]of bg.win){const y=o+b;if(y<-20||y>H+20)continue;x.fillStyle=RG(a+2.5,y+3,1,17,'rgba(255,214,130,.55)','rgba(255,214,130,0)');x.fillRect(a-15,y-14,35,34);R(a,y,5,6,1,'#FFD98A')}}}")
tl=R(tl,"x.translate((Math.random()-.5)*9*shake/.35,(Math.random()-.5)*9*shake/.35);\n scene(!!turnA);","x.translate((Math.random()-.5)*9*shake/.35,(Math.random()-.5)*9*shake/.35);if(zoom>1.002){const cy=vy-150;x.translate(vx,cy);x.scale(zoom,zoom);x.translate(-vx,-cy)}\n scene(!!turnA);")
tl=R(tl,"for(const q of fly){const u=q.t,e=u*u*(3-2*u),a=q.x+(W-48-q.x)*e,b=q.y+(60-q.y)*e-Math.sin(u*3.14)*60;x.save();x.translate(a,b);x.scale(1-.45*u,1-.45*u);spr('coin',40,40,coin);x.restore()}","for(const q of fly){const u=q.t,e=u*u*(3-2*u),tx=q.tx||W-48,ty=q.ty||60,a=q.x+(tx-q.x)*e,b=q.y+(ty-q.y)*e-Math.sin(u*3.14)*60;x.save();x.translate(a,b);if(q.k==='star')star(0,0,16-7*u,5,.45,u*9,'#FFC93C');else{x.scale(1-.45*u,1-.45*u);spr('coin',40,40,coin)}x.restore()}")
tl=R(tl," for(const q of pops){const w=x.measureText(q.s).width+24,k="," if(flashW>0){x.fillStyle='rgba(255,255,255,'+Math.min(.22,flashW*.8).toFixed(2)+')';x.fillRect(0,0,W,H)}\n for(const q of pops){const w=x.measureText(q.s).width+24,k=")
tl=R(tl,"  else if(q.k==='hat'){","  else if(q.k==='smoke')O(q.x,q.y,q.r+(.9-q.t)*10,'rgba(40,44,56,'+(a*.45).toFixed(2)+')')\n  else if(q.k==='hat'){")
a=mid.index('function van(){');b=mid.index('const DRAW=')
mid=mid[:a]+"""function van(){const body='M-22 -75 Q0 -80 22 -75 Q29 -72 29 -60 L30 62 Q30 75 20 75 L-20 75 Q-30 75 -30 62 L-29 -60 Q-29 -72 -22 -75 Z';
 shOn(.55,12);P(body,'#8D96A4');x.restore();
 P('M-29 -38 l-8 -2 q-3 0 -3 4 v3 q0 3 3 3 l8 -2 z M29 -38 l8 -2 q3 0 3 4 v3 q0 3 -3 3 l-8 -2 z','#6F7887','#4C5462',1);
 P(body,LG(-30,0,30,0,'#5A6371','#99A2AF','#D0D6DE','#F0F2F5','#D0D6DE','#99A2AF','#566070'),'#454D5A',1.4);
 P('M-23 -76 Q0 -81 23 -76 L24 -71 Q0 -77 -24 -71 Z','#343A48');R(-10,-76.5,20,3.2,1.6,'#1B1E28');
 x.save();x.shadowColor='rgba(255,236,170,.95)';x.shadowBlur=6*SC;P('M-27 -68 q1 -6 10 -7 l1 4 q-7 1 -9 5 z','#FFF6D0');P('M27 -68 q-1 -6 -10 -7 l-1 4 q7 1 9 5 z','#FFF6D0');x.restore();
 P('M-25.5 -65 Q0 -72 25.5 -65 L26.5 -44 Q0 -50 -26.5 -44 Z',LG(0,-72,0,-44,'#EAEDF2','#B1B9C6'));P('M-10 -68 L-12 -47 M10 -68 L12 -47',0,'rgba(90,100,116,.45)',1);P('M-20 -61 q10 -5 22 -6',0,'rgba(255,255,255,.75)',2.2);
 P('M-26.5 -42 Q0 -49 26.5 -42 L22 -16 Q0 -21 -22 -16 Z',LG(0,-48,0,-16,'#182A40','#44719F','#9CC9EC'),'#1E3148',1.2);
 O(-11,-27,5.6,'#E8B48C');P('M-16 -27 q0 -5 3 -7 M-6 -27 q0 -5 -3 -7',0,'#B9BEC8',1.6);O(2,-26,4.3,'#6B4A32');O(12,-27,4.3,'#3A2A22');
 P('M-23 -40 Q-12 -44 -2 -45 L-8 -18 Q-15 -18 -19.5 -16.5 Z','rgba(255,255,255,.26)');P('M8 -45 l7 1 l-5 26 l-6 -1 z','rgba(255,255,255,.13)');
 P('M-26.5 -42 L-22 -16 M26.5 -42 L22 -16',0,'#343A48',2.4);R(-29,-36,3,20,1.5,'#182A40');R(26,-36,3,20,1.5,'#182A40');
 P('M-23 -13 Q0 -17 23 -13 L25 60 Q0 65 -25 60 Z',LG(-25,0,25,0,'#858E9C','#C0C7D1','#E8ECF1','#F8FAFC','#E8ECF1','#C0C7D1','#808998'));
 P('M-17 2 h34 M-18 16 h36 M-18 30 h36 M-18 44 h36',0,'rgba(105,115,132,.55)',1.4);P('M-17 3.6 h34 M-18 17.6 h36 M-18 31.6 h36 M-18 45.6 h36',0,'rgba(255,255,255,.5)',1);
 P('M-24 -13 L-25.5 60 M24 -13 L25.5 60',0,'rgba(70,80,96,.5)',1);P('M27.6 -8 V28',0,'#454D5A',1.2);R(26.4,6,2.4,6,1,'#2A2F3D');
 P('M-20 -8 q10 -3 20 -1 q-3 9 -12 8 q-8 2 -8 -7 z M4 52 q10 -4 18 2 q-2 6 -11 5 q-7 1 -7 -7 z M8 -7 q7 -2 12 2 q-1 5 -7 4 z','rgba(255,255,255,.9)');
 P('M-22 63 Q0 67 22 63 L23 70 Q0 73 -23 70 Z',LG(0,63,0,72,'#7FB2DC','#23395A'),'#1E3148',1);
 x.save();x.shadowColor='rgba(255,60,40,.8)';x.shadowBlur=4*SC;R(-29.5,63,5,10,2,'#E0362B');R(24.5,63,5,10,2,'#E0362B');x.restore();
 P('M-24 74 h48 q3 0 3 2.5 q0 2 -8 2 h-38 q-8 0 -8 -2 q0 -2.5 3 -2.5 z','#343A48');R(-8,75,16,3,1,'#F7F7F4')}
"""+mid[b:]
a=mid.index('function house(');b=mid.index('function snowman(')
mid=mid[:a]+"""let WN=[];
function house(a,b,w,h,c){const cx=a+w/2,i=2,t=b+i,bt=b+h-i,l=a+i,r=a+w-i,k=w*.42;shOn(.5,15);R(a,b,w,h+13,3,'#5C6472');x.restore();
 R(a,b+h-4,w,17,2,LG(0,b+h,0,b+h+13,'#D3D9E3','#98A1B2'));R(a,b+h+10.5,w,2.5,1,'#636B7A');R(a+w-1,b+8,5,h+5,1.5,LG(a+w-1,0,a+w+4,0,'#8D96A8','#6F7786'));
 for(let j=0;j<3;j++){const wx=a+5+j*((w-15)/2);R(wx-1,b+h+1,7,8,1,'#F4F6FB');R(wx,b+h+2,5,6,1,'#27344E');WN.push([wx,b+h+2])}
 poly([[l,t],[cx,t+k],[cx,bt-k],[l,bt]],'#FBFDFF');poly([[r,t],[cx,t+k],[cx,bt-k],[r,bt]],'#C2CFE4');poly([[l,t],[r,t],[cx,t+k]],'#E8EEF8');poly([[l,bt],[r,bt],[cx,bt-k]],'#D3DDED');
 x.strokeStyle=c;x.globalAlpha=.4;x.lineWidth=1;for(let y=t+k;y<bt-k;y+=9){x.beginPath();x.moveTo(l+2,y);x.lineTo(cx-2,y+2);x.moveTo(r-2,y);x.lineTo(cx+2,y+2);x.stroke()}x.globalAlpha=1;
 x.strokeStyle='rgba(105,120,152,.65)';x.lineWidth=1.2;x.beginPath();x.moveTo(cx,t+k);x.lineTo(cx,bt-k);x.moveTo(l,t);x.lineTo(cx,t+k);x.lineTo(r,t);x.moveTo(l,bt);x.lineTo(cx,bt-k);x.lineTo(r,bt);x.stroke();
 x.strokeStyle=c;x.lineWidth=2.5;x.strokeRect(a+1.2,b+1.2,w-2.4,h-2.4);
 R(cx+4,b+31,9,9,1,'rgba(40,50,85,.35)');R(cx+2,b+28,9,9,1.5,'#6F7786');R(cx+4,b+30,5,5,1,'#1B1E28');R(cx+1,b+27,11,2.5,1,'#F7FAFD')}
"""+mid[b:]
mid=R(mid," bg.ch=[];\n"," bg.ch=[];WN=[];\n")
mid=R(mid," x=o;return bg}\nfunction getBG"," bg.win=WN;x=o;return bg}\nfunction getBG")
mid=R(mid," for(let y=0;y<TH;y+=7){O(71+rnd(0,4),y,rnd(2,6),'rgba(244,248,252,.9)',rnd(3,7));"," x.fillStyle=LG(70,0,84,0,'rgba(0,0,0,.3)','rgba(0,0,0,0)');x.fillRect(70,0,14,TH);x.fillStyle=LG(306,0,320,0,'rgba(0,0,0,0)','rgba(0,0,0,.3)');x.fillRect(306,0,14,TH);\n for(let y=0;y<TH;y+=7){O(74+rnd(0,4),y+2,rnd(2,6),'rgba(40,50,80,.3)',rnd(3,7));O(316-rnd(0,4),y+2,rnd(2,6),'rgba(40,50,80,.3)',rnd(3,7))}\n for(let y=0;y<TH;y+=7){O(71+rnd(0,4),y,rnd(2,6),'rgba(244,248,252,.9)',rnd(3,7));")
mid=R(mid,"x.fillRect(a-95,b-95,190,190);O(a,b,3.2,'#FFF6D0')}","x.fillRect(a-95,b-95,190,190);x.fillStyle=LG(0,b-70,0,b+70,'rgba(255,226,150,0)','rgba(255,226,150,.2)','rgba(255,226,150,0)');x.fillRect(a+d*34,b-70,9,140);O(a,b,3.2,'#FFF6D0')}")
tl=R(tl,"y:-90,ph:0,t0:0})},call,","y:-90,ph:0,t0:0})},call,nearMiss,")

# ---------- v13: remove Lasha
import re as _re
lg,_n=_re.subn(r"\n? ?\['l','Лаша',.*?\]\],","",lg)
assert _n==3,_n
lg=R(lg,"l:av('Л','#2F6FDE'),","")
lg=R(lg,", Дарья и Нино ждут, Лаша с Аней тоже будут.",", Дарья и Нино ждут.")
assert 'Лаш' not in lg and 'Дзо' not in lg and 'Лаш' not in tl and 'Дзо' not in tl

# ---------- v14: visit to Mamuka's yard, respectful Mamuka (no bottle, no skewer on the road)
out=head+lg+'\n'+mid+tl
import re as _re2
a=out.index(" x.save();x.translate(lx,ly);x.rotate(s*.22)");b_=out.index(" O(0,1.2,4.9,'#A9B1BD',4.1)",a)
out=out[:a]+" O(lx,ly,2.6,'#E8B48C');O(rx,ry,2.6,'#E8B48C');\n"+out[b_:]
out=R(out,"['mamuka','Мамука с шампуром']","['mamuka','Дядя Мамука']")
out=R(out,"'+10 Шашлык в дорогу'","'+10 Мамука зовёт в гости'")
out=R(out,"say('b','Это Мамуке на шашлык')","say('b','Это на гостинцы Мамуке')")
out=R(out,"['d','Дарья','Мамука третий раз переворачивает мясо, приезжайте',['a','Дарья, держите его, мы скоро']]","['d','Дарья','Стол накрыт, ждём только вас',['a','Дарья, уже едем']]")
out=R(out,"['kyiv','10 км до Киева']]","['kyiv','10 км до Киева'],['bbq','В гостях у Мамуки'],['chef','Мастер мангала']]")
out=R(out,"kyiv:()=>{","bbq:()=>{poly([[-26,2],[0,-20],[26,2]],'#8C3540');R(-20,2,40,24,2,'#D2CCDC');R(-5,10,10,16,1,'#3F4B86');R(8,8,8,8,1,'#FFD27A');P('M-27 1 L0 -21 L27 1',0,'#EEF3FB',5)},chef:()=>{x.rotate(.6);x.scale(.42,.42);x.translate(0,-62);bqSk(.82)},kyiv:()=>{")
out=R(out,"callT=rnd(11,16);mamDone=0;","callT=rnd(11,16);bbqDone=0;bbqTry=0;mamDone=0;")
out=R(out,"function newGame(e){endless=!!e;","function newGame(e){endless=!!e;bbqSeen=0;")
out=R(out,"kids:Math.random()<.6?","bbqAt:i===2?rnd(.42,.5):0,kids:Math.random()<.6?")
out=R(out," if(g.jamAt&&!jamDone"," if(g.bbqAt&&!bbqDone&&p>g.bbqAt&&p<.9&&!car&&!tr&&noX&&jam<=0&&!mm){bbqDone=1;ents.push({t:'cross',x:195,y:-150,dir:1,tg:LANES.length-1,bbq:1});sign(1);$('signT').textContent='К Мамуке на шашлык';duo(['m','Бабу, это же поворот к дяде Мамуке!'],'Заедем, Бушка. Нам в правую полосу')}\n if(g.jamAt&&!jamDone")
out=R(out,"if(tries>=2&&e.y>vy-330","if((tries>=2||e.bbq&&bbqTry)&&e.y>vy-330")
out=R(out,"if(lane===e.tg){startTurn(e);return}","if(lane===e.tg){if(e.bbq){bbqStart();return}startTurn(e);return}")
out=R(out,"e.missed=true;tries++;ls.miss++;sign(0);","e.missed=true;sign(0);if(e.bbq){bbqTry++;bbqDone=0;g.bbqAt=Math.min(.86,p+.05);duo(['m','Бабу, мы проехали дядю Мамуку!'],'Сейчас развернёмся, Бушка');break}tries++;ls.miss++;")
out=R(out,"if(mode==='play')step(dt*(slowT>0?.35:1));","if(mode==='play')step(dt*(slowT>0?.35:1));else if(mode==='bbq'&&bq)bbqStep(dt);")
out=R(out,"function draw(){const vy=vanY(),g=RUN[leg];","function draw(){if(mode==='bbq'&&bq){bbqDraw();return}const vy=vanY(),g=RUN[leg];")
out=R(out,"const turn=d=>{if(mode!=='play'","const turn=d=>{if(mode==='bbq'){bbqTap(-1,-1);return}if(mode!=='play'")
out=R(out,"function honk(){if(mode!=='play'","function honk(){if(mode==='bbq'){bbqTap(-1,-1);return}if(mode!=='play'")
out=R(out,"' Дома ждёт Нана, а Мамука уже звонил: в следующее воскресенье шашлык, Дарья и Нино ждут.'","(bbqSeen?' Дома ждёт Нана. У Мамуки наелись на неделю вперёд, а Никитос так и не признал, что уголь прогорел.':' Дома ждёт Нана, а Мамука уже звонил: в следующее воскресенье ждёт в гости, Дарья и Нино тоже.')")

# ---------- v15: the player chooses where to go
out=R(out,"function brief(i){",r"""const DESTS={
 glob:{n:'Парк Глобы',to:'До парка Глобы',km:4.8,wheel:1,art:0,ds:'Колесо обозрения и лазилки в снегу',stop:['Парк Глобы','Колесо обозрения в снегу, лазилки открыты. Бабу купил билет ещё до того, как Мари успела попросить.']},
 shev:{n:'Парк Шевченко',to:'До парка Шевченко',km:3.1,bridge:1,kind:'river',art:1,ds:'Мост на Монастырский остров и какао',stop:['Парк Шевченко','Дошли до моста на Монастырский остров. Бушка согласилась на одно какао, а выпила два.']},
 mam:{n:'К дяде Мамуке',to:'До дяди Мамуки',km:5.6,mam:1,nearL:'Чувствуете? Дымком пахнет, почти приехали',ds:'Мангал, шашлык и вся семья во дворе',stop:['У дяди Мамуки','Наелись, наговорились, Нино насыпала Мари полные карманы мандаринок. Мамука велел приезжать каждое воскресенье.']},
 nab:{n:'Набережная',to:'До набережной',km:3.7,kind:'river',nearL:'Вон уже Днепр виден, почти приехали',ds:'Замёрзший Днепр, утки и горячий чай',stop:['Набережная','Прошлись вдоль замёрзшего Днепра и покормили уток. Бабу купил чай, Бушка выпила свой и половину его.']},
 ice:{n:'Каток',to:'До катка',km:2.9,nearL:'Слышу музыку с катка, почти приехали',ds:'Коньки, музыка и какао у бортика',stop:['Каток','Мари сделала три круга без падений. Бабу стоял у бортика и держал куртки, шапки и какао.']}};
let destUsed=[];
function destUI(i){const on=!endless&&i<2;$('dH').style.display=$('dP').style.display=on?'':'none';$('dest').style.display=on?'flex':'none';if(!on)return;
 const hasM=!destUsed.includes('mam'),pool=Object.keys(DESTS).filter(k=>!destUsed.includes(k)&&k!=='mam').sort(()=>Math.random()-.5).slice(0,hasM?2:3);if(hasM)pool.splice(Math.random()*3|0,0,'mam');
 const el=$('dest');el.innerHTML='';pool.forEach(k=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML=DESTS[k].n+'<span>'+km(DESTS[k].km)+'</span>';b.addEventListener('click',()=>{selDest(i,k);beep(660,.06,'triangle',.04)});el.appendChild(b)});selDest(i,pool[0])}
function selDest(i,k){const d=DESTS[k],g=RUN[i];Object.assign(g,{wheel:0,bridge:0,mam:0,nearL:'',art:-1},d,{dk:k});
 for(const b of $('dest').children)b.classList.toggle('on',b.dataset.k===k);$('dP').textContent=d.ds;nextMis=mkMis(i);$('stNextH').textContent='Заезд '+(i+1)+'. '+g.to+', '+g.lanes.length+' полосы';$('stNext').innerHTML=misHTML(nextMis)}
function brief(i){""")
out=R(out,"STOPS[i-1][0]","RUN[i-1].stop[0]")
out=R(out,"STOPS[i-1][1]","RUN[i-1].stop[1]")
out=R(out,"$('art0').classList.toggle('h',i!==1);$('art1').classList.toggle('h',i!==2);","$('art0').classList.toggle('h',first||RUN[i-1].art!==0);$('art1').classList.toggle('h',first||RUN[i-1].art!==1);")
out=R(out,"$('stNext').innerHTML=misHTML(nextMis);\n $('bNext').textContent=first?","$('stNext').innerHTML=misHTML(nextMis);destUI(i);\n $('bNext').textContent=first?")
out=R(out,"for(const i of['stResH','stNextH'])$(i).style.display='none'","for(const i of['stResH','stNextH','dH','dP','dest'])$(i).style.display='none'")
out=R(out,"function startLeg(i){const g=RUN[i];","function startLeg(i){const g=RUN[i];if(!endless&&g.dk&&!destUsed.includes(g.dk))destUsed.push(g.dk);")
out=R(out,"endless=!!e;bbqSeen=0;","endless=!!e;bbqSeen=0;destUsed=[];")
out=R(out,"if(leg<RUN.length-1)brief(leg+1);else finish()}","if(leg<RUN.length-1){if(g.mam){bbqAfter=1;bbqStart();return}brief(leg+1)}else finish()}")
out=R(out,"say('b','Мамука, брат! Сначала парк, вечером у тебя')","say('b',RUN[leg].mam?'Мамука, брат! Мы как раз к тебе едем':bbqSeen?'Мамука, брат! Мы только что от тебя, спасибо':'Мамука, брат! Сначала погуляем, потом к тебе')")
out=R(out,"if(g.wheel)say('a','Вон колесо обозрения, почти приехали');","if(g.wheel)say('a','Вон колесо обозрения, почти приехали');else if(g.nearL)say('a',g.nearL);")
out=R(out,"if(g.bbqAt&&!bbqDone&&p>g.bbqAt","if(g.bbqAt&&!bbqDone&&!bbqSeen&&p>g.bbqAt")

# ---------- v16: choose to visit Mamuka right when he runs out
out=R(out,"mm.ph=2;mm.w=6;","mm.ph=2;{const ask=!bbqSeen&&!RUN[leg].mam;mm.w=ask?9:6;mamQ(ask)}")
out=R(out,"'Мамука, брат! Сначала погуляем, потом к тебе'","'Бушка, решай: заедем к дяде Мамуке?'")
out=R(out,"setTimeout(()=>say('a','Никитос работает, заберём по дороге'),3600)","setTimeout(()=>{if(mode==='play')say('a','Никитос работает, заберём по дороге')},3600)")
out=R(out,"mm.ph=3;coins+=10;","mm.ph=3;mamQ(0);coins+=10;")
out=R(out,"if(mode==='play')step(dt*(slowT>0?.35:1));","if(mqOn&&!(mode==='play'&&ents.some(e=>e.t==='mam'&&e.ph===2)))mamQ(0);if(mode==='play')step(dt*(slowT>0?.35:1));")
out=R(out,"['o','Нино','Мари, привези мне мандаринку',['m','Нино, если Бабу не съест']]]","['o','Нино','Мари, привези мне мандаринку',['m','Нино, если Бабу не съест']],['i','Никитос','Мамука уже ставит шампуры? Скажите ему, уголь не прогорел!',['b','Никитос, сам ему скажи, он тебя ждёт']]]")
out=R(out,"pl?.05+Math.min(.03,sp/14000):idle?.014:0","pl?.0095+Math.min(.0055,sp/36000):idle?.004:0")
out=R(out,"pl?Math.min(.05,sp/7000)+(skid>0?.06:0):0","pl?Math.min(.008,sp/22000)+(skid>0?.03:0):0")
# ---------- v20: map chooser, interactive repair
out=R(out,"function destUI(i){","function destUI0(i){")
out=R(out,"function selDest(i,k){","function selDest0(i,k){")
out=R(out,"Через минуту бусик как новый. Ремонт стоил 5 монет.","Тапни по трём поломкам, и бусик как новый. Ремонт стоил 5 монет.")
out=R(out,"$('stRes').innerHTML=$('stNext').innerHTML='';show('stop')}}","$('stRes').innerHTML=$('stNext').innerHTML='';show('stop');fixUI()}}")
out=R(out,"if(pit){pit=false;sus=3;","if(pit){if(fixN<3)return;pit=false;sus=3;")
out=R(out,"function overX(){mode='stop';pit=false;brf=-1;","function overX(){mode='stop';pit=false;brf=-1;$('fix').style.display=$('fixQ').style.display='none';$('bNext').classList.remove('off');")
# ---------- v24: animation pass (wheels, spray, exhaust)
out=R(out,"R(-3.6,-12,7.2,24,3,'#0E1016');x.restore()}","R(-3.6,-12,7.2,24,3,'#0E1016');if(mode!=='title'){const ph=(off*.8)%6;x.fillStyle='rgba(255,255,255,.2)';for(let y=-11+ph;y<9;y+=6)x.fillRect(-3.6,y,7.2,2)}x.restore()}")
out=R(out,"puffT-=dt;if(puffT<=0&&speed>0)","if(speed>150&&Math.random()<dt*(4+speed*.02))for(const a of[-27,27])parts.push({k:'spray',x:vx+a+rnd(-3,3),y:vy+60,vx:a*1.6+rnd(-25,25),vy:rnd(30,120),t:rnd(.2,.4),r:rnd(1.3,2.8)});\n if(intro>0&&intro<1.25&&!introNS)for(const a of[-27,27])parts.push({k:'spray',x:vx+a,y:vy+62,vx:a*3+rnd(-40,40),vy:rnd(120,260),t:rnd(.25,.5),r:rnd(2,4.5)});\n puffT-=dt;if(puffT<=0&&speed>0)")
out=R(out,"case'car':if(e.tl!=null)","case'car':if(e.y>-60&&Math.random()<dt*2.4)parts.push({k:'puff',x:e.x+9,y:e.y+(e.vt==='car'?50:78),vx:rnd(-8,8),vy:36,t:.55});if(e.tl!=null)")
out=R(out,"x.rotate((e.lx-e.x)*.004);","x.rotate((e.lx-e.x)*.004);x.translate(Math.sin(T*33+e.x)*.3,Math.sin(T*27+e.x)*.25);if(e.vt==='car'){const ph=(T*150)%6;x.fillStyle='rgba(255,255,255,.2)';for(const[a,b]of[[-30,-32],[24,-32],[-30,16],[24,16]])for(let y=b+1+ph;y<b+15;y+=6)x.fillRect(a,y,6,2)}")
# ---------- v25: big animation pass
out=R(out,"function startLeg(i){const g=RUN[i];","let irT=9,birdT=8,birds=[];\nfunction startLeg(i){irT=0;const g=RUN[i];")
out=R(out,"last=t;T+=dt;slowT-=dt;","last=t;T+=dt;irT+=dt;slowT-=dt;")
out=R(out,"(slowT>0?.06:0))","(slowT>0?.06:0)+(shake>0?.035:0))")
out=R(out,"sus--;shake=.35;","sus--;shake=.35;{const h=$('hud');h.classList.remove('hit');void h.offsetWidth;h.classList.add('hit')}")
out=R(out,"spr('van',130,200,van);","x.save();x.translate(-steer*5,0);spr('van',130,200,van);if(speed>40){const sy=((T*250)%460)-150;if(sy>-72&&sy<32){x.fillStyle=LG(0,sy,0,sy+38,'rgba(255,255,255,0)','rgba(255,255,255,.2)','rgba(255,255,255,0)');x.fillRect(-25,sy,50,38)}}x.restore();")
out=R(out,"x.save();x.rotate(Math.sin(T*7+e.x)*.05);courier(e);x.restore()","x.save();x.rotate(Math.sin(T*7+e.x)*.05);if(e.hit){const h=1+Math.abs(Math.sin(T*11))*.14;x.scale(h,h)}courier(e);x.restore()")
out=R(out,"spr('coin',40,40,coin)},","spr('coin',40,40,coin);const tw=Math.sin(T*5+e.x+e.y*.07);if(tw>.72)star(6,-7,(tw-.72)*26,4,.3,T*2,'#fff')},")
out=R(out," if(flashW>0){x.fillStyle='rgba(255,255,255,'"," skyFx(g);\n if(flashW>0){x.fillStyle='rgba(255,255,255,'")
assert out.count("x.restore()}\nfunction txt(")==1
out=out.replace("x.restore()}\nfunction txt(","x.restore();irisDraw()}\nfunction txt(")
_bq=open(B+'bbq.js',encoding='utf-8').read()
out=R(out,"home();hud();requestAnimationFrame(frame);","home();hud();requestAnimationFrame(frame);\n"+_bq)
# ---------- v23: the draw loop survives an error and reports it
out=R(out,"function frame(t){","function frame(t){requestAnimationFrame(frame);try{frame0(t)}catch(e){try{x=C.getContext('2d');size()}catch(_){}if(window.__bug)window.__bug(e)}}\nfunction frame0(t){")
out=R(out,"engUp();draw();requestAnimationFrame(frame)}","engUp();draw()}")

# ---------- v21: Babu calls his brother by name
for x,y in [("Мамука, брат! ","Мамука! "),("Мамука, брат, ","Мамука, "),("['k','Мамука','Брат, ","['k','Мамука','Бабу, "),("Мамука: Брат приехал","Мамука: Бабу приехал"),("'Брат, ","'Мамука, ")]:
    assert x in out,x
    out=out.replace(x,y)
out=R(out,"'Гамарджоба, брат!'","'Гамарджоба, Мамука!'")
assert 'Брат' not in out and 'брат' not in out.replace('обратном','')
# ---------- v26: living roadside (road.js): scenery layer with a longer period, skaters, ducks, kiosk, New Year lights
_rd=open(B+'road.js',encoding='utf-8').read()
out=R(out,"home();hud();requestAnimationFrame(frame);","/*road*/"+_rd+"\nhome();hud();requestAnimationFrame(frame);")
out=R(out,"for(let i=0;i<7;i++)tree(i%2?27:18,64+i*128);","")
out=R(out,"for(const e of ents){if(e.t==='cross')crossDraw(e,-EX,W+EX);","rsDraw();for(const e of ents){if(e.t==='cross')crossDraw(e,-EX,W+EX);")
out=R(out,"R(a,y,5,6,1,'#FFD98A')}}}","R(a,y,5,6,1,'#FFD98A')}}rsLights(g)}")
# ---------- v27: stop illustrations for all five destinations and a two-step stop screen (stops.js)
_st=open(B+'stops.js',encoding='utf-8').read()
out=R(out,"/*road*/","/*stops*/"+_st+"\n/*road*/")
out=R(out,"$('art0').classList.toggle('h',first||RUN[i-1].art!==0);$('art1').classList.toggle('h',first||RUN[i-1].art!==1);","artShow(first?'':RUN[i-1].dk||'');")
out=R(out,"for(const i of['art0','art1'])$(i).classList.add('h');","artShow('');",2)
out=R(out," for(const a of['art0','art1'])$(a).classList.add('h');\n","")
out=R(out,"$('bHome').style.display='none';show('stop');if(!first){tune([660,880]);","$('bHome').style.display='none';stPhase(!first&&!endless&&i<2&&RUN[i-1].dk?1:0);show('stop');if(!first){tune([660,880]);")
out=R(out,"$('bNext').onclick=()=>{audio();if(pit){","$('bNext').onclick=()=>{audio();if(stPh===1){stPhase(2);return}if(pit){")
assert 'art0' not in out and 'art1' not in out
# ---------- v28: zoomed-out road. The world is drawn at ZM (0.8) so more road fits on the screen; the yard keeps 1:1.
# XW is the strip of world that opens on each side (the background tile is built that much wider), XM is the current one (0 in the yard).
out=R(out,"let W=390,H=844,S=1,","const ZM=.8,XW=(390/ZM-390)/2;let ZC=1,XM=0,W=390,H=844,S=1,")
out=R(out,"S=r.width/W;H=r.height/S;C.width=r.width*d;C.height=r.height*d;x.setTransform(S*d,0,0,S*d,0,0);",
 "ZC=mode==='bbq'?1:ZM;XM=ZC<1?XW:0;S=r.width/W;H=r.height/S/ZC;C.width=r.width*d;C.height=r.height*d;x.setTransform(S*d*ZC,0,0,S*d*ZC,XM*S*d*ZC,0);")
out=R(out,"const vanY=()=>H-235+voff;","const vw=()=>{if((mode==='bbq'?1:ZM)!==ZC)size()};\nconst vanY=()=>H-235/ZM+voff;")
out=R(out,"voff=introNS?0:280*iu*iu","voff=introNS?0:280/ZM*iu*iu")
out=R(out,"if(mode==='play')step(dt*(slowT>0?.35:1));else if(mode==='bbq'&&bq)bbqStep(dt);engUp();draw()}",
 "vw();if(mode==='play')step(dt*(slowT>0?.35:1));else if(mode==='bbq'&&bq)bbqStep(dt);engUp();vw();draw()}")
# input: screen point -> world point, the same finger target as before
out=R(out,"px=(ev.clientX-r.left)/S,py=(ev.clientY-r.top)/S;\n let b=null,bd=54;","px=(ev.clientX-r.left)/S/ZM-XW,py=(ev.clientY-r.top)/S/ZM;\n let b=null,bd=54/ZM;")
# things that used to hide behind the screen edge
out=R(out,"x:-210,y:-90","x:-210-XW,y:-90")
out=R(out,"mm.x>440","mm.x>440+XW")
out=R(out,"flakes.push({x:Math.random()*W,","flakes.push({x:Math.random()*(W+2*XM)-XM,")
out=R(out,"{q.y=-10;q.x=Math.random()*W}if(q.x<-5)q.x=W+4;if(q.x>W+5)q.x=-4","{q.y=-10;q.x=Math.random()*(W+2*XM)-XM}if(q.x<-XM-5)q.x=W+XM+4;if(q.x>W+XM+5)q.x=-XM-4")
# full-screen fills and the turn snapshot cover the wider view
out=R(out,"x.fillRect(0,0,W,H)","x.fillRect(-XM,0,W+2*XM,H)",6)
out=R(out,"x.fillRect(-EX,-MT,W+2*EX,H+MT)","x.fillRect(-EX-XW,-MT,W+2*EX+2*XW,H+MT)",2)
out=R(out,"const M=520,MT=260;","const M=650,MT=325;")
out=R(out,"const s=Math.min(1.5,SC)","const s=Math.min(1.5,SC)*ZM")
out=R(out,"x.drawImage(bg,0,y,W,TH+.6)","x.drawImage(bg,-XW,y,W+2*XW,TH+.6)")
out=R(out,"crossDraw(e,-EX,W+EX)","crossDraw(e,-EX-XW,W+EX+XW)")
out=R(out,"x.fillRect(350,e.y-12,40,40);x.fillStyle=LG(0,e.y-18,0,e.y+18,'#D5DAE3','#AEB6C4');x.fillRect(324,e.y-18,66,36);x.fillStyle='#5C6AA8';x.fillRect(350,e.y-18,40,3);x.fillRect(350,e.y+15,40,3)",
 "x.fillRect(350,e.y-12,40+XW,40);x.fillStyle=LG(0,e.y-18,0,e.y+18,'#D5DAE3','#AEB6C4');x.fillRect(324,e.y-18,66+XW,36);x.fillStyle='#5C6AA8';x.fillRect(350,e.y-18,40+XW,3);x.fillRect(350,e.y+15,40+XW,3)")
# labels keep their size on the screen
out=R(out,"tx=q.tx||W-48,ty=q.ty||60","tx=(q.tx||W-48)/ZM-XW,ty=(q.ty||60)/ZM")
out=R(out,"x.scale(sc,sc)","x.scale(sc/ZM,sc/ZM)")
out=R(out,"x.translate(0,-74);x.scale(k,k)","x.translate(0,-74);x.scale(k/ZM,k/ZM)")
out=R(out,"x.translate(0,-66);shOn(.35,8)","x.translate(0,-66);x.scale(1/ZM,1/ZM);shOn(.35,8)")
out=R(out,"{const a=Math.max(6,Math.min(294,e.x-45));R(a,e.y-66,90,24,12,'#fff');x.fillStyle='#1B2140';x.font='800 13px Rubik,sans-serif';x.textAlign='center';x.fillText('Тапни меня',a+45,e.y-49)}",
 "{x.save();x.translate(Math.max(51,Math.min(339,e.x)),e.y-54);x.scale(1/ZM,1/ZM);R(-45,-12,90,24,12,'#fff');x.fillStyle='#1B2140';x.font='800 13px Rubik,sans-serif';x.textAlign='center';x.fillText('Тапни меня',0,5);x.restore()}")
out=R(out,"const n=g.snow;x.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<n;i++){const q=flakes[i];x.beginPath();x.arc(q.x,q.y%(H+10),q.r,0,7)","const n=g.snow;x.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<n;i++){const q=flakes[i];x.beginPath();x.arc(q.x,q.y%(H+10),q.r/ZM,0,7)")
# background tile: XW wider on both sides, more snow and firs on the left, snow or river on the right
out=R(out,"bg.width=Math.round(W*SC);bg.height=Math.round(TH*SC);const o=x;x=bg.getContext('2d');x.setTransform(bg.width/W,0,0,bg.height/TH,0,0);\n snowStrip(0,46);",
 "bg.width=Math.round((W+2*XW)*SC);bg.height=Math.round(TH*SC);const o=x;x=bg.getContext('2d');x.setTransform(bg.width/(W+2*XW),0,0,bg.height/TH,XW*bg.width/(W+2*XW),0);\n snowStrip(-XW,46);")
out=R(out,"if(yard)snowStrip(350,390);else{x.fillStyle=LG(350,0,390,0,'#86B4D6','#A9CFEA','#B9DAF0');x.fillRect(350,0,40,TH);",
 "if(yard)snowStrip(350,390+XW);else{x.fillStyle=LG(350,0,390+XW,0,'#86B4D6','#A9CFEA','#B9DAF0');x.fillRect(350,0,40+XW,TH);")
out=R(out,"for(let i=0;i<16;i++)wrapY(rnd(0,TH),30,y=>O(rnd(360,388),y,","for(let i=0;i<34;i++)wrapY(rnd(0,TH),30,y=>O(rnd(360,388+XW),y,")
out=R(out,"for(let i=0;i<22;i++){let a=rnd(354,388),b=rnd(30,TH-30);","for(let i=0;i<46;i++){let a=rnd(354,388+XW),b=rnd(30,TH-30);")
out=R(out,"x.lineTo(Math.max(354,Math.min(390,a)),b)}","x.lineTo(Math.max(354,Math.min(390+XW,a)),b)}")
out=R(out," bg.win=WN;x=o;return bg}",
 " for(const cx of yard?[-XW/2,390+XW/2]:[-XW/2])for(let i=0;i<7;i++){x.save();x.translate(cx+rnd(-5,5),70+i*126+rnd(-24,24));const k=rnd(.6,1);x.scale(k,k);tree(0,0);x.restore()}\n bg.win=WN;x=o;return bg}")
# ---------- v29: boost pads, ramps and snowballs (fun.js)
_fx=open(B+'fun.js',encoding='utf-8').read()
out=R(out,"/*road*/","/*fun*/"+_fx+"\n/*road*/")
out=R(out,"goldAt=rnd(16,46);scootAt=[rnd(12,28),rnd(36,56)];","goldAt=rnd(16,46);scootAt=[rnd(12,28),rnd(36,56)];fxReset();")
out=R(out,"*f*(1-iu*iu);","*f*(1-iu*iu)*fxK();")
out=R(out,"const cr=ents.find(e=>e.t==='cross'&&!e.missed),noX=!ents.some(e=>e.t==='cross');","const cr=ents.find(e=>e.t==='cross'&&!e.missed),noX=!ents.some(e=>e.t==='cross');fxStep(g,!!tr||!noX||!!mm||jam>0);")
out=R(out,"case'cour':case'tram':case'bridge':case'bay':case'ped':case'snm':case'mam':break;","case'bst':case'ramp':case'gun':fxPick(e,dx,dy);break;\n  case'cour':case'tram':case'bridge':case'bay':case'ped':case'snm':case'mam':break;")
out=R(out,"if(dx<44&&dy<hl){e.done=true;bump('car');","if(dx<44&&dy<hl){e.done=true;if(fxSafe(e))break;bump('car');")
out=R(out,"if(near&&dy<78){e.done=true;e.gone=e.t==='cone';","if(near&&dy<78){e.done=true;if(fxSafe(e))break;e.gone=e.t==='cone';")
out=R(out,"case'ice':if(!e.done&&near&&dy<78){e.done=true;ice++;","case'ice':if(!e.done&&near&&dy<78){e.done=true;if(fxSafe(e))break;ice++;")
out=R(out,"shake-=dt;skid-=dt;mag-=dt;","fxT(dt);shake-=dt;skid-=dt;mag-=dt;")
out=R(out,"else sx=ev.clientX});","else if(!fxTap(px,py))sx=ev.clientX});")
out=R(out,"for(const t of['ice','hole','cone','coin','kit',","for(const t of['bst','ramp','ice','hole','cone','coin','kit','gun',")
out=R(out,"x.rotate(tilt+(dmg?Math.sin(T*9)*.012:0));","x.rotate(tilt+(dmg?Math.sin(T*9)*.012:0));fxVan();")
out=R(out,"spr('van',130,200,van);","spr('van',130,200,van);fxRoof();")
out=R(out," scene(!!turnA);"," scene(!!turnA);fxDraw();")
out=R(out,"x.rotate((e.lx-e.x)*.004);","x.rotate(e.ko?e.rot:(e.lx-e.x)*.004);")
out=R(out,"c.push({t:'Найди курьера Bolt или Rocket',f:()=>ls.rare},","c.push({t:'Прыгни с рампы',f:()=>ls.jump},{t:'Разгонись на ускорителе',f:()=>ls.turbo},{t:'Отправь машину в сугроб',f:()=>ls.ko});c.push({t:'Найди курьера Bolt или Rocket',f:()=>ls.rare},")
open(B+'game.js','w',encoding='utf-8').write(out)

print('assembled')
