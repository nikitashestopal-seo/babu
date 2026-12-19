
// ---------- Mamuka's yard
let bq=null,bbqDone=0,bbqTry=0,bbqSeen=0,bbqAfter=0;
const fI={};for(const k of['m','b','a','k','o']){const s=String(AV[k]||'').match(/src="([^"]+)"/);if(s){fI[k]=new Image();fI[k].src=s[1]}}
{const e=$('tR')&&$('tR').querySelector('img');if(e){fI.b=new Image();fI.b.src=e.src}}
const BQP=[{k:'b',x:38,s:.86,c:'#4C5C86',c2:'#2C3754',sc:'#D8493E',hat:{c:'#3A466E',b:'#5B6996'}},{k:'m',x:93,s:.72,c:'#1FC2B1',c2:'#0F8377',sc:'#FFC93C',hat:{c:'#FFC93C',b:'#F2AE1E',pom:'#FFF6DE'}},{k:'k',x:160,s:1,c:'#565D78',c2:'#30354A',sc:'#2F6FDE',ap:1},{k:'i',x:229,s:.86,c:'#3F8F68',c2:'#27603F',sc:'#F4F6FB'},{k:'a',x:292,s:.84,c:'#F0876A',c2:'#C4583A',sc:'#F4F6FB',hat:{c:'#F7F9FD',b:'#D5DDEC',pom:'#F0876A'}},{k:'o',x:350,s:.8,c:'#9A66DC',c2:'#6A3FA8',sc:'#FFC93C',hood:1}];
const PY=2;
AV.i=AV.i||av('Н','#2F6FDE');
{const s=String(AV.i).match(/src="([^"]+)"/);if(s){fI.i=new Image();fI.i.src=s[1]}}
const BQC=Array.from({length:78},(_,i)=>[46+(i*53)%298,10+(i*29)%92,7+i%5*1.3,i*1.7]);
const bqM=()=>H-(bq&&bq.v===1?320:262),bqG=()=>Math.max(270,bqM()-172);
const mc=c=>{const A=[236,150,142],B=[214,132,48],D=[38,32,30],u=Math.min(1,c/.85),v=Math.max(0,Math.min(1,(c-.95)/.4)),m=A.map((a,i)=>a+(B[i]-a)*u).map((a,i)=>Math.round(a+(D[i]-a)*v));return'rgb('+m+')'};
function bqCh(y,c,i){const w=28,h=20;x.save();x.translate(0,y);x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=5;x.shadowOffsetY=2;R(-w/2,0,w,h,7,mc(c));x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0;
 x.beginPath();x.roundRect(-w/2,0,w,h,7);x.fillStyle=LG(-w/2,0,w/2,0,'rgba(0,0,0,.3)','rgba(0,0,0,0)','rgba(255,255,255,.1)','rgba(0,0,0,.32)');x.fill();x.fillStyle=LG(0,0,0,h,'rgba(255,236,205,.42)','rgba(255,236,205,0)','rgba(0,0,0,.25)');x.fill();
 if(c>.4){x.globalAlpha=Math.min(.8,(c-.4)*1.7);P('M-9 5 l6 10 M-1 4 l6 11 M7 5 l4 8',0,'#24140E',2.2);x.globalAlpha=1}
 O(-6+i%2*6,5,3.4,'rgba(255,255,255,.34)',1.5);x.restore()}
function bqSk(c){R(-1.7,-14,3.4,150,1.2,LG(-2,0,2,0,'#7E8798','#F4F6FA','#7E8798'));poly([[-1.7,-14],[0,-22],[1.7,-14]],'#C9CFD8');x.strokeStyle='#D5DAE3';x.lineWidth=2.6;x.beginPath();x.arc(0,142,6,0,7);x.stroke();P('M-2 124 l4 3 M-2 129 l4 3',0,'#8E96A6',1.2);
 for(let i=0;i<4;i++){bqCh(6+i*24,c,i);if(i<3){x.strokeStyle='#F7F1E3';x.lineWidth=2.6;x.beginPath();x.ellipse(0,27.5+i*24,10.5,2.4,0,0,7);x.stroke();x.strokeStyle='rgba(190,150,200,.5)';x.lineWidth=1;x.beginPath();x.ellipse(0,27.5+i*24,7,1.3,0,0,7);x.stroke()}}}
function bqFace(k,r){if(k==='i'){O(0,-3,r+1,'#2B2630');O(0,3,r-2,'#EBBE98');P('M'+(-r+3)+' 6 Q0 '+(r+6)+' '+(r-3)+' 6',0,'rgba(60,50,55,.35)',6);O(-7,0,2.2,'#22252F');O(7,0,2.2,'#22252F');P('M-10 -6 h7 M3 -6 h7',0,'#2B2630',2);P('M-6 9 q6 4 12 0',0,'#8E3A32',2);return}
 if(k==='o'){O(0,-2,r+3,'#2A2433');R(-r-3,-2,8,r+17,4,'#2A2433');R(r-5,-2,8,r+17,4,'#2A2433')}else{O(0,-2,r+2,'#E3C179');O(0,-r-5,8,'#E3C179')}
 O(0,2,r-3,'#F2C8A6');O(-7,1,2.2,'#22252F');O(7,1,2.2,'#22252F');P('M-7 9 q7 6 14 0',0,'#C2453B',2);O(-12,8,3.2,'rgba(240,120,110,.5)');O(12,8,3.2,'rgba(240,120,110,.5)')}
function bqSkS(c){const q=Math.max(0,Math.min(24,Math.round(c*16)));x.save();x.translate(0,63);spr('sk'+q,48,184,()=>{x.translate(0,-63);bqSk(q/16)});x.restore()}
// guests: a two-part arm (shoulder angle A, elbow B), a cached jacket and a cached head (photo, hat or hood)
function bqArm(p,d,A,B,tool){x.save();x.translate(d*26,-50);x.rotate(-d*A);R(-7.5,-5,15,31,7.5,p.c2);R(-4.5,-2,6,24,3,p.c);x.translate(0,22);x.rotate(-d*B);R(-7,-5,14,27,7,p.c2);R(-4,-2,5.5,19,2.7,p.c);R(-7.6,15,15.2,6.5,3,'rgba(0,0,0,.28)');O(0,27,7.4,p.sc);O(-d*6.2,24,3.1,p.sc);
 if(tool===1){R(-16,26,32,32,3,'#EDE4CC');P('M-10 34 h20 M-10 42 h20 M-10 50 h20',0,'rgba(120,130,150,.45)',1.4)}if(tool===2){P('M-3 30 V62 M3 30 V62',0,'#D5DAE3',2.4);O(0,30,3,'#8E96A6')}x.restore()}
function bqBody(p){const k=p.k,body='M-31 8 V-43 Q-31 -57 -18 -61 L-9 -65 H9 L18 -61 Q31 -57 31 -43 V8 Z',dk='rgba(0,0,0,.2)';
 P(body,LG(-31,0,31,0,p.c2,p.c,p.c,p.c2));P('M-18 -60.5 Q-30 -56.5 -30.4 -43',0,'rgba(255,255,255,.2)',1.6);
 if(k==='m'){P('M-31 -8 H31 M-31 -22 H31 M-31 -36 H31 M-27 -50 H27',0,'rgba(0,0,0,.17)',1.4);P('M-31 -6.5 H31 M-31 -20.5 H31 M-31 -34.5 H31',0,'rgba(255,255,255,.12)',1);P('M0 -62 V8',0,'rgba(255,255,255,.32)',1.6)}
 if(k==='b'){P('M0 -58 V8',0,dk,1.6);P('M-9 -65 L-17 -51 L-2 -49 Z',p.c2);P('M9 -65 L17 -51 L2 -49 Z',p.c2);R(9,-34,15,3.2,1.6,dk);R(-24,-34,15,3.2,1.6,dk)}
 if(k==='k'){for(let a=-26;a<=26;a+=6.5)P('M'+a+' -56 V8',0,'rgba(255,255,255,.06)',1.4)}
 if(k==='i'){R(-4.5,-58,9,66,2,'rgba(0,0,0,.14)');for(const y of[-44,-30,-16])O(0,y,2.1,'#DDE9E0');R(-27,-18,17,4,2,dk);R(10,-18,17,4,2,dk)}
 if(k==='a'){P('M-10 -64 L0 -42 L10 -64',0,dk,1.6);P('M0 -42 V8',0,dk,1.4);for(const y of[-32,-18])for(const a of[-7,7])O(a,y,2.3,'#FFE4DA')}
 if(k==='o'){P('M0 -58 V8',0,dk,1.6);for(const y of[-40,-24]){R(-8,y,16,3.6,1.8,'#4A2A80');O(-8,y+1.8,2.3,'#E9DDFB');O(8,y+1.8,2.3,'#E9DDFB')}}
 x.save();x.beginPath();x.rect(-32,-30,64,40);x.clip();P(body,LG(0,-30,0,8,'rgba(255,150,60,0)','rgba(255,150,60,.42)'));x.restore();
 if(p.ap){R(-21,-46,42,56,7,LG(0,-46,0,10,'#FFFFFF','#DCE3EE'));P('M-20 -44 L-11 -62 M20 -44 L11 -62',0,'#F4F6FB',3.2);R(-12,-20,24,14,3,'#CBD4E3');P('M-21 -28 H21',0,'rgba(120,130,150,.35)',1)}
 {R(-15,-70,30,12.5,6,p.sc);P('M-12 -64 h24',0,'rgba(0,0,0,.14)',1.2);if(!p.ap){R(4,-63,10.5,23,4,p.sc);P('M5 -49 h8.5 M5 -45 h8.5',0,'rgba(0,0,0,.2)',1.2);P('M6.5 -40 v3.5 M9.2 -40 v3.5 M12 -40 v3.5',0,p.sc,1.6)}}}
