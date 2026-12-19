const M=520,MT=260;
function pat(){if(!PAT){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#343946';g.fillRect(0,0,128,128);for(let i=0;i<700;i++){g.fillStyle=i%2?'rgba(0,0,0,'+rnd(.05,.2)+')':'rgba(174,182,198,'+rnd(.04,.16)+')';const r=rnd(.5,1.6);g.fillRect(rnd(0,128),rnd(0,128),r,r)}PAT=x.createPattern(c,'repeat')}return PAT}
function crossDraw(e,xa,xb){const y=e.y,h=95;x.fillStyle=pat();x.fillRect(xa,y-h,xb-xa,2*h);
 x.fillStyle='#B9BFCB';for(const[a,b]of[[xa,66],[324,xb]]){x.fillRect(a,y-h-4,b-a,4);x.fillRect(a,y+h,b-a,4)}
 x.fillStyle='rgba(233,237,243,.85)';for(let a=xa+12;a<50;a+=44)x.fillRect(a,y-2,24,4);for(let a=338;a<xb-20;a+=44)x.fillRect(a,y-2,24,4);
 for(let a=80;a<312;a+=24){x.fillRect(a,y-h-38,12,28);x.fillRect(a,y+h+10,12,28)}
 for(let b=y-h+10;b<y+h-14;b+=24){x.fillRect(34,b,28,12);x.fillRect(328,b,28,12)}
 if(!e.missed){const tx=LANES[e.tg];x.lineWidth=6;x.lineCap='round';x.lineJoin='round';
  for(let i=0;i<4;i++){const cy=y+h+86+i*62;x.strokeStyle='rgba(255,201,60,'+(.45+.5*Math.abs(Math.sin(T*5-i*.7))).toFixed(2)+')';x.beginPath();x.moveTo(tx-13,cy+9);x.lineTo(tx,cy-7);x.lineTo(tx+13,cy+9);x.stroke()}
  x.strokeStyle='rgba(255,201,60,.95)';x.beginPath();x.moveTo(tx,y+50);x.lineTo(tx,y);x.lineTo(tx+e.dir*46,y);x.moveTo(tx+e.dir*32,y-13);x.lineTo(tx+e.dir*46,y);x.lineTo(tx+e.dir*32,y+13);x.stroke()}}
function bayDraw(e){const y=e.y;x.fillStyle='rgba(47,111,222,.38)';x.fillRect(74,y-80,242,160);x.strokeStyle='#fff';x.lineWidth=4;x.setLineDash([16,10]);x.lineDashOffset=-T*40;x.strokeRect(74,y-80,242,160);x.setLineDash([]);
 x.fillStyle='rgba(255,255,255,.9)';x.font='900 54px Unbounded,Rubik,sans-serif';x.textAlign='center';for(const a of LANES)x.fillText('P',a,y+20)}
function kidDraw(e){const d=e.x<195?1:-1;O(3,5,9,'rgba(12,18,45,.3)',7);O(0,3,9,e.c,7);P('M0 2 L'+(d*11)+' -3',0,e.c,4);O(0,-3,6,'#F0C29E');O(0,-5,5.5,'#F4F6FB');O(0,-5,2,e.c);if(!e.thrown)O(d*12,-3,3.6,'#fff')}
function snapTurn(){const s=Math.min(1.5,SC);snap=snap||document.createElement('canvas');snap.width=Math.round((W+2*M)*s);snap.height=Math.round((H+MT)*s);const o=x;x=snap.getContext('2d');x.setTransform(s,0,0,s,M*s,MT*s);
 x.fillStyle='#EEF3FA';x.fillRect(-M,-MT,W+2*M,H+MT);EX=M;scene(true);EX=0;x=o}
const DR2={coin:e=>{x.scale(.22+.78*Math.abs(Math.cos(T*4.5+(e.ph||0))),1);spr('coin',40,40,coin)},
 cour:e=>{x.rotate(Math.sin(T*7+e.x)*.05);courier(e)},
 car:e=>{x.rotate((e.lx-e.x)*.004);spr('car'+e.c[0],100,140,()=>carS(e.c));if(e.brake){x.fillStyle=RG(0,44,2,30,'rgba(255,60,40,.75)','rgba(255,60,40,0)');x.fillRect(-40,20,80,54)}
  if(e.tl!=null&&Math.abs(e.lx-e.x)>4&&T*4%1<.5){const s=e.lx>e.x?1:-1;O(s*24,-40,5,'#FFB020');O(s*24,40,5,'#FFB020')}},
 kid:kidDraw};
function scene(noVan){const vy=vanY(),g=RUN[leg],bg=getBG();
 for(let y=off%TH-TH-(EX?TH:0);y<H;y+=TH)x.drawImage(bg,0,y,W,TH+.6);
 const cw=off%1792-120;if(cw<H+40){x.fillStyle='rgba(233,237,243,.85)';for(let a=106;a<286;a+=26)x.fillRect(a,cw,14,32)}
 if(g.dusk)for(let y=off%260-260;y<H+20;y+=260){O(60,y,4,'#1B1E28');O(330,y+130,4,'#1B1E28')}
 for(const e of ents){if(e.t==='cross')crossDraw(e,-EX,W+EX);if(e.t==='bay')bayDraw(e);
  if(e.t==='tram'){x.fillStyle='rgba(20,22,30,.5)';x.fillRect(70,e.y-15,250,6);x.fillRect(70,e.y+9,250,6);x.fillStyle='#9AA2B0';x.fillRect(70,e.y-13,250,2);x.fillRect(70,e.y+11,250,2)}
  if(e.t==='bridge'){x.fillStyle='rgba(30,50,90,.3)';x.fillRect(350,e.y-12,40,40);x.fillStyle=LG(0,e.y-18,0,e.y+18,'#D5DAE3','#AEB6C4');x.fillRect(324,e.y-18,66,36);x.fillStyle='#5C6AA8';x.fillRect(350,e.y-18,40,3);x.fillRect(350,e.y+15,40,3)}}
 for(const t of['ice','hole','cone','coin','kit','mag','pig','cat','kid','car','cour','tram'])for(const e of ents)if(e.t===t){x.save();x.translate(e.x,e.y);(DR2[t]||DRAW[t])(e);x.restore()}
 if(cour<3&&!sv.done&&!noVan)for(const e of ents)if(e.t==='cour'&&!e.hit){const a=Math.max(6,Math.min(294,e.x-45));R(a,e.y-66,90,24,12,'#fff');x.fillStyle='#1B2140';x.font='800 13px Rubik,sans-serif';x.textAlign='center';x.fillText('Тапни меня',a+45,e.y-49)}
 if(!noVan){
  if(g.dusk){x.fillStyle=LG(0,vy-340,0,vy-60,'rgba(255,241,191,0)','rgba(255,241,191,.34)');x.beginPath();x.moveTo(vx-22,vy-70);x.lineTo(vx-66,vy-340);x.lineTo(vx+66,vy-340);x.lineTo(vx+22,vy-70);x.fill()}
  if(mag>0){x.strokeStyle='#E0483D';x.lineWidth=3;x.globalAlpha=Math.min(1,mag);x.setLineDash([10,8]);x.lineDashOffset=-T*60;x.beginPath();x.ellipse(vx,vy,58,92,0,0,7);x.stroke();x.setLineDash([]);x.globalAlpha=1}
  if(mult>2){x.fillStyle=LG(0,vy+60,0,vy+170,'rgba(255,201,60,'+(.12*mult).toFixed(2)+')','rgba(255,201,60,0)');x.fillRect(vx-26,vy+60,52,110)}
  if(ring>0){x.strokeStyle='#FFC93C';x.lineWidth=5;for(const k of[0,.12]){const r=ring-k;if(r>0){x.globalAlpha=r*2;x.beginPath();x.arc(vx,vy-70,(.45-r)*380+20,Math.PI*1.15,Math.PI*1.85);x.stroke()}}x.globalAlpha=1}
  for(const q of parts)if(q.k==='puff')O(q.x,q.y,(.8-q.t)*16+3,'rgba(236,241,248,'+(q.t*.45).toFixed(2)+')');else if(q.k==='spray')O(q.x,q.y,q.r,'rgba(240,246,252,'+Math.min(1,q.t*2).toFixed(2)+')');
  x.save();x.translate(vx,vy+(speed>0?Math.sin(T*33)*.45:0));x.rotate(tilt);if(bounce>0){const b=1+Math.sin(bounce*34)*.06*bounce/.35;x.scale(b,2-b)}spr('van',130,200,van);x.restore()}
 for(const q of parts){const a=Math.min(1,q.t*2.5);
  if(q.k==='bird'){x.save();x.translate(q.x,q.y);const w=Math.sin(T*26+q.r)*5;P('M-8 '+(-w)+' Q-4 '+(w-3)+' 0 1 Q4 '+(w-3)+' 8 '+(-w),0,'#5F6876',2.5);O(0,1,2,'#5F6876');x.restore()}
  else if(q.k==='star'){x.globalAlpha=a;star(q.x,q.y,q.r+2,4,.4,T*6,'#FFD860');x.globalAlpha=1}
  else if(q.k==='dust')O(q.x,q.y,q.r+(.7-q.t)*8,'rgba(200,206,218,'+(a*.6).toFixed(2)+')')
  else if(q.k==='cone')R(q.x-4,q.y-4,8,8,2,'rgba(242,106,18,'+a.toFixed(2)+')')
  else if(q.k==='spark')O(q.x,q.y,q.r,'rgba(255,226,120,'+a.toFixed(2)+')')
  else if(q.k==='ball'){O(q.x+3,q.y+4,6,'rgba(12,18,45,.25)');O(q.x,q.y,6+(.35-q.t)*10,'#fff')}}
 if(g.dusk){x.fillStyle='rgba(30,34,105,.36)';x.fillRect(-EX,-MT,W+2*EX,H+MT);lights()}}
const SPL=[[0,0,70],[-60,30,44],[64,-18,50],[-34,-60,38],[40,58,36],[-90,-20,24],[96,40,22],[10,-96,26],[-70,84,20]];
function draw(){const vy=vanY(),g=RUN[leg];x.save();if(shake>0)x.translate((Math.random()-.5)*9*shake/.35,(Math.random()-.5)*9*shake/.35);
 scene(!!turnA);
 if(turnA&&snap){const u=Math.min(1,turnA.t/1.1),e=u<.5?2*u*u:1-2*(1-u)*(1-u);x.save();x.globalAlpha=1-Math.max(0,Math.min(1,(u-.55)/.4));x.translate(vx,vy);x.rotate(-turnA.dir*Math.PI/2*e);x.drawImage(snap,-(vx+M),-(vy+MT),W+2*M,H+MT);x.restore();
  x.save();x.translate(vx,vy);x.rotate(tilt);spr('van',130,200,van);x.restore()}
 if(mode==='play'&&speed>300){x.fillStyle='rgba(255,255,255,'+Math.min(.3,(speed-300)/700).toFixed(2)+')';for(let i=0;i<8;i++){const a=[14,30,44,58,332,346,362,378][i];x.fillRect(a,(T*(700+i*90)+i*210)%(H+240)-120,2,60+i*6)}}
 for(const q of fly){const u=q.t,e=u*u*(3-2*u),a=q.x+(W-48-q.x)*e,b=q.y+(60-q.y)*e-Math.sin(u*3.14)*60;x.save();x.translate(a,b);x.scale(1-.45*u,1-.45*u);spr('coin',40,40,coin);x.restore()}
 const n=g.snow;x.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<n;i++){const q=flakes[i];x.beginPath();x.arc(q.x,q.y%(H+10),q.r,0,7);x.fill()}
 if(splat>0){x.globalAlpha=Math.min(1,splat*1.4);const sy=vy-250+(1.7-splat)*26;for(const[a,b,r]of SPL){O(195+a,sy+b,r,'#F7FAFD',r*.9);O(195+a-r*.2,sy+b-r*.2,r*.45,'#fff')}x.globalAlpha=1}
 x.fillStyle=RG(W/2,H/2,H*.32,H*.78,'rgba(10,14,45,0)','rgba(10,14,45,.3)');x.fillRect(0,0,W,H);
 if(flash>0){x.fillStyle=RG(W/2,H/2,H*.2,H*.7,'rgba(224,72,61,0)','rgba(224,72,61,'+(flash*1.3).toFixed(2)+')');x.fillRect(0,0,W,H)}
 x.font='800 13px Rubik,sans-serif';x.textAlign='center';
 for(const q of pops){const w=x.measureText(q.s).width+24,k=Math.min(1,(1.1-q.t)*7),sc=k<1?k*1.15:1+.15*Math.max(0,1-(1.1-q.t-.143)*8);x.save();x.translate(q.x,q.y);x.scale(sc,sc);x.globalAlpha=Math.min(1,q.t*2);R(-w/2,-14,w,24,12,'#FFC93C');x.fillStyle='#1B2140';x.fillText(q.s,0,3);x.restore()}
 x.restore()}
function txt(s,c,z){x.fillStyle=c||'#FFC93C';x.font='900 '+(z||30)+'px Unbounded,Rubik,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,2)}
const STP={gold:()=>courier({k:'gold',s:.8}),scoot:()=>courier({k:'scoot',s:.8}),cat:()=>{x.scale(2,2);cat({})},pig:()=>{x.scale(1.5,1.5);pigs()},tram:()=>{x.scale(.42,.42);x.translate(-75,0);tram()},
 bridge:()=>{R(-32,12,64,10,3,'#A9D3EE');P('M-30 8 H30',0,'#5C6AA8',5);P('M-30 8 Q-15 -24 0 8 Q15 -24 30 8',0,'#5C6AA8',3)},
 wheel:()=>{x.strokeStyle='#5C6AA8';x.lineWidth=3;x.beginPath();x.arc(0,-2,24,0,7);x.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4,c=Math.cos(a)*24,s=Math.sin(a)*24-2;P('M0 -2 L'+c+' '+s,0,'#5C6AA8',2);R(c-4.5,s-4.5,9,9,3,'#FFC93C')}},
 clean:()=>{x.scale(.42,.42);van()},combo5:()=>txt('×5'),yield:()=>{x.scale(.6,.6);carS(CARS[2])},park:()=>{R(-26,-26,52,52,10,'#2F6FDE');txt('P','#fff')},
 snow:()=>{O(0,0,20,'#fff');O(-15,11,9,'#EAF4FB');O(16,-12,7,'#fff');O(13,15,6,'#fff')},drift:()=>icep(),tape:()=>{x.scale(1.4,1.4);kit()},
 turns:()=>{R(-28,-22,56,44,10,'#2F6FDE');P('M12 14 V0 a5 5 0 0 0 -5 -5 H-10 M-3 -13 l-8 8 l8 8',0,'#fff',5)},
 rich:()=>{for(const[a,b]of[[-13,9],[13,9],[0,-11]]){x.save();x.translate(a,b);x.scale(1.3,1.3);coin();x.restore()}},stars9:()=>star(0,0,28,5,.45,-Math.PI/2,'#FFC93C'),kyiv:()=>{R(-33,-16,66,32,6,'#2F6FDE');txt('Київ','#fff',17)}};
function stick(c,id,locked){const o=x;x=c.getContext('2d');x.setTransform(2,0,0,2,72,72);x.save();(STP[id]||(()=>{}))();x.restore();if(locked){x.globalCompositeOperation='source-in';x.fillStyle='#3F4B86';x.fillRect(-36,-36,72,72)}x=o}
function frame(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;T+=dt;if(mode==='play')step(dt);draw();requestAnimationFrame(frame)}

// input
let sx=null;
const turn=d=>{if(mode!=='play'||skid>0||turnA||intro>.4)return;const n=Math.max(0,Math.min(LANES.length-1,lane+d));if(n!==lane){lane=n;beep(420,.05,'sine',.03);const vy=vanY();for(const a of[-20,20])for(let i=0;i<3;i++)parts.push({k:'spray',x:vx+a,y:vy+60,vx:-d*rnd(30,120),vy:rnd(10,80),t:.4,r:rnd(2,4)})}};
wrap.addEventListener('pointerdown',ev=>{if(mode!=='play')return;const r=wrap.getBoundingClientRect(),px=(ev.clientX-r.left)/S,py=(ev.clientY-r.top)/S;
 let b=null,bd=54;for(const e of ents)if(e.t==='cour'&&!e.hit){const d=Math.hypot(e.x-px,e.y-py);if(d<bd){bd=d;b=e}}
 if(b){b.hit=true;const w=b.k==='gold'?5:b.k==='scoot'?2:1;cour+=w;ls.cour+=w;addCombo();pop(b.x,b.y-44,w===5?'+5 курьеров':w===2?'+2 курьера':'+1 курьер');burst(b.x,b.y,'star',w>1?14:7,w>1?260:180);beep(880,.08,'triangle');setTimeout(()=>beep(1320,.1,'triangle'),70);
  if(b.k==='gold'){ls.gold=1;award('gold');duo(['m','Бабу, золотой курьер! Он за пятерых'],'Бушка, такого я ещё не видел')}
  else if(b.k==='scoot'){ls.scoot=1;award('scoot');say('m','Поймала самокатчика!')}
  else{say('m','Бабу, уже '+cour+'!');if(cour%3===1)setTimeout(()=>say('b',pick(L.cour)),500)}hud()}
 else sx=ev.clientX});
wrap.addEventListener('pointermove',ev=>{if(sx===null)return;const d=ev.clientX-sx;if(Math.abs(d)>26){turn(d>0?1:-1);sx=ev.clientX}});
for(const n of['pointerup','pointercancel','pointerleave'])wrap.addEventListener(n,()=>sx=null);
addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft'||ev.key==='a')turn(-1);if(ev.key==='ArrowRight'||ev.key==='d')turn(1);if(ev.key===' '||ev.key==='ArrowUp'){ev.preventDefault();honk()}});
document.addEventListener('visibilitychange',()=>last=0);
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}
$('bStart').onclick=()=>{audio();newGame()};
$('bAgain').onclick=()=>{audio();newGame()};
$('bKyiv').onclick=()=>{if(!sv.done){toast('Сначала проедь одно воскресенье до конца');return}audio();newGame(true)};
$('bKyiv2').onclick=()=>{audio();newGame(true)};
$('bAlb').onclick=()=>album('title');$('bAlb2').onclick=()=>album('end');$('bBack').onclick=()=>albFrom==='end'?show('end'):home();
$('bHome').onclick=home;$('bHome2').onclick=home;
$('bNext').onclick=()=>{audio();if(pit){pit=false;sus=3;ents=[];rowAcc=0;mode='play';show('');hud();last=0}else if(brf<0)newGame(true);else startLeg(brf)};
$('mute').onclick=ev=>{ev.stopPropagation();sound=!sound;$('mute').textContent='Звук: '+(sound?'да':'нет')};
$('mute').addEventListener('pointerdown',ev=>ev.stopPropagation());
for(const[i,d]of[['bL',-1],['bR',1]])$(i).addEventListener('pointerdown',ev=>{ev.stopPropagation();ev.preventDefault();turn(d)});
$('bH').addEventListener('pointerdown',ev=>{ev.stopPropagation();ev.preventDefault();honk()});
window.__g={setLane(n){lane=n},get t(){return{turnA:!!turnA,kind,lane,q:turnQ.slice(),N:LANES.length,park:park&&{...park},mult,combo,missions:missions.map(m=>[m.t,!!m.done]),stars,jam,endless,km:kmDone,sv}},get s(){return{mode,leg,legT,cour,coins,sus,n:ents.length,pig,honks,ice,dodge}},skip(t){legT=t},ents:()=>ents,god(){sus=3},kill(){sus=1},vy:()=>vanY(),honk,award};
home();hud();requestAnimationFrame(frame);
}
