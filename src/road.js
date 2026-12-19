
// ---------- v26: living roadside. A scenery layer over the background tile (three-tile period, so the side of the road
// repeats three times less often) and small animations on it: skaters, ducks, kiosk steam, New Year lights.
// Static parts are cached with spr(); per frame only flat fills, no shadowBlur and no gradients.
const RSP=TH*3,RSC=['#FF5A4F','#FFC93C','#4FD08A','#5FB4FF'],RSX=[];
for(let i=0;i<9;i++){const a=i*2.4,r=5+i*1.9;RSX.push([Math.cos(a)*r,Math.sin(a)*r])}
let rsL=null;
function rsList(){if(rsL)return rsL;let s=11;const r=()=>(s=s*16807%2147483647)/2147483647,L=[];
 for(let k=0;k<21;k++){const y=64+k*128,a=k%2?27:18,q=r();
  if(k===3)L.push(['x',23,y]);else if(k===10)L.push(['k',20,y]);else if(k===16)L.push(['s',15,y]);
  else if(q<.26)L.push(['b'+k%2,a,y]);else if(q<.48)L.push(['f0',a-5,y-22],['f1',a+3,y+14]);else L.push([q<.74?'f2':'f1',a,y])}
 L.push(['r',371,520],['r',371,2312],['d',372,1676]);return rsL=L}
function rsBare(){const seg=[],grow=(ax,ay,a,l,w)=>{const bx=ax+Math.cos(a)*l,by=ay+Math.sin(a)*l;seg.push([ax,ay,bx,by,w]);if(l>5){grow(bx,by,a+rnd(.35,.8),l*.62,w*.7);grow(bx,by,a-rnd(.35,.8),l*.62,w*.7)}};
 for(let i=0;i<5;i++)grow(0,0,i*1.257+rnd(-.3,.3),rnd(9,11),2.7);
 const d=(c,k,ox,oy)=>{x.strokeStyle=c;x.lineCap='round';for(const[a,b,e,f,w]of seg){x.lineWidth=w*k;x.beginPath();x.moveTo(a+ox,b+oy);x.lineTo(e+ox,f+oy);x.stroke()}};
 d('rgba(12,18,45,.14)',1.5,5,7);d('#46516B',1,0,0);d('rgba(255,255,255,.95)',.45,-.7,-.9);O(0,0,3.2,'#46516B');O(-.8,-1,1.8,'#fff')}
function rsXmas(){O(0,2,27,'rgba(196,208,228,.45)',25);x.save();x.scale(1.08,1.08);tree(0,0);x.restore();
 for(const[a,b,c]of[[17,17,'#E0483D'],[-19,14,'#2F6FDE'],[3,24,'#FFC93C']]){R(a-2.5,b-2,8,8,1.5,'rgba(12,18,45,.25)');R(a-4,b-4,8,8,1.5,c);x.fillStyle='rgba(255,255,255,.9)';x.fillRect(a-.8,b-4,1.6,8);x.fillRect(a-4,b-.8,8,1.6)}
 for(const[a,b]of RSX)O(a,b,1.7,'#27344E');star(0,0,5.5,5,.45,-1.57,'#FFC93C');O(0,0,1.6,'#FFF6D0')}
function rsKiosk(){shOn(.45,10);R(-17,-15,34,30,3,'#1B2140');x.restore();R(-15,-13,30,26,2,'#2B3566');
 for(let i=0;i<6;i++)R(17,-12+i*4,7,4,0,i%2?'#F4F6FB':'#FFC93C');x.fillStyle=LG(17,0,24,0,'rgba(12,18,45,.28)','rgba(12,18,45,0)');x.fillRect(17,-12,7,24);
 O(-9,-9,7,'#F7FAFD',4.5);O(8,10.5,7,'#F7FAFD',3);O(10,-10,4,'#F7FAFD',3);
 x.fillStyle='#fff';x.font='800 8.5px Rubik,sans-serif';x.textAlign='center';x.fillText('КОФЕ',0,3.5);
 O(-10,8.5,2.6,'#5C6472');O(-10,8.5,1.4,'#14161D');
 O(31,5,5.5,'rgba(12,18,45,.28)',4.5);O(29,2,5.6,'#E0483D',4.4);O(29,1.5,3.4,'#F0C29E');O(29,1,3.2,'#F4F6FB');O(29,1,1.2,'#E0483D');O(24.5,-1,1.7,'#fff')}
function rsSnow(){snowman(0,0);x.save();x.translate(17,15);kidDraw({x:300,c:'#19B5A5'});x.restore();O(-9,17,3.2,'#fff');O(-4,20,2.4,'#fff')}
function rsRink(){x.fillStyle='rgba(255,255,255,.92)';x.beginPath();x.ellipse(0,0,18,57,0,0,7);x.fill();
 x.fillStyle=LG(-15,0,15,0,'#5E9CCB','#86BCE2');x.beginPath();x.ellipse(0,0,14.5,53,0,0,7);x.fill();x.save();x.clip();x.rotate(.5);x.fillStyle='rgba(255,255,255,.22)';x.fillRect(-30,-16,60,9);x.fillRect(-30,2,60,3);x.restore();
 x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=.8;for(let i=0;i<9;i++){const a=rnd(0,6);x.beginPath();x.ellipse(rnd(-3,3),rnd(-20,20),rnd(5,9),rnd(14,28),rnd(-.3,.3),a,a+2.5);x.stroke()}}
