const isMobile = window.innerWidth < 600;

// Cursor solo en escritorio
if (!isMobile) {
  const cursor = document.getElementById('cursor');
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });
}

// Rosa jardín — sin filtros en móvil
function makeSVGRose(scale = 1, hue = 0) {
  const h = Math.round(220 * scale);
  const w = Math.round(110 * scale);
  const id = `r${Math.random().toString(36).substr(2,6)}`;
  const filters = isMobile ? '' : `
    <filter id="shadow_${id}" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="1" dy="2" stdDeviation="2" flood-color="rgba(0,0,0,0.5)"/>
    </filter>
    <filter id="softbloom_${id}" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="1.5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>`;
  const sf = isMobile ? '' : `filter="url(#shadow_${id})"`;
  const sb = isMobile ? '' : `filter="url(#softbloom_${id})"`;

  return `<svg width="${w}" height="${h}" viewBox="0 0 110 220" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="p1_${id}" cx="45%" cy="40%" r="60%">
        <stop offset="0%"   stop-color="hsl(${355+hue},100%,75%)"/>
        <stop offset="40%"  stop-color="hsl(${350+hue},90%,50%)"/>
        <stop offset="100%" stop-color="hsl(${345+hue},80%,28%)"/>
      </radialGradient>
      <radialGradient id="p2_${id}" cx="55%" cy="35%" r="60%">
        <stop offset="0%"   stop-color="hsl(${358+hue},100%,80%)"/>
        <stop offset="45%"  stop-color="hsl(${352+hue},88%,52%)"/>
        <stop offset="100%" stop-color="hsl(${346+hue},78%,30%)"/>
      </radialGradient>
      <radialGradient id="p3_${id}" cx="50%" cy="30%" r="65%">
        <stop offset="0%"   stop-color="hsl(${2+hue},100%,82%)"/>
        <stop offset="50%"  stop-color="hsl(${356+hue},90%,55%)"/>
        <stop offset="100%" stop-color="hsl(${348+hue},80%,32%)"/>
      </radialGradient>
      <radialGradient id="center_${id}" cx="50%" cy="45%" r="55%">
        <stop offset="0%"   stop-color="hsl(${350+hue},70%,30%)"/>
        <stop offset="100%" stop-color="hsl(${342+hue},65%,18%)"/>
      </radialGradient>
      <radialGradient id="inner_${id}" cx="50%" cy="40%" r="50%">
        <stop offset="0%"   stop-color="hsl(${358+hue},95%,68%)"/>
        <stop offset="100%" stop-color="hsl(${348+hue},85%,40%)"/>
      </radialGradient>
      <linearGradient id="stem_${id}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%"   stop-color="hsl(125,55%,14%)"/>
        <stop offset="40%"  stop-color="hsl(122,50%,22%)"/>
        <stop offset="100%" stop-color="hsl(125,55%,14%)"/>
      </linearGradient>
      <linearGradient id="leaf1_${id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stop-color="hsl(122,55%,28%)"/>
        <stop offset="100%" stop-color="hsl(125,50%,16%)"/>
      </linearGradient>
      <linearGradient id="leaf2_${id}" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%"   stop-color="hsl(120,50%,24%)"/>
        <stop offset="100%" stop-color="hsl(124,48%,14%)"/>
      </linearGradient>
      ${filters}
    </defs>
    <path d="M55 220 Q52 185 54 160 Q56 135 55 108" stroke="url(#stem_${id})" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <path d="M54 165 Q35 152 22 138 Q28 128 38 133 Q47 145 54 158Z" fill="url(#leaf1_${id})" ${sf}/>
    <path d="M56 148 Q75 135 88 121 Q82 111 72 116 Q63 128 56 142Z" fill="url(#leaf2_${id})" ${sf}/>
    <path d="M55 108 Q43 115 38 126 Q46 118 55 115" fill="hsl(125,52%,20%)"/>
    <path d="M55 108 Q67 115 72 126 Q64 118 55 115" fill="hsl(122,48%,18%)"/>
    <path d="M55 108 Q48 102 44 94 Q50 105 55 112" fill="hsl(126,50%,22%)"/>
    <path d="M55 108 Q62 102 66 94 Q60 105 55 112" fill="hsl(123,47%,19%)"/>
    <path d="M55 112 Q28 108 18 82 Q20 62 34 66 Q44 78 55 100Z" fill="url(#p1_${id})" ${sf} opacity="0.95"/>
    <path d="M55 108 Q36 88 32 60 Q42 44 52 56 Q55 78 55 100Z" fill="url(#p2_${id})" ${sf} opacity="0.92"/>
    <path d="M55 106 Q55 76 55 50 Q62 38 70 46 Q70 72 55 100Z" fill="url(#p3_${id})" ${sf} opacity="0.93"/>
    <path d="M55 108 Q74 88 78 60 Q68 44 58 56 Q55 78 55 100Z" fill="url(#p2_${id})" ${sf} opacity="0.92"/>
    <path d="M55 112 Q82 108 92 82 Q90 62 76 66 Q66 78 55 100Z" fill="url(#p1_${id})" ${sf} opacity="0.95"/>
    <path d="M55 104 Q40 88 38 68 Q46 54 54 66 Q55 84 55 98Z" fill="url(#p3_${id})" opacity="0.88"/>
    <path d="M55 104 Q46 82 48 58 Q56 46 62 56 Q60 78 55 98Z" fill="url(#p2_${id})" opacity="0.85"/>
    <path d="M55 104 Q64 82 62 58 Q54 46 48 56 Q50 78 55 98Z" fill="url(#p2_${id})" opacity="0.85"/>
    <path d="M55 104 Q70 88 72 68 Q64 54 56 66 Q55 84 55 98Z" fill="url(#p3_${id})" opacity="0.88"/>
    <path d="M55 98 Q44 84 46 68 Q52 58 56 68 Q56 82 55 94Z" fill="url(#inner_${id})" opacity="0.9"/>
    <path d="M55 98 Q55 80 55 64 Q60 56 64 64 Q62 80 55 94Z" fill="url(#inner_${id})" opacity="0.88"/>
    <path d="M55 98 Q66 84 64 68 Q58 58 54 68 Q54 82 55 94Z" fill="url(#inner_${id})" opacity="0.9"/>
    <ellipse cx="55" cy="78" rx="13" ry="11" fill="url(#center_${id})" ${sb}/>
    <ellipse cx="55" cy="76" rx="8" ry="7" fill="hsl(${345+hue},75%,22%)"/>
    <circle cx="51" cy="74" r="1.5" fill="hsl(50,90%,70%)" opacity="0.9"/>
    <circle cx="55" cy="72" r="1.5" fill="hsl(48,88%,72%)" opacity="0.9"/>
    <circle cx="59" cy="74" r="1.5" fill="hsl(52,90%,68%)" opacity="0.9"/>
  </svg>`;
}