function bqHead(p,r,im){
 if(p.hood){O(0,3,r+11,p.c2);x.strokeStyle='#D3DBEC';x.lineWidth=9;x.lineCap='round';x.beginPath();x.arc(0,1.5,r+6,2.5,6.92);x.stroke();x.strokeStyle='#F1F4FA';x.lineWidth=7;x.beginPath();x.arc(0,.5,r+6,2.5,6.92);x.stroke();for(let i=0;i<=20;i++){const q=2.5+i*.221;O(Math.cos(q)*(r+9.4),.5+Math.sin(q)*(r+9.4),2.3,'#F1F4FA')}}
 O(0,2,r+3,'rgba(8,10,30,.35)');O(0,0,r+2.5,'#fff');
 if(im){x.save();x.beginPath();x.arc(0,0,r,0,7);x.clip();x.drawImage(im,-r,-r,2*r,2*r);x.fillStyle=LG(0,-r,0,r,'rgba(20,26,70,.12)','rgba(255,150,60,.18)');x.fillRect(-r,-r,2*r,2*r);x.restore()}else bqFace(p.k,r);
 if(p.hat){const h=p.hat,R1=r+4.5,ex=Math.cos(.62)*R1,ey=1-Math.sin(.62)*R1;x.fillStyle=h.c;x.beginPath();x.arc(0,1,R1,Math.PI+.62,-.62);x.quadraticCurveTo(0,ey-10,-ex,ey);x.fill();
  for(const a of[-15,-7.5,0,7.5,15])P('M'+a+' '+(-20+Math.abs(a)*.22)+' L'+a*.7+' '+(-28+Math.abs(a)*.3),0,'rgba(0,0,0,.1)',1.3);
  P('M'+(-ex-.5)+' '+(ey+.5)+' Q0 '+(ey-9.5)+' '+(ex+.5)+' '+(ey+.5),0,h.b,7.5);P('M'+(-ex+2)+' '+(ey-1.5)+' Q0 '+(ey-11)+' '+(ex-2)+' '+(ey-1.5),0,'rgba(255,255,255,.22)',1.4);
  if(h.pom){O(0,-31.5,7.5,h.pom);O(-2.2,-33.5,3,'rgba(255,255,255,.55)')}}}
function bqPerson(p,by,b){const ch=Math.min(1,p.ch||0),bob=Math.sin(T*2.2+p.x)*1.4,j=ch?Math.abs(Math.sin(T*9+p.x))*8*ch:0,sw=Math.sin(T*1.25+p.x*.7);
 x.save();x.translate(p.x,by-bob-j+(p.up||0)*170);x.scale(p.s,p.s);x.rotate(sw*.014+(ch?Math.sin(T*9+p.x)*.03*ch:0));
 for(const d of[-1,1]){let A=.16+Math.sin(T*1.7+p.x+d)*.04,B=.12,tool=0;
  if(ch){A=2.25+Math.sin(T*11+p.x+d)*.22;B=.35+Math.sin(T*11+p.x+d+1.2)*.45}
  else if(p.ask>0){A=2.2+Math.sin(T*7+d)*.08;B=.3+Math.sin(T*14+d)*.45}
  else if(p.k==='k'&&d===1&&b.ph===1){if(b.v===1){A=.7;B=.45+b.fan*Math.sin(T*30)*.5;tool=1}else if(b.v===0){A=.3+Math.sin(T*3)*.06;B=.22+Math.sin(T*3)*.12;tool=2}}
  else if(p.k==='i'&&d===-1&&b.nagT<1.6){A=2.2;B=.25+Math.sin(T*16)*.3}
  bqArm(p,d,A,B,tool)}
 x.save();x.translate(0,-28);spr('pB'+p.k,84,88,()=>{x.translate(0,28);bqBody(p)});x.restore();
 const im=fI[p.k],ok=im&&im.complete&&im.naturalWidth;
 x.save();x.translate(0,-93);x.rotate(Math.sin(T*1.1+p.x*2)*.035-sw*.014+(ch?Math.sin(T*9+p.x+1)*.07*ch:0));if(ok)spr('pH'+p.k,84,88,()=>bqHead(p,25,im));else bqHead(p,25,null);x.restore();
 x.restore()}
function bqVan(cx,by,lit,rot){x.save();x.translate(cx,by);O(0,2,78,'rgba(10,14,40,.3)',7);
 if(lit>0){x.globalCompositeOperation='lighter';x.fillStyle=LG(66,0,190,0,'rgba(255,240,190,'+(.5*lit).toFixed(2)+')','rgba(255,240,190,0)');x.beginPath();x.moveTo(66,-22);x.lineTo(190,-46);x.lineTo(190,6);x.closePath();x.fill();x.globalCompositeOperation='source-over'}
 P('M-72 -8 V-54 Q-72 -64 -62 -64 H26 Q38 -64 46 -53 L62 -32 Q72 -28 72 -17 V-8 Z',LG(0,-64,0,-8,'#E4E8EE','#AEB6C3','#7F8898'),'#4C5462',1.2);
 P('M30 -58 H34 Q40 -56 55 -33 H30 Z',LG(0,-58,0,-33,'#1D3350','#6D9CC8'));R(-4,-58,28,24,4,LG(0,-58,0,-34,'#1D3350','#5F8DBA'));
 P('M-64 -30 H70',0,'rgba(70,80,96,.45)',1.2);P('M-6 -62 V-10 M-38 -62 V-10',0,'rgba(70,80,96,.45)',1);R(-30,-28,7,2.5,1,'#454D5A');
 R(-72,-26,5,10,2,'#E0362B');R(66,-24,6,8,2,lit>0?'#FFF6D0':'#D9DEE6');R(-74,-12,148,6,3,'#343A48');
 for(const a of[-44,42]){O(a,-5,12.5,'#14161C');O(a,-5,6.8,'#AEB6C3');x.save();x.translate(a,-5);x.rotate(rot||0);for(let i=0;i<5;i++){x.rotate(1.2566);P('M0 1.5 V6.6',0,'#5A6371',1.7);O(0,9.6,1,'#3A3F4C')}x.restore();O(a,-5,2.2,'#5A6371')}
 P('M-66 -64 Q-40 -70 -8 -65 Q10 -69 28 -64',0,'#F4F8FD',4);x.restore()}
