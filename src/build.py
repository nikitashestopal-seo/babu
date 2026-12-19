import os
_D=os.path.dirname(os.path.abspath(__file__))+'/'
s=open(_D+'v1.html',encoding='utf-8').read()
i=s.index('<script>\n{'); j=s.index('</script>',i)
head=s[:i]
def rep(a,b):
    global head
    assert head.count(a)==1,a
    head=head.replace(a,b)
rep("#bL{left:12px}#bR{right:12px}","#bL{left:12px}#bR{right:12px}\n#bH{left:50%;margin-left:-44px;background:#FFC93C;border-color:#1B2140;color:#1B2140;font-size:20px;font-weight:800}#bH:active{background:#fff}\n.art.h{display:none}")
rep('<button class="dir" id="bR"','<button class="dir" id="bH" type="button" aria-label="Гудок">Бип</button>\n  <button class="dir" id="bR"')
rep("<div><b>Тап по курьеру</b>с жёлтым рюкзаком: плюс один в счёт</div>","<div><b>Тап по курьеру</b>с жёлтым рюкзаком: плюс один в счёт</div>\n      <div><b>Бип</b>гудок: машины уступают, коты и голуби разбегаются</div>\n      <div><b>Бонусы</b>ремкомплект чинит подвеску, магнит собирает монеты</div>")
rep("объезжай ямы, лужи и конусы","объезжай ямы, конусы и машины")
rep("стрелками объезжаешь ямы, лужи и конусы","стрелками объезжаешь ямы, конусы и машины, гудишь котам и голубям")
rep('<rect x="0" y="150" width="350" height="50" fill="#5B647A"/>','<rect x="0" y="142" width="350" height="10" fill="#F7FAFD"/><rect x="0" y="150" width="350" height="50" fill="#5B647A"/><rect x="0" y="66" width="90" height="6" fill="#F7FAFD"/><rect x="250" y="50" width="100" height="6" fill="#F7FAFD"/><g fill="#fff"><circle cx="30" cy="30" r="3"/><circle cx="80" cy="52" r="2"/><circle cx="130" cy="22" r="3"/><circle cx="170" cy="50" r="2"/><circle cx="215" cy="28" r="3"/><circle cx="250" cy="100" r="2"/><circle cx="330" cy="90" r="3"/><circle cx="50" cy="110" r="2"/><circle cx="322" cy="16" r="2"/></g>')
rep('<p id="stP"></p>','''<div class="art h" id="art0"><svg role="img" aria-label="Колесо обозрения в зимнем парке" viewBox="0 0 350 170"><rect width="350" height="170" fill="#BFE6FF"/><rect y="140" width="350" height="30" fill="#F7FAFD"/><path d="M175 84 L140 146 M175 84 L210 146" stroke="#5C6AA8" stroke-width="6" stroke-linecap="round"/><g transform="translate(175 84)" stroke="#5C6AA8" stroke-width="3" fill="none"><circle r="58"/><circle r="8" fill="#5C6AA8"/><g id="sp"><line x2="58"/><rect x="50" y="-8" width="16" height="16" rx="5" fill="#FFC93C" stroke="none"/></g><use href="#sp" transform="rotate(45)"/><use href="#sp" transform="rotate(90)"/><use href="#sp" transform="rotate(135)"/><use href="#sp" transform="rotate(180)"/><use href="#sp" transform="rotate(225)"/><use href="#sp" transform="rotate(270)"/><use href="#sp" transform="rotate(315)"/></g><path d="M40 146 l18 -50 l18 50 z M286 146 l16 -44 l16 44 z" fill="#2B7A48"/><path d="M50 118 l8 -22 l8 22 z M295 122 l7 -20 l7 20 z" fill="#F7FAFD"/><g fill="#fff"><circle cx="30" cy="30" r="3"/><circle cx="100" cy="50" r="2"/><circle cx="260" cy="30" r="3"/><circle cx="320" cy="60" r="2"/><circle cx="250" cy="90" r="2"/><circle cx="90" cy="100" r="2"/></g></svg></div>
    <div class="art h" id="art1"><svg role="img" aria-label="Мост на Монастырский остров над замёрзшим Днепром" viewBox="0 0 350 170"><rect width="350" height="170" fill="#BFE6FF"/><rect y="104" width="350" height="66" fill="#A9D3EE"/><g fill="#EAF4FB"><ellipse cx="60" cy="140" rx="34" ry="8"/><ellipse cx="170" cy="156" rx="40" ry="8"/><ellipse cx="120" cy="120" rx="26" ry="6"/><ellipse cx="230" cy="134" rx="24" ry="6"/></g><path d="M250 112 q50 -40 100 -6 v64 h-100 z" fill="#F7FAFD"/><path d="M280 100 l12 -34 l12 34 z M308 104 l10 -30 l10 30 z" fill="#2B7A48"/><path d="M0 84 H280" stroke="#5C6AA8" stroke-width="7"/><path d="M0 84 Q70 30 140 84 Q210 30 280 84" fill="none" stroke="#5C6AA8" stroke-width="4"/><path d="M35 62 v22 M70 58 v26 M105 62 v22 M175 62 v22 M210 58 v26 M245 62 v22 M140 84 v40 M20 84 v40 M262 84 v30" stroke="#5C6AA8" stroke-width="3"/><circle cx="52" cy="34" r="16" fill="#FFC93C"/></svg></div>
    <p id="stP"></p>''')
rep('<div><b id="ePud"></b>луж форсировано</div>','<div><b id="ePud"></b>раз занесло на льду</div>\n      <div><b id="ePig"></b>голубей и котов разбежалось</div>\n      <div><b id="eHonk"></b>раз бибикнули</div>')
js=open(_D+'game.js',encoding='utf-8').read()
open(_D+'index.html','w',encoding='utf-8').write(head+'<script>\n'+js+'\n'+s[j:])

# real photo avatars
import base64,re
p=_D+'index.html';s=open(p,encoding='utf-8').read()
def img(f,alt):
    d=base64.b64encode(open(_D+'faces/'+f,'rb').read()).decode()
    return '<img alt="%s" width="44" height="44" style="flex:none;border-radius:50%%;object-fit:cover" src="data:image/jpeg;base64,%s">'%(alt,d)
