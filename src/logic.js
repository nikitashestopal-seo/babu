const L3=[130,195,260],L4=[101,164,226,289];let LANES=L3;
const LEGS=[
 {to:'До парка Глобы',km:4.8,dur:66,v0:255,v1:310,snow:0,car:[12,16],tram:1,lanes:L3,kind:'yard',turns:[.2,.64],wheel:1},
 {to:'До парка Шевченко',km:3.1,dur:66,v0:285,v1:345,snow:70,car:[9,13],tram:1,lanes:L4,kind:'river',turns:[.24,.76],bridge:1},
 {to:'До дома',km:6.4,dur:70,v0:310,v1:375,snow:28,car:[8,12],dusk:1,lanes:L3,kind:'river',turns:[.3,.66]}
];
const LEGX={to:'Проехали',endless:1,km:0,dur:1e9,v0:270,v1:270,snow:40,car:[7,10],lanes:L3,kind:'river',turns:[]};
let RUN=LEGS;
const STOPS=[
 ['Парк Глобы','Колесо обозрения в снегу, лазилки открыты. Бабу купил билет ещё до того, как Мари успела попросить.'],
 ['Парк Шевченко','Дошли до моста на Монастырский остров. Бушка согласилась на одно какао. Темнеет, пора домой.']
];
const CARS=[['#B8392F','#8E1F18','#E2574C','#EA6A5F'],['#E0A800','#B38600','#FFD24D','#FFDC6E'],['#2F5FB8','#1F4690','#4C7FDB','#6593E6'],['#C9CFD8','#9AA0AD','#E6EAF0','#F4F6FB'],['#1F7A4A','#155C37','#2F9A62','#45B06E']];
const ST=[['gold','Золотой курьер'],['scoot','Самокатчик'],['cat','Вежливый кот'],['pig','Голубиный переполох'],['tram','Дзынь!'],['bridge','Мост на Монастырский'],['wheel','Колесо обозрения'],['clean','Заезд без удара'],['yield','Дорогу бусику'],['park','Парковка в рамку'],['combo5','Комбо ×5'],['tape','Изолента'],['snow','Снежок в окно'],['drift','Король дрифта'],['turns','Штурман'],['rich','100 монет'],['stars9','Девять звёзд'],['kyiv','10 км до Киева']];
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
 start:[['m','Бабу, я ещё сплю'],['m','Бабу, едем дальше'],['a','Все пристегнулись?']],
 startR:['Просыпайся, Бушка, курьеры ждут','Бусик снега не боится, Бушка','Бушка, домой, но красиво']
};
let W=390,H=844,S=1,T=0,mode='title',leg=0,legT=0,off=0,speed=0,lane=1,vx=195,tilt=0,voff=0;
let ents=[],parts=[],pops=[],flakes=[],fly=[],rowAcc=0,gap=280,free=1,courT=2,carT=8,goldAt=0,scootAt=[],tramDone=false,markDone=false,kids=[];
let shake=0,skid=0,mag=0,ring=0,honkCd=0,splat=0,flash=0,bounce=0,intro=0,jam=0,jamRow=0,jamFree=1,jamDone=0,nextTurn=0,tramNext=0,sprayT=0;
let sus=3,coins=0,cour=0,dodge=0,streak=0,ice=0,bush=0,kmDone=0,pig=0,honks=0,pit=false,last=0,sound=true,ac=null;
let ls={},missions=[],nextMis=[],stars=[],combo=0,comboT=0,mult=1,missAll=0,endless=false,park=null,brf=0,newSt=[],tq=[],tBusy=0,albFrom='title',lastMult=0,wl='';
let tmL=0,tmR=0;
let sv={alb:{},plays:0,done:0,stars:0,km:0,cour:0};
try{Object.assign(sv,JSON.parse(localStorage.getItem('babuSave')||'{}'));sv.cour=Math.max(sv.cour,+localStorage.getItem('babuBest')||0)}catch(e){}
const save=()=>{try{localStorage.setItem('babuSave',JSON.stringify(sv))}catch(e){}};

function size(){const r=wrap.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);S=r.width/W;H=r.height/S;C.width=r.width*d;C.height=r.height*d;x.setTransform(S*d,0,0,S*d,0,0);const n=Math.min(2.5,Math.max(1,S*d));if(n!==SC){SC=n;SPR={};bgs={}}}
const ro=new ResizeObserver(size);ro.observe(wrap);size();
const vanY=()=>H-235+voff;
for(let i=0;i<70;i++)flakes.push({x:Math.random()*W,y:Math.random()*900,r:rnd(1.5,3.5),v:rnd(40,110),w:Math.random()*6});