// the yard itself is a picture (src/art/yard.jpg, made in Ideogram): the house stands on the line YB px from its top at width 390.
// Code adds what moves: the garland under the eaves, light in the windows, chimney smoke, the cat and the snowman.
const yI=$('yardBg'),YB=338;let yC=null;
function yCol(){if(yC)return yC;yC=['rgb(10,13,58)','rgb(176,189,238)'];try{const c=document.createElement('canvas');c.width=c.height=1;const q=c.getContext('2d'),g=sy=>{q.drawImage(yI,0,sy,yI.naturalWidth,2,0,0,1,1);const d=q.getImageData(0,0,1,1).data;return'rgb('+d[0]+','+d[1]+','+d[2]+')'};yC=[g(0),g(yI.naturalHeight-2)]}catch(e){}return yC}
const GAR=[];for(let s=0;s<6;s++)for(const t of[.17,.5,.83])GAR.push([77+(s+t)*39.3,-89+26*t*(1-t)]);
function bqDeco(gy,b){let d='';for(let s=0;s<6;s++){const a=77+s*39.3;d+='M'+a+' '+(gy-92)+' Q'+(a+19.65)+' '+(gy-79)+' '+(a+39.3)+' '+(gy-92)+' '}P(d,0,'rgba(16,20,56,.6)',1);
 if(b.deco.snm){x.save();x.translate(238,gy+24);O(0,13,17,'rgba(60,76,150,.22)',4);O(0,0,12,'#EEF3FB');O(0,-15,8.5,'#F7FAFD');O(3,2,9,'rgba(150,168,222,.25)');O(-2.5,-17,1.2,'#22252F');O(2.5,-17,1.2,'#22252F');P('M0 -14 l6 2',0,'#FF8A1F',2.2);R(-6,-27,12,6,2,'#E0483D');R(-8,-22,16,2.4,1.2,'#E0483D');x.restore()}
 if(b.deco.cat){x.save();x.translate(352,gy-38);P('M10 0 q9 -3 7 -11',0,'#22252F',3);O(0,0,10,'#22252F',6.5);O(-9,-6,5.5,'#22252F');P('M-13 -10 l1 -6 l4 4 M-8 -12 l3 -5 l2 6','#22252F');O(-11,-6.5,1,'#FFC93C');O(-7.5,-6.5,1,'#FFC93C');x.restore()}}
function bqGar(gy,b){const cols=b.deco.gar?['#FF5A4F','#FFC93C','#4FD08A','#5FB4FF','#FF8AD8']:['#FFE9A8','#FFD27A'],fl=.5+.3*Math.sin(T*5)+.2*Math.sin(T*13);
 x.globalCompositeOperation='lighter';x.globalAlpha=.16+.1*fl;for(const a of[130,260]){x.save();x.translate(a,gy-60);spr('yWin',130,120,()=>{x.fillStyle=RG(0,0,6,60,'rgba(255,196,104,.95)','rgba(255,186,90,0)');x.fillRect(-65,-60,130,120)});x.restore()}x.globalCompositeOperation='source-over';
 GAR.forEach(([a,bb],i)=>{const on=.4+.6*Math.max(0,Math.sin(T*2.6+i*1.9)),c=cols[i%cols.length];x.globalAlpha=on*.28;O(a,gy+bb,5.6,c);x.globalAlpha=on;O(a,gy+bb,2.7,c)});x.globalAlpha=1}
function bqMangal(mt,b){const a=34,c=356,ht=b.v===1?b.heat:.66+Math.sin(T*2)*.05;
 x.save();x.translate(195,mt+110);spr('mgB',392,250,()=>{x.translate(-195,-110);const mt=0;O(195,mt+218,175,'rgba(8,10,30,.42)',11);
  for(const l of[a+16,c-24])R(l,mt+150,8,68,2,LG(l,0,l+8,0,'#0E1016','#454C60','#0E1016'));P('M'+(a+22)+' '+(mt+200)+' H'+(c-22),0,'#14171F',4);
  R(a-7,mt-9,c-a+14,126,11,LG(0,mt-9,0,mt+117,'#6A7288','#2B303D'));P('M'+(a-1)+' '+(mt-7)+' H'+(c+1),0,'rgba(255,255,255,.35)',1.6);R(a+4,mt+2,c-a-8,106,6,'#09090C');
  for(const[cx,cy,r]of BQC){O(cx,mt+cy,r,'#1A1311',r*.82);O(cx,mt+cy,r*.7,'#3A1410',r*.55);O(cx-r*.3,mt+cy-r*.34,r*.3,'rgba(215,215,222,.3)',r*.18)}
  x.fillStyle=LG(0,mt+2,0,mt+30,'rgba(0,0,0,.7)','rgba(0,0,0,0)');x.fillRect(a+4,mt+2,c-a-8,28);
  R(a-7,mt+110,c-a+14,52,7,LG(0,mt+110,0,mt+162,'#566078','#1C202A'));P('M'+(a-3)+' '+(mt+112)+' H'+(c+3),0,'rgba(255,255,255,.28)',1.5);
  for(const rx of[a+2,c-2])for(const ry of[mt+118,mt+154])O(rx,ry,2.2,'#8E96A6');
  for(const d of[-1,1]){x.strokeStyle='#14171F';x.lineWidth=5;x.beginPath();x.arc(195+d*172,mt+60,13,d<0?1.57:-1.57,d<0?4.71:1.57);x.stroke()}});x.restore();
 for(const g of[0,1]){x.globalAlpha=Math.max(.05,Math.min(1,ht*.95+Math.sin(T*2.6+g*2.4)*.2));x.save();x.translate(195,mt+55);spr('mgC'+g,330,118,()=>{x.translate(-195,-55);BQC.forEach(([cx,cy,r],i)=>{if(i%2!==g)return;x.fillStyle=RG(cx,cy,0,r,'rgba(255,238,170,.95)','rgba(255,120,30,.9)','rgba(150,25,10,.35)','rgba(60,10,5,0)');x.beginPath();x.ellipse(cx,cy,r,r*.82,0,0,7);x.fill()})});x.restore()}x.globalAlpha=1;
 if(ht>.9)for(let i=0;i<6;i++){const fx=105+i*60+(i>3?-30:0),fh=(ht-.88)*150*(.65+.35*Math.sin(T*15+i*2.3));x.globalAlpha=.8;P('M'+(fx-7)+' '+(mt+62)+' Q'+(fx-5)+' '+(mt+62-fh*.6)+' '+(fx+Math.sin(T*9+i)*3)+' '+(mt+62-fh)+' Q'+(fx+6)+' '+(mt+62-fh*.5)+' '+(fx+7)+' '+(mt+62)+' Z','rgba(255,170,50,.9)');x.globalAlpha=1}
 x.save();x.globalAlpha=Math.min(1,.45+ht*.5);x.translate(195,mt+40);spr('mgG',390,330,()=>{x.fillStyle=RG(0,15,10,165,'rgba(255,120,40,.5)','rgba(255,120,40,0)');x.fillRect(-195,-165,390,330)});x.restore();
 for(let i=0;i<9;i++){const f=.55+.45*Math.sin(T*4+i*1.7);R(a+16+i*33.5,mt+140,20,5,2.5,'rgb(255,'+Math.round(110+70*f)+','+Math.round(30+40*f)+')')}}
function bqSign(mt,b){if(!b.msg)return;P('M96 '+(mt+162)+' V'+(mt+172)+' M294 '+(mt+162)+' V'+(mt+172),0,'#8E96A6',2);R(60,mt+171,270,31,5,'#111');R(62,mt+173,266,27,3.5,'#F7F7F4');x.fillStyle='#111';x.font='800 12.5px Rubik,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(b.msg,195,mt+185.5);
 if(b.ph===1){const u=b.v===0?b.sk.filter(s=>s.done).length/5:b.v===1?Math.min(1,b.zt/6.5):b.hits/8;R(66,mt+195,258,3.5,1.7,'rgba(17,17,17,.14)');R(66,mt+195,258*u,3.5,1.7,'#2F6FDE')}}