a=s.index('<svg role="img" aria-label="Бабу"');b=s.index('</svg>',a)+6
s=s[:a]+img('b.jpg','Бабу')+s[b:]
a=s.index(" m:'<svg");b=s.index("</svg>',",a)+8
s=s[:a]+" m:'"+img('m.jpg','Мари')+"',"+s[b:]
s=s.replace('background:rgba(27,33,64,.94)','background:rgba(27,33,64,.985)')
open(p,'w',encoding='utf-8').write(s)

# photo title screen
s=open(p,encoding='utf-8').read()
van='data:image/jpeg;base64,'+base64.b64encode(open(_D+'faces/van.jpg','rb').read()).decode()
def face(f,alt):
    d=base64.b64encode(open(_D+'faces/'+f,'rb').read()).decode()
    return '<img alt="%s" src="data:image/jpeg;base64,%s">'%(alt,d)
a=s.index('<div class="scr on" id="title">');b=s.index('<div class="scr" id="stop">')
title='''<div class="scr on" id="title">
    <div class="hero"><img alt="Серый бусик Бабу на улице" src="%s"><div class="crew">%s%s</div></div>
    <div class="tbody">
      <p>Воскресенье · 10:00</p>
      <h1>Бабу брум брум</h1>
      <p>Одно воскресенье, один бусик и все курьеры Днепра.</p>
      <div class="how">
        <div><b>Стрелки</b>объезжай ямы, конусы и машины</div>
        <div><b>Тап по курьеру</b>плюс один в счёт</div>
        <div><b>Бип</b>машины уступают, коты и голуби разбегаются</div>
        <div><b>Бонусы</b>ремкомплект и магнит для монет</div>
      </div>
      <p id="best"></p>
      <button class="go" id="bStart" type="button">Бабу, поехали!</button>
    </div>
  </div>

  '''%(van,face('m.jpg','Мари'),face('b.jpg','Бабу'))
s=s[:a]+title+s[b:]
css='''#title{padding:0;gap:0}
.hero{position:relative;flex:1 1 40%;min-height:200px;max-height:48%}
.hero>img{width:100%;height:100%;object-fit:cover;object-position:50% 62%;display:block}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(27,33,64,0) 55%,#1B2140 100%)}
.crew{position:absolute;right:20px;bottom:-14px;z-index:1;display:flex}
.crew img{width:68px;height:68px;border-radius:50%;object-fit:cover;border:3px solid #FFC93C;margin-left:-14px;background:#1B2140}
.tbody{flex:1 1 auto;display:flex;flex-direction:column;gap:10px;padding:6px 20px 20px}
.tbody h1{font-size:40px}
#stop{justify-content'''
assert s.count('#stop{justify-content')==1
s=s.replace('#stop{justify-content',css)
open(p,'w',encoding='utf-8').write(s)

# logo + stylish buttons
s=open(p,encoding='utf-8').read()
def rp(a,b):
    global s
    assert s.count(a)==1,a
    s=s.replace(a,b)
rp('family=Rubik:wght@400;500;700;800&display=swap','family=Rubik:wght@400;500;700;800&family=Unbounded:wght@900&display=swap')
rp('<p>Воскресенье · 10:00</p>\n      <h1>Бабу брум брум</h1>','<h1 class="logo"><span>Бабу</span><em>брум брум</em></h1>\n      <p>Воскресенье · 10:00</p>')
rp('.tbody h1{font-size:40px}','''.logo{margin:-78px 0 6px;position:relative;z-index:2;font-family:Unbounded,Rubik,sans-serif;line-height:.95;transform:rotate(-4deg);transform-origin:left bottom}
.logo span{display:block;font-size:62px;font-weight:900;color:#fff;text-shadow:0 5px 0 #0C1026,0 10px 26px rgba(12,16,38,.7)}
.logo em{display:inline-block;font-style:normal;font-size:27px;font-weight:900;color:#1B2140;background:linear-gradient(180deg,#FFE27A,#FFC93C);padding:6px 14px 8px;border-radius:12px;transform:skewX(-10deg);box-shadow:0 5px 0 #B38600,0 12px 22px rgba(12,16,38,.5);margin-top:8px}
.go,#bH{background:linear-gradient(180deg,#FFE27A 0%,#FFC93C 55%,#F5B81F 100%);box-shadow:0 6px 0 #B38600,0 14px 24px rgba(8,10,28,.45);border-radius:18px;transition:transform .06s,box-shadow .06s}
.go:active,#bH:active{transform:translateY(5px);box-shadow:0 1px 0 #B38600,0 4px 10px rgba(8,10,28,.4)}
.go{margin-bottom:8px;font-size:19px;display:flex;align-items:center;justify-content:center;gap:10px}
.go::after{content:"";width:11px;height:11px;border-right:4px solid #1B2140;border-top:4px solid #1B2140;border-radius:2px;transform:rotate(45deg)}
#bL,#bR{background:linear-gradient(180deg,#3A4680,#1B2140);border:2px solid rgba(255,255,255,.55);box-shadow:0 6px 0 #0C1026,0 14px 24px rgba(8,10,28,.45);transition:transform .06s,box-shadow .06s}
#bL:active,#bR:active{transform:translateY(5px);box-shadow:0 1px 0 #0C1026;background:linear-gradient(180deg,#FFE27A,#FFC93C)}
#bH{border:2px solid rgba(255,255,255,.7);font-family:Unbounded,Rubik,sans-serif;font-size:17px}
#mute{background:linear-gradient(180deg,#3A4680,#2B3566);box-shadow:0 3px 0 #0C1026}
.how div{border:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg,#2A3468,#222A55)}''')
rp('.crew{position:absolute;right:20px;bottom:-14px;','.crew{position:absolute;right:20px;bottom:18px;')
open(p,'w',encoding='utf-8').write(s)