// Rosa ramo — sin filtros en móvil
function makeSVGRoseBio(scale = 1, hue = 0) {
  const h = Math.round(220 * scale);
  const w = Math.round(110 * scale);
  const id = `b${Math.random().toString(36).substr(2,6)}`;
  const base = hue * 2;
  const filters = isMobile ? '' : `
    <filter id="bglow_${id}" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="bsoftglow_${id}" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>`;
  const bg  = isMobile ? '' : `filter="url(#bglow_${id})"`;
  const bsg = isMobile ? '' : `filter="url(#bsoftglow_${id})"`;

  return `<svg width="${w}" height="${h}" viewBox="0 0 110 220" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bp1_${id}" cx="50%" cy="60%" r="60%">
        <stop offset="0%"   stop-color="hsl(${5+base},100%,88%)"/>
        <stop offset="35%"  stop-color="hsl(${0+base},98%,62%)"/>
        <stop offset="100%" stop-color="hsl(${354+base},90%,35%)"/>
      </radialGradient>
      <radialGradient id="bp2_${id}" cx="50%" cy="55%" r="58%">
        <stop offset="0%"   stop-color="hsl(${8+base},100%,92%)"/>
        <stop offset="40%"  stop-color="hsl(${2+base},96%,65%)"/>
        <stop offset="100%" stop-color="hsl(${356+base},88%,38%)"/>
      </radialGradient>
      <radialGradient id="bcenter_${id}" cx="50%" cy="50%" r="50%">
        <stop offset="0%"   stop-color="hsl(${350+base},65%,25%)"/>
        <stop offset="100%" stop-color="hsl(${344+base},60%,12%)"/>
      </radialGradient>
      <radialGradient id="bbulb_${id}" cx="50%" cy="40%" r="60%">
        <stop offset="0%"   stop-color="hsl(${4+base},100%,75%)"/>
        <stop offset="100%" stop-color="hsl(${356+base},90%,40%)"/>
      </radialGradient>
      <linearGradient id="bstem_${id}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%"   stop-color="hsl(125,55%,10%)"/>
        <stop offset="50%"  stop-color="hsl(122,50%,18%)"/>
        <stop offset="100%" stop-color="hsl(125,55%,10%)"/>
      </linearGradient>
      <linearGradient id="bleaf1_${id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stop-color="hsl(122,55%,22%)"/>
        <stop offset="100%" stop-color="hsl(125,50%,10%)"/>
      </linearGradient>
      <linearGradient id="bleaf2_${id}" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%"   stop-color="hsl(120,50%,18%)"/>
        <stop offset="100%" stop-color="hsl(124,48%,9%)"/>
      </linearGradient>
      ${filters}
    </defs>
    <path d="M55 220 Q52 185 54 160 Q56 135 55 108" stroke="url(#bstem_${id})" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <path d="M54 165 Q35 152 22 138 Q28 128 38 133 Q47 145 54 158Z" fill="url(#bleaf1_${id})" ${bg} opacity="0.9"/>
    <path d="M56 148 Q75 135 88 121 Q82 111 72 116 Q63 128 56 142Z" fill="url(#bleaf2_${id})" ${bg} opacity="0.9"/>
    <ellipse cx="55" cy="96" rx="11" ry="15" fill="url(#bbulb_${id})" ${bg}/>
    <path d="M55 108 Q43 115 38 126 Q46 118 55 115" fill="hsl(125,52%,18%)"/>
    <path d="M55 108 Q67 115 72 126 Q64 118 55 115" fill="hsl(122,48%,16%)"/>
    <path d="M55 108 Q48 102 44 94 Q50 105 55 112" fill="hsl(126,50%,20%)"/>
    <path d="M55 108 Q62 102 66 94 Q60 105 55 112" fill="hsl(123,47%,17%)"/>
    <path d="M55 112 Q24 110 14 80 Q16 56 32 62 Q44 74 55 100Z" fill="url(#bp1_${id})" ${bg} opacity="0.93"/>
    <path d="M55 108 Q32 86 28 56 Q38 40 50 54 Q54 76 55 100Z" fill="url(#bp2_${id})" ${bg} opacity="0.90"/>
    <path d="M55 106 Q55 74 56 46 Q64 34 72 44 Q70 70 55 100Z" fill="url(#bp1_${id})" ${bg} opacity="0.92"/>
    <path d="M55 108 Q78 86 82 56 Q72 40 60 54 Q56 76 55 100Z" fill="url(#bp2_${id})" ${bg} opacity="0.90"/>
    <path d="M55 112 Q86 110 96 80 Q94 56 78 62 Q66 74 55 100Z" fill="url(#bp1_${id})" ${bg} opacity="0.93"/>
    <path d="M55 104 Q38 86 36 64 Q44 50 54 62 Q55 82 55 98Z" fill="url(#bp2_${id})" ${bsg} opacity="0.88"/>
    <path d="M55 104 Q48 80 50 56 Q58 44 64 56 Q62 78 55 98Z" fill="url(#bp1_${id})" ${bsg} opacity="0.85"/>
    <path d="M55 104 Q62 80 60 56 Q52 44 46 56 Q48 78 55 98Z" fill="url(#bp1_${id})" ${bsg} opacity="0.85"/>
    <path d="M55 104 Q72 86 74 64 Q66 50 56 62 Q55 82 55 98Z" fill="url(#bp2_${id})" ${bsg} opacity="0.88"/>
    <path d="M55 98 Q44 82 46 66 Q52 56 56 66 Q56 80 55 94Z" fill="url(#bp2_${id})" ${bsg} opacity="0.92"/>
    <path d="M55 98 Q55 78 56 62 Q62 54 66 62 Q63 78 55 94Z" fill="url(#bp1_${id})" ${bsg} opacity="0.90"/>
    <path d="M55 98 Q66 82 64 66 Q58 56 54 66 Q54 80 55 94Z" fill="url(#bp2_${id})" ${bsg} opacity="0.92"/>
    <ellipse cx="55" cy="76" rx="14" ry="12" fill="url(#bcenter_${id})" ${bsg}/>
    <ellipse cx="55" cy="74" rx="8" ry="7" fill="hsl(${342+base},65%,18%)"/>
    <circle cx="51" cy="72" r="1.8" fill="hsl(48,95%,72%)" opacity="0.95"/>
    <circle cx="55" cy="70" r="1.8" fill="hsl(50,92%,75%)" opacity="0.95"/>
    <circle cx="59" cy="72" r="1.8" fill="hsl(46,95%,70%)" opacity="0.95"/>
  </svg>`;
}