function beep(f,d,t,v){if(!sound||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type=t||'sine';o.frequency.value=f;g.gain.value=v||.06;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const tune=(a,d)=>a.forEach((f,i)=>setTimeout(()=>beep(f,d||.14,'triangle'),i*90));
function say(who,t){if(who==='b'){if(t.includes('Бушка'))bush++;$('tRt').textContent=t;$('tR').classList.add('on');clearTimeout(tmR);tmR=setTimeout(()=>$('tR').classList.remove('on'),2800)}
 else{$('tLa').innerHTML=AV[who];$('tLt').textContent=t;$('tL').classList.add('on');clearTimeout(tmL);tmL=setTimeout(()=>$('tL').classList.remove('on'),2800)}}
const duo=(l,r)=>{say(l[0],l[1]);setTimeout(()=>say('b',r),700)};
const pop=(a,b,t)=>pops.push({x:Math.max(70,Math.min(320,a)),y:b,t:1.1,s:t});
const km=n=>n.toFixed(1).replace('.',',')+' км';
const burst=(a,b,k,n,sp)=>{for(let i=0;i<n;i++){const q=rnd(0,6.28),v=rnd(.4,1)*sp;parts.push({k,x:a,y:b,vx:Math.cos(q)*v,vy:Math.sin(q)*v,t:rnd(.35,.7),r:rnd(2,5)})}};
function setTxt(id,v){const el=$(id);v=String(v);if(el.textContent!==v){el.textContent=v;el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}}
function hud(){const g=RUN[leg];$('hTo').textContent=g.to;$('hKm').textContent=km(endless?kmDone:Math.max(0,g.km*(1-legT/g.dur)));setTxt('hCour',cour);setTxt('hCoin',coins);[1,2,3].forEach(i=>$('s'+i).classList.toggle('off',i>sus));
 if(mult!==lastMult){lastMult=mult;$('combo').classList.toggle('on',mult>1);setTxt('comboN','×'+mult)}
 if(mult>1)$('comboB').style.width=Math.max(0,comboT/6*100).toFixed(0)+'%'}
function show(id){for(const s of['title','stop','end','album'])$(s).classList.toggle('on',s===id)}
function toast(t){tq.push(t);if(!tBusy)nextToast()}
function nextToast(){const t=tq.shift();if(!t){tBusy=0;return}tBusy=1;const el=$('toast');el.textContent=t;el.classList.add('on');setTimeout(()=>{el.classList.remove('on');setTimeout(nextToast,250)},2100)}
function award(id){if(sv.alb[id])return;sv.alb[id]=1;save();newSt.push(id);toast('Новая наклейка: '+ST.find(s=>s[0]===id)[1]);tune([784,988,1175,1568])}
function addCombo(){combo++;comboT=6;const m=Math.min(5,1+(combo/3|0));if(m>mult){mult=m;ls.mult=Math.max(ls.mult||1,m);beep(500+m*120,.15,'triangle');if(m>=5)award('combo5')}}
function breakCombo(){if(mult>1)pop(vx,vanY()-120,'Комбо сорвалось');combo=0;mult=1}

function mkMis(i){const g=RUN[i],nC=g.lanes.length>3?6:8,c=[
 {t:'Посчитай '+nC+' курьеров',f:()=>ls.cour>=nC},{t:'Ни одного удара по подвеске',f:()=>ls.hits===0,end:1},{t:'Собери 35 монет',f:()=>ls.coins>=35},
 {t:'Поймай золотого курьера',f:()=>ls.gold},{t:'Поймай самокатчика',f:()=>ls.scoot},{t:'Набери комбо ×3',f:()=>ls.mult>=3},
 {t:'Впишись в повороты с первого раза',f:()=>ls.miss===0&&ls.turns>0,end:1},{t:'Заставь машину уступить дорогу',f:()=>ls.yield},
 {t:'Спугни кота или голубей гудком',f:()=>ls.shoo},{t:'Припаркуйся точно в рамку',f:()=>ls.park,end:1}];
 if(g.tram)c.push({t:'Бибикни трамваю',f:()=>ls.tram});
 return c.sort(()=>Math.random()-.5).slice(0,3)}
function checkMis(fin){missions.forEach((m,i)=>{if(!m.done&&(fin||!m.end)&&m.f()){m.done=1;if(!fin){toast('★ '+m.t);tune([880,1320])}}$('ms').children[i].classList.toggle('on',!!m.done)})}
const misHTML=(a,res)=>a.map(m=>'<li class="'+(res?(m.done?'ok':'no'):'')+'">'+m.t+'</li>').join('');

function sign(d){$('sign').classList.toggle('on',!!d);if(d){$('signT').textContent=d<0?'Поворот налево':'Поворот направо';$('signS').textContent='встань в крайнюю '+(d<0?'левую':'правую')+' полосу';$('signA').style.transform=d<0?'':'scaleX(-1)'}}
function randomize(){const w=pick([0,0,35,35,80]),night=Math.random()<.2,jl=Math.random()*3|0;wl=(night?'Вечернее воскресенье. ':'')+(w>50?'За окном метель.':w?'Идёт снег.':'Морозно и солнечно.');
 return LEGS.map((g,i)=>({...g,lanes:Math.random()<(i===1?.7:.3)?L4:L3,kind:Math.random()<.5?'yard':'river',snow:Math.min(70,Math.round(w*(.6+.3*i))),dusk:i===2||night,
  turns:g.turns.map(t=>t+rnd(-.04,.04)),tram:i<2&&Math.random()<.75,jamAt:i===jl?.48:0,kids:Math.random()<.6?[rnd(.12,.36),rnd(.55,.85)]:[rnd(.3,.8)]}))}
function brief(i){mode='stop';pit=false;brf=i;nextMis=mkMis(i);const first=i===0;
 $('stH').textContent=first?'Воскресенье №'+sv.plays:STOPS[i-1][0];
 $('stP').textContent=first?wl+(sv.done?'':' Стрелками объезжай ямы и машины, тапай по курьерам, гуди котам и голубям. К повороту вставай в крайнюю полосу.'):STOPS[i-1][1];
 $('art0').classList.toggle('h',i!==1);$('art1').classList.toggle('h',i!==2);
 $('stRes').innerHTML=first?'':misHTML(missions,1);$('stResH').style.display=first?'none':'';$('stResH').textContent='Заезд пройден: '+'★'.repeat(stars[i-1]||0)+'☆'.repeat(3-(stars[i-1]||0));
 $('stNextH').textContent='Заезд '+(i+1)+'. '+RUN[i].to+', '+(RUN[i].lanes.length)+' полосы';$('stNextH').style.display='';$('stNext').innerHTML=misHTML(nextMis);
 $('bNext').textContent=first?'Поехали':i===2?'Домой':'Едем дальше';$('bHome').style.display='none';show('stop');if(!first){tune([660,880]);(stars[i-1]||0)&&setTimeout(()=>tune([988,1175,1568].slice(0,stars[i-1])),400)}}
function startLeg(i){const g=RUN[i];LANES=g.lanes;kind=g.kind;turnQ=g.turns.slice();turnA=null;tries=0;bgs={};lane=1;vx=LANES[1];sign(0);leg=i;legT=0;ents=[];parts=[];pops=[];fly=[];rowAcc=0;courT=2.5;carT=rnd(6,9);free=1;sus=3;skid=mag=splat=flash=0;tramDone=!g.tram;markDone=false;
 missions=endless?[]:nextMis;ls={cour:0,hits:0,coins:0,miss:0,turns:0,ice:0,mult:1};combo=0;mult=1;intro=1.5;park=null;jam=0;jamDone=0;kids=(g.kids||[]).slice();nextTurn=16;tramNext=28;$('bH').textContent='Бип';
 for(const el of $('ms').children)el.classList.remove('on');$('ms').style.display=endless?'none':'';
 goldAt=rnd(16,46);scootAt=[rnd(12,28),rnd(36,56)];mode='play';show('');hud();beep(110,.5,'sawtooth',.04);
 duo(L.start[i]||L.start[2],endless?'Бушка, едем, пока бусик едет':L.startR[i]);$('tip').style.opacity=0;last=0}
function newGame(e){endless=!!e;sv.plays++;save();coins=cour=dodge=streak=ice=bush=kmDone=pig=honks=missAll=0;stars=[];newSt=[];missions=[];
 if(endless){RUN=[{...LEGX}];nextMis=[];startLeg(0)}else{RUN=randomize();brief(0)}}
function home(){mode='title';const n=Object.keys(sv.alb).length;$('bAlb').textContent='Альбом '+n+'/'+ST.length;$('bKyiv').textContent=sv.done?'До Киева':'До Киева: закрыто';$('bKyiv').classList.toggle('lock',!sv.done);
 $('best').textContent=sv.done?'Рекорды: '+sv.stars+' из 9 звёзд, '+sv.cour+' курьеров'+(sv.km?', '+km(sv.km)+' до Киева':''):'Собери 9 звёзд за одно воскресенье';show('title')}
function album(from){albFrom=from;const g=$('albG');g.innerHTML='';let n=0;ST.forEach(([id,name],i)=>{const has=!!sv.alb[id];n+=has;const d=document.createElement('div');d.className='st'+(has?' has':'');const c=document.createElement('canvas');c.width=c.height=144;d.appendChild(c);const s=document.createElement('span');s.textContent=has||i<12?name:'Секрет';d.appendChild(s);g.appendChild(d);stick(c,id,!has)});$('albN').textContent=n+' из '+ST.length;show('album')}

function spawnRow(quiet,carLane,tgt){const N=LANES.length;
 free=Math.max(0,Math.min(N-1,free+(Math.random()*3|0)-1));if(tgt!=null)free=tgt;if(free===carLane)free=carLane?carLane-1:1;
 const others=[...Array(N).keys()].filter(l=>l!==free&&l!==carLane).sort(()=>Math.random()-.5);
 if(!quiet&&Math.random()<.72){const n=N>3&&Math.random()<.5?2:1;for(let i=0;i<n;i++){const r=Math.random();ents.push({t:r<.5?'hole':r<.8?'ice':'cone',x:LANES[others[i]],y:-60})}}
 else if(!quiet&&Math.random()<.5)ents.push({t:Math.random()<.6?'pig':'cat',x:LANES[others[0]],y:-60});
 const r=tgt!=null?.5:Math.random();
 if(r<.06&&sus<3)ents.push({t:'kit',x:LANES[free],y:-170});
 else if(r<.11&&mag<=0)ents.push({t:'mag',x:LANES[free],y:-170});
 else if(r<.7)for(let i=0;i<3;i++)ents.push({t:'coin',x:LANES[free],y:-140-i*50,ph:i*.7})}
function spawnCour(k){const e={t:'cour',v:0,y:-60,s:.78,flip:false,k:k||'n'},wide=LANES.length>3;
 if(k==='scoot'){e.x=wide?(Math.random()<.5?56:337):(Math.random()<.5?86:304);if(wide)e.s=.7;e.y=H+70;e.v=speed+230}
 else{const n=wide?(k==='gold'?0:Math.random()*2|0):k==='gold'?pick([0,2,3]):Math.random()*4|0;
  if(n===0){e.x=56;e.s=.7;e.v=90}else if(n===1){e.x=337;e.s=.72;e.v=-60;e.flip=true}else if(n===2){e.x=86;e.v=130}else{e.x=304;e.v=120}}
 ents.push(e)}
function startTurn(e){snapTurn();turnA={t:0,dir:e.dir};tries=0;ents=[];parts=[];kind=kind==='yard'?'river':'yard';rowAcc=0;sign(0);ls.turns++;addCombo();tune([520,780],.16);
 if(endless){LANES=LANES===L3?L4:L3;lane=e.dir<0?0:LANES.length-1}}

function bump(k){sus--;shake=.35;flash=.35;bounce=.35;streak=0;ls.hits++;breakCombo();beep(90,.25,'square',.08);burst(vx,vanY()-60,'dust',12,160);duo(pick(L.hitL),pick(k==='cone'?L.cone:k==='car'?L.car:L.hit));
 if(sus<=0){if(endless)return overX();award('tape');pit=true;coins=Math.max(0,coins-5);mode='stop';$('stH').textContent='Подвеска устала';$('stP').textContent='Бабу достал изоленту и ключ на тринадцать. Через минуту бусик как новый. Ремонт стоил 5 монет.';$('bNext').textContent='Бусик как новый';
  for(const i of['art0','art1'])$(i).classList.add('h');for(const i of['stResH','stNextH','bHome'])$(i).style.display='none';$('stRes').innerHTML=$('stNext').innerHTML='';show('stop')}}
function overX(){mode='stop';pit=false;brf=-1;const rec=kmDone>sv.km;if(rec){sv.km=kmDone}sv.cour=Math.max(sv.cour,cour);save();
 $('stH').textContent='Бусик приехал';$('stP').textContent='Подвеска кончилась на '+km(kmDone)+'. Курьеров посчитано: '+cour+', монет: '+coins+'. '+(rec?'Это новый рекорд!':'Рекорд: '+km(sv.km)+'.');
 for(const i of['art0','art1'])$(i).classList.add('h');for(const i of['stResH','stNextH'])$(i).style.display='none';$('stRes').innerHTML=$('stNext').innerHTML='';$('bNext').textContent='Ещё раз до Киева';$('bHome').style.display='';show('stop');tune(rec?[523,659,784,1047]:[392,330])}
function scatter(e){e.gone=true;pig+=5;beep(700,.12,'triangle',.03);for(let i=0;i<6;i++)parts.push({k:'bird',x:e.x+rnd(-14,14),y:e.y+rnd(-10,10),vx:rnd(-240,240),vy:rnd(-340,-120),t:1,r:rnd(0,6)})}
function doPark(auto){const bay=ents.find(e=>e.t==='bay'),d=bay?Math.abs(bay.y-vanY()):999;park.stop=1;park.t2=0;beep(160,.3,'sawtooth',.05);
 if(auto)pop(vx,vanY()-110,'Бабу припарковался сам');else if(d<28){coins+=10;ls.park=1;pop(vx,vanY()-110,'Идеально! +10');award('park');burst(vx,vanY(),'star',16,260);tune([784,988,1319])}
 else if(d<85){coins+=4;pop(vx,vanY()-110,'Неплохо, +4')}else pop(vx,vanY()-110,'Мимо рамки')}
function honk(){if(mode!=='play'||honkCd>0||turnA)return;if(park){if(!park.stop)doPark(false);return}honkCd=.35;honks++;ring=.45;beep(440,.22,'square',.05);beep(554,.22,'square',.05);const vy=vanY();
 for(const e of ents){if(e.y>vy||e.y<-40)continue;
  if(e.t==='pig'&&!e.gone){scatter(e);ls.shoo=1;award('pig');addCombo()}
  if(e.t==='cat'&&!e.run){e.run=e.x<195?-1:1;pig++;coins+=2;ls.shoo=1;award('cat');addCombo();pop(e.x,e.y-30,'+2 Мяу')}
  if(e.t==='car'&&!e.done&&e.tl==null&&Math.abs(e.x-LANES[lane])<30){if(e.jam)pop(e.x,e.y-70,'Некуда!');else{const N=LANES.length,l=LANES.indexOf(e.lx);e.tl=l===0?1:l===N-1?N-2:l+(Math.random()<.5?-1:1);ls.yield=1;award('yield');pop(e.x,e.y-70,'Уступаю!')}}
  if(e.t==='kid'&&!e.thrown){e.thrown=1;coins++;pop(e.x,e.y-30,'Привет, Бабу!')}
  if(e.t==='tram'){ls.tram=1;award('tram');pop(195,e.y-40,'Дзынь!');beep(1400,.3,'triangle',.05)}}
 if(honks%4===1)say('b',pick(L.honk))}

function drift(dt){for(const q of parts){q.x+=q.vx*dt;q.y+=q.vy*dt+speed*dt*(q.k==='puff'||q.k==='spray'?.3:0);q.t-=dt;
  if(q.k==='ball'&&q.t<=0){splat=1.7;award('snow');beep(200,.2,'sawtooth',.05);duo(['m','Снежок! Бабу, нас атакуют'],'Меткие ребята, Бушка')}}
 parts=parts.filter(q=>q.t>0);
 for(const q of pops){q.y-=40*dt;q.t-=dt}pops=pops.filter(q=>q.t>0);
 for(const q of fly){q.t+=dt*2.4}if(fly.length&&fly[0].t>=1){fly=fly.filter(q=>q.t<1);const el=$('hCoin');el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}
 for(const q of flakes){q.y+=(q.v+speed*.25)*dt;q.x+=(Math.sin(q.y*.02+q.w)*20+Math.sin(T*.4)*26)*dt;if(q.y>H+10){q.y=-10;q.x=Math.random()*W}if(q.x<-5)q.x=W+4;if(q.x>W+5)q.x=-4}
 shake-=dt;skid-=dt;mag-=dt;ring-=dt;honkCd-=dt;splat-=dt;flash-=dt;bounce-=dt}
function parkStep(dt){const vy=vanY();speed=park.stop?190*Math.max(0,1-park.t2/.5):190;off+=speed*dt;for(const e of ents)e.y+=(speed-(e.v||0))*dt;ents=ents.filter(e=>e.y<H+200&&e.y>-300);
 vx+=(LANES[lane]-vx)*Math.min(1,dt*14);tilt=(LANES[lane]-vx)*.004;const bay=ents.find(e=>e.t==='bay');
 if(!park.stop&&(!bay||bay.y>vy+100))doPark(true);
 drift(dt);hud();if(park.stop){park.t2+=dt;if(park.t2>1.2){$('bH').textContent='Бип';endLeg()}}}
function endLeg(){const g=RUN[leg];checkMis(true);stars[leg]=missions.filter(m=>m.done).length;kmDone+=g.km;missAll+=ls.miss;if(ls.hits===0)award('clean');if(g.wheel)award('wheel');
 if(leg<RUN.length-1)brief(leg+1);else finish()}

function step(dt){const g=RUN[leg];let f=1;
 if(intro>0)intro-=dt;const iu=Math.max(0,intro/1.5);voff=280*iu*iu;const vy=vanY();
 if(turnA){turnA.t+=dt;speed=0;tilt=turnA.dir*.2*Math.sin(Math.PI*Math.min(1,turnA.t/1.1));vx+=(LANES[lane]-vx)*Math.min(1,dt*14);drift(dt);
  if(turnA.t>=1.1){turnA=null;duo(pick([['m','Бабу, как по рельсам'],['a','Поворотник включал?'],['m','Бабу, красиво вошёл']]),pick(['Всегда, Бушка','Бусик сам знает дорогу','Тридцать лет стажа']))}return}
 if(park)return parkStep(dt);
 const tr=ents.find(e=>e.t==='tram');
 if(tr){if(tr.y>vy-430){tr.x+=200*dt;if(Math.random()<.3)parts.push({k:'spark',x:tr.x+75+rnd(-4,4),y:tr.y+rnd(-4,4),vx:rnd(-80,80),vy:rnd(-80,80),t:.3,r:2})}if(tr.x<325){if(tr.y>vy-185)f=0;else if(tr.y>vy-330)f=.45}}
 const p=endless?0:Math.min(1,legT/g.dur);legT+=dt*f;speed=(endless?Math.min(540,270+legT*4.2):g.v0+(g.v1-g.v0)*p)*f*(1-iu*iu);
 comboT-=dt;if(comboT<=0&&combo){combo=0;mult=1}jam-=dt;
 const d=speed*dt;off+=d;rowAcc+=d;gap=290-40*p;if(endless){kmDone+=d/3800;if(kmDone>=10)award('kyiv')}
 const car=ents.find(e=>e.t==='car'&&e.y<vy+130),carLane=car?LANES.indexOf(car.lx):-1;
 const cr=ents.find(e=>e.t==='cross'&&!e.missed),noX=!ents.some(e=>e.t==='cross');
 if(rowAcc>=gap&&(endless||legT<g.dur-2.5)){rowAcc=0;if(jam<=0&&intro<=0)spawnRow(!!car||!!tr||!!cr,carLane,cr?cr.tg:null)}
 if((endless?legT>nextTurn:turnQ.length&&p>turnQ[0]&&p<.88)&&!car&&!tr&&noX){if(endless)nextTurn=legT+rnd(20,30);else turnQ.shift();const dir=Math.random()<.5?-1:1;ents.push({t:'cross',x:195,y:-150,dir,tg:dir<0?0:LANES.length-1});sign(dir);say('b',dir<0?'Бушка, сейчас налево':'Бушка, сейчас направо');
  const o=LANES;if(endless)LANES=LANES===L3?L4:L3;getBG(kind==='yard'?'river':'yard');LANES=o}
 if((endless?legT>tramNext:!tramDone&&p>.42)&&!car&&noX&&!tr){tramDone=true;tramNext=legT+rnd(34,50);ents.push({t:'tram',x:-210,y:-90});setTimeout(()=>duo(['m','Бабу, бибикни трамваю'],'Трамвай главный, Бушка'),900)}
 if(g.jamAt&&!jamDone&&p>g.jamAt&&!car&&!tr&&noX){jamDone=1;jam=8;jamRow=0;jamFree=1;duo(['a','Кажется, впереди пробка'],'Бусик пробок не боится, Бушка')}
 if(jam>0){jamRow-=dt;if(jamRow<=0){jamRow=1.5;const N=LANES.length;jamFree=Math.max(0,Math.min(N-1,jamFree+pick([-1,0,1])));for(let l=0;l<N;l++)if(l!==jamFree)ents.push({t:'car',x:LANES[l],lx:LANES[l],y:-120,v:g.v0*.42,c:pick(CARS),jam:1})}}
 carT-=dt;if(carT<=0&&!tr&&!car&&!cr&&jam<=0&&(endless||legT<g.dur-8)&&(tramDone||p<.3)){carT=rnd(g.car[0],g.car[1]);const l=Math.random()*LANES.length|0;ents.push({t:'car',x:LANES[l],lx:LANES[l],y:-120,v:speed*.42,c:pick(CARS)})}
 courT-=dt;if(courT<=0&&(endless||legT<g.dur-3)){spawnCour();courT=rnd(2.4,5.2)}
 if(goldAt&&legT>goldAt){goldAt=endless?legT+rnd(35,50):0;spawnCour('gold')}
 if(scootAt.length&&legT>scootAt[0]){scootAt.shift();if(endless)scootAt.push(legT+rnd(20,32));spawnCour('scoot')}
 if(kids.length&&p>kids[0]&&noX){kids.shift();ents.push({t:'kid',x:Math.random()<.5?56:337,y:-60,c:pick(['#E0483D','#2F6FDE','#FFC93C','#1FA37A'])})}
 if(!markDone&&p>(g.bridge?.5:.86)){markDone=true;if(g.wheel)say('a','Вон колесо обозрения, почти приехали');if(g.bridge&&kind==='river'){ents.push({t:'bridge',x:370,y:-60});award('bridge');say('m','Бабу, мост на Монастырский!')}}
 const tx=LANES[lane];tilt=skid>0?Math.sin(skid*26)*.13:(tx-vx)*.004;vx+=(tx-vx)*Math.min(1,dt*14);
 if(skid>0){sprayT-=dt;if(sprayT<=0){sprayT=.03;for(const a of[-20,20])parts.push({k:'spray',x:vx+a,y:vy+55,vx:rnd(-90,90),vy:rnd(20,120),t:.5,r:rnd(2,5)})}}
 for(const e of ents){e.y+=(speed-(e.v||0))*dt;const dx=Math.abs(e.x-vx),dy=Math.abs(e.y-vy),near=dx<36;
  switch(e.t){
  case'cour':case'tram':case'bridge':case'bay':break;
  case'kid':if(!e.thrown&&e.y>vy-250){e.thrown=1;if(ring>0)pop(e.x,e.y-30,'Привет, Бабу!');else parts.push({k:'ball',x:e.x,y:e.y,vx:(vx-e.x)/.35,vy:(vy-70-e.y)/.35-speed,t:.35,r:5})}break;
  case'cross':if(!e.missed){if(tries>=2&&e.y>vy-330&&lane!==e.tg){lane=e.tg;pop(vx,vy-100,'Бабу сам перестроился')}
   if(e.y>=vy-10){if(lane===e.tg){startTurn(e);return}e.missed=true;tries++;ls.miss++;sign(0);if(endless)nextTurn=legT+5;else turnQ.unshift(Math.min(.86,p+.06));duo(['m','Бабу, мы проехали поворот'],'Ничего, Бушка, сделаем круг')}}break;
  case'coin':if(mag>0&&dx<190&&dy<230){e.x+=(vx-e.x)*Math.min(1,dt*9);e.y+=(vy-e.y)*Math.min(1,dt*9)}
   if(dx<36&&dy<70){e.gone=true;const c0=coins;coins+=mult;ls.coins+=mult;fly.push({x:e.x,y:e.y,t:0});beep(1100+mult*90,.08,'triangle');if(c0<10&&coins>=10)say('b','Это на какао, Бушка');if(c0<40&&coins>=40)say('b','Это уже на аттракционы');if(c0<90&&coins>=90)say('m','Бабу, мы богаты')}break;
  case'kit':if(near&&dy<74){e.gone=true;sus=Math.min(3,sus+1);pop(vx,vy-90,'+1 подвеска');burst(vx,vy,'star',10,200);tune([660,990]);say('b','Изолента нашлась, Бушка')}break;
  case'mag':if(near&&dy<74){e.gone=true;mag=7;pop(vx,vy-90,'Магнит!');beep(500,.3,'sawtooth',.03);say('b','Монеты сами в бусик лезут')}break;
  case'pig':if(!e.gone&&e.y>vy-150&&dx<70)scatter(e);break;
  case'cat':if(!e.run&&e.y>vy-180&&dx<60){e.run=e.x<vx?-1:e.x>vx?1:(e.x<195?-1:1);pig++;pop(e.x,e.y-30,'Мяу!')}if(e.run){e.x+=e.run*300*dt;if(e.x<40||e.x>352)e.gone=true}break;
  case'ice':if(!e.done&&near&&dy<78){e.done=true;ice++;ls.ice++;if(ls.ice>=3)award('drift');skid=.7;beep(900,.3,'sine',.03);if(ice%2===1)duo(pick(L.iceL),pick(L.ice))}break;
  case'car':if(e.tl!=null){e.lx=LANES[e.tl];e.x+=(e.lx-e.x)*Math.min(1,dt*6)}e.brake=dx<40&&e.y<vy&&vy-e.y<260;
   if(!e.done){if(dx<44&&dy<108){e.done=true;bump('car');if(mode!=='play')return}else if(e.y>vy+125){e.done=true;dodge++;streak++;addCombo()}}break;
  default:if(e.done)break;
   if(near&&dy<78){e.done=true;e.gone=e.t==='cone';if(e.t==='cone')burst(e.x,e.y,'cone',6,220);bump(e.t);if(mode!=='play')return}
   else if(e.y>vy+95){e.done=true;dodge++;streak++;addCombo();if(streak%10===0)duo(pick(L.praise),pick(L.praiseR))}}}
 ents=ents.filter(e=>e.y<H+130&&e.y>-260&&!e.gone);
 drift(dt);
 puffT-=dt;if(puffT<=0&&speed>0){puffT=.09;parts.push({k:'puff',x:vx+13,y:vy+74,vx:rnd(-12,12),vy:70,t:.75})}
 checkMis(false);hud();
 if(!endless&&legT>=g.dur){park={stop:0,t2:0};sign(0);ents=ents.filter(e=>e.t!=='cross');ents.push({t:'bay',x:195,y:-170});$('bH').textContent='Стоп';say('b','Паркуемся, Бушка. Жми «Стоп» в рамке')}}

function cnt(id,v){const el=$(id),t0=performance.now();const f=t=>{const u=Math.min(1,(t-t0)/900);el.textContent=Math.round(v*u*(2-u));if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function finish(){mode='end';const tot=stars.reduce((a,b)=>a+b,0);sv.done=1;if(missAll===0)award('turns');if(coins>=100)award('rich');if(tot>=9)award('stars9');
 sv.stars=Math.max(sv.stars,tot);sv.cour=Math.max(sv.cour,cour);save();
 $('eKm').textContent=km(kmDone);for(const[i,v]of[['eCour',cour],['eDodge',dodge],['eCoin',coins],['ePud',ice],['eBush',bush],['ePig',pig],['eHonk',honks]])cnt(i,v);
 $('eStars').innerHTML=[0,1,2,3,4,5,6,7,8].map(i=>'<i class="'+(i<tot?'on':'')+'" style="animation-delay:'+(i*.12)+'s"></i>').join('');$('eStarsT').textContent=tot+' из 9 звёзд'+(tot>=9?'. Идеальное воскресенье!':tot>=sv.stars&&tot?'. Твой рекорд!':'');
 $('eNew').textContent=newSt.length?'Новые наклейки: '+newSt.map(id=>ST.find(s=>s[0]===id)[1]).join(', '):'';
 const c=Math.floor(coins/5);$('eIce').textContent=c?'Монет хватило бы на '+c+' какао. Бабу всё равно заплатил сам.':'Монет не хватило даже на какао. Бабу всё равно купил.';
 $('eRank').textContent=tot>=8?'Главная Бушка Днепра':cour>=25?'Главный счетовод курьеров':tot>=4?'Штурман бусика':'Пассажир с характером';
 show('end');setTimeout(()=>tune([523,659,784,1047].slice(0,1+Math.ceil(tot/3))),300)}