# turn sign
s=open(p,encoding='utf-8').read()
rp('<div class="tip" id="tip">','<div id="sign"><svg id="signA" width="36" height="36" viewBox="0 0 24 24"><path d="M19 21 V12 a3 3 0 0 0 -3 -3 H6 M10 5 L6 9 l4 4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b id="signT"></b><span id="signS"></span></div></div>\n  <div class="tip" id="tip">')
rp('#stop{justify-content','#sign{position:absolute;top:122px;left:50%;transform:translateX(-50%);background:#2F6FDE;border:3px solid #fff;border-radius:16px;padding:8px 16px 8px 12px;display:none;align-items:center;gap:10px;box-shadow:0 6px 0 #1B3F8A,0 14px 24px rgba(8,10,28,.4);white-space:nowrap;pointer-events:none}\n#sign.on{display:flex}#sign b{display:block;font-size:18px;font-weight:800;line-height:1.15}#sign span{font-size:13px}\n#stop{justify-content')
rp('<div><b>Стрелки</b>объезжай ямы, конусы и машины</div>','<div><b>Стрелки</b>объезжай ямы и машины, перестраивайся к повороту</div>')
open(p,'w',encoding='utf-8').write(s)

# Anya photo avatar + on title
s=open(p,encoding='utf-8').read()
a=s.index(" a:'<svg");b=s.index("</svg>'",a)+7
s=s[:a]+" a:'"+img('a.jpg','Аня')+"'"+s[b:]
rp('<div class="crew">','<div class="crew">'+face('a.jpg','Аня'))
open(p,'w',encoding='utf-8').write(s)

# v5: missions, combo, album, endless, animation
s=open(p,encoding='utf-8').read()
STAR='<svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.6 7.1L12 17.8 5.6 21.4l1.6-7.1L1.8 9.4 9 8.6z"/></svg>'
rp('<div class="k">Подвеска бусика</div>','<div class="k">Подвеска</div>')
rp('<button id="mute"','<span class="ms" id="ms"><i>%s</i><i>%s</i><i>%s</i></span><button id="mute"'%(STAR,STAR,STAR))
rp('<div id="sign">','<div id="combo"><b id="comboN">×2</b><span>комбо</span><i><u id="comboB"></u></i></div>\n  <div id="toast"></div>\n  <div id="sign">')
a=s.index('<div class="how">');b=s.index('<button class="go" id="bStart"')
s=s[:a]+'<p id="best"></p>\n      '+s[b:]
rp('<button class="go" id="bStart" type="button">Бабу, поехали!</button>','<button class="go" id="bStart" type="button">Бабу, поехали!</button>\n      <div class="row2"><button class="sec" id="bAlb" type="button">Альбом</button><button class="sec" id="bKyiv" type="button">До Киева</button></div>')
rp('<p id="stP"></p>','<p id="stP"></p>\n    <h3 id="stResH"></h3><ul class="mis" id="stRes"></ul>\n    <h3 id="stNextH"></h3><ul class="mis" id="stNext"></ul>')
rp('<button class="go" id="bNext" type="button">Едем дальше</button>','<button class="go" id="bNext" type="button">Едем дальше</button>\n    <button class="sec" id="bHome" type="button">На главную</button>')
rp('<p>Бусик привёз всех домой. До следующего воскресенья, в 10:00.</p>','<div class="stars" id="eStars"></div>\n    <p id="eStarsT"></p>\n    <p id="eNew"></p>')
rp('<button class="go" id="bAgain" type="button">Ещё одно воскресенье</button>','<button class="go" id="bAgain" type="button">Ещё одно воскресенье</button>\n    <div class="row2"><button class="sec" id="bAlb2" type="button">Альбом</button><button class="sec" id="bKyiv2" type="button">До Киева</button></div>\n    <button class="sec" id="bHome2" type="button">На главную</button>\n  </div>\n\n  <div class="scr" id="album">\n    <h2>Альбом наклеек</h2>\n    <p>Собрано <span id="albN"></span>. Редкости попадаются в поездках.</p>\n    <div class="alb" id="albG"></div>\n    <button class="go" id="bBack" type="button">Назад</button>')
rp('#stop{justify-content','''.scr.on{animation:scrIn .32s ease-out}
@keyframes scrIn{from{opacity:0;transform:translateY(14px)}}
@keyframes bump{40%{transform:scale(1.35)}}
.bump{animation:bump .25s;display:inline-block}
@keyframes drop{0%{transform:rotate(-4deg) translateY(-40px) scale(.7);opacity:0}60%{transform:rotate(-4deg) translateY(6px) scale(1.05);opacity:1}100%{transform:rotate(-4deg)}}
#title.on .logo{animation:drop .7s cubic-bezier(.2,.8,.3,1) both}
@keyframes wob{50%{transform:skewX(-10deg) rotate(2deg) scale(1.04)}}
.logo em{animation:wob 2.4s ease-in-out infinite}
@keyframes ken{from{transform:scale(1)}to{transform:scale(1.12) translate(-2%,2%)}}
.hero{overflow:hidden}.hero>img{animation:ken 14s ease-in-out infinite alternate}
@keyframes glow{50%{box-shadow:0 6px 0 #B38600,0 0 0 8px rgba(255,201,60,.22),0 14px 24px rgba(8,10,28,.45)}}
#bStart,#bNext{animation:glow 1.8s ease-in-out infinite}
.row2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;flex:none}
.sec{flex:none;height:48px;border-radius:14px;border:2px solid rgba(255,255,255,.4);background:linear-gradient(180deg,#3A4680,#232B55);color:#fff;font-size:15px;font-weight:700;box-shadow:0 4px 0 #0C1026}
.sec:active{transform:translateY(3px);box-shadow:0 1px 0 #0C1026}.sec.lock{opacity:.55}
.scr h3{margin:4px 0 -6px;font-size:15px;font-weight:800;color:#FFC93C}
.mis{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.mis li{background:#232B55;border-radius:12px;padding:9px 12px 9px 38px;font-size:14px;font-weight:500;position:relative}
.mis li::before{content:"★";position:absolute;left:12px;top:6px;font-size:18px;color:#5C6AA8}
.mis li.ok::before{color:#FFC93C}.mis li.ok{background:#2A3468}.mis li.no{color:#9AA3C7}
.ms{display:flex;gap:3px;margin-left:auto}.ms i{width:20px;height:20px;display:block}.ms svg{width:100%;height:100%;fill:#3A4680;transition:fill .2s,transform .3s}
.ms i.on svg{fill:#FFC93C;transform:scale(1.2) rotate(72deg)}
#mute{margin-left:8px;white-space:nowrap}
.sus .ms i{background:none;width:19px;height:19px;border-radius:0}
#tLa{flex:none;display:flex}
#combo{position:absolute;left:12px;top:300px;background:linear-gradient(180deg,#FFE27A,#FFC93C);color:#1B2140;border-radius:14px;padding:6px 12px 8px;display:none;flex-direction:column;align-items:center;box-shadow:0 5px 0 #B38600;transform:rotate(-6deg);pointer-events:none}
#combo.on{display:flex}#combo b{font-family:Unbounded,Rubik,sans-serif;font-size:26px;font-weight:900;line-height:1}#combo span{font-size:13px;font-weight:700}
#combo i{display:block;width:54px;height:5px;border-radius:3px;background:rgba(27,33,64,.25);margin-top:3px;overflow:hidden}#combo u{display:block;height:100%;background:#1B2140}
#toast{position:absolute;left:50%;top:128px;transform:translate(-50%,-30px);opacity:0;background:#fff;color:#1B2140;font-size:14px;font-weight:800;padding:9px 16px;border-radius:14px;box-shadow:0 5px 0 #AEB6C6,0 12px 22px rgba(8,10,28,.4);transition:transform .25s cubic-bezier(.2,1.4,.4,1),opacity .2s;pointer-events:none;z-index:5;max-width:92%;text-align:center}
#toast.on{opacity:1;transform:translate(-50%,0)}
#sign{top:204px}
.stars{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:4px;flex:none}
.stars i{aspect-ratio:1;background:#2B3566;clip-path:polygon(50% 0,62% 35%,98% 38%,70% 60%,80% 96%,50% 75%,20% 96%,30% 60%,2% 38%,38% 35%)}
@keyframes starIn{0%{transform:scale(0) rotate(-90deg)}70%{transform:scale(1.4)}}
.stars i.on{background:#FFC93C;animation:starIn .5s both}
.alb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.st{background:#232B55;border-radius:14px;padding:8px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:13px;line-height:1.2;text-align:center;color:#9AA3C7}
.st canvas{width:72px;height:72px}.st.has{background:linear-gradient(180deg,#34407A,#2A3468);color:#fff;font-weight:700;box-shadow:0 4px 0 #0C1026}
#eNew{color:#FFC93C;font-weight:700}#eStarsT{font-weight:700;color:#fff}
#stop{justify-content''')
rp('.tbody{flex:1 1 auto;display:flex;flex-direction:column;gap:10px;padding:6px 20px 20px}','.tbody{flex:1 1 auto;display:flex;flex-direction:column;gap:12px;padding:6px 20px 20px}')
rp("<p>Воскресенье · 10:00</p>\n      <p>Одно воскресенье, один бусик и все курьеры Днепра.</p>","<p>Одно воскресенье, один бусик и все курьеры Днепра.</p>")
rp('#stop{justify-content:center;','#stop{justify-content:flex-start;padding-top:28px;')
open(p,'w',encoding='utf-8').write(s)