function bqBub(ax,ay,s,k){x.save();x.font='800 13px Rubik,sans-serif';const w=x.measureText(s).width+22,cx=Math.max(w/2+6,Math.min(W-w/2-6,ax));x.translate(cx,ay);x.scale(k,k);R(-w/2+1,-15,w,30,11,'rgba(8,10,30,.3)');R(-w/2,-17,w,30,11,'#fff');poly([[ax-cx-7,12],[ax-cx+7,12],[ax-cx,22]],'#fff');x.fillStyle='#1B2140';x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,-1.5);x.restore()}
function bbqDraw(){const b=bq,gy=bqG(),mt=bqM(),g=RUN[leg];x.save();
 const yk=yI&&yI.complete&&yI.naturalWidth?1:0,dk=C.width+'x'+C.height+'|'+gy+'|'+yk;if(b.bgK!==dk){b.bgK=dk;const cv=b.bgC||(b.bgC=document.createElement('canvas'));cv.width=C.width;cv.height=C.height;const o=x;x=cv.getContext('2d');x.setTransform(C.width/W,0,0,C.width/W,0,0);
 if(yk){const ih=W*yI.naturalHeight/yI.naturalWidth,iy=gy-YB,[c0,c1]=yCol(),e=iy+ih;x.fillStyle=c0;x.fillRect(0,0,W,Math.max(0,iy)+2);x.drawImage(yI,0,iy,W,ih);
  x.fillStyle=LG(0,e-46,0,e,c1.replace(')',',0)').replace('rgb(','rgba('),c1);x.fillRect(0,e-46,W,47);x.fillStyle=LG(0,e,0,Math.max(e+1,H),c1,'#8C9BCC');x.fillRect(0,e,W,Math.max(0,H-e))}
 else{x.fillStyle=LG(0,0,0,gy,'#10163C','#252C66','#5B4F8E','#A8789A');x.fillRect(0,0,W,gy+2);x.fillStyle=LG(0,gy,0,H,'#C6D3EC','#9FB1D8','#7E90BF');x.fillRect(0,gy,W,H-gy)}
 for(let i=0;i<14;i++)O((i*71)%W,gy+40+(i*43)%Math.max(40,mt-gy-50),16+i%5*5,'rgba(255,255,255,.13)',5);
 bqDeco(gy,b);
 x.fillStyle=RG(W/2,H/2,H*.32,H*.78,'rgba(10,14,45,0)','rgba(10,14,45,.34)');x.fillRect(0,0,W,H);x=o}
 x.drawImage(b.bgC,0,0,W,H);bqGar(gy,b);
 for(const q of b.ps)if(q.k==='ch'){x.globalAlpha=q.t/q.t0*.5;O(q.x,q.y,q.r*(1.6-q.t/q.t0),'#C9D0E4');x.globalAlpha=1}
 // table and Darya
 const tx=330,ty=gy+34;O(tx,ty+34,50,'rgba(10,14,40,.25)',6);R(tx-50,ty,100,8,3,'#EEF3FB');R(tx-46,ty+8,92,7,0,'#C7D2E8');for(const a of[-40,36])R(tx+a,ty+15,5,20,1,'#5A6789');
 O(tx-28,ty-2,13,'#F4EAD2',4);O(tx-28,ty-4,11,'#EADDBC',3.2);for(const[a,c]of[[2,0],[9,-4],[-4,-4],[5,-8]])O(tx+a,ty-5+c,4.6,'#FF8A1F');R(tx+22,ty-18,14,18,3,'#D8493E');P('M'+(tx+36)+' '+(ty-12)+' q7 0 5 -7',0,'#D8493E',3);R(tx+25,ty-22,8,4,2,'#22252F');
 x.globalAlpha=.4;for(let i=0;i<3;i++){const u=(T*.5+i/3)%1;O(tx+29+Math.sin(u*6+i)*3,ty-24-u*22,2+u*4,'#fff')}x.globalAlpha=1;
 for(let i=0;i<b.plate;i++){x.save();x.translate(tx-38+i*5,ty-6);x.rotate(1.35);x.scale(.23,.23);bqSkS(.82);x.restore()}
 const dx=195+Math.min(1,Math.max(0,(b.ph?1:(b.t-1.2)/1.6)))*96;x.save();x.translate(dx,gy+22);x.scale(.62,.62);const ds=Math.sin(T*2.4);P('M-24 0 V-34 Q-24 -58 0 -58 Q24 -58 24 -34 V0 Z','#D8493E');R(-13,-63,26,10,5,'#F4F6FB');x.save();x.translate(22,-46);x.rotate(-2.5-ds*.25);R(-5,0,10,34,5,'#B8392F');O(0,36,5.5,'#F2C8A6');x.restore();x.translate(0,-82);bqFace('d',21);x.restore();
 {const st=b.ph===0&&b.t>1.6?Math.exp(-(b.t-1.6)*4)*Math.sin((b.t-1.6)*15):0;x.save();x.translate(b.vanX,gy+70);x.rotate(st*.012);x.translate(-b.vanX,-(gy+70)-st*2.5);bqVan(b.vanX,gy+70,b.ph===0?Math.max(0,1-(b.t-1.6)/1.2):0,b.vanX/12.5);x.restore();if(b.ph===0&&b.t<1.6&&Math.random()<.5)b.ps.push({k:'sm',x:b.vanX-50,y:gy+68,vx:-rnd(20,60),vy:-rnd(4,20),t:.6,t0:.6,r:rnd(3,6)})}
 for(const p of b.P){if(p.up>0){x.save();x.beginPath();x.rect(0,0,W,mt-8);x.clip();bqPerson(p,mt+PY,b);x.restore()}else bqPerson(p,mt+PY,b)}
 bqMangal(mt,b);
 for(const s of b.sk){if(s.done)continue;x.save();x.translate(s.x,mt+2);if(s.fl>0){x.scale(Math.cos(s.fl*Math.PI),1);x.translate(0,-Math.sin(s.fl*Math.PI)*22)}bqSkS(b.v===0?s.c:b.v===1?.1+Math.min(.78,b.zt/6.5*.78):.82);x.restore();
  if(b.ph===1&&b.v===0&&s.c>=.7&&s.c<=1.08){const k=.5+.5*Math.sin(T*10);x.save();x.translate(s.x,mt-34-k*5);O(0,0,19,'rgba(255,201,60,.35)');O(0,0,15,'#FFC93C');x.strokeStyle='#1B2140';x.lineWidth=2.6;x.lineCap='round';x.beginPath();x.arc(0,0,7,-.4,4.2);x.stroke();poly([[-9,-6],[-2,-7],[-6,-1]],'#1B2140');x.restore()}
  if(b.ph===1&&b.v===0&&s.c>1.2){x.globalAlpha=.5;O(s.x+Math.sin(T*6+s.x)*4,mt-10-(T*40%34),9,'#3A3F4C');x.globalAlpha=1}}
 bqSign(mt,b);
 for(const q of b.ps){const u=q.t/q.t0;if(q.k==='sm'){x.globalAlpha=u*.3;O(q.x,q.y,q.r*(1.9-u),'#E4E9F4');x.globalAlpha=1}else if(q.k==='sp'){x.globalAlpha=u;O(q.x,q.y,q.r,u>.5?'#FFE08A':'#FF8A3C');x.globalAlpha=1}else if(q.k==='st'){x.save();x.translate(q.x,q.y);star(0,0,q.r*3*u,5,.45,q.x,'#FFC93C');x.restore()}}
 if(b.ph===1&&b.v===1){const bx=85,bw=220,by=mt-34;R(bx-6,by-24,bw+12,44,12,'rgba(18,22,50,.88)');R(bx,by,bw,14,7,'#3E4A7A');R(bx+bw*.55/1.25,by,bw*.35/1.25,14,4,'#3FBF7A');R(bx+bw*.9/1.25,by,bw*.35/1.25,14,7,'#E0483D');const nx=bx+bw*Math.min(1.25,b.heat)/1.25;R(nx-3,by-5,6,24,3,'#fff');x.fillStyle='#fff';x.font='800 11px Rubik,sans-serif';x.textAlign='center';x.fillText(b.heat>.9?'Горячо!':b.heat<.55?'Остывает':'То что надо',195,by-11)}
 for(const p of b.P)if(p.ask>0){const hy=mt+PY-90*p.s,k=Math.min(1,(2.1-p.ask)*8),ax=Math.max(40,Math.min(W-40,p.x));x.save();x.translate(ax,hy-34*p.s-22);x.scale(k,k);R(-34,-17,68,32,12,'#fff');poly([[-7,14],[7,14],[0,24]],'#fff');x.fillStyle='#1B2140';x.font='800 14px Rubik,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('Мне!',-8,0);x.save();x.translate(19,-13);x.rotate(.5);x.scale(.17,.17);bqSkS(.82);x.restore();R(-28,17,56*Math.max(0,p.ask/2.1),3,1.5,'#FFC93C');x.restore()}
 for(const q of b.bub)if(q.d<=0){const p=b.P.find(p=>p.k===q.k);bqBub(p.x,mt+PY-2-(p.hat?128:118)*p.s-24+(p.up||0)*170,q.s,Math.min(1,(q.t0-q.t)*8))}
 for(const f of b.fl){const u=Math.min(1,f.t),e=u*u*(3-2*u);x.save();x.translate(f.x0+(f.x1-f.x0)*e,f.y0+(f.y1-f.y0)*e-Math.sin(u*3.14)*70);x.rotate(u*6.28+1);x.scale(.42-.14*u,.42-.14*u);x.translate(0,-60);bqSkS(.82);x.restore()}
 const n=Math.max(22,g.snow);x.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<n;i++){const q=flakes[i];x.beginPath();x.arc(q.x,q.y%(H+10),q.r,0,7);x.fill()}
 x.font='800 13px Rubik,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';
 for(const q of pops){const w=x.measureText(q.s).width+24,k=Math.min(1,(1.1-q.t)*7);x.save();x.translate(q.x,q.y);x.scale(k,k);x.globalAlpha=Math.min(1,q.t*2);R(-w/2,-14,w,24,12,'#FFC93C');x.fillStyle='#1B2140';x.fillText(q.s,0,3);x.restore()}
 if(b.fade>0){x.fillStyle='rgba(8,10,28,'+b.fade.toFixed(2)+')';x.fillRect(0,0,W,H)}
 x.restore()}
