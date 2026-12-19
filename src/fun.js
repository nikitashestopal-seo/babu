
// ---------- v29: boost pads, ramps and snowballs. Three road items on a schedule (fxPlan), so the missions about them are always possible.
// bst: a strip on the lane, 2.8 s of turbo (speed x1.6, nothing hurts the van, cars it touches slide off into the snowbank).
// ramp: the van jumps for FXJ seconds and flies over everything on the ground.
// gun: a pack of snowballs. A tap on a car throws one (Mari's hand), the car spins off the road. The snowballs left are shown in a small dark pill in front of the van (fxRoof).
let fxA=0,fxB=-9,fxAmmo=0,fxQ=[],fxS=[],fxHint=0,fxOver=0,fxKn=0;
const FXJ=1.05;
function fxPlan(t0){fxQ=[[rnd(6,9),'bst'],[rnd(13,17),'gun'],[rnd(21,26),'ramp'],[rnd(30,34),'bst'],[rnd(38,43),'ramp'],[rnd(47,51),'gun'],[rnd(55,59),'bst']].map(q=>[q[0]+t0,q[1]])}
function fxReset(){fxA=0;fxB=-9;fxAmmo=0;fxS=[];fxOver=0;fxPlan(0)}
const fxK=()=>fxB>0?1.6:1;
function fxStep(g,busy){
 if(!fxQ.length&&endless)fxPlan(legT);
 if(fxQ.length&&legT>fxQ[0][0]&&!busy&&(endless||legT<g.dur-7)){const k=fxQ.shift()[1],a=LANES[Math.random()<.7?free:Math.random()*LANES.length|0];
  if(k==='bst')ents.push({t:'bst',x:a,y:-95});
  else if(k==='ramp'){ents.push({t:'ramp',x:a,y:-70});for(let i=0;i<3;i++)ents.push({t:'coin',x:a,y:-150-i*50,ph:i*.7})}
  else ents.push({t:'gun',x:a,y:-170})}
 if(fxB>0&&Math.random()<.5)for(const a of[-14,14])parts.push({k:'spark',x:vx+a+rnd(-4,4),y:vanY()+80,vx:rnd(-30,30),vy:rnd(120,260),t:rnd(.2,.4),r:rnd(2,3.5)})}
function fxPick(e,dx,dy){
 if(e.t==='bst'){if(!e.done&&dx<32&&dy<66){e.done=1;fxB=2.8;ls.turbo=1;addCombo();pop(vx,vanY()-100,'Турбо!');noise(.9,500,3200,.1,.9);tone(180,520,.7,'sawtooth',.05);
   if(!(fxHint&1)){fxHint|=1;duo(['m','Бабу, турбо!'],'Держись, Бушка, сейчас полетим')}}}
 else if(e.t==='ramp'){if(!e.done&&fxA<=0&&dx<32&&dy<34){e.done=1;fxA=FXJ;fxOver=0;tone(260,880,.5,'triangle',.06);noise(.4,900,2600,.06,1);
   if(!(fxHint&2)){fxHint|=2;duo(['m','Бабу, мы летим!'],'Бусик и не такое умеет, Бушка')}}}
 else if(!e.gone&&dx<36&&dy<74){e.gone=true;fxAmmo=Math.min(8,fxAmmo+4);pop(vx,vanY()-90,'Снежки ×'+fxAmmo);tune([784,988,1175]);
  if(!(fxHint&4)){fxHint|=4;duo(['m','Бабу, у меня снежки! Тапну по машине'],'Отправляй их в сугроб, Бушка')}else say('m','Ещё снежки! Тапаю по машинам')}}
function fxKo(e,s){if(e.ko)return;e.ko=1;e.done=true;e.tl=null;e.rot=0;e.kd=e.x<195?-1:e.x>195?1:Math.random()<.5?-1:1;const c=3*mult;coins+=c;ls.coins+=c;ls.ko=1;fxKn++;addCombo();
 pop(e.x,e.y-70,s+c);burst(e.x,e.y,'spray',14,220);beep(220,.18,'square',.05);noise(.35,1800,400,.1,1)}
// called at the moment of a collision: true means the van is in the air or on turbo and takes no damage
function fxSafe(e){
 if(fxA>0){fxOver++;return true}
 if(fxB>-.6){if(e.t==='car')fxKo(e,'Таран! +');else if(e.t==='cone'){e.gone=true;burst(e.x,e.y,'cone',6,220)}return true}
 return false}
function fxT(dt){
 if(fxA>0){fxA-=dt;if(fxA<=0){const vy=vanY(),c=3*mult+2*fxOver;coins+=c;ls.coins+=c;ls.jump=1;addCombo();bounce=.35;pop(vx,vy-100,(fxOver?'Перелетели! +':'Прыжок! +')+c);beep(110,.2,'square',.06);
   for(const a of[-24,24])for(let i=0;i<7;i++)parts.push({k:'spray',x:vx+a,y:vy+rnd(-50,60),vx:a*rnd(3,9),vy:rnd(-40,120),t:rnd(.3,.6),r:rnd(2,4.5)})}}
 fxB-=dt;
 for(const e of ents)if(e.ko&&!e.gone){e.rot+=dt*9*e.kd;e.x+=e.kd*250*dt;e.v=(e.v||0)*(1-Math.min(1,dt*2));
  if(e.x<54||e.x>336){e.gone=true;burst(e.x,e.y,'spray',18,240);for(let i=0;i<5;i++)parts.push({k:'puff',x:e.x+rnd(-14,14),y:e.y+rnd(-20,20),vx:rnd(-30,30),vy:rnd(-30,30),t:.75});e.y=H+999}}
 for(const s of fxS){const on=ents.includes(s.e);if(on){s.x1=s.e.x;s.y1=s.e.y}s.t+=dt/.24;if(s.t>=1){if(on)fxKo(s.e,'В сугроб! +');else burst(s.x1,s.y1,'spray',8,160)}}
 fxS=fxS.filter(s=>s.t<1)}