# v7: bubbles on top, buttons lower
s=open(p,encoding='utf-8').read()
rp('#stop{justify-content','.talk{top:124px;bottom:auto}.talk div{min-height:52px;transform:translateY(-8px);box-shadow:0 4px 0 rgba(12,16,38,.35)}\n.dir{bottom:22px}.tip{bottom:112px}\n#sign{top:188px}#toast{top:258px}#combo{top:330px}\n#stop{justify-content')
open(p,'w',encoding='utf-8').write(s)

# v10: Mamuka photo
s=open(p,encoding='utf-8').read()
kd='data:image/jpeg;base64,'+base64.b64encode(open(_D+'faces/k.jpg','rb').read()).decode()
rp("mamI.src='MAMSRC'","mamI.src='"+kd+"'")
rp("k:av('М','#F26A12')","k:'"+img('k.jpg','Мамука')+"'")
rp('<div><b id="eDodge"></b>ям и конусов Бабу объехал</div>','<div><b id="eDodge"></b>ям, ремонтов и машин Бабу объехал</div>')
open(p,'w',encoding='utf-8').write(s)

# v11: title redesign (license plate title, road-sign buttons)
s=open(p,encoding='utf-8').read()
rp('&family=Unbounded:wght@900&display=swap','&family=Unbounded:wght@900&family=Oswald:wght@700&display=swap')
rp('</style>\n</head>','''#title{background:#262A35}
.hero{flex:1 1 50%;max-height:none}#title .tbody{flex:0 0 auto}.hero::after{display:none}.hero>img{object-position:50% 70%}
.crew{right:14px;bottom:auto;top:14px}
.crew img{width:62px;height:62px;border-radius:6px;border:3px solid #fff;margin-left:-8px;box-shadow:0 4px 10px rgba(0,0,0,.45);transform:rotate(-5deg);background:#fff}
.crew img:nth-child(2){transform:rotate(3deg) translateY(4px)}.crew img:nth-child(3){transform:rotate(-2deg)}
.tbody{padding:0 18px 18px;gap:10px;border-top:4px solid #F1F3F8}
.logo,#title.on .logo{animation:none;transform:none;margin:-52px auto 6px;width:min(310px,88%);background:#F7F7F4;border:3px solid #111;border-radius:10px;display:grid;grid-template-columns:36px minmax(0,1fr);overflow:hidden;box-shadow:0 8px 18px rgba(0,0,0,.5);font-family:Oswald,"Roboto Condensed",Rubik,sans-serif;line-height:1;z-index:3}
.logo::before{content:"UA";grid-row:1/3;color:#fff;font-size:13px;font-weight:700;display:flex;align-items:flex-end;justify-content:center;padding-bottom:9px;background:linear-gradient(#4C9BFF,#4C9BFF) center 12px/20px 7px no-repeat,linear-gradient(#FFD500,#FFD500) center 19px/20px 7px no-repeat,#1F56B8}
.logo span{font-size:58px;font-weight:700;color:#111;text-shadow:none;text-align:center;text-transform:uppercase;padding:6px 0 0}
.logo em{animation:none;transform:none;display:block;font-size:31px;font-weight:700;color:#111;background:none;box-shadow:none;border-radius:0;margin:0;padding:2px 0 9px;text-align:center;text-transform:uppercase}
#title p{text-align:center}
.go,#bStart,#bNext{animation:none;background:#1F56B8;color:#fff;border:3px solid #fff;border-radius:10px;box-shadow:0 0 0 3px #1F56B8;height:58px;margin:3px 3px 8px;font-size:20px;transition:none}
.go::after{border-color:#fff}
.go:active{transform:none;background:#17408A;box-shadow:0 0 0 3px #17408A}
.sec{background:#F7F7F4;color:#111;border:2px solid #111;border-radius:6px;box-shadow:none;height:44px;font-weight:700}
.sec:active{transform:none;background:#D9DCE3;box-shadow:none}
</style>
</head>''')
open(p,'w',encoding='utf-8').write(s)