function bbqStart(v){const n=sv.bbq||0;
 bq={v:v!=null?v:n%3,ph:0,t:0,fade:1,ps:[],fl:[],vanX:-190,msg:'',plate:0,fan:0,heat:.3,zt:0,gt:0,hot:0,askT:.8,asks:0,hits:0,endT:0,
  deco:{cat:Math.random()<.6,snm:Math.random()<.6,gar:Math.random()<.55},
  sk:[0,1,2,3,4].map(i=>({x:75+i*60,c:rnd(0,.4),r:rnd(.17,.24),side:0,good:0,late:0,burn:0,done:0,fl:0,rd:0})),
  P:BQP.map(p=>({...p,up:p.k==='k'||p.k==='o'?0:1,ch:0,ask:0})),bub:[],nagT:9};
 const b=bq;mode='bbq';wrap.classList.add('bq');speed=0;sign(0);ents=[];parts=[];trk=[];pops=[];fly=[];turnA=null;slowT=0;zoom=1;shake=0;$('hTo').textContent='У дяди Мамуки';$('tip').style.opacity=0;
 beep(440,.18,'square',.05);setTimeout(()=>beep(554,.22,'square',.05),200);
 b.ev=[[.5,()=>say('k',pick(['Мамука: Наконец-то! Заходите, гости дорогие','Мамука: Брат приехал! Мари, как ты выросла','Мамука: Проходите, мангал как раз готов']))],
  [1.9,()=>{say('b',pick(['Брат, принимай гостей','Мамука, у тебя пахнет на всю улицу','Брат, мы голодные как после смены']));for(const p of b.P)if(p.up)p.go=1;tune([523,659,784],.12)}],
  [3.7,()=>{say('i',pick(['Никитос: Мамука, уголь ещё не прогорел, не ставь шампуры!','Никитос: Мамука, подожди, уголь не сгорел. Рано шампуры ставить!','Никитос: Стой, Мамука! Уголь не прогорел, не ставь на мангал']));b.nagT=0}],
  [5.6,()=>say('k',pick(['Мамука: Никитос, дорогой, я этот уголь с утра грею','Мамука: Никитос, уголь идеальный. Смотри и учись','Мамука: Никитос, ты это каждый раз говоришь и каждый раз добавки просишь']))],
  [7.6,()=>{b.ph=1;b.t=0;b.nagT=rnd(4,5.5);b.msg=['Тапай по шампуру, когда мясо золотое','Жми «Дуй!»: держи жар в зелёной зоне','Тапай по тому, кто просит шашлык'][b.v];$('bH').textContent=b.v===1?'Дуй!':'Бип';wrap.classList.toggle('fan',b.v===1);
   say('k',['Мамука: Мари, доверяю тебе мангал. Переворачивай, когда золотое','Мамука: Мари, помоги раздуть, а то Никитос не успокоится','Мамука: Мари, раздавай! Кто просит, тому шампур'][b.v]);tune([784,988],.12)}]]}
function bbqEnd(sc){const b=bq;wrap.classList.remove('fan');sc=Math.max(0,Math.min(10,Math.round(sc)));b.ph=2;b.t=0;b.msg='Шашлык готов! Все к столу';b.sc=sc;const c=6+sc*2;coins+=c;ls.coins+=c;sus=3;shield=1;hud();$('hTo').textContent='У дяди Мамуки';$('bH').textContent='Бип';
 for(const p of b.P){p.ch=4.6;p.ask=0}award('bbq');if(sc>=9)award('chef');toast((sc>=8?'Шашлык удался! ':sc>=5?'Вкусно вышло! ':'Съели всё равно всё. ')+'+'+c+' монет');if(!bbqAfter)toast('Мамука подтянул подвеску, Дарья налила чай в термос');
 tune([523,659,784,1047,1319],.13);for(let i=0;i<26;i++)b.ps.push({k:'st',x:rnd(30,360),y:bqM()-rnd(60,200),vx:rnd(-30,30),vy:rnd(-60,20),t:rnd(.6,1.4),t0:1.4,r:rnd(2,4)});
 say('k',sc>=8?'Мамука: Мари, ты настоящий мастер мангала!':sc>=5?'Мамука: Молодец, Мари! Рука уже набита':'Мамука: Для начала отлично. В следующий раз будет ещё лучше');
 setTimeout(()=>say('m','Дядя Мамука, у тебя вкуснее всех!'),1500);setTimeout(()=>say('i',pick(['Никитос: Ладно, вкусно. Но уголь надо было дожечь','Никитос: Вкусно! Хотя я бы ещё пять минут подождал','Никитос: Признаю, шашлык отличный. А уголь всё равно был сырой'])),3000)}
function bbqLeave(){bq=null;wrap.classList.remove('bq','fan');sv.bbq=(sv.bbq||0)+1;save();bbqSeen=1;if(!destUsed.includes('mam'))destUsed.push('mam');if(bbqAfter){bbqAfter=0;pops=[];$('bH').textContent='Бип';brief(leg+1);return}mode='play';ents=[];parts=[];trk=[];pops=[];rowAcc=0;irT=0;intro=1.5;introNS=0;carT=rnd(5,8);callT=rnd(9,13);courT=2.5;last=0;hud();ignition();duo(['m','Бабу, я объелась. Спасибо дяде Мамуке'],'Бушка, вот теперь домой')}
function bbqStep(dt){const b=bq,mt=bqM(),gy=bqG();b.t+=dt;speed=0;drift(dt);b.fan=Math.max(0,b.fan-dt*3);
 if(Math.random()<dt*8)b.ps.push({k:'sm',x:rnd(70,320),y:mt+30,vx:rnd(-8,8)+Math.sin(T)*12,vy:-rnd(26,52),t:2.3,t0:2.3,r:rnd(6,12)});
 if(Math.random()<dt*(5+b.heat*9))b.ps.push({k:'sp',x:rnd(60,330),y:mt+60,vx:rnd(-25,25),vy:-rnd(60,150),t:.8,t0:.8,r:rnd(1,2.2)});
 if(Math.random()<dt*3)b.ps.push({k:'ch',x:263,y:gy-178,vx:rnd(4,12),vy:-rnd(14,24),t:3,t0:3,r:rnd(5,9)});
 for(const q of b.ps){q.x+=q.vx*dt;q.y+=q.vy*dt;q.t-=dt}b.ps=b.ps.filter(q=>q.t>0);
 for(const q of b.bub){if(q.d>0)q.d-=dt;else q.t-=dt}b.bub=b.bub.filter(q=>q.t>0);
 if(b.ph===1){b.nagT-=dt;if(b.nagT<=0&&b.P.find(p=>p.k==='i').ask<=0){b.nagT=rnd(5.5,7.5);b.bub.push({k:'i',s:pick(['Уголь не прогорел!','Мамука, не ставь шампуры!','Рано, пусть прогорит!','Я же говорил: уголь сырой','Мамука, рано ставишь!']),t:2.2,t0:2.2,d:0});b.bub.push({k:'k',s:pick(['Никитос, спокойно','Уголь в самый раз','Никитос, держи лаваш','Тридцать лет жарю, Никитос','Никитос, каждый раз одно и то же']),t:2,t0:2,d:2.3});beep(620,.05,'triangle',.03)}}
 for(const p of b.P){p.ch=Math.max(0,p.ch-dt);if(p.go&&p.up>0)p.up=Math.max(0,p.up-dt*2.4)}
 for(const f of b.fl){f.t+=dt*1.7;if(f.t>=1){if(f.p){f.p.ch=1.3;tune([988,1319],.08)}else b.plate++}}b.fl=b.fl.filter(f=>f.t<1);
 while(b.ev.length&&b.ph===0&&b.t>b.ev[0][0])b.ev.shift()[1]();
 if(b.ph===0){b.fade=Math.max(0,1-b.t/.5);const u=Math.min(1,b.t/1.6);b.vanX=-190+262*(1-(1-u)*(1-u))}
 else if(b.ph===1){b.gt+=dt;
  if(b.v===0){let left=0;for(const s of b.sk){s.fl=Math.max(0,s.fl-dt*3.2);if(s.done)continue;left++;s.c+=s.r*dt;if(!s.rd&&s.c>=.7){s.rd=1;beep(1320,.06,'sine',.035)}}
   if(!left||b.gt>30){b.endT+=dt;if(b.endT>.9)bbqEnd(b.sk.reduce((a,s)=>a+s.good+s.late*.5,0))}}
  else if(b.v===1){b.heat=Math.max(0,b.heat-.21*dt);if(b.heat>=.55&&b.heat<=.9)b.zt+=dt;if(b.heat>1){b.hot-=dt;if(b.hot<=0){b.hot=1.6;pop(195,mt-60,'Потише, горит!')}}if(b.gt>=11)bbqEnd(b.zt/6.5*10)}
  else{b.askT-=dt;if(b.askT<=0&&b.asks<8){const fr=b.P.filter(p=>p.ask<=0&&p.ch<=0&&p.up<=0);if(fr.length){const p=pick(fr);p.ask=2.1;b.asks++;b.askT=rnd(.9,1.4);beep(880,.07,'triangle',.04)}}
   for(const p of b.P)if(p.ask>0){p.ask-=dt;if(p.ask<=0)pop(p.x,mt+PY-10-90*p.s-30,'Эх, не успела')}
   if(b.asks>=8&&!b.P.some(p=>p.ask>0)&&!b.fl.length){b.endT+=dt;if(b.endT>.8)bbqEnd(b.hits/8*10)}}}
 else{if(b.t>4.6)b.fade=Math.min(1,(b.t-4.6)/.5);if(b.t>5.15)bbqLeave()}}