// ── Jardín ──
const mobileScale = isMobile ? 0.55 : 1;
const garden = document.getElementById('garden');

const roseData = [
  { scale: 0.72, hue: -2, delay: 1.40 },
  { scale: 0.88, hue:  4, delay: 1.55 },
  { scale: 1.05, hue: -4, delay: 1.70 },
  { scale: 1.15, hue:  2, delay: 1.85 },
  { scale: 1.05, hue: -2, delay: 2.00 },
  { scale: 0.90, hue:  5, delay: 2.15 },
  { scale: 0.75, hue: -3, delay: 2.30 },
];

roseData.forEach((data, index) => {
  const div = document.createElement('div');
  div.className = 'rose-svg';
  div.innerHTML = makeSVGRose(data.scale * mobileScale, data.hue);
  div.style.animationDelay = data.delay + 's';
  if (index > 0) {
    div.style.marginLeft = `-${Math.round(8 * data.scale * mobileScale)}px`;
  }
  garden.insertBefore(div, garden.querySelector('.ground'));
});

// ── Pétalos — solo 8 en móvil, sin gradientes ──
const petalsContainer = document.getElementById('petals');
const petalCount = isMobile ? 8 : 35;

for (let i = 0; i < petalCount; i++) {
  const petal = document.createElement('div');
  petal.className = 'petal';
  const size = 8 + Math.random() * 8;
  const color = `hsl(${350 + Math.random()*10},90%,${isMobile ? '60%' : '70%'})`;
  petal.innerHTML = `
    <svg viewBox="0 0 20 24" xmlns="http://www.w3.org/2000/svg" style="width:${size}px;height:auto;">
      <path d="M10 22 C4 16 1 10 2 5 Q5 0 10 2 Q15 0 18 5 C19 10 16 16 10 22Z"
            fill="${color}" opacity="${0.6 + Math.random()*0.3}"/>
    </svg>`;
  petal.style.left              = Math.random() * 100 + 'vw';
  petal.style.animationDuration = (9 + Math.random() * 8) + 's';
  petal.style.animationDelay    = (Math.random() * 16) + 's';
  petal.style.setProperty('--rot', `${Math.random() * 360}deg`);
  petalsContainer.appendChild(petal);
}