# v12: Mamuka on the title
s=open(p,encoding='utf-8').read()
rp('<div class="crew">','<div class="crew">'+face('k.jpg','Мамука'))
rp('</style>\n</head>','.crew img{width:56px;height:56px}.crew img:nth-child(4){transform:rotate(4deg) translateY(3px)}\n</style>\n</head>')
open(p,'w',encoding='utf-8').write(s)

# v13: animated park art, sticker pop, confetti
s=open(p,encoding='utf-8').read()
rp('fill="none"><circle r="58"/>','fill="none"><g class="spin"><circle r="58"/>')
rp('transform="rotate(315)"/></g>','transform="rotate(315)"/></g></g>')
rp('<circle cx="52" cy="34" r="16" fill="#FFC93C"/></svg>','<circle class="wk" cx="0" cy="77" r="3.6" fill="#E0483D"/><circle class="wk w2" cx="0" cy="77" r="3.6" fill="#2F6FDE"/><circle cx="52" cy="34" r="16" fill="#FFC93C"/></svg>')
rp('</style>\n</head>','.spin{animation:spin 18s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}\n.wk{animation:wk 10s linear infinite}@keyframes wk{to{transform:translateX(280px)}}.w2{animation-delay:-4s;animation-duration:13s}\n.st{animation:stIn .35s both}@keyframes stIn{from{opacity:0;transform:scale(.6) rotate(-8deg)}}\n#end{overflow-x:hidden}.cf{position:absolute;top:-16px;width:8px;height:13px;border-radius:2px;animation:cf 2.8s linear forwards;pointer-events:none;z-index:4}@keyframes cf{to{top:105%;transform:rotate(720deg)}}\n</style>\n</head>')
open(p,'w',encoding='utf-8').write(s)

# v14: no side bars on phones
s=open(p,encoding='utf-8').read()
rp('</style>\n</head>','@media (orientation:portrait){#game{max-width:none}}\n</style>\n</head>')
open(p,'w',encoding='utf-8').write(s)

# v15: destination chooser
s=open(p,encoding='utf-8').read()
rp('<h3 id="stNextH"></h3>','<h3 id="dH">Куда едем?</h3><div id="dest"></div><p id="dP"></p>\n    <h3 id="stNextH"></h3>')
rp('</style>\n</head>','#dest{display:flex;gap:8px;flex:none}#dest button{flex:1;min-width:0;padding:10px 4px;border-radius:6px;border:2px solid #111;background:#F7F7F4;color:#111;font:700 13px/1.15 Rubik,sans-serif;display:flex;flex-direction:column;gap:4px;align-items:center;justify-content:center;text-align:center;min-height:58px}#dest button span{font-weight:500;font-size:11px;opacity:.7}#dest button.on{background:#2F6FDE;color:#fff;border-color:#fff;box-shadow:0 0 0 3px #2F6FDE}#dP{margin:-6px 0 0;font-size:13px;opacity:.85;flex:none}\n</style>\n</head>')
open(p,'w',encoding='utf-8').write(s)

# v16: Mamuka invitation buttons
s=open(p,encoding='utf-8').read()
rp('<div class="talk">','<div id="mamQ"><button id="mqY" type="button">Едем к Мамуке</button><button id="mqN" type="button">В другой раз</button></div>\n  <div class="talk">')
rp('</style>\n</head>','#mamQ{position:absolute;left:12px;right:12px;bottom:112px;display:none;gap:10px;z-index:6}#mamQ.on{display:flex}#mamQ button{flex:1;height:58px;border-radius:8px;font:800 16px Rubik,sans-serif;border:2px solid #fff;background:#2F6FDE;color:#fff;box-shadow:0 5px 0 #1B3F8A;touch-action:none}#mamQ #mqN{flex:.75;background:#F7F7F4;color:#111;border-color:#111;box-shadow:0 5px 0 #0C1026;font-weight:700;font-size:14px}\n</style>\n</head>')
open(p,'w',encoding='utf-8').write(s)

# v17: Nino photo
s=open(p,encoding='utf-8').read()
rp("o:av('Н','#1FA37A')","o:'"+img('o.jpg','Нино')+"'")
open(p,'w',encoding='utf-8').write(s)

# v18: Nikitos photo
s=open(p,encoding='utf-8').read()
rp("AV.i=AV.i||av('Н','#2F6FDE');","AV.i='"+img('i.jpg','Никитос')+"';")
open(p,'w',encoding='utf-8').write(s)