function bbqTap(px,py){const b=bq;if(!b||b.ph!==1)return;const mt=bqM();
 if(b.v===1){b.heat=Math.min(1.25,b.heat+.13);b.fan=1;noise(.2,800,300,.06,1);return}
 if(px<0)return;
 if(b.v===0){let s=null,bd=30;for(const k of b.sk)if(!k.done){const d=Math.abs(k.x-px);if(d<bd&&py>mt-50&&py<mt+175){bd=d;s=k}}if(!s)return;
  if(s.c<.6){pop(s.x,mt-58,'Рано!');beep(240,.08,'sine',.04);return}
  const q=s.c<=1.08?2:s.c<1.32?1:0;if(q===2)s.good++;else if(q===1)s.late++;else s.burn++;
  pop(s.x,mt-58,q===2?pick(['Золотой!','Идеально!','Как у Мамуки!']):q===1?'Чуть передержала':'Уголёк');noise(.35,5200,2600,.07,1.2);
  if(q===2){b.P[1].ch=.55;tune([988,1319],.07);for(let i=0;i<6;i++)b.ps.push({k:'st',x:s.x+rnd(-14,14),y:mt+rnd(0,50),vx:rnd(-40,40),vy:-rnd(30,90),t:.7,t0:.7,r:rnd(2,3.5)})}
  s.side++;s.c=0;s.rd=0;s.fl=1;if(s.side>=2){s.done=1;b.fl.push({x0:s.x,y0:mt+55,x1:306,y1:bqG()+28,t:0})}}
 else{let t=null,bd=50,ty=0;for(const p of b.P)if(p.ask>0){const hy=mt+PY-90*p.s,d=Math.min(Math.hypot(p.x-px,hy-py),Math.hypot(p.x-px,hy-60-py));if(d<bd){bd=d;t=p;ty=hy}}if(!t)return;
  t.ask=0;b.hits++;b.fl.push({x0:195,y0:mt+55,x1:t.x,y1:ty+34,t:0,p:t});pop(t.x,ty-52,pick(['Спасибо!','Вкуснота!','Ещё бы!']));beep(880,.08,'triangle')}}
let mqOn=0;function mamQ(on){mqOn=on?1:0;$('mamQ').classList.toggle('on',!!on)}
$('mqY').addEventListener('pointerdown',ev=>{ev.stopPropagation();ev.preventDefault();if(!mqOn||mode!=='play')return;mamQ(0);coins+=10;award('mamuka');say('m','Бабу, едем к дяде Мамуке!');bbqStart()});
$('mqN').addEventListener('pointerdown',ev=>{ev.stopPropagation();ev.preventDefault();if(!mqOn)return;mamQ(0);const mm=ents.find(e=>e.t==='mam');if(mm)mm.w=Math.min(mm.w,.5);say('b','Мамука, брат, в другой раз обязательно')});
wrap.addEventListener('pointerdown',ev=>{if(mode!=='bbq')return;const r=wrap.getBoundingClientRect();bbqTap((ev.clientX-r.left)/S,(ev.clientY-r.top)/S)});
if(window.__g){window.__g.bbq=v=>bbqStart(v);window.__g.bq=()=>bq;window.__g.bqEnd=s=>bbqEnd(s);window.__g.leg=()=>({leg,legT,p:legT/RUN[leg].dur,at:RUN[leg].bbqAt,mode,sus,shield,coins})}

// ---------- iris transition, drifting snow, birds
function irisDraw(){if(mode!=='play')return;let u=Math.min(1,irT/.9);if(park&&park.stop){const t0=leg===RUN.length-1?3.9:.75;u=Math.min(u,1-Math.max(0,Math.min(1,(park.t2-t0)/.45)))}if(u>=1)return;
 const e=u*u*(3-2*u),r=Math.max(.1,e*Math.hypot(W+2*XW,H)),cx=vx,cy=vanY()-20;x.save();x.fillStyle='#12162B';x.beginPath();x.rect(-XW,0,W+2*XW,H);x.moveTo(cx+r,cy);x.arc(cx,cy,r,0,6.2832,true);x.closePath();x.fill('evenodd');x.strokeStyle='#FFC93C';x.lineWidth=5;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();x.restore()}
function skyFx(g){if(mode!=='play')return;
 if(g.snow>0){x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=2.5;x.lineCap='round';for(let i=0;i<5;i++){const bx=((T*(150+i*37)+i*211)%(W+260))-130,by=((i*173+off*.35)%(H+80))-40;x.beginPath();for(let k=0;k<=6;k++){const px=bx+k*16,py=by+Math.sin(T*3+i+k*.7)*5+k*3;if(k)x.lineTo(px,py);else x.moveTo(px,py)}x.stroke()}}
 if(T>birdT){birdT=T+rnd(11,19);const d=Math.random()<.5?1:-1,y0=rnd(150,H*.5);for(let i=0;i<6;i++){const r=(i+1)>>1;birds.push({t0:T,d,x0:(d>0?-30-XW:W+30+XW)-d*r*20,y0:y0+(i%2?1:-1)*r*13,ph:i})}}
 birds=birds.filter(q=>T-q.t0<5.5);for(const q of birds){const u=T-q.t0,bx=q.x0+q.d*u*150,by=q.y0-u*40+Math.sin(u*3+q.ph)*5,w=Math.sin(u*16+q.ph)*5.5;O(bx+12,by+30,5,'rgba(12,18,45,.16)',2.5);P('M'+(bx-8)+' '+(by-w)+' Q'+(bx-3)+' '+(by-2.5)+' '+bx+' '+by+' Q'+(bx+3)+' '+(by-2.5)+' '+(bx+8)+' '+(by-w),0,'#1D2030',2.3);O(bx,by,1.9,'#1D2030')}}
