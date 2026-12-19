
// ---------- v27: stop illustrations (src/art, made in Ideogram) and a two-step stop screen:
// first the arrival (picture, story, stars of the finished ride), then "where next" (map and missions).
let stPh=0;
function stPhase(p){stPh=p;const s=$('stop'),b=$('bNext');s.classList.toggle('pa',p===1);s.classList.toggle('pb',p===2);
 if(p===1){s.dataset.go=b.textContent;b.textContent='Дальше'}
 else if(p===2){b.textContent=s.dataset.go||'Едем дальше';s.scrollTop=0;s.classList.remove('on');void s.offsetWidth;s.classList.add('on');beep(660,.06,'triangle',.04)}}
function artShow(k){for(const d of Object.keys(DESTS)){const e=$('art_'+d);if(e)e.classList.toggle('h',d!==k)}if(!k)stPhase(0)}