# v20: map chooser + repair screen
s=open(p,encoding='utf-8').read()
rp('<h3 id="stResH"></h3>','<div id="fix"></div><div id="fixQ"></div>\n    <h3 id="stResH"></h3>')
rp('</style>\n</head>',"""#dest{display:block;flex:none;border-radius:16px;overflow:hidden;background:#E3EAF6;box-shadow:0 4px 0 rgba(12,16,38,.45);touch-action:manipulation}#dest svg,#fix svg{display:block;width:100%;height:auto}
.pin{cursor:pointer}.pin .pc{fill:#fff;stroke:#1B2140;stroke-width:2.5}.pi{fill:none;stroke:#1B2140;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.pt{font:800 11px Rubik,sans-serif;fill:#1B2140;text-anchor:middle;paint-order:stroke;stroke:#E3EAF6;stroke-width:4px;stroke-linejoin:round}
.pin .pr{fill:none;stroke:#2F6FDE;stroke-width:3;opacity:0;transform-box:fill-box;transform-origin:center}.pin.on .pc{fill:#2F6FDE;stroke:#fff}.pin.on .pi{stroke:#fff}.pin.on .pr{animation:pinr 1.2s ease-out infinite}.pin:not(.on) .pb{animation:pinb 1.5s ease-in-out infinite}
@keyframes pinr{from{transform:scale(.85);opacity:.9}to{transform:scale(1.6);opacity:0}}@keyframes pinb{50%{transform:translateY(-3.5px)}}
#dRoute{fill:none;stroke:#2F6FDE;stroke-width:3.5;stroke-linecap:round}#dP{line-height:1.45}#dP b{font-size:18px;color:#fff;margin-right:8px}#dP span{color:#FFC93C;font-weight:700}
#fix{flex:none;border-radius:16px;overflow:hidden;background:#1F2750;box-shadow:0 4px 0 rgba(12,16,38,.45);touch-action:manipulation}.fx{cursor:pointer}.fx .r{fill:rgba(255,201,60,.2);stroke:#FFC93C;stroke-width:3;stroke-dasharray:7 6;animation:fxr 2.4s linear infinite;transform-box:fill-box;transform-origin:center}.fx .w{fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round}
.fx.ok .r,.fx.ok .w{display:none}.fx .t{display:none;transform-box:fill-box;transform-origin:center}.fx.ok .t{display:block;animation:fxp .3s cubic-bezier(.2,1.6,.4,1)}@keyframes fxr{to{transform:rotate(360deg)}}@keyframes fxp{from{transform:scale(0)}}
.sm{fill:#C9D0E4;opacity:0;transform-box:fill-box;transform-origin:center;animation:sm 1.6s ease-out infinite}@keyframes sm{0%{opacity:.75;transform:scale(.6)}100%{opacity:0;transform:translate(10px,-52px) scale(1.7)}}#fix.done .sm{display:none}
#fixV{transform:rotate(-3deg);transform-origin:175px 186px;transition:transform .5s}#fix.done #fixV{transform:none}
.fs{display:flex;border-top:2px solid rgba(255,255,255,.08)}.fs div{flex:1;padding:10px 4px 12px;text-align:center;font-size:12px;color:#B9C2E0}.fs b{display:block;font-size:20px;color:#fff;font-weight:800}
#fixQ{display:flex;gap:12px;align-items:center;background:#232B55;border-radius:14px;padding:12px 14px;font-size:15px;font-weight:500;flex:none}#fixQ img{width:48px;height:48px;border-radius:50%;object-fit:cover;flex:none}#bNext.off{opacity:.5}
</style>
</head>""")
open(p,'w',encoding='utf-8').write(s)

# v21: animated title scene with the cut-out van; no drive buttons in the yard
s=open(p,encoding='utf-8').read()
def uri(svg): return 'data:image/svg+xml;base64,'+base64.b64encode(svg.encode()).decode()
import random as _r
_r.seed(7)
far='<svg xmlns="http://www.w3.org/2000/svg" width="420" height="140">'
x0=0
while x0<420:
    w=_r.choice([34,46,58,40]);h=_r.randint(48,128)
    far+='<rect x="%d" y="%d" width="%d" height="%d" fill="#2A3270"/>'%(x0,140-h,w-3,h)
    for wy in range(140-h+8,132,14):
        for wx in range(x0+6,x0+w-10,11):
            if _r.random()<.3: far+='<rect x="%d" y="%d" width="5" height="6" fill="#FFD27A" opacity=".85"/>'%(wx,wy)
    x0+=w
far+='</svg>'
near='<svg xmlns="http://www.w3.org/2000/svg" width="560" height="180">'
for tx,th in [(40,96),(88,70),(250,110),(300,78),(470,92),(520,66)]:
    near+='<path d="M%d 168l%d -%dl%d %dz" fill="#17224F"/><path d="M%d %dl%d -%dl%d %dz" fill="#E3EBF8"/>'%(tx-26,26,th,26,th,tx-10,168-th+30,10,30,10,30)
near+='<g><rect x="130" y="104" width="86" height="64" fill="#C9C3D8"/><path d="M120 108L173 66L226 108Z" fill="#8C3540"/><path d="M118 108L173 64L228 108" fill="none" stroke="#EEF3FB" stroke-width="7"/><rect x="142" y="120" width="20" height="22" fill="#FFD27A"/><rect x="184" y="120" width="20" height="22" fill="#FFD27A"/></g>'
for lx in (20,380):
    near+='<rect x="%d" y="52" width="4" height="116" fill="#0E1330"/><rect x="%d" y="50" width="22" height="5" rx="2" fill="#0E1330"/><circle cx="%d" cy="58" r="20" fill="#FFE9A8" opacity=".25"/><circle cx="%d" cy="58" r="5" fill="#FFF3C9"/>'%(lx,lx,lx+19,lx+19)