// ---------- map chooser and interactive repair
const DPOS={glob:[128,92],shev:[234,178],mam:[62,48],nab:[276,96],ice:[84,166],home:[150,204]};
const DICO={glob:'<circle r="8"/><path d="M-8 0H8M0 -8V8M-5.7 -5.7L5.7 5.7M-5.7 5.7L5.7 -5.7M-4 12L0 2L4 12"/>',shev:'<path d="M-10 5H10M-10 5Q-5 -9 0 5Q5 -9 10 5M-5 -1V5M5 -1V5"/>',mam:'<path d="M-8 9V-1L0 -8L8 -1V9ZM-2 9V3H2V9M5 -9q2 -2 0 -4"/>',nab:'<path d="M-10 -5q5 -5 10 0t10 0M-10 2q5 -5 10 0t10 0M-10 9q5 -5 10 0t10 0"/>',ice:'<path d="M-6 -9V3H7Q7 -2 0 -3V-9ZM-9 8H9M-4 3V8M4 3V8"/>',home:'<path d="M-8 8V-1L0 -8L8 -1V8Z"/>'};
const MAPBG='<rect width="350" height="232" fill="#E3EAF6"/><g fill="#D3DDEE"><rect x="8" y="70" width="92" height="52" rx="6"/><rect x="122" y="140" width="68" height="46" rx="6"/><rect x="212" y="8" width="60" height="44" rx="6"/><rect x="8" y="190" width="92" height="36" rx="6"/><rect x="122" y="8" width="68" height="44" rx="6"/></g><circle cx="128" cy="92" r="30" fill="#C4E6CF"/><circle cx="84" cy="166" r="24" fill="#CFE3F7"/><circle cx="62" cy="48" r="26" fill="#EEF3FB"/><path d="M372 40Q308 110 296 150Q276 204 236 250" fill="none" stroke="#8FBDEB" stroke-width="56"/><path d="M372 40Q308 110 296 150Q276 204 236 250" fill="none" stroke="#B5D6F5" stroke-width="30"/><ellipse cx="292" cy="186" rx="15" ry="9" fill="#C4E6CF"/><path d="M248 180L282 186" stroke="#5C6AA8" stroke-width="3"/><g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M0 130H246M110 0V232M0 60H262M200 0V214M20 232L110 130"/></g><g fill="#2B7A48"><path d="M112 110l5 -12l5 12zM140 70l5 -12l5 12zM150 104l4 -10l4 10z"/></g><text x="318" y="92" transform="rotate(62 318 92)" style="font:700 11px Rubik,sans-serif;fill:#3E6FA8">Днепр</text>';
let dAni=0,fixN=0;
function destUI(i){const on=!endless&&i<2;$('dH').style.display=$('dP').style.display=on?'':'none';$('dest').style.display=on?'block':'none';$('fix').style.display=$('fixQ').style.display='none';$('bNext').classList.remove('off');if(!on)return;
 for(const a of['art0','art1'])$(a).classList.add('h');
 const hasM=!destUsed.includes('mam'),pool=Object.keys(DESTS).filter(k=>!destUsed.includes(k)&&k!=='mam').sort(()=>Math.random()-.5).slice(0,hasM?2:3);if(hasM)pool.splice(Math.random()*3|0,0,'mam');
 const fr=i&&RUN[i-1].dk?RUN[i-1].dk:'home',f=DPOS[fr];let h='<svg viewBox="0 0 350 232" role="img" aria-label="Карта: выбери, куда ехать">'+MAPBG;
 for(const k of destUsed)if(k!==fr){const p=DPOS[k];h+='<g transform="translate('+p[0]+' '+p[1]+')" opacity=".75"><circle r="11" fill="#9AA6BF"/><path d="M-5 0l4 4l7 -8" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>'}
 h+='<path id="dRoute" d=""/><g transform="translate('+f[0]+' '+f[1]+')"><circle r="13" fill="#1B2140"/><g class="pi" style="stroke:#fff">'+DICO.home+'</g><text class="pt" y="'+(fr==='home'?-19:27)+'">'+(fr==='home'?'Дом':'Мы тут')+'</text></g>';
 for(const k of pool){const p=DPOS[k];h+='<g class="pin" data-k="'+k+'" transform="translate('+p[0]+' '+p[1]+')"><circle class="pr" r="20"/><g class="pb"><circle class="pc" r="17"/><g class="pi">'+DICO[k]+'</g></g><text class="pt" y="32">'+DESTS[k].n+'</text><circle r="30" fill="transparent"/></g>'}
 h+='<g id="dVan"><rect x="-12" y="-8" width="24" height="13" rx="4" fill="#C0C7D1" stroke="#454D5A" stroke-width="1.5"/><rect x="2" y="-6" width="7" height="5" rx="1.5" fill="#44719F"/><circle cx="-6" cy="6" r="3.2" fill="#14161C"/><circle cx="6" cy="6" r="3.2" fill="#14161C"/></g></svg>';
 const el=$('dest');el.innerHTML=h;el._f=f;for(const g of el.querySelectorAll('.pin'))g.addEventListener('pointerdown',()=>{selDest(i,g.dataset.k);beep(660,.06,'triangle',.04);setTimeout(()=>beep(880,.08,'triangle',.04),90)});selDest(i,pool[0])}
function selDest(i,k){const d=DESTS[k],g=RUN[i],el=$('dest'),f=el._f,p=DPOS[k];Object.assign(g,{wheel:0,bridge:0,mam:0,nearL:'',art:-1},d,{dk:k});
 for(const b of el.querySelectorAll('.pin'))b.classList.toggle('on',b.dataset.k===k);
 const mx=(f[0]+p[0])/2+(p[1]-f[1])*.18,my=(f[1]+p[1])/2-(p[0]-f[0])*.18,rt=$('dRoute'),van=$('dVan');rt.setAttribute('d','M'+f[0]+' '+f[1]+'Q'+mx+' '+my+' '+p[0]+' '+p[1]);
 const L=rt.getTotalLength(),t0=performance.now(),id=++dAni,fl=p[0]<f[0]?-1:1;const st=t=>{if(id!==dAni||!van.isConnected)return;const u=Math.min(1,(t-t0)/800),e=u*u*(3-2*u),q=rt.getPointAtLength(Math.max(0,L-26)*e);van.setAttribute('transform','translate('+q.x+' '+q.y+') scale('+fl+' 1)');rt.style.strokeDasharray=L;rt.style.strokeDashoffset=L*(1-e);if(u<1)requestAnimationFrame(st);else rt.style.strokeDasharray='2 8'};requestAnimationFrame(st);
 $('dP').innerHTML='<b>'+d.n+'</b><span>'+km(d.km)+'</span><br>'+d.ds;nextMis=mkMis(i);$('stNextH').textContent='Заезд '+(i+1)+'. '+g.to+', '+g.lanes.length+' полосы';$('stNext').innerHTML=misHTML(nextMis)}
const FIXQ=['Бушка, яму видишь, объезжай. Не видишь, тоже объезжай','Изолента и ключ на тринадцать чинят всё. Ну, почти всё','Этот бусик ещё твоих детей в парк повезёт','Бушка, подай изоленту. Нет, синюю','Тридцать лет езжу, а ямы каждый год новые'];
function fixUI(){fixN=0;for(const k of['dH','dP','dest'])$(k).style.display='none';const el=$('fix');el.style.display='';el.classList.remove('done');
 const T3=[[91,174],[255,174],[290,132]];
 let h='<svg viewBox="0 -46 350 272" role="img" aria-label="Бусик на ремонте: тапни по трём поломкам"><rect y="-46" width="350" height="272" fill="#1F2750"/><g fill="#fff"><circle cx="60" cy="-22" r="1.4"/><circle cx="132" cy="-8" r="1.1"/><circle cx="236" cy="-26" r="1.5"/><circle cx="286" cy="-6" r="1"/><circle cx="18" cy="-34" r="1"/></g><g fill="#fff"><circle cx="30" cy="26" r="1.6"/><circle cx="96" cy="48" r="1.2"/><circle cx="210" cy="22" r="1.6"/><circle cx="318" cy="40" r="1.3"/><circle cx="262" cy="64" r="1"/><circle cx="150" cy="30" r="1"/></g><circle cx="304" cy="34" r="13" fill="#FFF3C9"/><rect y="188" width="350" height="38" fill="#DCE6F5"/><ellipse cx="175" cy="190" rx="150" ry="8" fill="rgba(12,16,38,.25)"/>'
 +'<path d="M22 188l9 -28l9 28z" fill="#F26A12"/><rect x="26" y="172" width="10" height="5" fill="#fff"/><rect x="304" y="170" width="34" height="18" rx="3" fill="#D8493E"/><rect x="314" y="165" width="14" height="6" rx="2" fill="none" stroke="#D8493E" stroke-width="3"/>'
 +'<path d="M165 188l10 -14l10 14z" fill="#FFC93C" stroke="#1B2140" stroke-width="2"/>'
 +'<g id="fixV"><g transform="translate(175 186) scale(1.9)"><path d="M-72 -8V-54Q-72 -64 -62 -64H26Q38 -64 46 -53L62 -32Q72 -28 72 -17V-8Z" fill="#C9D0DA" stroke="#4C5462" stroke-width="1.2"/><path d="M-72 -30V-54Q-72 -64 -62 -64H26Q38 -64 46 -53L60 -34Z" fill="#E6EAF0"/><path d="M30 -58H34Q40 -56 55 -33H30Z" fill="#44719F"/><rect x="-4" y="-58" width="28" height="24" rx="4" fill="#3A628E"/><path d="M-6 -62V-10M-38 -62V-10M-64 -30H70" stroke="rgba(70,80,96,.45)" fill="none"/><rect x="-72" y="-26" width="5" height="10" rx="2" fill="#E0362B"/><rect x="66" y="-24" width="6" height="8" rx="2" fill="#FFF6D0"/><rect x="-74" y="-12" width="148" height="6" rx="3" fill="#343A48"/><g><circle cx="-44" cy="-5" r="12.5" fill="#14161C"/><circle cx="-44" cy="-5" r="6.5" fill="#AEB6C3"/><circle cx="42" cy="-5" r="12.5" fill="#14161C"/><circle cx="42" cy="-5" r="6.5" fill="#AEB6C3"/></g><path d="M-66 -64Q-40 -70 -8 -65Q10 -69 28 -64" stroke="#F4F8FD" stroke-width="4" fill="none"/></g></g>'
 +'<circle class="sm" cx="296" cy="120" r="9"/><circle class="sm" cx="304" cy="122" r="7" style="animation-delay:.5s"/><circle class="sm" cx="290" cy="124" r="8" style="animation-delay:1s"/>';
 T3.forEach((p,i)=>{h+='<g class="fx" data-i="'+i+'" transform="translate('+p[0]+' '+p[1]+')"><circle class="r" r="24"/><path class="w" d="M-7 7L5 -5M5 -5a5 5 0 1 0 4 -4"/><g class="t"><rect x="-17" y="-5" width="34" height="10" rx="2" fill="#AEB6C3" transform="rotate(35)"/><rect x="-17" y="-5" width="34" height="10" rx="2" fill="#C9D0DA" transform="rotate(-35)"/><path d="M-6 0l4 4l8 -9" fill="none" stroke="#1FA85C" stroke-width="3.5" stroke-linecap="round"/></g><circle r="34" fill="transparent"/></g>'});
 const g0=RUN[leg];el.innerHTML=h+'</svg><div class="fs"><div><b>'+cour+'</b>курьеров</div><div><b>'+coins+'</b>монет</div><div><b>'+km(Math.max(0,g0.km*(1-legT/g0.dur)))+'</b>осталось</div></div>';const bn=$('bNext');bn.classList.add('off');bn.textContent='Почини бусик: 0 из 3';
 for(const g of el.querySelectorAll('.fx'))g.addEventListener('pointerdown',()=>{if(g.classList.contains('ok'))return;g.classList.add('ok');fixN++;noise(.25,3000,900,.08,2);beep(520+fixN*160,.12,'triangle',.06);bn.textContent=fixN<3?'Почини бусик: '+fixN+' из 3':'Бусик как новый';if(fixN>=3){bn.classList.remove('off');el.classList.add('done');tune([659,784,988,1319],.12)}});
 const q=$('fixQ'),im=$('tR').querySelector('img');q.style.display='';q.innerHTML=(im?'<img alt="Бабу" src="'+im.src+'">':'')+'<span>'+pick(FIXQ)+'</span>'}