// ── Ramo ──
const bouquet   = document.getElementById('bouquet');
const ramoScale = isMobile ? 0.58 : 1;

const ramoData = [
  { scale: 0.85, hue: -3, tilt: '-22deg', sway: 'l', left: '-135px', bottom: '45px' },
  { scale: 0.95, hue:  2, tilt: '-14deg', sway: 'r', left: '-100px', bottom: '65px' },
  { scale: 1.10, hue: -2, tilt:  '-6deg', sway: 'l', left:  '-65px', bottom: '80px' },
  { scale: 1.20, hue:  4, tilt:   '1deg', sway: 'r', left:  '-30px', bottom: '85px' },
  { scale: 1.10, hue: -1, tilt:   '8deg', sway: 'l', left:    '5px', bottom: '77px' },
  { scale: 0.95, hue:  3, tilt:  '16deg', sway: 'r', left:   '38px', bottom: '63px' },
  { scale: 0.82, hue: -4, tilt:  '24deg', sway: 'l', left:   '68px', bottom: '43px' },
  { scale: 0.78, hue:  2, tilt: '-30deg', sway: 'r', left: '-158px', bottom: '20px' },
  { scale: 0.78, hue: -2, tilt:  '30deg', sway: 'l', left:   '80px', bottom: '17px' },
];