near+='<path d="M0 168Q70 156 140 166T280 164T420 166T560 168V180H0Z" fill="#E3EBF8"/></svg>'
vn='data:image/webp;base64,'+base64.b64encode(open(_D+'faces/van_cut.webp','rb').read()).decode()
a=s.index('<div class="hero"><img alt="Серый бусик');b=s.index('>',a+18)+1
scene='<div class="hero"><div class="sc" role="img" aria-label="Серый бусик Бабу едет по вечерней зимней улице"><i class="st"></i><i class="mn"></i><i class="l1"></i><i class="l2"></i><i class="rd"></i><i class="ln"></i><i class="ln b"></i><div class="vw"><i class="sh"></i><i class="pf"></i><i class="pf b"></i><img alt="" src="%s"><i class="wh"></i><i class="wh b"></i><i class="hl"></i><i class="hl b"></i></div><i class="sn"></i><i class="sn b"></i></div>'%vn
s=s[:a]+scene+s[b:]
rp('</style>\n</head>',""".sc{position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,#10163C 0%%,#252C66 38%%,#5B4F8E 62%%,#A8789A 74%%)}.sc i{position:absolute;display:block}
.sc .st{inset:0 0 40%% 0;background-image:radial-gradient(1.5px 1.5px at 12%% 18%%,#fff 99%%,transparent),radial-gradient(1.5px 1.5px at 34%% 42%%,#fff 99%%,transparent),radial-gradient(2px 2px at 58%% 12%%,#fff 99%%,transparent),radial-gradient(1.5px 1.5px at 78%% 36%%,#fff 99%%,transparent),radial-gradient(1.5px 1.5px at 90%% 14%%,#fff 99%%,transparent),radial-gradient(1.5px 1.5px at 46%% 26%%,#fff 99%%,transparent);animation:tw 2.4s ease-in-out infinite alternate}
.sc .mn{left:12%%;top:9%%;width:34px;height:34px;border-radius:50%%;background:#FFF3C9;box-shadow:0 0 30px rgba(255,243,201,.5)}
.sc .l1{left:0;right:0;bottom:33%%;height:36%%;background:url(%s) repeat-x 0 100%%/auto 100%%;opacity:.9;animation:sx1 46s linear infinite}
.sc .l2{left:0;right:0;bottom:29%%;height:46%%;background:url(%s) repeat-x 0 100%%/auto 100%%;animation:sx2 9s linear infinite}
.sc .rd{left:0;right:0;bottom:0;height:31%%;background:linear-gradient(180deg,#E3EBF8 0,#E3EBF8 5%%,#454B60 5%%,#30343F 60%%,#262A35 100%%)}
.sc .ln{left:0;right:0;bottom:23%%;height:5px;background:repeating-linear-gradient(90deg,#F4F6FB 0 52px,transparent 52px 130px);animation:sx3 .5s linear infinite;opacity:.9}.sc .ln.b{bottom:11%%;height:7px;animation-duration:.36s;opacity:.55}
.sc .vw{position:absolute;left:8%%;width:84%%;bottom:16%%;aspect-ratio:800/518;animation:vb .55s ease-in-out infinite alternate}.sc .vw img{position:absolute;inset:0;width:100%%;height:100%%;display:block;filter:drop-shadow(0 6px 5px rgba(8,10,28,.45))}
.sc .sh{left:6%%;right:2%%;bottom:-3%%;height:15%%;border-radius:50%%;background:radial-gradient(closest-side,rgba(8,10,28,.6),rgba(8,10,28,0));animation:shp .55s ease-in-out infinite alternate}
.sc .hl{left:-16%%;top:30%%;width:46%%;height:46%%;background:radial-gradient(closest-side,rgba(255,240,190,.6),rgba(255,240,190,0));mix-blend-mode:screen;animation:tw 1.3s ease-in-out infinite alternate}.sc .hl.b{left:26%%;top:36%%}
.sc .pf{right:1%%;bottom:8%%;width:9%%;aspect-ratio:1;border-radius:50%%;background:rgba(228,233,244,.75);animation:pf 1s ease-out infinite}.sc .pf.b{animation-delay:.5s}
.sc .sn{inset:-20%% 0 0 -20%%;width:140%%;background-image:radial-gradient(2.5px 2.5px at 20px 30px,#fff 99%%,transparent),radial-gradient(2px 2px at 90px 80px,#fff 99%%,transparent),radial-gradient(3px 3px at 150px 20px,#fff 99%%,transparent),radial-gradient(2px 2px at 60px 140px,#fff 99%%,transparent),radial-gradient(2.5px 2.5px at 170px 120px,#fff 99%%,transparent);background-size:200px 180px;animation:snw 1.6s linear infinite;opacity:.85}.sc .sn.b{background-size:290px 250px;animation-duration:2.6s;opacity:.6}
.sc .wh{left:58.6%%;top:82.4%%;height:30%%;aspect-ratio:1;border-radius:50%%;transform:translate(-50%%,-50%%) rotate(-4deg) scaleX(.5);overflow:hidden}.sc .wh.b{left:90.4%%;top:68%%;height:17.5%%;transform:translate(-50%%,-50%%) rotate(-4deg) scaleX(.56)}
.sc .wh::before{content:"";position:absolute;inset:20%%;border-radius:50%%;background:repeating-conic-gradient(rgba(255,255,255,.6) 0 16deg,rgba(18,20,28,.45) 16deg 72deg);animation:whr .32s linear infinite;filter:blur(.6px)}@keyframes whr{to{transform:rotate(-360deg)}}
@keyframes sx1{to{background-position-x:420px}}@keyframes sx2{to{background-position-x:560px}}@keyframes sx3{to{background-position-x:130px}}
@keyframes vb{from{transform:translateY(0) rotate(-.25deg)}to{transform:translateY(-3px) rotate(.3deg)}}@keyframes shp{to{transform:scaleX(.96);opacity:.8}}@keyframes tw{to{opacity:.55}}
@keyframes pf{0%%{transform:translate(0,0) scale(.5);opacity:.8}100%%{transform:translate(120%%,-90%%) scale(1.7);opacity:0}}@keyframes snw{to{background-position:200px 180px}}.sc .sn.b{animation-name:snw2}@keyframes snw2{to{background-position:290px 250px}}
#game.bq .dir{display:none}#game.bq.fan #bH{display:flex}
</style>
</head>"""%(uri(far),uri(near)))
open(p,'w',encoding='utf-8').write(s)

# v23: error reporter + roundRect fallback for older phone browsers
s=open(p,encoding='utf-8').read()
rp('<body>','<body>\n<script>\n(function(){var seen={},n=0;window.__bug=function(e,src){try{var m=(e&&(e.message||e.reason&&e.reason.message))||String(e),st=(e&&e.stack?String(e.stack).split("\\n").slice(0,3).join(" | "):"")+(src||"");if(seen[m]||n>3)return;seen[m]=1;n++;var d=document.getElementById("bug");if(!d){d=document.createElement("div");d.id="bug";d.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:99;background:rgba(150,0,0,.9);color:#fff;font:11px/1.3 monospace;padding:5px 8px;white-space:pre-wrap;word-break:break-all;pointer-events:none";(document.body||document.documentElement).appendChild(d)}d.textContent+="Ошибка: "+m+"\\n"+st.slice(0,260)+"\\n"}catch(_){}};\nwindow.addEventListener("error",function(ev){window.__bug(ev.error||ev.message," @"+(ev.lineno||"")+":"+(ev.colno||""))});window.addEventListener("unhandledrejection",function(ev){window.__bug(ev)});\nvar P=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;if(P&&!P.roundRect)P.roundRect=function(x,y,w,h,r){r=Math.max(0,Math.min(typeof r==="number"?r:(r&&r[0])||0,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};})();\n</script>')
open(p,'w',encoding='utf-8').write(s)