// ---------- background music (step sequencer): New Year tunes on the road
const NN={C:0,D:2,E:4,F:5,G:7,A:9,B:11},nf=s=>{if(s==='-')return -1;const m=s.match(/^([A-G])([#b]?)(\d)$/);return m?440*Math.pow(2,(NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(m[3]-4)-9)/12):0},sq=s=>s.trim().split(/\s+/).map(nf);
const CH={C:['C3','G3'],F:['F2','C3'],G:['G2','D3'],D:['D3','A2'],a:['A2','E3'],e:['E3','B2'],d:['D3','A3']};
const mkB=(ch,n)=>{const o=[];for(const c of ch.replace(/\s/g,'')){for(let i=0;i<n;i++)o.push(i===0?nf(CH[c][0]):i===n/2?nf(CH[c][1]):0)}return o};
const SONGS={
 d0:{ms:158,n:8,bell:1,
  m:sq('E5 - E5 - E5 - - - E5 - E5 - E5 - - - E5 - G5 - C5 - - D5 E5 - - - - - . . F5 - F5 - F5 - - F5 F5 - E5 - E5 - E5 E5 E5 - D5 - D5 - E5 - D5 - - - G5 - - - E5 - E5 - E5 - - - E5 - E5 - E5 - - - E5 - G5 - C5 - - D5 E5 - - - - - . . F5 - F5 - F5 - - F5 F5 - E5 - E5 - E5 E5 G5 - G5 - F5 - D5 - C5 - - - - - . .'),
  b:mkB('CCCC FCDG CCCC FCGC',8)},
 d1:{ms:166,n:6,bell:1,
  m:sq('C5 - B4 C5 A4 - C5 - B4 C5 A4 - C5 - B4 C5 A4 - C5 - B4 C5 A4 - E5 - D5 E5 C5 - E5 - D5 E5 C5 - E5 - D5 E5 C5 - E5 - D5 E5 C5 - E5 A5 A5 A5 G5 F5 E5 - E5 E5 D5 C5 D5 - D5 D5 E5 D5 A4 - A4 A4 A4 - E5 A5 A5 A5 G5 F5 E5 - E5 E5 D5 C5 D5 - D5 D5 E5 D5 A4 - A4 A4 A4 - C5 - B4 C5 A4 - C5 - B4 C5 A4 - C5 - B4 C5 A4 - C5 - B4 C5 A4 -'),
  b:mkB('aaaa aaaa aCGa aCGa aaaa',6)},
 d2:{ms:152,n:6,bell:1,
  m:sq('. . . . D5 - G5 - G5 A5 G5 F#5 E5 - E5 - E5 - A5 - A5 B5 A5 G5 F#5 - D5 - D5 - B5 - B5 C6 B5 A5 G5 - E5 - D5 D5 E5 - A5 - F#5 - G5 - - - D5 - G5 - G5 - G5 - F#5 - - - F#5 - G5 - F#5 - E5 - D5 - - - A5 - B5 - A5 - G5 - D6 - D5 - D5 D5 E5 - A5 - F#5 - G5 - - - . .'),
  b:mkB('G GCaDeCDG GDCDGGDG',6)},
 bq:{ms:185,n:6,
  m:sq('D5 . F5 G5 A5 . A5 G5 F5 . E5 . D5 . E5 F5 G5 . E5 . D5 . C5 . D5 . F5 G5 A5 . C6 . Bb5 A5 G5 . A5 G5 F5 E5 D5 . D5 . . . . .'),
  b:sq('D3 . . A3 . . D3 . . A3 . . G2 . . D3 . . C3 . . G3 . . D3 . . A3 . . F2 . . C3 . . A2 . . E3 . . D3 . . A2 . .')}};
// A soft "music box" voice: a sine, a slightly detuned twin and a short octave partial, through a low-pass and a quiet echo.
// Steps are scheduled on the audio clock (sgT) a little ahead, not at setTimeout time, so the rhythm stays even.
let sgK='',sgI=0,sgT=0,mBus=null;
function mbus(){if(mBus&&mBus.ctx===ac)return mBus.inp;const i=ac.createGain(),lp=ac.createBiquadFilter(),dl=ac.createDelay(1),fb=ac.createGain(),wet=ac.createGain();lp.type='lowpass';lp.frequency.value=3000;lp.Q.value=.4;dl.delayTime.value=.29;fb.gain.value=.26;wet.gain.value=.2;
 i.connect(lp);i.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(lp);lp.connect(master);mBus={ctx:ac,inp:i};return i}
function mnote(f,d,v,t,slow){if(!sound||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),end=t+d;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(slow?.045:.014));g.gain.exponentialRampToValueAtTime(v*.32,t+Math.min(.4,d*.5));g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g);g.connect(mbus());o.start(t);o.stop(end+.05)}catch(e){}}
function mkey(f,d,v,t){const r=Math.max(.9,d+.55);mnote(f,r,v,t);mnote(f*1.004,r,v*.45,t);mnote(f*2,.32,v*.2,t)}
function sgTick(){const k=mode==='play'?(endless?'d0':'d'+leg%3):mode==='bbq'?'bq':'',s=SONGS[k];if(k!==sgK){sgK=k;sgI=0;sgT=0}let w=200;
 if(s&&ac&&ac.state==='running'&&sound&&!document.hidden&&!(mode==='play'&&cine>.6)){const st=s.ms*.001,now=ac.currentTime;if(sgT<now+.02||sgT>now+1)sgT=now+.1;
  const L=s.m.length,i=sgI++%L,f=s.m[i],b=s.b[i%s.b.length],t=sgT;
  if(f>0){let h=1;while(h<8&&s.m[(i+h)%L]===-1)h++;mkey(f,st*(h+.9),s.bell?.062:.056,t)}
  if(b>0){mnote(b,st*3.6,.05,t,1);mnote(b*2,st*3.6,.018,t,1)}
  sgT+=st;w=Math.max(8,(sgT-ac.currentTime-.1)*1000)}
 else sgT=0;
 setTimeout(sgTick,w)}
sgTick();