function fxTap(px,py){if(fxAmmo<=0)return false;let b=null,bd=1e9;
 for(const e of ents)if(e.t==='car'&&!e.ko&&e.y>-40&&!fxS.some(s=>s.e===e)){const dx=Math.abs(e.x-px),dy=Math.abs(e.y-py);if(dx<50&&dy<(e.vt==='car'?46:74)+28&&dx+dy<bd){bd=dx+dy;b=e}}
 if(!b)return false;fxAmmo--;const vy=vanY();fxS.push({e:b,x0:vx+(b.x<vx?-24:24),y0:vy-24,x1:b.x,y1:b.y,t:0});handM=.5;handA=Math.atan2(b.y-vy,b.x-vx);beep(620,.07,'triangle',.05);return true}
function fxBst(){R(-27,-64,54,128,11,'#FFC93C');R(-24,-61,48,122,9,'#232B55');for(const a of[-18,18])for(let b=-52;b<50;b+=13)R(a-2,b,4,7,1.5,'#FF8A1F')}
function fxRmp(){O(5,-33,32,'rgba(12,18,45,.32)',13);
 poly([[-21,36],[21,36],[29,-34],[-29,-34]],LG(0,36,0,-34,'#2F6FDE','#8DB9FF'));
 poly([[-21,36],[-29,-34],[-23,-34],[-16,36]],'#E0483D');poly([[21,36],[29,-34],[23,-34],[16,36]],'#E0483D');
 for(const b of[20,2,-16]){const w=18.5+(36-b)*.1;x.fillStyle='#F4F6FB';x.fillRect(-w-2.6,b-5,5,5);x.fillRect(w-2.4,b-5,5,5)}
 R(-30,-39,60,7,2.5,'#F4F6FB');x.fillStyle='rgba(255,255,255,.3)';x.fillRect(-18,32,36,4);
 P('M0 20 V-16 M-10 -6 L0 -17 L10 -6',0,'#fff',5.5)}
function fxGun(){shOn(.4,6);R(-17,-17,34,34,8,'#0F7F74');x.restore();R(-15,-15,30,30,7,LG(-15,-15,15,15,'#4FE0CF','#19B5A5'));
 for(const[a,b,r]of[[-5.5,5,6],[6,5.5,5.6],[.5,-5,6]]){O(a+1,b+1.3,r,'#BFD3EA');O(a,b,r*.93,'#fff')}}
DR2.bst=()=>{spr('fxb',64,136,fxBst);for(let i=0;i<3;i++){x.globalAlpha=.3+.7*Math.abs(Math.sin(T*6-i*.9));P('M-13 '+(40-i*36)+' l13 -15 l13 15',0,'#FFC93C',6)}x.globalAlpha=1};
DR2.ramp=()=>spr('fxr',76,96,fxRmp);
DR2.gun=()=>{x.rotate(Math.sin(T*3)*.12);spr('fxg',56,56,fxGun)};
// under the van: shadow and lift in a jump, flames on turbo. Runs inside vanDraw's transform, before the wheels.
function fxVan(){
 if(fxA>0){const h=Math.sin(Math.PI*Math.max(0,1-fxA/FXJ));O(10*h,12+58*h,30-6*h,'rgba(12,18,45,'+(.3-.12*h).toFixed(2)+')',74-10*h);x.translate(0,-46*h);x.scale(1+.32*h,1+.32*h)}
 if(fxB>0){const f=.75+.25*Math.sin(T*46),k=Math.min(1,fxB/.4);for(const a of[-14,14]){poly([[a-8,74],[a+8,74],[a,74+58*f*k]],'#FF8A1F');poly([[a-4.5,74],[a+4.5,74],[a,74+34*f*k]],'#FFE27A')}}}
function fxRoof(){if(fxAmmo<=0)return;const w=fxAmmo*10+8;R(-w/2,-103,w,16,8,'#1B2140');for(let i=0;i<fxAmmo;i++)O(-w/2+9+i*10,-95,3.8,'#fff')}
function fxDraw(){
 if(fxAmmo>0&&fxKn<3&&mode==='play'&&!turnA){const vy=vanY();for(const e of ents)if(e.t==='car'&&!e.ko&&e.y>120&&e.y<vy+40){x.save();x.translate(Math.max(60,Math.min(330,e.x)),e.y-(e.vt==='car'?70:98));x.scale(1/ZM,1/ZM);R(-52,-12,104,24,12,'#fff');x.fillStyle='#1B2140';x.font='800 13px Rubik,sans-serif';x.textAlign='center';x.fillText('Кинь снежок',0,5);x.restore()}}
 for(const s of fxS){const u=s.t,k=Math.sin(u*3.14),a=s.x0+(s.x1-s.x0)*u,b=s.y0+(s.y1-s.y0)*u;O(a+3,b+5,5,'rgba(12,18,45,.2)');O(a,b-k*26,6.5,'#fff');O(a-1.6,b-k*26-1.8,2.6,'#DCE9F7')}}
if(window.__g){window.__g.fx=(k,l,y)=>{const a=LANES[l==null?lane:l];if(k==='car')ents.push({t:'car',x:a,lx:a,y:y==null?-120:y,v:speed*.42,c:pick(CARS),vt:pick(VT)});else if(k==='ammo')fxAmmo=4;else if(k)ents.push({t:k,x:a,y:y==null?(k==='gun'?-170:-80):y});return{fxA,fxB,fxAmmo,q:fxQ.length}}}