function rsHole(){P('M-13 -20 q10 -8 22 -2 q8 8 4 22 q-2 14 -14 16 q-14 0 -16 -14 q-4 -12 4 -22 z','rgba(255,255,255,.92)');
 P('M-10 -17 q8 -6 18 -1 q6 7 3 18 q-2 11 -11 13 q-11 0 -13 -11 q-3 -10 3 -19 z',LG(0,-20,0,16,'#2F5F8C','#4A86B8'),'rgba(30,60,100,.5)',1)}
const RSD={f0:[60,60,()=>{x.scale(.66,.66);tree(0,0)}],f1:[72,72,()=>{x.scale(.86,.86);tree(0,0)}],f2:[84,84,()=>{x.scale(1.03,1.03);tree(0,0)}],
 b0:[72,72,rsBare],b1:[72,72,rsBare],x:[88,88,rsXmas],k:[76,64,rsKiosk],s:[64,64,rsSnow],r:[44,130,rsRink],d:[44,60,rsHole]};
function rsSkate(cx,cy){for(let i=0;i<2;i++){const a=T*(i?1.05:1.45)+i*2,px=cx+(i?Math.sin(2*a)*7:Math.sin(a)*9),py=cy+(i?Math.sin(a)*36:Math.cos(a)*40),
  vx=i?Math.cos(2*a)*14:Math.cos(a)*9,vy=i?Math.cos(a)*36:-Math.sin(a)*40,n=Math.hypot(vx,vy)||1,c=i?'#E0483D':'#2B3566';
  O(px+2,py+3,4.4,'rgba(12,18,45,.2)',3.6);x.strokeStyle=i?'#F4F6FB':'#FFC93C';x.lineWidth=1.8;x.lineCap='round';x.beginPath();x.moveTo(px,py);x.lineTo(px-vx/n*8,py-vy/n*8);x.stroke();
  O(px,py,4.4,c,3.5);O(px,py,2.6,i?'#F4F6FB':'#19B5A5')}}
function rsDuck(cx,cy){const ph=T*.5%1;x.strokeStyle='rgba(255,255,255,'+((1-ph)*.45).toFixed(2)+')';x.lineWidth=1;x.beginPath();x.ellipse(cx-1,cy-3,3+ph*7,4+ph*9,0,0,7);x.stroke();
 for(let i=0;i<4;i++){const d=i%2?1:-1,a=T*(.5+.12*i)*d+i*1.6,r=3+i%2*3.5;x.save();x.translate(cx-1+Math.cos(a)*r,cy-3+Math.sin(a)*r*1.6);x.rotate(a+(d>0?Math.PI:0));
  O(0,0,2.3,i%2?'#C9D0DA':'#9AA3B0',3.3);O(0,-3,1.7,i%2?'#1F5E3A':'#6F7786');O(0,-4.7,.8,'#FFC93C');x.restore()}}
function rsSteam(cx,cy){for(let k=0;k<3;k++){const ph=(T*.4+k/3)%1;O(cx+ph*12+Math.sin(T+k)*1.5,cy-ph*20,2+ph*5,'rgba(238,243,250,'+(.55*(1-ph)).toFixed(2)+')')}}
function rsDraw(){if(kind==='yard')return;const lo=-(EX?MT:0)-80;
 for(const it of rsList()){const base=(it[2]+off)%RSP,k=it[0],d=RSD[k];for(let n=0;n<2;n++){const y=base-n*RSP;if(y<lo||y>H+80)continue;
  x.save();x.translate(it[1],y);spr('rs'+k,d[0],d[1],d[2]);x.restore();
  if(k==='r')rsSkate(it[1],y);else if(k==='d')rsDuck(it[1],y);else if(k==='k')rsSteam(it[1]-10,y+8)}}}
function rsBulb(a,b,i,dk){const tw=.5+.5*Math.sin(T*4+i*1.9),c=RSC[i%4];if(dk){x.globalAlpha=.1+.22*tw;O(a,b,6,c)}x.globalAlpha=.45+.55*tw;O(a,b,2,c);x.globalAlpha=1}
function rsLights(g){const dk=!!g.dusk,lo=-(EX?MT:0)-80;
 if(kind==='yard'){for(let o=off%TH-TH-(EX?TH:0);o<H;o+=TH){
   for(const i of[0,2]){const y0=o+20+i*224;if(y0>H+10||y0+140<lo)continue;for(let j=0;j<11;j++)rsBulb(44.5,y0+6+j*11.8,j+i,dk)}
   const y1=o+508;if(y1<=H+10&&y1+160>=lo)for(let j=0;j<12;j++)rsBulb(352.5,y1+6+j*12.5,j,dk)}
  return}
 for(const it of rsList()){const k=it[0];if(k!=='x'&&k!=='k')continue;const base=(it[2]+off)%RSP;for(let n=0;n<2;n++){const y=base-n*RSP;if(y<lo||y>H+80)continue;
  if(k==='x')RSX.forEach((q,i)=>rsBulb(it[1]+q[0],y+q[1],i,dk));else if(dk){x.globalAlpha=.3;O(it[1]+22,y,13,'#FFD98A',16);x.globalAlpha=1}}}}
if(window.__g){window.__g.kind=k=>{if(k)kind=k;return kind};window.__g.dusk=v=>{RUN[leg].dusk=v};window.__g.off=v=>{off=v}}