ramoData.forEach((d) => {
  const div = document.createElement('div');
  div.className = 'rose-svg';
  div.innerHTML = makeSVGRoseBio(d.scale * ramoScale, d.hue);
  div.style.setProperty('--tilt', d.tilt);
  div.style.position        = 'absolute';
  div.style.left            = `calc(50% + ${parseInt(d.left) * ramoScale}px)`;
  div.style.bottom          = `${parseInt(d.bottom) * ramoScale}px`;
  div.style.transformOrigin = 'bottom center';
  div.style.opacity         = '0';
  div.dataset.sway          = d.sway;
  bouquet.appendChild(div);
});

// ── Base del ramo ──
const ramoBase = document.createElement('div');
ramoBase.className = 'ramo-base';
const svgW = isMobile ? Math.round(window.innerWidth * 0.95) : 600;
const svgH = isMobile ? Math.round(svgW * 0.53) : 320;

ramoBase.innerHTML = `
  <svg width="${svgW}" height="${svgH}" viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g1" x1="0%" y1="100%" x2="10%" y2="0%">
        <stop offset="0%"   stop-color="hsl(125,62%,4%)"/>
        <stop offset="60%"  stop-color="hsl(122,58%,14%)"/>
        <stop offset="100%" stop-color="hsl(120,55%,22%)"/>
      </linearGradient>
      <linearGradient id="g2" x1="0%" y1="100%" x2="5%" y2="0%">
        <stop offset="0%"   stop-color="hsl(124,60%,3%)"/>
        <stop offset="60%"  stop-color="hsl(122,55%,12%)"/>
        <stop offset="100%" stop-color="hsl(121,52%,18%)"/>
      </linearGradient>
      <linearGradient id="g3" x1="0%" y1="100%" x2="15%" y2="0%">
        <stop offset="0%"   stop-color="hsl(126,58%,3%)"/>
        <stop offset="60%"  stop-color="hsl(123,54%,10%)"/>
        <stop offset="100%" stop-color="hsl(122,50%,16%)"/>
      </linearGradient>
      <linearGradient id="gr" x1="100%" y1="100%" x2="90%" y2="0%">
        <stop offset="0%"   stop-color="hsl(125,62%,4%)"/>
        <stop offset="60%"  stop-color="hsl(122,58%,14%)"/>
        <stop offset="100%" stop-color="hsl(120,55%,22%)"/>
      </linearGradient>
      <linearGradient id="gr2" x1="100%" y1="100%" x2="95%" y2="0%">
        <stop offset="0%"   stop-color="hsl(124,60%,3%)"/>
        <stop offset="60%"  stop-color="hsl(122,55%,12%)"/>
        <stop offset="100%" stop-color="hsl(121,52%,18%)"/>
      </linearGradient>
      <radialGradient id="dirt" cx="50%" cy="50%" r="55%">
        <stop offset="0%"   stop-color="hsl(18,32%,10%)"/>
        <stop offset="100%" stop-color="hsl(15,28%,5%)"/>
      </radialGradient>
    </defs>
    <path d="M0   320 Q22  248 48  188 Q72  162 96  180 Q82  238 62  320Z" fill="hsl(124,55%,4%)" opacity="0.98"/>
    <path d="M22  320 Q42  252 65  196 Q88  170 110 189 Q98  245 80  320Z" fill="hsl(125,52%,3%)" opacity="0.96"/>
    <path d="M48  320 Q65  255 86  200 Q108 175 128 195 Q118 250 100 320Z" fill="url(#g1)" opacity="0.94"/>
    <path d="M75  320 Q88  258 106 205 Q126 180 145 200 Q136 254 120 320Z" fill="url(#g2)" opacity="0.92"/>
    <path d="M102 320 Q112 260 128 210 Q146 186 164 207 Q156 258 142 320Z" fill="url(#g3)" opacity="0.9"/>
    <path d="M600 320 Q578 248 552 188 Q528 162 504 180 Q518 238 538 320Z" fill="hsl(124,55%,4%)" opacity="0.98"/>
    <path d="M578 320 Q558 252 535 196 Q512 170 490 189 Q502 245 520 320Z" fill="hsl(125,52%,3%)" opacity="0.96"/>
    <path d="M552 320 Q535 255 514 200 Q492 175 472 195 Q482 250 500 320Z" fill="url(#gr)"  opacity="0.94"/>
    <path d="M525 320 Q512 258 494 205 Q474 180 455 200 Q464 254 480 320Z" fill="url(#gr2)" opacity="0.92"/>
    <path d="M498 320 Q488 260 472 210 Q454 186 436 207 Q444 258 458 320Z" fill="url(#g3)"  opacity="0.9"/>
    <ellipse cx="300" cy="315" rx="255" ry="14" fill="url(#dirt)" opacity="0.9"/>
    <ellipse cx="300" cy="319" rx="210" ry="9"  fill="hsl(14,26%,5%)" opacity="0.7"/>
  </svg>`;