# v25: interface motion
s=open(p,encoding='utf-8').read()
rp('</style>\n</head>',"""#stop.on>*,#end.on>*,#album.on>*{animation:riseIn .45s cubic-bezier(.2,.9,.3,1) backwards}#stop.on>*:nth-child(2),#end.on>*:nth-child(2){animation-delay:.04s}#stop.on>*:nth-child(3),#end.on>*:nth-child(3){animation-delay:.08s}#stop.on>*:nth-child(4),#end.on>*:nth-child(4){animation-delay:.12s}#stop.on>*:nth-child(5),#end.on>*:nth-child(5){animation-delay:.16s}#stop.on>*:nth-child(n+6),#end.on>*:nth-child(n+6){animation-delay:.2s}#stop.on>*:nth-child(n+9),#end.on>*:nth-child(n+9){animation-delay:.26s}#stop.on>*:nth-child(n+12){animation-delay:.32s}
@keyframes riseIn{from{opacity:0;transform:translateY(18px)}}
#title.on .logo{animation:plateIn .75s cubic-bezier(.3,1.5,.5,1) .15s backwards}@keyframes plateIn{from{transform:translateY(-70px) rotate(-7deg);opacity:0}}
#title.on .crew img{animation:crewIn .5s cubic-bezier(.3,1.6,.5,1) backwards}#title.on .crew img:nth-child(1){animation-delay:.35s}#title.on .crew img:nth-child(2){animation-delay:.45s}#title.on .crew img:nth-child(3){animation-delay:.55s}#title.on .crew img:nth-child(4){animation-delay:.65s}@keyframes crewIn{from{transform:scale(0) rotate(-25deg)}}
#title.on .tbody>p,#title.on .tbody>.go,#title.on .tbody>.row2{animation:riseIn .5s ease-out .5s backwards}
.go{position:relative;overflow:hidden}.go::before{content:"";position:absolute;top:0;bottom:0;width:38%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.32),transparent);animation:shine 3s ease-in-out infinite;pointer-events:none}@keyframes shine{0%,60%{left:-60%}100%{left:130%}}
.hud.hit{animation:hudHit .38s}@keyframes hudHit{20%{transform:translate(-6px,2px) rotate(-.7deg)}50%{transform:translate(6px,-2px) rotate(.7deg)}80%{transform:translate(-3px,1px)}}
.dir{transition:transform .07s}.dir:active{transform:translateY(4px) scale(.95)}
.mis li{transition:transform .2s}.pin .pb{transition:transform .2s}
</style>
</head>""")
open(p,'w',encoding='utf-8').write(s)

# v27: stop illustrations (src/art/*.jpg, generated in Ideogram) replace the two SVG pictures; snow drifts over them;
# two-step stop screen (classes pa/pb on #stop, see stops.js)
s=open(p,encoding='utf-8').read()
s,_n=re.subn(r'<div class="art h" id="art[01]">.*?</div>\s*','',s,flags=re.S);assert _n==2,_n
def art(k,alt):
    d=base64.b64encode(open(_D+'art/'+k+'.jpg','rb').read()).decode()
    return '<div class="art ph h" id="art_%s"><img alt="%s" width="800" height="400" src="data:image/jpeg;base64,%s"></div>\n    '%(k,alt,d)
rp('<p id="stP"></p>',''.join(art(k,a) for k,a in [('glob','Колесо обозрения в зимнем парке'),('shev','Мост на Монастырский остров'),('mam','Двор дяди Мамуки с мангалом'),('nab','Набережная Днепра зимой'),('ice','Каток с огоньками')])+'<p id="stP"></p>')
rp('.art.h{display:none}',""".art.h{display:none}
.art{position:relative}
.art img{display:block;width:100%;height:auto;transform-origin:50% 62%;animation:artZoom 16s ease-in-out infinite alternate}
.art.ph::before,.art.ph::after{content:"";position:absolute;inset:-10px -40px;pointer-events:none;transform:skewX(-9deg)}
.art.ph::before{background-image:radial-gradient(circle at 22px 30px,#fff 1.4px,transparent 1.9px),radial-gradient(circle at 96px 64px,#fff 1.1px,transparent 1.6px),radial-gradient(circle at 140px 18px,#fff 1.5px,transparent 2px),radial-gradient(circle at 60px 120px,#fff 1.2px,transparent 1.7px),radial-gradient(circle at 128px 146px,#fff 1.4px,transparent 1.9px);background-size:170px 170px;animation:artSnow 7s linear infinite}
.art.ph::after{background-image:radial-gradient(circle at 30px 20px,rgba(255,255,255,.75) 1px,transparent 1.5px),radial-gradient(circle at 84px 70px,rgba(255,255,255,.75) .9px,transparent 1.4px),radial-gradient(circle at 54px 104px,rgba(255,255,255,.75) 1px,transparent 1.5px);background-size:120px 120px;animation:artSnow2 12s linear infinite}
@keyframes artSnow{to{background-position:0 170px}}
@keyframes artSnow2{to{background-position:0 120px}}
@keyframes artZoom{from{transform:scale(1)}to{transform:scale(1.07)}}
#stop.pa #dH,#stop.pa #dest,#stop.pa #dP,#stop.pa #stNextH,#stop.pa #stNext{display:none!important}
#stop.pb .art,#stop.pb #stP,#stop.pb #stResH,#stop.pb #stRes{display:none!important}""")
open(p,'w',encoding='utf-8').write(s)

# v28: Mamuka's yard background (src/art/yard.jpg, generated in Ideogram), read by bbq.js from a hidden <img id="yardBg">
s=open(p,encoding='utf-8').read()
_y=base64.b64encode(open(_D+'art/yard.jpg','rb').read()).decode()
rp('<canvas id="c"','<img id="yardBg" alt="" hidden src="data:image/jpeg;base64,%s">\n  <canvas id="c"'%_y)
open(p,'w',encoding='utf-8').write(s)

# final step: the GitHub Pages copy (repo root index.html) with home-screen meta tags
s=open(p,encoding='utf-8').read()
a='<meta name="viewport"'
assert s.count(a)==1
s=s.replace(a,'<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black">\n<meta name="apple-mobile-web-app-title" content="Бабу брум брум">\n<meta name="theme-color" content="#1B2140">\n<link rel="apple-touch-icon" href="icon.png">\n<link rel="icon" href="icon.png">\n'+a)
open(_D+'../index.html','w',encoding='utf-8').write(s)
print('built',len(s),'bytes ->',os.path.normpath(_D+'../index.html'))
