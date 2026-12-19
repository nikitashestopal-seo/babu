{
const $=i=>document.getElementById(i);
const wrap=$('game'),C=$('c');let x=C.getContext('2d'),SC=2,SPR={},bgs={},snap=null,EX=0,PAT=null,puffT=0,kind='yard',turnQ=[],turnA=null,tries=0;
const AV={
 m:'<svg role="img" aria-label="Мари" width="40" height="40" viewBox="0 0 64 64"><rect width="64" height="64" fill="#19B5A5"/><path d="M16 64 V28 a16 16 0 0 1 32 0 V64 Z" fill="#6B4A32"/><rect x="27" y="38" width="10" height="9" fill="#DDAA85"/><path d="M12 64 Q14 46 32 46 Q50 46 52 64 Z" fill="#2B3566"/><rect x="15" y="30" width="8" height="30" rx="4" fill="#6B4A32"/><rect x="41" y="30" width="8" height="30" rx="4" fill="#6B4A32"/><ellipse cx="32" cy="28" rx="11" ry="12.5" fill="#F0C29E"/><path d="M21 27 a11 12.5 0 0 1 22 0 q-5 -7 -11 -6.5 q-6 -0.5 -11 6.5 Z" fill="#6B4A32"/><circle cx="28" cy="29" r="1.6" fill="#1B2140"/><circle cx="36" cy="29" r="1.6" fill="#1B2140"/><path d="M27 34 q5 4 10 0" fill="none" stroke="#1B2140" stroke-width="2" stroke-linecap="round"/></svg>',
 a:'<svg role="img" aria-label="Аня" width="40" height="40" viewBox="0 0 64 64"><rect width="64" height="64" fill="#FFD9C7"/><path d="M17 50 V27 a15 15 0 0 1 30 0 V50 Z" fill="#4A2F1F"/><rect x="27" y="38" width="10" height="9" fill="#DDAA85"/><path d="M12 64 Q14 46 32 46 Q50 46 52 64 Z" fill="#FF8A5C"/><ellipse cx="32" cy="28" rx="11" ry="12.5" fill="#F0C29E"/><path d="M21 28 a11 12.5 0 0 1 22 0 q-3 -8 -13 -8 q-6 1 -9 8 Z" fill="#4A2F1F"/><circle cx="28" cy="29" r="1.6" fill="#1B2140"/><circle cx="36" cy="29" r="1.6" fill="#1B2140"/><path d="M27 34 q5 3 10 0" fill="none" stroke="#1B2140" stroke-width="2" stroke-linecap="round"/></svg>'
};
const L3=[130,195,260],L4=[101,164,226,289];let LANES=L3;
const LEGS=[
 {to:'До парка Глобы',km:4.8,dur:70,v0:250,v1:300,snow:0,car:[13,17],tram:1,lanes:L3,kind:'yard',turns:[.2,.64]},
 {to:'До парка Шевченко',km:3.1,dur:70,v0:280,v1:335,snow:70,car:[9,13],tram:1,lanes:L4,kind:'river',turns:[.24,.76]},
 {to:'До дома',km:6.4,dur:75,v0:305,v1:360,snow:28,car:[8,12],dusk:1,lanes:L3,kind:'river',turns:[.3,.66]}
];
const STOPS=[
 ['Парк Глобы','Колесо обозрения в снегу, лазилки открыты. Бабу купил билет ещё до того, как Мари успела попросить. Аня держит куртку и кофе.'],
 ['Парк Шевченко','Дошли до моста на Монастырский остров. Бабу предложил какао, кукурузу и сладкую вату. Бушка согласилась на одно какао. Темнеет, пора домой.']
];
const CARS=[['#B8392F','#8E1F18','#E2574C','#EA6A5F'],['#E0A800','#B38600','#FFD24D','#FFDC6E'],['#2F5FB8','#1F4690','#4C7FDB','#6593E6'],['#C9CFD8','#9AA0AD','#E6EAF0','#F4F6FB'],['#1F7A4A','#155C37','#2F9A62','#45B06E']];
const pick=a=>a[Math.random()*a.length|0],rnd=(a,b)=>a+Math.random()*(b-a);
const L={
 cour:['Считай, Бушка','Глаз-алмаз, Бушка','Этот наш, записывай','Их тут больше, чем ям','Бушка, не пропусти следующего'],
 hit:['Это не яма, это рельеф','Яма сама выскочила','Подвеска выдержит. Наверное','Так и было задумано'],
 hitL:[['m','Бабу, мы взлетаем?'],['a','Мой кофе!'],['m','Бабу, это была яма'],['a','Я держусь, держусь']],
 cone:['Конус сам виноват','Ремонт дороги, а чинить теперь бусик'],
 car:['Он сам тормозил','Дистанцию надо держать. Ему'],
 ice:['Это дрифт, Бушка','Бусик танцует','Так и задумано, Бушка'],
 iceL:[['m','Бабу, нас несёт!'],['a','Мы едем боком?'],['m','Бабу, ещё раз так!']],
 praise:[['m','Бабу, ты лучший водитель'],['a','Ни одной ямы, я в шоке'],['m','Бабу, это было красиво']],
 praiseR:['Я знаю, Бушка','Тридцать лет стажа','Бусик меня слушается'],
 honk:['Бип-бип, Бушка','Бусик здоровается','Пусть знают, кто едет'],
 start:[['m','Бабу, я ещё сплю'],['m','Бабу, смотри, снег пошёл'],['a','Все пристегнулись?']],
 startR:['Просыпайся, Бушка, курьеры ждут','Бусик снега не боится, Бушка','Бушка, домой, но красиво']
};
let W=390,H=844,S=1,mode='title',leg=0,legT=0,off=0,speed=0,lane=1,vx=195,tilt=0;
let ents=[],parts=[],pops=[],flakes=[],rowAcc=0,gap=280,free=1,courT=2,carT=8,goldAt=0,scootAt=[],tramDone=false,markDone=false;
let shake=0,skid=0,mag=0,ring=0,honkCd=0;
let sus=3,coins=0,cour=0,dodge=0,streak=0,ice=0,bush=0,kmDone=0,pig=0,honks=0,pit=false,last=0,sound=true,ac=null;
let tmL=0,tmR=0;

function size(){const r=wrap.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);S=r.width/W;H=r.height/S;C.width=r.width*d;C.height=r.height*d;x.setTransform(S*d,0,0,S*d,0,0);const n=Math.min(2.5,Math.max(1,S*d));if(n!==SC){SC=n;SPR={};bgs={}}}
const ro=new ResizeObserver(size);ro.observe(wrap);size();
const vanY=()=>H-235;
for(let i=0;i<70;i++)flakes.push({x:Math.random()*W,y:Math.random()*900,r:rnd(1.5,3.5),v:rnd(40,110),w:Math.random()*6});