bouquet.appendChild(ramoBase);

// ── Navegación ──
const vistaPrincipal = document.getElementById('vista-principal');
const vistaRamo      = document.getElementById('vista-ramo');
const btnRamo        = document.getElementById('btn-ramo');
const btnBack        = document.getElementById('btn-back');

btnRamo.addEventListener('click', () => {
  vistaPrincipal.classList.add('hidden');
  vistaRamo.classList.remove('hidden');
  vistaRamo.classList.add('visible');
  setTimeout(() => { ramoBase.classList.add('visible'); }, 200);

  const roses = bouquet.querySelectorAll('.rose-svg');
  roses.forEach((rose, i) => {
    setTimeout(() => {
      rose.classList.add('bloom');
      setTimeout(() => {
        rose.classList.remove('bloom');
        rose.style.opacity   = '1';
        rose.style.transform = `scaleY(1) rotate(${rose.style.getPropertyValue('--tilt') || '0deg'})`;
        rose.classList.add(rose.dataset.sway === 'l' ? 'sway-l' : 'sway-r');
      }, 1400);
    }, i * 150);
  });

  setTimeout(() => {
    vistaRamo.querySelector('.ramo-frase').classList.add('visible');
    btnBack.classList.add('visible');
  }, 2000);
});

btnBack.addEventListener('click', () => {
  const roses = bouquet.querySelectorAll('.rose-svg');
  roses.forEach((rose) => {
    rose.classList.remove('bloom', 'sway-l', 'sway-r');
    rose.style.opacity   = '0';
    rose.style.transform = '';
  });
  ramoBase.classList.remove('visible');
  vistaRamo.querySelector('.ramo-frase').classList.remove('visible');
  btnBack.classList.remove('visible');
  vistaRamo.classList.remove('visible');
  vistaRamo.classList.add('hidden');
  vistaPrincipal.classList.remove('hidden');
});