function beep(f,d,t,v){if(!sound||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type=t||'sine';o.frequency.value=f;g.gain.value=v||.06;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function say(who,t){if(who==='b'){if(t.includes('Бушка'))bush++;$('tRt').textContent=t;$('tR').classList.add('on');clearTimeout(tmR);tmR=setTimeout(()=>$('tR').classList.remove('on'),2800)}
 else{$('tLa').innerHTML=AV[who];$('tLt').textContent=t;$('tL').classList.add('on');clearTimeout(tmL);tmL=setTimeout(()=>$('tL').classList.remove('on'),2800)}}
const duo=(l,r)=>{say(l[0],l[1]);setTimeout(()=>say('b',r),700)};
const pop=(a,b,t)=>pops.push({x:Math.max(60,Math.min(330,a)),y:b,t:1.1,s:t});
const km=n=>n.toFixed(1).replace('.',',')+' км';
function hud(){const g=LEGS[leg];$('hTo').textContent=g.to;$('hKm').textContent=km(Math.max(0,g.km*(1-legT/g.dur)));$('hCour').textContent=cour;$('hCoin').textContent=coins;[1,2,3].forEach(i=>$('s'+i).classList.toggle('off',i>sus))}
function show(id){for(const s of['title','stop','end'])$(s).classList.toggle('on',s===id)}

function sign(d){$('sign').classList.toggle('on',!!d);if(d){$('signT').textContent=d<0?'Поворот налево':'Поворот направо';$('signS').textContent='встань в крайнюю '+(d<0?'левую':'правую')+' полосу';$('signA').style.transform=d<0?'':'scaleX(-1)'}}
function startLeg(i){const g=LEGS[i];LANES=g.lanes;kind=g.kind;turnQ=g.turns.slice();turnA=null;tries=0;bgs={};vx=LANES[1];sign(0);leg=i;legT=0;ents=[];parts=[];pops=[];rowAcc=0;courT=1.5;carT=rnd(6,9);lane=1;free=1;sus=3;skid=mag=0;tramDone=!g.tram;markDone=false;
 goldAt=rnd(18,50);scootAt=[rnd(12,30),rnd(38,60)];mode='play';show('');hud();
 duo(L.start[i],L.startR[i]);$('tip').style.opacity=i?0:1;if(!i)setTimeout(()=>$('tip').style.opacity=0,6000);last=0}
function newGame(){coins=cour=dodge=streak=ice=bush=kmDone=pig=honks=0;startLeg(0)}

function spawnRow(quiet,carLane,tgt){const N=LANES.length;
 free=Math.max(0,Math.min(N-1,free+(Math.random()*3|0)-1));if(tgt!=null)free=tgt;if(free===carLane)free=carLane?carLane-1:1;
 const others=[...Array(N).keys()].filter(l=>l!==free&&l!==carLane).sort(()=>Math.random()-.5);
 if(!quiet&&Math.random()<.72){const n=N>3&&Math.random()<.5?2:1;for(let i=0;i<n;i++){const r=Math.random();ents.push({t:r<.5?'hole':r<.8?'ice':'cone',x:LANES[others[i]],y:-60})}}
 else if(!quiet&&Math.random()<.5)ents.push({t:Math.random()<.6?'pig':'cat',x:LANES[others[0]],y:-60});
 const r=tgt!=null?.5:Math.random();
 if(r<.06&&sus<3)ents.push({t:'kit',x:LANES[free],y:-170});
 else if(r<.11&&mag<=0)ents.push({t:'mag',x:LANES[free],y:-170});
 else if(r<.7)for(let i=0;i<3;i++)ents.push({t:'coin',x:LANES[free],y:-140-i*50})}
function spawnCour(k){const e={t:'cour',v:0,y:-60,s:.78,flip:false,k:k||'n'},wide=LANES.length>3;
 if(k==='scoot'){e.x=wide?(Math.random()<.5?56:337):(Math.random()<.5?86:304);if(wide)e.s=.7;e.y=H+70;e.v=speed+230}
 else{const n=wide?(k==='gold'?0:Math.random()*2|0):k==='gold'?pick([0,2,3]):Math.random()*4|0;
  if(n===0){e.x=56;e.s=.7;e.v=90}else if(n===1){e.x=337;e.s=.72;e.v=-60;e.flip=true}else if(n===2){e.x=86;e.v=130}else{e.x=304;e.v=120}}
 ents.push(e)}
function startTurn(e){snapTurn();turnA={t:0,dir:e.dir};tries=0;ents=[];parts=[];kind=kind==='yard'?'river':'yard';rowAcc=0;sign(0);beep(520,.12);setTimeout(()=>beep(780,.18),120)}

function bump(kind){sus--;shake=.35;streak=0;beep(90,.25,'square',.08);duo(pick(L.hitL),pick(kind==='cone'?L.cone:kind==='car'?L.car:L.hit));
 if(sus<=0){pit=true;coins=Math.max(0,coins-5);mode='stop';$('stH').textContent='Подвеска устала';$('stP').textContent='Бабу достал изоленту и ключ на тринадцать. Через минуту бусик как новый. Ремонт стоил 5 монет.';$('bNext').textContent='Бусик как новый';$('art0').classList.add('h');$('art1').classList.add('h');show('stop')}}
function scatter(e){e.gone=true;pig+=5;beep(700,.12,'triangle',.03);for(let i=0;i<5;i++)parts.push({k:'bird',x:e.x+rnd(-14,14),y:e.y+rnd(-10,10),vx:rnd(-220,220),vy:rnd(-320,-120),t:.9})}
function honk(){if(mode!=='play'||honkCd>0)return;honkCd=.35;honks++;ring=.45;beep(440,.22,'square',.05);beep(554,.22,'square',.05);const vy=vanY();
 for(const e of ents){if(e.y>vy||e.y<-40)continue;
  if(e.t==='pig'&&!e.gone)scatter(e);
  if(e.t==='cat'&&!e.run){e.run=e.x<195?-1:1;pig++;coins+=2;pop(e.x,e.y-30,'+2 Мяу')}
  if(e.t==='car'&&!e.done&&e.tl==null&&Math.abs(e.x-LANES[lane])<30){const N=LANES.length,l=LANES.indexOf(e.lx);e.tl=l===0?1:l===N-1?N-2:l+(Math.random()<.5?-1:1);pop(e.x,e.y-70,'Уступаю!')}
  if(e.t==='tram')pop(195,e.y-40,'Дзынь!')}
 if(honks%4===1)say('b',pick(L.honk))}

function step(dt){const g=LEGS[leg],vy=vanY();let f=1;
 if(turnA){turnA.t+=dt;speed=0;tilt=turnA.dir*.2*Math.sin(Math.PI*Math.min(1,turnA.t/1.1));vx+=(LANES[lane]-vx)*Math.min(1,dt*14);
  for(const q of pops){q.y-=40*dt;q.t-=dt}pops=pops.filter(q=>q.t>0);for(const q of flakes){q.y+=q.v*dt;if(q.y>H+10){q.y=-10;q.x=Math.random()*W}}
  if(turnA.t>=1.1){turnA=null;duo(pick([['m','Бабу, как по рельсам'],['a','Поворотник включал?'],['m','Бабу, красиво вошёл']]),pick(['Всегда, Бушка','Бусик сам знает дорогу','Тридцать лет стажа']))}return}
 const tr=ents.find(e=>e.t==='tram');
 if(tr){if(tr.y>vy-430)tr.x+=200*dt;if(tr.x<325){if(tr.y>vy-185)f=0;else if(tr.y>vy-330)f=.45}}
 const p=legT/g.dur;legT+=dt*f;speed=(g.v0+(g.v1-g.v0)*p)*f;shake-=dt;skid-=dt;mag-=dt;ring-=dt;honkCd-=dt;
 const d=speed*dt;off+=d;rowAcc+=d;gap=290-40*p;
 const car=ents.find(e=>e.t==='car'&&e.y<vy+130),carLane=car?LANES.indexOf(car.lx):-1;
 const cr=ents.find(e=>e.t==='cross'&&!e.missed);
 if(rowAcc>=gap&&legT<g.dur-2.5){rowAcc=0;spawnRow(!!car||!!tr||!!cr,carLane,cr?cr.tg:null)}
 if(turnQ.length&&p>turnQ[0]&&p<.9&&!car&&!tr&&!cr&&!ents.some(e=>e.t==='cross')){turnQ.shift();const dir=Math.random()<.5?-1:1;ents.push({t:'cross',x:195,y:-150,dir,tg:dir<0?0:LANES.length-1});sign(dir);say('b',dir<0?'Бушка, сейчас налево':'Бушка, сейчас направо');getBG(kind==='yard'?'river':'yard')}
 if(!tramDone&&p>.42&&!car&&!cr){tramDone=true;ents.push({t:'tram',x:-210,y:-90});setTimeout(()=>duo(['m','Бабу, бибикни трамваю'],'Трамвай главный, Бушка'),900)}
 carT-=dt;if(carT<=0&&!tr&&!car&&!cr&&legT<g.dur-8&&(tramDone||p<.3)){carT=rnd(g.car[0],g.car[1]);const l=Math.random()*LANES.length|0;ents.push({t:'car',x:LANES[l],lx:LANES[l],y:-120,v:speed*.42,c:pick(CARS)})}
 courT-=dt;if(courT<=0&&legT<g.dur-3){spawnCour();courT=rnd(2.4,5.2)}
 if(goldAt&&legT>goldAt){goldAt=0;spawnCour('gold')}
 if(scootAt.length&&legT>scootAt[0]){scootAt.shift();spawnCour('scoot')}
 if(!markDone&&p>(leg===1?.5:.86)){markDone=true;if(leg===0)say('a','Вон колесо обозрения, почти приехали');if(leg===1&&kind==='river'){ents.push({t:'bridge',x:370,y:-60});say('m','Бабу, мост на Монастырский!')}}
 const tx=LANES[lane];tilt=skid>0?Math.sin(skid*26)*.13:(tx-vx)*.004;vx+=(tx-vx)*Math.min(1,dt*14);
 for(const e of ents){e.y+=(speed-(e.v||0))*dt;const dx=Math.abs(e.x-vx),dy=Math.abs(e.y-vy),near=dx<36;
  switch(e.t){
  case'cour':case'tram':case'bridge':break;
  case'cross':if(!e.missed){if(tries>=2&&e.y>vy-330&&lane!==e.tg){lane=e.tg;pop(vx,vy-100,'Бабу сам перестроился')}
   if(e.y>=vy-10){if(lane===e.tg){startTurn(e);return}e.missed=true;tries++;sign(0);turnQ.unshift(Math.min(.86,p+.06));duo(['m','Бабу, мы проехали поворот'],'Ничего, Бушка, сделаем круг')}}break;
  case'coin':if(mag>0&&dx<190&&dy<230){e.x+=(vx-e.x)*Math.min(1,dt*9);e.y+=(vy-e.y)*Math.min(1,dt*9)}
   if(dx<36&&dy<70){e.gone=true;coins++;beep(1200,.08,'triangle');if(coins===10)say('b','Это на какао, Бушка');if(coins===30)say('b','Это уже на аттракционы');if(coins===60)say('m','Бабу, мы богаты')}break;
  case'kit':if(near&&dy<74){e.gone=true;sus=Math.min(3,sus+1);pop(vx,vy-90,'+1 подвеска');beep(660,.1);setTimeout(()=>beep(990,.15),90);say('b','Изолента нашлась, Бушка')}break;
  case'mag':if(near&&dy<74){e.gone=true;mag=7;pop(vx,vy-90,'Магнит!');beep(500,.3,'sawtooth',.03);say('b','Монеты сами в бусик лезут')}break;
  case'pig':if(!e.gone&&e.y>vy-150&&dx<70)scatter(e);break;
  case'cat':if(!e.run&&e.y>vy-180&&dx<60){e.run=e.x<vx?-1:e.x>vx?1:(e.x<195?-1:1);pig++;pop(e.x,e.y-30,'Мяу!')}if(e.run){e.x+=e.run*300*dt;if(e.x<40||e.x>352)e.gone=true}break;
  case'ice':if(!e.done&&near&&dy<78){e.done=true;ice++;skid=.7;beep(900,.3,'sine',.03);if(ice%2===1)duo(pick(L.iceL),pick(L.ice))}break;
  case'car':if(e.tl!=null){e.lx=LANES[e.tl];e.x+=(e.lx-e.x)*Math.min(1,dt*6)}
   if(!e.done){if(dx<44&&dy<108){e.done=true;bump('car');if(mode!=='play')return}else if(e.y>vy+125){e.done=true;dodge++;streak++}}break;
  default:if(e.done)break;
   if(near&&dy<78){e.done=true;e.gone=e.t==='cone';bump(e.t);if(mode!=='play')return}
   else if(e.y>vy+95){e.done=true;dodge++;streak++;if(streak%10===0)duo(pick(L.praise),pick(L.praiseR))}}}
 ents=ents.filter(e=>e.y<H+130&&e.y>-260&&!e.gone);
 for(const q of parts){q.x+=q.vx*dt;q.y+=q.vy*dt+speed*dt*.3;q.t-=dt}parts=parts.filter(q=>q.t>0);
 for(const q of pops){q.y-=40*dt;q.t-=dt}pops=pops.filter(q=>q.t>0);
 for(const q of flakes){q.y+=(q.v+speed*.25)*dt;q.x+=Math.sin(q.y*.02+q.w)*20*dt;if(q.y>H+10){q.y=-10;q.x=Math.random()*W}}
 puffT-=dt;if(puffT<=0&&speed>0){puffT=.09;parts.push({k:'puff',x:vx+13,y:vy+74,vx:rnd(-12,12),vy:70,t:.75})}
 hud();
 if(legT>=g.dur){kmDone+=g.km;if(leg<2){mode='stop';pit=false;$('stH').textContent=STOPS[leg][0];$('stP').textContent=STOPS[leg][1];$('bNext').textContent=leg?'Домой':'Едем дальше';$('art0').classList.toggle('h',leg!==0);$('art1').classList.toggle('h',leg!==1);show('stop');beep(660,.15);setTimeout(()=>beep(880,.25),150)}else finish()}}

function finish(){mode='end';$('eKm').textContent=km(kmDone);$('eCour').textContent=cour;$('eDodge').textContent=dodge;$('eCoin').textContent=coins;$('ePud').textContent=ice;$('eBush').textContent=bush;$('ePig').textContent=pig;$('eHonk').textContent=honks;
 const c=Math.floor(coins/5);$('eIce').textContent=c?'Монет хватило бы на '+c+' какао. Бабу всё равно заплатил сам.':'Монет не хватило даже на какао. Бабу всё равно купил.';
 $('eRank').textContent=cour>=32?'Главный счетовод курьеров Днепра':cour>=18?'Главная Бушка Днепра':cour>=7?'Младший счетовод курьеров':'Курьеры сегодня прятались';
 let b=0;try{b=+localStorage.getItem('babuBest')||0;if(cour>b)localStorage.setItem('babuBest',cour)}catch(e){}
 best(Math.max(b,cour));show('end');beep(523,.15);setTimeout(()=>beep(659,.15),150);setTimeout(()=>beep(784,.3),300)}
function best(n){$('best').textContent=n?'Рекорд: '+n+' курьеров за воскресенье':''}

// drawing
const P=(d,f,s,w)=>{const p=new Path2D(d);if(f){x.fillStyle=f;x.fill(p)}if(s){x.strokeStyle=s;x.lineWidth=w||1;x.lineCap='round';x.stroke(p)}};
const R=(a,b,w,h,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
const O=(a,b,r,f,ry)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,r,ry||r,0,0,7);x.fill()};
const LG=(a,b,c,d,...s)=>{const g=x.createLinearGradient(a,b,c,d);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
const RG=(a,b,r0,r1,...s)=>{const g=x.createRadialGradient(a,b,r0,a,b,r1);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
const shOn=(a,bl)=>{x.save();x.shadowColor='rgba(12,18,45,'+(a||.45)+')';x.shadowBlur=(bl||10)*SC;x.shadowOffsetX=5*SC;x.shadowOffsetY=7*SC};
function star(a,b,r,n,k,rot,f){x.fillStyle=f;x.beginPath();for(let i=0;i<n*2;i++){const q=rot+i*Math.PI/n,d=i%2?r*k:r;x.lineTo(a+Math.cos(q)*d,b+Math.sin(q)*d)}x.closePath();x.fill()}
function spr(key,w,h,fn){let c=SPR[key];if(!c){c=document.createElement('canvas');c.width=Math.ceil(w*SC);c.height=Math.ceil(h*SC);const o=x;x=c.getContext('2d');x.setTransform(SC,0,0,SC,w/2*SC,h/2*SC);fn();x=o;SPR[key]=c}x.drawImage(c,-w/2,-h/2,w,h)}
const TH=896,BLD=['#7FA9CC','#D98F7A','#8E9BB5'];
function dots(n,a,b,col,a0,a1,s){x.fillStyle=col;for(let i=0;i<n;i++){x.globalAlpha=rnd(a0,a1);const r=rnd(.5,s);x.fillRect(rnd(a,b),rnd(0,TH),r,r)}x.globalAlpha=1}
const wrapY=(y,m,fn)=>{fn(y);if(y<m)fn(y+TH);if(y>TH-m)fn(y-TH)};
function tree(a,b){const rot=rnd(0,1);shOn(.4,9);star(a,b,21,9,.62,rot,'#17472C');x.restore();
 for(const[r,c]of[[21,'#1F5E3A'],[15,'#2B7A48'],[9,'#3A9159']]){star(a,b,r,9,.62,rot,c);star(a-1.5,b-2.5,r*.82,9,.5,rot+.15,'rgba(255,255,255,.86)');star(a+1,b+1.5,r*.6,9,.6,rot,c)}
 O(a-1,b-1.5,3,'#fff')}
function house(a,b,w,h,c){shOn(.42,13);R(a,b,w,h,3,c);x.restore();
 R(a+2,b+2,w-4,h-4,2,LG(a,0,a+w,0,'#FFFFFF','#EDF2FA','#D3DCEB','#C0CCE0'));
 x.globalAlpha=.75;for(let i=0;i<5;i++)R(a+rnd(3,w-13),b+rnd(6,h-16),rnd(4,10),rnd(3,8),2,c);x.globalAlpha=1;
 x.fillStyle='rgba(110,125,155,.55)';x.fillRect(a+w/2-.5,b+3,1,h-6);
 for(const cy of[b+22,b+h-34]){R(a+w/2-1,cy+3,9,8,1,'rgba(40,50,85,.35)');R(a+w/2-4,cy,8,8,1,'#6F7786');R(a+w/2-2.5,cy+1.5,5,5,1,'#262A36')}}
function snowStrip(a,b){x.fillStyle=LG(a,0,b,0,'#F6F9FD','#E6ECF6');x.fillRect(a,0,b-a,TH);
 for(let i=0;i<34;i++)wrapY(rnd(0,TH),30,y=>O(rnd(a+4,b-4),y,rnd(6,15),'rgba(165,185,222,.2)',rnd(4,10)));
 for(let i=0;i<22;i++)O(rnd(a+4,b-4),rnd(20,TH-20),rnd(4,10),'rgba(255,255,255,.9)',rnd(3,6));dots(500,a,b,'#B4C4DE',.15,.4,1.4)}
function buildBG(){const yard=kind==='yard',N=LANES.length,B=N===3?[162,228]:[132.5,195,257.5],E=N===3?[100,290]:[75,315],bg=document.createElement('canvas');bg.width=Math.round(W*SC);bg.height=Math.round(TH*SC);const o=x;x=bg.getContext('2d');x.setTransform(bg.width/W,0,0,bg.height/TH,0,0);
 snowStrip(0,46);
 if(yard)snowStrip(350,390);else{x.fillStyle=LG(350,0,390,0,'#86B4D6','#A9CFEA','#B9DAF0');x.fillRect(350,0,40,TH);
  for(let i=0;i<16;i++)wrapY(rnd(0,TH),30,y=>O(rnd(360,388),y,rnd(7,15),'rgba(240,247,253,.85)',rnd(4,9)));
  for(let i=0;i<22;i++){let a=rnd(354,388),b=rnd(30,TH-30);x.beginPath();x.moveTo(a,b);for(let j=0;j<4;j++){a+=rnd(-9,9);b+=rnd(4,16);x.lineTo(Math.max(354,Math.min(390,a)),b)}x.strokeStyle=i%3?'rgba(255,255,255,.6)':'rgba(40,80,120,.3)';x.lineWidth=.9;x.stroke()}
  x.fillStyle=LG(350,0,357,0,'#4C5262','#6B7283','rgba(60,90,130,.35)','rgba(60,90,130,0)');x.fillRect(350,0,9,TH)}
 for(const[a,w]of[[46,20],[324,26]]){x.fillStyle='#CDD3DD';x.fillRect(a,0,w,TH);x.fillStyle='rgba(150,160,178,.55)';
  for(let y=0;y<TH;y+=14){x.fillRect(a,y,w,1);for(let c=a+(y/14%2?7:0);c<a+w;c+=14)x.fillRect(c,y,1,14)}
  dots(700,a,a+w,'#8D97A8',.1,.35,1.5);dots(500,a,a+w,'#FFFFFF',.3,.8,2.2)}
 for(let i=0;i<50;i++){O(47+rnd(0,3),rnd(0,TH),rnd(2,5),'rgba(255,255,255,.85)',rnd(5,12));O(349-rnd(0,3),rnd(0,TH),rnd(2,5),'rgba(255,255,255,.85)',rnd(5,12))}
 x.fillStyle='#343946';x.fillRect(70,0,250,TH);
 dots(9000,70,320,'#000000',.05,.2,1.6);dots(9000,70,320,'#AEB6C6',.04,.16,1.5);
 if(N===3){x.fillStyle='rgba(255,255,255,.035)';x.fillRect(70,0,30,TH);x.fillRect(290,0,30,TH)}
 for(const c of LANES){x.fillStyle='rgba(255,255,255,.035)';x.fillRect(c-22,0,12,TH);x.fillRect(c+10,0,12,TH);x.fillStyle='rgba(0,0,0,.07)';x.fillRect(c-4,0,8,TH)}
 for(let i=0;i<6;i++){const a=rnd(104,250),b=rnd(30,TH-110),w=rnd(22,40),h=rnd(30,70);R(a,b,w,h,3,'rgba(18,20,28,.3)');x.strokeStyle='rgba(120,128,145,.25)';x.lineWidth=1;x.strokeRect(a,b,w,h)}
 for(let i=0;i<11;i++){let a=rnd(80,310),b=rnd(30,TH-120);x.beginPath();x.moveTo(a,b);for(let j=0;j<7;j++){a+=rnd(-10,10);b+=rnd(5,14);x.lineTo(a,b)}x.strokeStyle='rgba(12,14,20,.6)';x.lineWidth=rnd(.7,1.3);x.stroke()}
 for(const[a,b]of[[66,'#B9BFCB'],[320,'#8A919F']]){x.fillStyle=b;x.fillRect(a,0,4,TH);x.fillStyle='rgba(50,56,70,.5)';for(let y=0;y<TH;y+=56)x.fillRect(a,y,4,1)}
 x.globalAlpha=.88;x.fillStyle='#E9EDF3';for(const a of E)x.fillRect(a-1,0,2,TH);for(let y=0;y<TH;y+=64)for(const a of B)x.fillRect(a-2,y,4,34);x.globalAlpha=1;
 for(const a of[...B,...E])dots(260,a-3,a+3,'#343946',.5,.9,2);
 for(let y=0;y<TH;y+=7){O(71+rnd(0,4),y,rnd(2,6),'rgba(244,248,252,.9)',rnd(3,7));O(319-rnd(0,4),y,rnd(2,6),'rgba(244,248,252,.9)',rnd(3,7))}
 dots(900,70,100,'#FFFFFF',.15,.6,2);dots(900,290,320,'#FFFFFF',.15,.6,2);dots(700,100,290,'#FFFFFF',.05,.3,1.6);
 if(yard){for(let i=0;i<4;i++){house(3,20+i*224,40,130,BLD[i%3]);tree(23,198+i*224)}
  house(354,60,34,150,BLD[1]);house(354,508,34,150,BLD[2]);tree(371,300);tree(371,760);
  x.fillStyle=LG(46,0,50,0,'rgba(20,30,60,.25)','rgba(20,30,60,0)');x.fillRect(46,0,4,TH)}
 else for(let i=0;i<7;i++)tree(i%2?27:18,64+i*128);
 x=o;return bg}
function getBG(kd){const k=kd||kind,key=k+LANES.length;if(!bgs[key]){const o=kind;kind=k;bgs[key]=buildBG();kind=o}return bgs[key]}
function lights(){
 for(let y=off%260-260;y<H+80;y+=260)for(const[a,b]of[[84,y],[306,y+130]]){x.fillStyle=RG(a,b,4,86,'rgba(255,226,150,.55)','rgba(255,226,150,.18)','rgba(255,226,150,0)');x.fillRect(a-90,b-90,180,180)}
 const col=['#FF5A4F','#FFC93C','#4FD08A','#5FB4FF'];
 for(let y=(off+60)%390-390;y<H+30;y+=390){x.strokeStyle='#14161D';x.lineWidth=1.5;x.beginPath();x.moveTo(62,y);x.quadraticCurveTo(195,y+36,328,y);x.stroke();
  for(let i=0;i<11;i++){const t=(i+.5)/11,a=62+266*t,b=y+72*t*(1-t);x.globalAlpha=.3;O(a,b+4,9,col[i%4]);x.globalAlpha=1;O(a,b+4,3.5,col[i%4]);O(a-1,b+3,1.2,'#fff')}}
}
function hole(){x.translate(-113,-298);P('M84 296 q6 -20 30 -18 q26 -2 28 18 q4 18 -22 22 q-28 6 -36 -22 z','rgba(244,248,252,.5)');
 P('M88 296 q6 -16 26 -14 q22 -2 24 14 q4 14 -18 18 q-24 6 -32 -18 z',RG(113,298,4,28,'#07080C','#14161D','#2B2F3B'));P('M96 297 q6 -9 18 -8 q14 0 16 8 q0 9 -14 10 q-16 2 -20 -10 z',RG(112,300,2,16,'#000','#0B0C11'));
 P('M92 290 q8 -8 22 -7',0,'rgba(150,158,175,.5)',1.5);P('M138 300 l12 6 l6 -4 M90 310 l-8 8 M120 312 l4 9',0,'#171920',1.5)}
function icep(){x.translate(-278,-420);x.save();x.shadowColor='rgba(220,240,255,.8)';x.shadowBlur=6*SC;P('M248 418 q4 -16 28 -14 q26 -4 32 12 q6 14 -20 18 q-30 6 -40 -16 z',LG(248,402,308,436,'#E6F4FD','#A9D2EC','#C9E6F7'));x.restore();
 P('M248 418 q4 -16 28 -14 q26 -4 32 12 q6 14 -20 18 q-30 6 -40 -16 z',0,'rgba(120,170,205,.7)',1);
 P('M260 411 q10 -6 24 -4 M268 425 l18 -8',0,'rgba(255,255,255,.95)',2.5);P('M290 412 l8 8 M256 420 l8 6 l-2 6 M280 428 l10 -2',0,'rgba(80,130,170,.6)',1)}
function cone(){for(const a of[-14,14]){shOn(.4,5);R(a-11,-11,22,22,4,'#B8440F');x.restore();O(a,0,9,RG(a-2,-2,1,10,'#FF9A4A','#F26A12'));O(a,0,6,'#F4F6FB');O(a,0,3.2,RG(a-1,-1,0,4,'#FFB06A','#F26A12'))}}
function coin(){shOn(.35,4);O(0,0,12.5,'#C98A00');x.restore();O(0,0,10.5,RG(-3,-4,1,13,'#FFF0A8','#FFC93C','#E0A000'));x.strokeStyle='#F2B21A';x.lineWidth=1;x.beginPath();x.arc(0,0,7,0,7);x.stroke();P('M-6 -3 q3 -5 8 -4',0,'#FFFBE0',2)}
function kit(){shOn(.4,6);R(-17,-17,34,34,8,'#155C37');x.restore();R(-15,-15,30,30,7,LG(-15,-15,15,15,'#49B97E','#1F7A4A'));R(-3.5,-10,7,20,2,'#fff');R(-10,-3.5,20,7,2,'#fff')}
function magn(){shOn(.4,6);R(-17,-17,34,34,8,'#F7FAFD');x.restore();P('M-9 9 V-2 a9 9 0 0 1 18 0 V9',0,'#E0483D',7);x.lineCap='butt';P('M-9 9 V4 M9 9 V4',0,'#9AA0AD',7);P('M-10 -3 a10 10 0 0 1 6 -8',0,'rgba(255,255,255,.6)',2)}
function pigs(){for(const[a,b]of[[-14,-8],[6,-12],[-4,4],[14,6],[-16,12]]){O(a+2,b+3,6,'rgba(12,18,45,.3)',4.5);O(a,b,6,'#8A93A1',4.5);O(a-1,b-1,3,'#A9B1BD',2);O(a+4,b-3,2.6,'#4F5870')}}
function cat(e){if(e.run)x.rotate(e.run*1.2);O(3,9,9,'rgba(12,18,45,.3)',13);O(0,6,8,'#6F7786',12);O(-2,4,4,'#858D9C',8);O(0,-9,7,'#7F8896');P('M-6 -13 l1 -6 l4 4 z M6 -13 l-1 -6 l-4 4 z','#6F7786');O(0,10,4,'#F4F6FB',6);P('M2 17 q10 6 6 14',0,'#6F7786',3)}
function carS(c){x.translate(-278,-222);const body='M260 176 Q278 171 296 176 Q304 178 304 190 L304 256 Q304 268 294 268 L262 268 Q252 268 252 256 L252 190 Q252 178 260 176 Z';
 for(const[a,b]of[[248,190],[302,190],[248,238],[302,238]])R(a,b,6,18,2.5,'#0E1016');
 shOn(.5,9);P(body,c[0]);x.restore();
 P('M253 203 l-6 -1 q-2 0 -2 3 v2 q0 3 2 3 l6 -1 z M303 203 l6 -1 q2 0 2 3 v2 q0 3 -2 3 l-6 -1 z',c[1]);
 P(body,LG(252,0,304,0,c[1],c[0],c[2],c[0],c[1]),c[1],1);
 R(255,178,11,5,2.5,'#FFF6D0');R(290,178,11,5,2.5,'#FFF6D0');
 P('M257 185 Q278 179 299 185 L300 200 Q278 195 256 200 Z',LG(0,180,0,200,c[2],c[0]));P('M262 187 q8 -3 16 -3',0,'rgba(255,255,255,.45)',2);
 P('M257 203 Q278 198 299 203 L296 218 Q278 215 260 218 Z',LG(0,200,0,218,'#3F5F86','#9CC8EA'),'#2F4664',1);P('M262 204 l10 -2 l-3 14 l-6 1 z','rgba(255,255,255,.35)');
 P('M260 220 Q278 217 296 220 L296 243 Q278 246 260 243 Z',LG(260,0,296,0,c[0],c[3],c[0]));R(266,224,24,15,5,'rgba(255,255,255,.88)');
 P('M260 246 Q278 249 296 246 L298 256 Q278 259 258 256 Z',LG(0,246,0,258,'#8FBDE2','#3F5F86'),'#2F4664',1);
 R(254,261,9,4,2,'#FF4A3D');R(293,261,9,4,2,'#FF4A3D')}
function tram(){shOn(.45,10);R(0,-22,150,44,12,'#B52A22');x.restore();R(0,-22,150,44,12,LG(0,-22,0,22,'#C5332A','#E2483C','#B52A22'));
 R(6,-16,138,32,8,LG(0,-16,0,16,'#F6E6C0','#E7D3A4'));R(12,-12,126,24,6,LG(0,-12,0,12,'#F7FAFD','#DDE4EE'));R(0,-4,150,8,0,'#C5332A');
 R(134,-16,10,32,4,LG(0,-16,0,16,'#A9D2EE','#56789E'));R(6,-16,10,32,4,LG(0,-16,0,16,'#A9D2EE','#56789E'));P('M60 -10 l15 10 l-15 10 M90 -10 l-15 10 l15 10',0,'#2A2F3D',2)}
function courier(e){const gold=e.k==='gold',sc=e.k==='scoot';x.scale(e.s,e.s);if(e.flip)x.rotate(Math.PI);
 x.fillStyle=RG(5,7,2,30,'rgba(12,18,45,.4)','rgba(12,18,45,0)');x.beginPath();x.ellipse(5,7,18,34,0,0,7);x.fill();
 if(sc){R(-3,-30,6,60,3,'#2A2F3D');R(-9,-30,18,3.5,1.75,'#14161D')}else{R(-2.5,-34,5,22,2.5,'#14161D');R(-2.5,14,5,22,2.5,'#14161D');R(-12,-23,24,3.5,1.75,'#2A2F3D')}
 P('M-7 -9 L-10 -21 M7 -9 L10 -21',0,sc?'#1F56B8':'#178A66',4.5);O(0,-7,10.5,sc?RG(-3,-10,1,12,'#5A92F0','#2F6FDE'):RG(-3,-10,1,12,'#3CC79A','#178A66'),9);
 R(-17,-3,34,30,5,e.hit?'#FFE08A':gold?LG(-17,-3,17,27,'#FFE27A','#FFB300'):LG(-17,-3,17,27,'#FFD860','#F5B81F'));x.strokeStyle=gold?'#fff':'#C98A00';x.lineWidth=gold?2.5:1.5;x.beginPath();x.roundRect(-17,-3,34,30,5);x.stroke();
 O(0,-15,6.5,sc?'#FF7A1A':RG(-2,-17,1,7,'#FFFFFF','#C9CFD8'));P('M0 -21 v12',0,sc?'#C24A12':'#AEB6C2',2);
 if(e.flip)x.rotate(Math.PI);
 if(e.hit){P(e.flip?'M-7 -12 l5 5 l9 -10':'M-7 12 l5 5 l9 -10',0,'#1F7A4A',4)}
 else{x.fillStyle='#1B2140';x.font='800 10px Rubik,sans-serif';x.textAlign='center';x.fillText(gold?'×5':'Glovo',0,e.flip?-8:20);
  x.strokeStyle=gold?'#fff':'#FFC93C';x.lineWidth=gold?4:3;x.setLineDash([7,6]);x.lineDashOffset=gold?-off*.2:0;x.beginPath();x.arc(0,0,40,0,7);x.stroke();x.setLineDash([])}
}
function van(){x.scale(.8,.8);x.translate(-195,-621);const body='M168 528 Q195 520 222 528 Q230 531 230 544 L231 700 Q231 714 219 714 L171 714 Q159 714 159 700 L160 544 Q160 531 168 528 Z';
 for(const[a,b]of[[155,552],[227,552],[155,662],[227,662]])R(a,b,8,30,3,'#0E1016');
 shOn(.55,12);P(body,'#8D96A4');x.restore();
 P('M161 577 l-9 -2 q-3 0 -3 4 v3 q0 4 3 4 l9 -2 z M229 577 l9 -2 q3 0 3 4 v3 q0 4 -3 4 l-9 -2 z','#7B8492','#5C6472',1);
 P(body,LG(159,0,231,0,'#6F7887','#A4ADBA','#C4CBD5','#A9B2BF','#6A7382'),'#5C6472',1.5);
 P('M166 530 Q195 522 224 530 L225 536 Q195 528 165 536 Z','#5F6876');
 x.save();x.shadowColor='rgba(255,236,170,.9)';x.shadowBlur=5*SC;R(164,537,14,6,3,'#FFF6D0');R(212,537,14,6,3,'#FFF6D0');x.restore();
 P('M165 546 Q195 538 225 546 L226 572 Q195 565 164 572 Z',LG(0,540,0,572,'#D3D9E1','#AEB6C2'));P('M180 544 L178 568 M210 544 L212 568',0,'rgba(120,130,145,.6)',1.2);P('M170 551 q12 -5 24 -6',0,'rgba(255,255,255,.6)',2);
 P('M165 575 Q195 567 225 575 L221 606 Q195 601 169 606 Z',LG(0,570,0,606,'#34506F','#7FB2DC','#A8D0EE'),'#2F4664',1);
 O(182,592,6.5,'#E8B48C');P('M177 583 q5 -3 10 0',0,'#2A2F3D',1.5);O(197,593,4.6,'#6B4A32');O(210,592,4.6,'#4A2F1F');
 P('M169 577 Q180 573 192 572 L184 603 Q176 603 171 605 Z','rgba(255,255,255,.3)');P('M204 572 l8 1 l-6 30 l-7 -1 z','rgba(255,255,255,.16)');
 R(161,581,4.5,24,2,'#2B3B55');R(224.5,581,4.5,24,2,'#2B3B55');
 P('M169 609 Q195 604 221 609 L223 699 Q195 705 167 699 Z',LG(167,0,223,0,'#9AA3B0','#C9D0D9','#DCE1E8','#C4CBD5','#949DAB'));
 P('M187 626 h31 M187 644 h31 M187 662 h31 M187 680 h31 M172 626 h10 M172 644 h10 M172 662 h10 M172 680 h10',0,'rgba(120,130,146,.55)',1.6);
 P('M170 612 q10 -3 22 -2 q-4 10 -14 9 q-8 2 -8 -7 z M200 690 q12 -4 20 2 q-2 7 -12 6 q-8 1 -8 -8 z M205 614 q8 -2 13 2 q-1 6 -7 5 z M170 668 q7 -2 9 5 q-2 8 -8 5 z','rgba(255,255,255,.88)');
 x.save();x.shadowColor='rgba(255,60,40,.8)';x.shadowBlur=4*SC;R(160.5,698,6,11,2,'#FF4A3D');R(223.5,698,6,11,2,'#FF4A3D');x.restore();
 P('M165 709 h60 q4 0 4 3 q0 2 -10 2 h-48 q-10 0 -10 -2 q0 -3 4 -3 z','#5F6876')}
const DRAW={ice:()=>spr('ice',96,70,icep),hole:()=>spr('hole',96,70,hole),cone:()=>spr('cone',76,50,cone),coin:()=>spr('coin',40,40,coin),kit:()=>spr('kit',56,56,kit),mag:()=>spr('mag',56,56,magn),pig:pigs,cat,
 car:e=>spr('car'+e.c[0],100,140,()=>carS(e.c)),cour:courier,tram:()=>{x.translate(75,0);spr('tram',200,90,()=>{x.translate(-75,0);tram()})}};
const M=520,MT=260;
function pat(){if(!PAT){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#343946';g.fillRect(0,0,128,128);for(let i=0;i<700;i++){g.fillStyle=i%2?'rgba(0,0,0,'+rnd(.05,.2)+')':'rgba(174,182,198,'+rnd(.04,.16)+')';const r=rnd(.5,1.6);g.fillRect(rnd(0,128),rnd(0,128),r,r)}PAT=x.createPattern(c,'repeat')}return PAT}
function crossDraw(e,xa,xb){const y=e.y,h=95;x.fillStyle=pat();x.fillRect(xa,y-h,xb-xa,2*h);
 x.fillStyle='#B9BFCB';for(const[a,b]of[[xa,66],[324,xb]]){x.fillRect(a,y-h-4,b-a,4);x.fillRect(a,y+h,b-a,4)}
 x.fillStyle='rgba(233,237,243,.85)';for(let a=xa+12;a<50;a+=44)x.fillRect(a,y-2,24,4);for(let a=338;a<xb-20;a+=44)x.fillRect(a,y-2,24,4);
 for(let a=80;a<312;a+=24){x.fillRect(a,y-h-38,12,28);x.fillRect(a,y+h+10,12,28)}
 for(let b=y-h+10;b<y+h-14;b+=24){x.fillRect(34,b,28,12);x.fillRect(328,b,28,12)}
 if(!e.missed){const tx=LANES[e.tg];x.strokeStyle='rgba(255,201,60,.95)';x.lineWidth=6;x.lineCap='round';x.lineJoin='round';
  for(let i=0;i<4;i++){const cy=y+h+86+i*62;x.beginPath();x.moveTo(tx-13,cy+9);x.lineTo(tx,cy-7);x.lineTo(tx+13,cy+9);x.stroke()}
  x.beginPath();x.moveTo(tx,y+50);x.lineTo(tx,y);x.lineTo(tx+e.dir*46,y);x.moveTo(tx+e.dir*32,y-13);x.lineTo(tx+e.dir*46,y);x.lineTo(tx+e.dir*32,y+13);x.stroke()}}
function snapTurn(){const s=Math.min(1.5,SC);snap=snap||document.createElement('canvas');snap.width=Math.round((W+2*M)*s);snap.height=Math.round((H+MT)*s);const o=x;x=snap.getContext('2d');x.setTransform(s,0,0,s,M*s,MT*s);
 x.fillStyle='#EEF3FA';x.fillRect(-M,-MT,W+2*M,H+MT);EX=M;scene(true);EX=0;x=o}
function scene(noVan){const vy=vanY(),g=LEGS[leg],bg=getBG();
 for(let y=off%TH-TH-(EX?TH:0);y<H;y+=TH)x.drawImage(bg,0,y,W,TH+.6);
 const cw=off%1792-120;if(cw<H+40){x.fillStyle='rgba(233,237,243,.85)';for(let a=106;a<286;a+=26)x.fillRect(a,cw,14,32)}
 if(leg===2)for(let y=off%260-260;y<H+20;y+=260){O(60,y,4,'#1B1E28');O(330,y+130,4,'#1B1E28')}
 for(const e of ents){if(e.t==='cross')crossDraw(e,-EX,W+EX);
  if(e.t==='tram'){x.fillStyle='rgba(20,22,30,.5)';x.fillRect(70,e.y-15,250,6);x.fillRect(70,e.y+9,250,6);x.fillStyle='#9AA2B0';x.fillRect(70,e.y-13,250,2);x.fillRect(70,e.y+11,250,2)}
  if(e.t==='bridge'){x.fillStyle='rgba(30,50,90,.3)';x.fillRect(350,e.y-12,40,40);x.fillStyle=LG(0,e.y-18,0,e.y+18,'#D5DAE3','#AEB6C4');x.fillRect(324,e.y-18,66,36);x.fillStyle='#5C6AA8';x.fillRect(350,e.y-18,40,3);x.fillRect(350,e.y+15,40,3)}}
 for(const t in DRAW)for(const e of ents)if(e.t===t){x.save();x.translate(e.x,e.y);DRAW[t](e);x.restore()}
 if(cour<3&&!noVan)for(const e of ents)if(e.t==='cour'&&!e.hit){const a=Math.max(6,Math.min(294,e.x-45));R(a,e.y-66,90,24,12,'#fff');x.fillStyle='#1B2140';x.font='800 13px Rubik,sans-serif';x.textAlign='center';x.fillText('Тапни меня',a+45,e.y-49)}
 if(!noVan){
  if(g.dusk){x.fillStyle=LG(0,vy-340,0,vy-60,'rgba(255,241,191,0)','rgba(255,241,191,.34)');x.beginPath();x.moveTo(vx-22,vy-70);x.lineTo(vx-66,vy-340);x.lineTo(vx+66,vy-340);x.lineTo(vx+22,vy-70);x.fill()}
  if(mag>0){x.strokeStyle='#E0483D';x.lineWidth=3;x.globalAlpha=Math.min(1,mag);x.setLineDash([10,8]);x.lineDashOffset=-off*.3;x.beginPath();x.ellipse(vx,vy,58,92,0,0,7);x.stroke();x.setLineDash([]);x.globalAlpha=1}
  if(ring>0){x.strokeStyle='#FFC93C';x.lineWidth=5;x.globalAlpha=ring*2;x.beginPath();x.arc(vx,vy-70,(.45-ring)*380+20,Math.PI*1.15,Math.PI*1.85);x.stroke();x.globalAlpha=1}
  for(const q of parts)if(q.k==='puff')O(q.x,q.y,(.8-q.t)*16+3,'rgba(236,241,248,'+(q.t*.45).toFixed(2)+')');
  x.save();x.translate(vx,vy);x.rotate(tilt);spr('van',130,200,van);x.restore()}
 for(const q of parts)if(q.k==='bird'){x.save();x.translate(q.x,q.y);P('M-7 -2 q4 -4 7 2 q3 -6 7 -2',0,'#5F6876',2.5);x.restore()}
 if(g.dusk){x.fillStyle='rgba(30,34,105,.36)';x.fillRect(-EX,-MT,W+2*EX,H+MT);lights()}}
function draw(){const vy=vanY(),g=LEGS[leg];x.save();if(shake>0)x.translate((Math.random()-.5)*8,(Math.random()-.5)*8);
 scene(!!turnA);
 if(turnA&&snap){const u=Math.min(1,turnA.t/1.1),e=u<.5?2*u*u:1-2*(1-u)*(1-u);x.save();x.globalAlpha=1-Math.max(0,Math.min(1,(u-.55)/.4));x.translate(vx,vy);x.rotate(-turnA.dir*Math.PI/2*e);x.drawImage(snap,-(vx+M),-(vy+MT),W+2*M,H+MT);x.restore();
  x.save();x.translate(vx,vy);x.rotate(tilt);spr('van',130,200,van);x.restore()}
 const n=g.snow;x.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<n;i++){const q=flakes[i];x.beginPath();x.arc(q.x,q.y%(H+10),q.r,0,7);x.fill()}
 x.fillStyle=RG(W/2,H/2,H*.32,H*.78,'rgba(10,14,45,0)','rgba(10,14,45,.3)');x.fillRect(0,0,W,H);
 x.font='800 13px Rubik,sans-serif';x.textAlign='center';
 for(const q of pops){const w=x.measureText(q.s).width+24;x.globalAlpha=Math.min(1,q.t*2);R(q.x-w/2,q.y-14,w,24,12,'#FFC93C');x.fillStyle='#1B2140';x.fillText(q.s,q.x,q.y+3);x.globalAlpha=1}
 x.restore()}
function frame(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(mode==='play')step(dt);draw();requestAnimationFrame(frame)}

// input
let sx=null;
const turn=d=>{if(mode!=='play'||skid>0||turnA)return;const n=Math.max(0,Math.min(LANES.length-1,lane+d));if(n!==lane){lane=n;beep(420,.05,'sine',.03)}};
wrap.addEventListener('pointerdown',ev=>{if(mode!=='play')return;const r=wrap.getBoundingClientRect(),px=(ev.clientX-r.left)/S,py=(ev.clientY-r.top)/S;
 let b=null,bd=54;for(const e of ents)if(e.t==='cour'&&!e.hit){const d=Math.hypot(e.x-px,e.y-py);if(d<bd){bd=d;b=e}}
 if(b){b.hit=true;const w=b.k==='gold'?5:b.k==='scoot'?2:1;cour+=w;pop(b.x,b.y-44,w>1?'+'+w+' курьера'.replace('а',w===5?'ов':'а'):'+1 курьер');beep(880,.08,'triangle');setTimeout(()=>beep(1320,.1,'triangle'),70);
  if(b.k==='gold')duo(['m','Бабу, золотой курьер! Он за пятерых'],'Бушка, такого я ещё не видел');
  else if(b.k==='scoot')say('m','Поймала самокатчика!');
  else{say('m','Бабу, уже '+cour+'!');if(cour%3===1)setTimeout(()=>say('b',pick(L.cour)),500)}hud()}
 else sx=ev.clientX});
wrap.addEventListener('pointermove',ev=>{if(sx===null)return;const d=ev.clientX-sx;if(Math.abs(d)>26){turn(d>0?1:-1);sx=ev.clientX}});
for(const n of['pointerup','pointercancel','pointerleave'])wrap.addEventListener(n,()=>sx=null);
addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft'||ev.key==='a')turn(-1);if(ev.key==='ArrowRight'||ev.key==='d')turn(1);if(ev.key===' '||ev.key==='ArrowUp'){ev.preventDefault();honk()}});
document.addEventListener('visibilitychange',()=>last=0);
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}
$('bStart').onclick=()=>{audio();newGame()};
$('bAgain').onclick=()=>{audio();newGame()};
$('bNext').onclick=()=>{if(pit){pit=false;sus=3;ents=[];rowAcc=0;mode='play';show('');hud();last=0}else startLeg(leg+1)};
$('mute').onclick=ev=>{ev.stopPropagation();sound=!sound;$('mute').textContent='Звук: '+(sound?'да':'нет')};
$('mute').addEventListener('pointerdown',ev=>ev.stopPropagation());
for(const[i,d]of[['bL',-1],['bR',1]])$(i).addEventListener('pointerdown',ev=>{ev.stopPropagation();ev.preventDefault();turn(d)});
$('bH').addEventListener('pointerdown',ev=>{ev.stopPropagation();ev.preventDefault();honk()});
try{best(+localStorage.getItem('babuBest')||0)}catch(e){}
window.__g={setLane(n){lane=n},get t(){return{turnA:!!turnA,kind,lane,q:turnQ.slice(),N:LANES.length}},get s(){return{mode,leg,legT,cour,coins,sus,n:ents.length,pig,honks,ice,dodge}},skip(t){legT=t},ents:()=>ents,god(){sus=3}};
hud();requestAnimationFrame(frame);
}
