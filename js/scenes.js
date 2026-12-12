/* مشاهد سراج: موشن جرافيك مرسوم بالكود لكل موضوع.
   يختار الشرح المتحرك المشهد المناسب من كلمات الجملة، ويعرضه بدل الرسوم المفردة. */
(() => {
const S = window.SIRAJ = window.SIRAJ || {};
const W = 400, H = 240, INK = '#2d2a26', SW = `stroke="${INK}" stroke-opacity=".16" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round"`;
let k = 0; const id = p => p + (++k);
const hx = c => { c = c.replace('#', ''); if (c.length === 3) c = [...c].map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16)); };
const mixc = (c, t, q) => { const a = hx(c), b = hx(t); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * q).toString(16).padStart(2, '0')).join(''); };
const lt = (c, q = .35) => mixc(c, '#ffffff', q), dk = (c, q = .3) => mixc(c, '#1d1a17', q);
const pic = (e, x, y, s, cls = '') => `<g class="${cls}" style="transform-origin:${x + s / 2}px ${y + s}px">${(S.pic ? S.pic(e) : '').replace('<svg class="pic', `<svg x="${x}" y="${y}" width="${s}" height="${s}" class="pic`)}</g>`;
const sky = (top = '#cfe6f2', bot = '#f6efe0') => { const g = id('sk'), v = id('vg'); return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient><radialGradient id="${v}" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0b1d1e" stop-opacity=".18"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#${g})"/><rect class="sc-vig" width="${W}" height="${H}" fill="url(#${v})"/>`; };
const ground = (c = '#d9c38f', y = 190) => { const g = id('gr'); return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lt(c, .28)}"/><stop offset=".25" stop-color="${c}"/><stop offset="1" stop-color="${dk(c, .3)}"/></linearGradient></defs><path d="M0 ${y - 16}q120-22 230-4t170-6v${H - y + 22}h-400z" fill="${lt(c, .45)}" opacity=".55"/><path d="M0 ${y}q100-14 200 0t200 0v${H - y}h-400z" fill="url(#${g})"/><path d="M0 ${y}q100-14 200 0t200 0" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>`; };
const sun = (x, y, r = 22, cls = 'sc-spin') => { const g = id('sn'), h = id('sh'); return `<defs><radialGradient id="${g}" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe2"/><stop offset=".5" stop-color="#ffd257"/><stop offset="1" stop-color="#f0981f"/></radialGradient><radialGradient id="${h}"><stop offset=".3" stop-color="#ffe9a0" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs><circle class="sc-halo" cx="${x}" cy="${y}" r="${r * 2.6}" fill="url(#${h})" style="transform-origin:${x}px ${y}px"/><g class="${cls}" style="transform-origin:${x}px ${y}px" opacity=".55">${Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${x + Math.cos(a - .09) * (r + 5)} ${y + Math.sin(a - .09) * (r + 5)}L${x + Math.cos(a) * (r + 18)} ${y + Math.sin(a) * (r + 18)}L${x + Math.cos(a + .09) * (r + 5)} ${y + Math.sin(a + .09) * (r + 5)}z" fill="#ffc53d"/>`; }).join('')}</g><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/>`; };
const cloud = (x, y, s = 1, c = '#fbfcfd', cls = 'sc-drift') => { const g = id('cl'); return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="${c}"/><stop offset="1" stop-color="${dk(c, .12)}"/></linearGradient></defs><g class="${cls}"><path transform="translate(${x} ${y + 4}) scale(${s})" d="M0 20a14 14 0 0 1 6-26a20 20 0 0 1 36-6a16 16 0 0 1 22 32z" fill="#000" opacity=".06"/><path transform="translate(${x} ${y}) scale(${s})" d="M0 20a14 14 0 0 1 6-26a20 20 0 0 1 36-6a16 16 0 0 1 22 32z" fill="url(#${g})"/></g>`; };
const label = (x, y, t, c = INK) => `<g class="sc-lab"><rect x="${x - t.length * 4.4 - 10}" y="${y - 15}" width="${t.length * 8.8 + 20}" height="24" rx="12" fill="#0E4D4F" opacity=".14" transform="translate(0 3)"/><rect x="${x - t.length * 4.4 - 10}" y="${y - 16}" width="${t.length * 8.8 + 20}" height="24" rx="12" fill="#fffdf8"/><rect x="${x - t.length * 4.4 - 10}" y="${y - 16}" width="6" height="24" rx="3" fill="#c9962c"/><text x="${x}" y="${y + 1}" font-size="13" font-weight="700" fill="${c === INK ? '#0E4D4F' : c}" text-anchor="middle" font-family="'Noto Kufi Arabic',Tajawal,system-ui">${t}</text></g>`;
const arrow = (d, c = '#0E4D4F') => { const m = id('ah'); return `<defs><marker id="${m}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker></defs><path class="sc-flow" d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="7 6" marker-end="url(#${m})"/>`; };
const wrap = (body, cls = '') => `<svg class="scene ${cls}" viewBox="0 0 ${W} ${H}" role="img">${body}</svg>`;

/* ---------- المشاهد ---------- */
const SC = {
  desert: () => sky('#f7d9a0', '#fbeed0') + sun(320, 52, 26) +
    [0, 1, 2].map(i => `<path class="sc-heat" style="animation-delay:${i * .6}s" d="M${110 + i * 70} 150q6-8 0-16t0-16" fill="none" stroke="#e8a060" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`).join('') +
    `<path d="M0 175q60-40 130-10t140-20t130 15v80h-400z" fill="#e8c27a"/><path d="M0 200q90-30 200 0t200-10v50h-400z" fill="#dcae62"/><path d="M0 175q60-40 130-10t140-20t130 15" fill="none" ${SW} opacity=".5"/>` +
    pic('🌵', 70, 120, 74, 'sc-grow') + pic('🐪', 230, 128, 90, 'sc-walk') + pic('🦎', 160, 186, 40) + label(200, 30, 'حرارة عالية · ماء قليل'),
  water: () => sky('#cfe6f2', '#e9f4f8') + sun(60, 50, 22) +
    `<path d="M0 190q50-8 100 0t100 0t100 0t100 0v50h-400z" fill="#4a9ad8"/><path class="sc-wave" d="M0 190q50-8 100 0t100 0t100 0t100 0" fill="none" stroke="#fff" stroke-width="3"/>` +
    `<path d="M250 190l60-90l70 90z" fill="#9a948a" ${SW}/><path d="M300 115l10-15l12 16-6-3-6 4z" fill="#fff"/>` +
    [0, 1, 2].map(i => `<path class="sc-up" style="animation-delay:${i * .8}s" d="M${110 + i * 30} 180q-6-10 0-20t0-20" fill="none" stroke="#9fc8e8" stroke-width="3" stroke-linecap="round"/>`).join('') +
    cloud(200, 50, 1.3, '#e8eef2', '') + [0, 1, 2, 3].map(i => `<path class="sc-rain" style="animation-delay:${i * .35}s" d="M${290 + i * 14} 90q-3 7 0 9q3-2 0-9z" fill="#4a9ad8"/>`).join('') +
    arrow('M140 150q-10-60 50-80') + arrow('M270 70q40 0 40 30') + arrow('M330 180q30 0 0 10') + label(120, 120, 'تبخّر') + label(240, 30, 'تكاثف') + label(330, 150, 'هطول'),
  plant: () => sky() + sun(330, 50, 22) + ground('#8a6a4a', 178) +
    `<g class="sc-sprout" style="transform-origin:200px 178px"><path d="M200 178v-80" stroke="#4f8e33" stroke-width="6" stroke-linecap="round"/>
     <path d="M200 140q-40-10-50-40q40 0 50 40z" fill="#6cab4a" ${SW}/><path d="M200 120q40-10 50-40q-40 0-50 40z" fill="#5f9e3e" ${SW}/>
     <g transform="translate(200 90)">${Array.from({length: 6}, (_, i) => `<ellipse cx="0" cy="-14" rx="8" ry="14" fill="#ef8fb0" ${SW} transform="rotate(${i * 60})"/>`).join('')}<circle r="9" fill="#f2b632" ${SW}/></g></g>
     <g class="sc-roots">${[-30, -12, 8, 26].map(x => `<path d="M200 182q${x / 2} 20 ${x} 40" fill="none" stroke="#e8d2b0" stroke-width="3"/>`).join('')}</g>` +
    [0, 1, 2].map(i => `<circle class="sc-up" style="animation-delay:${i * .7}s" cx="${186 + i * 14}" cy="212" r="3" fill="#4a9ad8"/>`).join('') +
    label(110, 105, 'أوراق') + label(270, 75, 'زهرة') + label(110, 160, 'ساق') + label(290, 215, 'جذور'),
  photo: () => sky('#d8ecd0', '#f4f8ee') + sun(70, 50, 24) + ground('#7a5a3a', 190) +
    `<path class="sc-ray" d="M90 70l90 50M95 60l110 40M85 80l80 60" stroke="#f8c53a" stroke-width="3" stroke-dasharray="6 6"/>` + pic('🌳', 160, 60, 140) +
    `<g class="sc-up">${pic('🫧', 290, 60, 30)}</g>` + label(330, 50, 'أكسجين') + label(110, 150, 'ضوء الشمس') +
    [0, 1].map(i => `<circle class="sc-up" style="animation-delay:${i}s" cx="${222 + i * 12}" cy="214" r="3.4" fill="#4a9ad8"/>`).join('') + label(240, 228, 'ماء من الجذور'),
  heart: () => sky('#f8e4e0', '#fbf4ee') + `<path class="sc-blood" d="M80 120q0-70 120-70t120 70t-120 70t-120-70z" fill="none" stroke="#d0473b" stroke-width="7" stroke-dasharray="14 10"/>` +
    `<g class="sc-beat" style="transform-origin:200px 120px">${pic('🫀', 150, 70, 100)}</g>` + pic('🫁', 40, 80, 60) + pic('💪', 300, 82, 56) + label(200, 30, 'القلب يضخّ الدم إلى الجسم كلّه') + label(70, 175, 'الرئتان') + label(330, 175, 'العضلات'),
  lungs: () => sky('#e4eef6', '#f6f8fa') + `<g class="sc-breathe" style="transform-origin:200px 140px">${pic('🫁', 140, 60, 120)}</g>` +
    [0, 1, 2].map(i => `<path class="sc-in" style="animation-delay:${i * .5}s" d="M${160 + i * 20} 20q-4 14 0 28" fill="none" stroke="#7fb8d8" stroke-width="3" stroke-linecap="round"/>`).join('') + label(90, 60, 'شهيق') + label(310, 60, 'زفير'),
  digest: () => sky('#f6ece0', '#fbf6ee') + `<path class="sc-blood" d="M200 40v40q0 20 20 30q40 20 20 50q-20 30-60 20q-40-10-30 30" fill="none" stroke="#e8909a" stroke-width="16" stroke-linecap="round" opacity=".55"/>` +
    `<circle class="sc-food" r="7" fill="#d9a05a" ${SW}><animateMotion dur="5s" repeatCount="indefinite" path="M200 40v40q0 20 20 30q40 20 20 50q-20 30-60 20q-40-10-30 30"/></circle>` +
    pic('😋', 170, 0, 56) + label(300, 70, 'المريء') + label(320, 140, 'المعدة') + label(90, 190, 'الأمعاء'),
  food: () => sky('#f4efe2', '#fbf8f0') + `<ellipse cx="200" cy="170" rx="150" ry="40" fill="#f4f1ea" ${SW}/><ellipse cx="200" cy="165" rx="125" ry="30" fill="#fbfaf6" ${SW}/>` +
    ['🥦', '🍎', '🍞', '🥛', '🥩', '🥕'].map((e, i) => pic(e, 80 + i * 42, 112 - (i % 2) * 10, 52, 'sc-pop').replace('class="sc-pop"', `class="sc-pop" style="animation-delay:${i * .25}s;transform-origin:${106 + i * 42}px 160px"`)).join('') + label(200, 40, 'طبقٌ متوازن: من كلّ مجموعة'),
  daynight: () => `<rect width="${W}" height="${H}" fill="#1d2b44"/>` + Array.from({length: 30}, (_, i) => `<circle class="sc-tw" style="animation-delay:${(i % 7) * .3}s" cx="${(i * 97) % 400}" cy="${(i * 53) % 230}" r="1.4" fill="#fff"/>`).join('') +
    sun(50, 120, 30, 'sc-spin') + `<path d="M80 100l140 0M80 140l140 0" stroke="#f8c53a" stroke-width="2" opacity=".5" stroke-dasharray="4 6" class="sc-ray"/>` +
    `<g class="sc-rotate" style="transform-origin:280px 120px"><circle cx="280" cy="120" r="56" fill="#3f8fcf" ${SW}/><path d="M250 90q20-14 40 0q10 14-6 22q-20 4-14 20q-14 4-20-10q-6-18 0-32zM290 130q20-8 30 8q4 18-14 24q-10-10-16-32z" fill="#6cab4a"/></g>` +
    `<path d="M280 64a56 56 0 0 1 0 112z" fill="#0b1426" opacity=".55"/>` + label(250, 30, 'نهار', '#b8862b') + label(330, 220, 'ليل'),
  moon: () => `<rect width="${W}" height="${H}" fill="#1d2b44"/>` + Array.from({length: 24}, (_, i) => `<circle class="sc-tw" style="animation-delay:${(i % 5) * .4}s" cx="${(i * 89) % 400}" cy="${(i * 61) % 230}" r="1.3" fill="#fff"/>`).join('') +
    [0, 1, 2, 3, 4].map(i => { const x = 50 + i * 75; const f = [.15, .5, 1, .5, .15][i]; return `<circle cx="${x}" cy="120" r="26" fill="#3a4458" ${SW}/><ellipse class="sc-pop" style="animation-delay:${i * .4}s;transform-origin:${x}px 120px" cx="${x + (i < 2 ? 26 - f * 26 : i > 2 ? -(26 - f * 26) : 0)}" cy="120" rx="${26 * f}" ry="26" fill="#efe6c4"/>`; }).join('') + label(200, 200, 'أطوار القمر خلال الشهر'),
  seasons: () => `<rect width="${W}" height="${H}" fill="#1d2b44"/>` + sun(200, 120, 28) + `<ellipse cx="200" cy="120" rx="160" ry="70" fill="none" stroke="#7a8aa8" stroke-dasharray="5 6"/>` +
    `<g><circle r="14" fill="#3f8fcf" ${SW}><animateMotion dur="10s" repeatCount="indefinite" path="M360 120a160 70 0 1 1-320 0a160 70 0 1 1 320 0"/></circle></g>` + label(360, 70, 'صيف') + label(40, 70, 'شتاء') + label(200, 210, 'ربيع') + label(200, 34, 'خريف'),
  magnet: () => sky('#eef0f2', '#f8f8f6') + `<path class="sc-field" d="M150 90q50-60 100 0M140 100q60-90 120 0M130 110q70-120 140 0" fill="none" stroke="#7a8aa8" stroke-dasharray="4 6"/>` + pic('🧲', 160, 70, 80) +
    `<g class="sc-attract">${pic('📎', 120, 170, 40)}${pic('🔩', 240, 168, 44)}</g>` + pic('🪵', 40, 180, 50) + pic('🧸', 320, 172, 54) + label(200, 30, 'المغناطيس يجذب الحديد فقط'),
  shadow: () => sky('#cfe6f2', '#f6efe0') + `<g class="sc-sunarc">${sun(60, 40, 20, '')}</g>` + ground('#c9d8a0', 170) + pic('🌳', 170, 60, 120) +
    `<ellipse class="sc-shadow" cx="270" cy="182" rx="70" ry="10" fill="#2d2a26" opacity=".25"/>` + label(280, 30, 'الظلّ في الجهة المقابلة للضوء'),
  sound: () => sky('#eef0f6', '#f8f8f6') + pic('🥁', 60, 100, 90) + [0, 1, 2, 3].map(i => `<path class="sc-ring" style="animation-delay:${i * .5}s" d="M170 80q30 40 0 80" fill="none" stroke="#3f7f8f" stroke-width="3" stroke-linecap="round"/>`).join('') + pic('👂', 300, 90, 70) + label(200, 40, 'الصوت اهتزاز ينتقل إلى الأذن'),
  light: () => `<rect width="${W}" height="${H}" fill="#2a3040"/>` + pic('🔦', 20, 90, 70) + `<path class="sc-beam" d="M90 125l250-60v120z" fill="#f8e08a" opacity=".35"/><path class="sc-ray" d="M90 125h260" stroke="#f8e08a" stroke-width="3" stroke-dasharray="8 8"/>` + `<rect x="300" y="60" width="16" height="130" fill="#c9cdd0" ${SW}/>` + label(200, 40, 'الضوء ينتقل بخطوط مستقيمة', '#b8862b'),
  mirror: () => sky('#eef2f6', '#f8f8f6') + `<rect x="180" y="190" width="200" height="12" fill="#bfe0ef" ${SW}/><path d="M180 196h200" stroke="#fff" stroke-width="2"/>` + pic('🔦', 30, 40, 60) + arrow('M90 70l170 120', '#e8a02a') + arrow('M260 190l120-120', '#e8a02a') + label(280, 40, 'الضوء ينعكس عن المرآة'),
  refract: () => sky('#eef2f6', '#f8f8f6') + `<rect x="0" y="120" width="${W}" height="120" fill="#4a9ad8" opacity=".55"/><path d="M0 120h400" stroke="#fff" stroke-width="3"/>` + `<path d="M150 20l50 100l30 100" stroke="#8a5a3a" stroke-width="8" stroke-linecap="round"/>` + `<path class="sc-ray" d="M60 30l140 90l60 100" fill="none" stroke="#f2b632" stroke-width="3" stroke-dasharray="7 6"/>` + label(270, 40, 'الضوء ينكسر حين يدخل الماء') + ['#d0473b', '#e8862f', '#f2c230', '#3f9a5a', '#3f78c4', '#8a5ab5'].map((c, i) => `<path class="sc-pop" d="M300 ${160 + i * 10}l90 ${i * 4 - 10}" stroke="${c}" stroke-width="4"/>`).join(''),
  states: () => sky('#eef2f6', '#f8f8f6') + pic('🧊', 30, 110, 80, 'sc-melt') + arrow('M120 150h50') + `<g transform="translate(180 90)"><path d="M0 0h50v70q0 10-25 10t-25-10z" fill="#e9f1f4" ${SW}/><path class="sc-wave" d="M3 30h44v38q0 8-22 8t-22-8z" fill="#4a9ad8" opacity=".8"/></g>` + arrow('M245 150h50') +
    [0, 1, 2].map(i => `<path class="sc-up" style="animation-delay:${i * .6}s" d="M${310 + i * 18} 180q-6-14 0-28t0-28" fill="none" stroke="#9fb0c0" stroke-width="3.4" stroke-linecap="round"/>`).join('') + label(70, 80, 'صلب') + label(205, 70, 'سائل') + label(340, 80, 'غاز'),
  dissolve: () => sky('#eef2f6', '#f8f8f6') + `<g transform="translate(150 70)"><path d="M0 0h100v120q0 12-50 12t-50-12z" fill="#e9f1f4" ${SW}/><path d="M4 40h92v78q0 10-46 10t-46-10z" fill="#9fc8e8" opacity=".8"/></g>` +
    Array.from({length: 14}, (_, i) => `<circle class="sc-diss" style="animation-delay:${(i % 7) * .3}s" cx="${170 + (i * 37) % 60}" cy="${60 + (i * 13) % 30}" r="2.6" fill="#fff" ${SW} stroke-width=".6"/>`).join('') + `<path class="sc-stir" d="M230 30l-20 120" stroke="#9aa3aa" stroke-width="5" stroke-linecap="round" style="transform-origin:220px 90px"/>` + label(200, 222, 'الملح يذوب في الماء ويختفي'),
  friction: () => sky() + `<path d="M0 200h400v40h-400z" fill="#c9a06a"/><path d="M0 200h400" ${SW}/>` + `<g class="sc-slide">${pic('🚗', 20, 140, 70)}</g>` + label(200, 40, 'الاحتكاك يبطئ الحركة'),
  push: () => sky() + ground('#c9d8a0', 190) + `<g class="sc-slide">${pic('📦', 170, 120, 76)}</g>` + pic('🏃', 70, 110, 90, 'sc-walk') + arrow('M240 160h80') + label(200, 40, 'القوّة دفعٌ أو سحب'),
  gravity: () => sky() + ground('#c9d8a0', 200) + pic('🌳', 40, 50, 150) + `<g class="sc-fall">${pic('🍎', 150, 80, 36)}</g>` + arrow('M260 60v120', '#d0473b') + label(250, 34, 'الجاذبية تسحب الأشياء إلى الأرض'),
  sea: () => `<rect width="${W}" height="${H}" fill="#3f8fcf"/>` + `<path d="M0 30q50-10 100 0t100 0t100 0t100 0v-30h-400z" fill="#cfe6f2"/>` +
    [0, 1, 2, 3, 4, 5].map(i => `<circle class="sc-up" style="animation-delay:${i * .5}s" cx="${40 + i * 60}" cy="220" r="${3 + i % 3}" fill="#bfe0f2" opacity=".8"/>`).join('') + `<path d="M0 220q60-20 120 0t140 0t140 0v20h-400z" fill="#e8d29a"/>` +
    `<g class="sc-swim">${pic('🐟', 60, 80, 60)}</g><g class="sc-swim2">${pic('🐠', 240, 120, 56)}</g>` + pic('🐙', 300, 170, 60) + pic('🐚', 120, 190, 40) + pic('🦀', 200, 196, 40) + label(200, 60, 'البيئة المائية'),
  forest: () => sky('#d8ecd0', '#eef5e6') + ground('#7aa95a', 190) + pic('🌲', 10, 60, 120) + pic('🌳', 260, 50, 140) + pic('🌲', 110, 90, 90) + `<g class="sc-fly">${pic('🐦', 190, 40, 40)}</g>` + pic('🦌', 170, 120, 90, 'sc-walk') + pic('🐿️', 330, 168, 40) + label(200, 26, 'الغابة: أشجار وحيوانات كثيرة'),
  farm: () => sky() + sun(340, 44, 20) + ground('#a8c870', 175) + `<path d="M0 205q100-10 200 0t200 0v35h-400z" fill="#8ab05a"/>` + pic('🏠', 20, 90, 100) + pic('🐄', 140, 120, 90, 'sc-walk') + pic('🐑', 240, 140, 70, 'sc-walk') + pic('🐔', 320, 160, 48) + pic('🌾', 300, 90, 70, 'sc-grow'),
  city: () => sky('#cfdbe6', '#eef2f4') + pic('🏙️', 30, 40, 150) + pic('🏭', 200, 70, 120) + `<g class="sc-up">${cloud(260, 30, .9, '#9aa3aa', '')}</g>` + `<path d="M0 200h400v40h-400z" fill="#5a5a60"/><path d="M0 220h400" stroke="#f2c230" stroke-dasharray="16 12" stroke-width="3"/>` + `<g class="sc-drive">${pic('🚗', 0, 176, 50)}</g>`,
  recycle: () => sky() + ground('#c9d8a0', 195) + pic('🗑️', 60, 110, 90) + `<g class="sc-spin" style="transform-origin:200px 120px">${pic('♻️', 160, 80, 80)}</g>` + pic('📦', 270, 120, 80) + label(200, 40, 'نقلّل · نعيد الاستعمال · نعيد التدوير'),
  rocks: () => sky('#eae4d8', '#f6f2ea') + ground('#b9a888', 170) + pic('⛰️', 20, 40, 150) + pic('🪨', 200, 120, 80) + pic('💎', 290, 140, 50, 'sc-pop') + `<path d="M0 200q100-6 200 0t200 0v40h-400z" fill="#8a6a4a"/>` + `<path d="M0 214q100-6 200 0t200 0v26h-400z" fill="#6b4a2a"/>` + label(70, 228, 'تربة'),
  germ: () => sky('#eef6ee', '#f8faf6') + [0, 1, 2, 3].map(i => `<g class="sc-swim" style="animation-delay:${i * .7}s">${pic('🦠', 40 + i * 80, 60 + (i % 2) * 70, 56)}</g>`).join('') + pic('🧼', 290, 150, 80) + label(200, 30, 'الجراثيم صغيرة جدّاً، نغسل أيدينا'),
  measure: () => sky('#f2efe8', '#faf8f4') + `<rect x="40" y="150" width="320" height="34" fill="#f6dc7a" ${SW}/>` + Array.from({length: 33}, (_, i) => `<path d="M${50 + i * 9.4} 150v${i % 5 ? 8 : 16}" stroke="${INK}" stroke-width="1.2"/>`).join('') + `<g class="sc-grow">${pic('✏️', 120, 50, 110)}</g>` + label(200, 220, 'نقيس الطول بالمسطرة'),
  scale: () => sky('#f2efe8', '#faf8f4') + `<g class="sc-tilt" style="transform-origin:200px 70px"><path d="M80 70h240" stroke="#8a7a5a" stroke-width="6" stroke-linecap="round"/><path d="M80 70l-20 60h40zM320 70l-20 60h40z" fill="none" stroke="#8a7a5a" stroke-width="1.5"/><path d="M55 130h50q-4 16-25 16t-25-16zM295 130h50q-4 16-25 16t-25-16z" fill="#c9a040" ${SW}/>${pic('🍎', 55, 92, 46)}${pic('🍉', 290, 86, 60)}</g><path d="M200 70v130M160 210h80" stroke="#8a7a5a" stroke-width="6" stroke-linecap="round"/>` + label(200, 30, 'الميزان يقيس الكتلة'),
  pray: () => sky('#f6e8c8', '#fbf6ea') + pic('🕌', 120, 30, 160) + `<g class="sc-pop">${pic('🌙', 300, 20, 50)}</g>` + ground('#e8d8b4', 200),
  family: () => sky('#f6ecdc', '#fbf7ee') + pic('🏡', 10, 60, 130) + pic('👪', 160, 70, 140) + `<g class="sc-beat" style="transform-origin:350px 60px">${pic('❤️', 320, 30, 56)}</g>` + ground('#c9d8a0', 205),
  school: () => sky() + sun(350, 40, 18) + pic('🏫', 30, 40, 170) + pic('🎒', 220, 120, 70) + pic('👦', 270, 100, 90, 'sc-walk') + ground('#c9d8a0', 200),
};
/* مشاهد أعيد تصميمها: الموضوع كبير ويملأ المشهد، والحركة تشرح الفكرة */
Object.assign(SC, {
  lungs: () => sky('#dfeef8', '#f6f8fa') + `<path d="M120 240q0-90 80-96t80 96z" fill="#f2c9a6" opacity=".55"/>` +
    `<g class="sc-breathe" style="transform-origin:200px 150px">${pic('🫁', 120, 50, 160)}</g>` +
    [0, 1, 2, 3].map(i => `<circle class="sc-inair" style="animation-delay:${i * .6}s" cx="${186 + i * 9}" cy="10" r="5" fill="#7fc1e8" opacity=".85"/>`).join('') +
    [0, 1, 2].map(i => `<circle class="sc-outair" style="animation-delay:${1.6 + i * .6}s" cx="${208 - i * 8}" cy="60" r="4.5" fill="#b0b8c0" opacity=".8"/>`).join('') +
    label(80, 70, 'شهيق') + label(320, 70, 'زفير'),
  food: () => sky('#f6efe0', '#fbf8f0') + `<ellipse cx="200" cy="198" rx="176" ry="38" fill="#000" opacity=".08"/><ellipse cx="200" cy="186" rx="170" ry="42" fill="#f2ede2"/><ellipse cx="200" cy="180" rx="146" ry="32" fill="#fffdf8"/>` +
    ['🥦', '🍎', '🍞', '🥛', '🍗', '🥕'].map((e, i) => { const x = 40 + i * 54, y = 94 - (i % 2) * 16; return `<g class="sc-pop" style="animation-delay:${i * .25}s;transform-origin:${x + 36}px ${y + 72}px">${pic(e, x, y, 72)}</g>`; }).join('') + label(200, 34, 'طبقٌ متوازن: من كلّ مجموعة'),
  magnet: () => sky('#eceff3', '#f8f8f6') + ground('#d8d2c4', 200) +
    `<path class="sc-field" d="M150 98q50-70 100 0M136 104q64-100 128 0M122 110q78-130 156 0" fill="none" stroke="#5f7fa8" stroke-width="2" stroke-dasharray="5 7"/>` + pic('🧲', 140, 70, 120) +
    `<g class="sc-pull-l">${pic('📎', 60, 150, 54)}</g><g class="sc-pull-r">${pic('🔩', 290, 146, 58)}</g>` + pic('🪵', 10, 176, 50) + pic('🧸', 340, 160, 56) + label(200, 26, 'المغناطيس يجذب الحديد فقط'),
  sound: () => sky('#eaf0f6', '#f8f8f6') + ground('#d9c8a6', 206) + `<g class="sc-beat" style="transform-origin:90px 200px">${pic('🥁', 20, 90, 130)}</g>` +
    [0, 1, 2, 3, 4].map(i => `<path class="sc-ring" style="animation-delay:${i * .45}s" d="M160 70q46 60 0 120" fill="none" stroke="#2f7f8f" stroke-width="5" stroke-linecap="round"/>`).join('') + pic('👂', 270, 70, 120) + label(200, 30, 'الصوت اهتزاز ينتقل إلى الأذن'),
  friction: () => sky() + sun(350, 40, 18) + `<path d="M0 180h200v60H0z" fill="#d8b47c"/><path d="M200 180h200v60H200z" fill="#bfe3f2"/>` +
    Array.from({length: 18}, (_, i) => `<circle cx="${8 + i * 11}" cy="${186 + (i * 7) % 12}" r="2" fill="#a37a44"/>`).join('') + `<path d="M210 184h180" stroke="#fff" stroke-width="3" opacity=".7"/>` +
    `<g class="sc-slide">${pic('🚗', 10, 104, 90)}</g>` + label(100, 226, 'رمل: احتكاك كبير') + label(300, 226, 'جليد: احتكاك قليل') + label(200, 30, 'الاحتكاك يبطئ الحركة'),
  states: () => sky('#e8f0f6', '#f8f8f6') + `<rect x="0" y="196" width="400" height="44" fill="#d9cbb0"/>` +
    `<g class="sc-melt" style="transform-origin:70px 196px">${pic('🧊', 20, 100, 100)}</g>` + arrow('M126 150h40') +
    `<g transform="translate(170 92)"><path d="M0 0h62v94q0 10-31 10t-31-10z" fill="#eef5f8" opacity=".9"/><path class="sc-wave" d="M3 34h56v58q0 9-28 9t-28-9z" fill="#3f93d6" opacity=".85"/><path d="M8 6v84" stroke="#fff" stroke-width="4" opacity=".6"/></g>` + arrow('M240 150h40') +
    [0, 1, 2, 3].map(i => `<path class="sc-up" style="animation-delay:${i * .5}s" d="M${300 + i * 20} 196q-8-18 0-36t0-36" fill="none" stroke="#a9b8c6" stroke-width="5" stroke-linecap="round"/>`).join('') + label(70, 76, 'صلب') + label(201, 70, 'سائل') + label(330, 76, 'غاز'),
  push: () => sky() + ground('#c9d8a0', 196) + pic('🏃', 30, 70, 130, 'sc-walk') + `<g class="sc-slide">${pic('📦', 150, 96, 104)}</g>` + arrow('M270 150h90', '#c0392b') + label(200, 34, 'القوّة دفعٌ أو سحب'),
  germ: () => sky('#eaf5ec', '#f8faf6') + [0, 1, 2, 3, 4].map(i => `<g class="sc-swim" style="animation-delay:${i * .6}s">${pic('🦠', 20 + i * 62, 50 + (i % 2) * 60, 62 - (i % 3) * 8)}</g>`).join('') +
    `<g class="sc-pop">${pic('🧼', 250, 120, 110)}</g>` + Array.from({length: 7}, (_, i) => `<circle class="sc-up" style="animation-delay:${i * .4}s" cx="${260 + i * 14}" cy="${130 - (i % 3) * 10}" r="${5 + i % 3 * 2}" fill="#fff" stroke="#9fd0e8"/>`).join('') + label(200, 26, 'الجراثيم صغيرة جدّاً، نغسل أيدينا'),
});

/* كلمات تختار المشهد */
const RULES = [
  ['desert', /صحراء|صحرا|يابسة|الجافّة|الجافة|الجمل|الصبّار|الصبار/], ['sea', /بحر|بحار|البيئة المائية|الأسماك|السمك|المائية|المحيط|النهر/], ['forest', /غابة|الغابات|الأشجار الكثيرة/],
  ['water', /تبخّر|تبخر|المطر|الغيوم|تكاثف|دورة الماء|الهطول/], ['photo', /يصنع غذاء|البناء الضوئي|ضوء الشمس.*(النبات|الأوراق)|الأكسجين/], ['plant', /الجذ|الساق|الأوراق|الزهرة|البذر|النبات|تنمو|ينمو|الإنبات/],
  ['heart', /القلب|الدم|النبض|الأوعية/], ['lungs', /الرئت|التنفّس|التنفس|الشهيق|الزفير/], ['digest', /الهضم|المعدة|المريء|الأمعاء/], ['food', /الغذاء|غذاء|طعام|الفواكه|الخضار|الحليب|الفيتامين|طبق/],
  ['daynight', /الليل|النهار|دوران الأرض|تدور الأرض/], ['moon', /القمر|أطوار|الهلال|البدر/], ['seasons', /الفصول|الصيف|الشتاء|الربيع|الخريف|حول الشمس/],
  ['magnet', /مغناط|يجذب/], ['shadow', /الظلّ|الظل|ظلال/], ['sound', /الصوت|اهتزاز|الأذن|السمع/], ['mirror', /مرآة|المرايا|ينعكس|انعكاس/], ['refract', /ينكسر|انكسار|قوس المطر|تحلّل الضوء/], ['light', /الضوء|مصدر ضوء|مستقيم/],
  ['states', /صلب|سائل|غاز|ينصهر|يتجمّد|يتجمد|ذوبان الثلج|يغلي/], ['dissolve', /يذوب|مخلوط|الذوبان|يفصل|الترشيح|الملح/], ['friction', /الاحتكاك|ينزلق|المنحدر/], ['gravity', /الجاذبية|يسقط|تسقط/], ['push', /قوّة|القوة|دفع|سحب|الحركة/],
  ['farm', /المزرعة|الأبقار|الأغنام|الدواجن|الحيوانات الأليفة|الماشية/], ['city', /المدن|المدينة|التلوّث|التلوث|المصانع|الدخان/], ['recycle', /التدوير|ترشيد|إعادة الاستعمال|النفايات/],
  ['rocks', /الصخور|التربة|المعادن|الصخر/], ['germ', /الجراثيم|الميكروب|المرض|النظافة|نغسل/], ['measure', /الطول|المسطرة|نقيس|القياس/], ['scale', /الكتلة|الميزان|الموازين|أثقل/],
  ['pray', /المسجد|الصلاة|الأذان|نصلّي/], ['family', /الأسرة|أسرتي|الأب|الأم|العائلة/], ['school', /المدرسة|مدرستي|الصفّ|المعلّم/],
];
S.sceneFor = text => { for (const [n, r] of RULES) if (r.test(text)) return n; return null; };
S.scene = name => SC[name] ? wrap(SC[name](), 'sc-' + name) : '';
S.sceneNames = Object.keys(SC);

document.head.insertAdjacentHTML('beforeend', `<style>
.scene{width:100%;max-width:760px;height:auto;display:block;margin:0 auto;border-radius:22px;border:1px solid #e6dcc8;box-shadow:0 14px 30px -18px rgba(45,42,38,.35);background:#fbf8f1}
.scene .sc-lab{animation:sc-in .6s cubic-bezier(.2,1.4,.4,1) both .8s}
.scene .sc-spin{animation:sc-spin 18s linear infinite}
.scene .sc-halo{animation:sc-halo 4s ease-in-out infinite}
@keyframes sc-inair{0%{transform:translateY(0);opacity:0}20%{opacity:.9}100%{transform:translateY(90px);opacity:0}}@keyframes sc-outair{0%{transform:translateY(0);opacity:0}20%{opacity:.8}100%{transform:translateY(-70px);opacity:0}}.scene .sc-inair{animation:sc-inair 2.4s ease-in infinite}.scene .sc-outair{animation:sc-outair 2.4s ease-out infinite}.scene .sc-pull-l{animation:sc-pl 3s ease-in-out infinite}.scene .sc-pull-r{animation:sc-pr 3s ease-in-out infinite}@keyframes sc-pl{50%{transform:translate(70px,-50px)}}@keyframes sc-pr{50%{transform:translate(-80px,-48px)}}
@keyframes sc-halo{50%{transform:scale(1.12);opacity:.8}}
.scene{filter:saturate(1.08)}
.scene .sc-drift{animation:sc-drift 7s ease-in-out infinite}
.scene .sc-heat{animation:sc-heat 2.4s ease-in-out infinite}
.scene .sc-up{animation:sc-up 2.4s ease-in infinite}
.scene .sc-rain{animation:sc-rain 1.2s linear infinite}
.scene .sc-wave{animation:sc-wave 3s ease-in-out infinite}
.scene .sc-flow{animation:sc-flow 1s linear infinite}
.scene .sc-grow,.scene .sc-sprout{animation:sc-grow 5s cubic-bezier(.3,1.3,.5,1) infinite}
.scene .sc-roots{animation:sc-fade 5s ease-in-out infinite}
.scene .sc-walk{animation:sc-walk 1.8s ease-in-out infinite}
.scene .sc-beat{animation:sc-beat 1s ease-in-out infinite}
.scene .sc-blood{animation:sc-flow 1s linear infinite}
.scene .sc-breathe{animation:sc-breathe 4s ease-in-out infinite}
.scene .sc-in{animation:sc-in2 4s ease-in-out infinite}
.scene .sc-pop{animation:sc-in .7s cubic-bezier(.2,1.5,.4,1) both}
.scene .sc-tw{animation:sc-tw 2s ease-in-out infinite}
.scene .sc-rotate{animation:sc-spin 24s linear infinite}
.scene .sc-ray{animation:sc-flow 1.2s linear infinite}
.scene .sc-field{animation:sc-flow 2s linear infinite}
.scene .sc-attract{animation:sc-attract 3s ease-in-out infinite}
.scene .sc-sunarc{animation:sc-arc 10s ease-in-out infinite}
.scene .sc-shadow{animation:sc-shad 10s ease-in-out infinite;transform-origin:200px 182px}
.scene .sc-ring{animation:sc-ring 2s ease-out infinite}
.scene .sc-beam{animation:sc-tw 3s ease-in-out infinite}
.scene .sc-melt{animation:sc-melt 4s ease-in-out infinite;transform-origin:70px 190px}
.scene .sc-diss{animation:sc-diss 3.4s ease-in infinite}
.scene .sc-stir{animation:sc-stir 1.2s ease-in-out infinite}
.scene .sc-slide{animation:sc-slide 4s cubic-bezier(.2,.6,.4,1) infinite}
.scene .sc-fall{animation:sc-fall 2.4s cubic-bezier(.5,0,1,.6) infinite}
.scene .sc-swim{animation:sc-swim 6s ease-in-out infinite}.scene .sc-swim2{animation:sc-swim 7s ease-in-out infinite reverse}
.scene .sc-fly{animation:sc-fly 6s ease-in-out infinite}
.scene .sc-drive{animation:sc-drive 6s linear infinite}
.scene .sc-tilt{animation:sc-tilt 4s ease-in-out infinite}
@keyframes sc-in{from{opacity:0;transform:translateY(10px) scale(.8)}}
@keyframes sc-spin{to{transform:rotate(360deg)}}
@keyframes sc-drift{50%{transform:translateX(26px)}}
@keyframes sc-heat{0%{opacity:0;transform:translateY(10px)}50%{opacity:.8}100%{opacity:0;transform:translateY(-20px)}}
@keyframes sc-up{0%{opacity:0;transform:translateY(10px)}30%{opacity:1}100%{opacity:0;transform:translateY(-60px)}}
@keyframes sc-rain{from{transform:translateY(0);opacity:1}to{transform:translateY(80px);opacity:0}}
@keyframes sc-wave{50%{transform:translateX(-14px)}}
@keyframes sc-flow{to{stroke-dashoffset:-26}}
@keyframes sc-grow{0%{transform:scale(.2,.1);opacity:0}35%,90%{transform:none;opacity:1}100%{opacity:0}}
@keyframes sc-fade{0%,20%{opacity:0}50%,90%{opacity:1}100%{opacity:0}}
@keyframes sc-walk{0%,100%{transform:translate(0,0)}25%{transform:translate(-6px,-3px)}50%{transform:translate(-12px,0)}75%{transform:translate(-6px,-3px)}}
@keyframes sc-beat{0%,100%{transform:scale(1)}12%{transform:scale(1.1)}24%{transform:scale(.97)}36%{transform:scale(1.06)}}
@keyframes sc-breathe{50%{transform:scale(1.12)}}
@keyframes sc-in2{0%,100%{opacity:0;transform:translateY(-10px)}40%{opacity:1;transform:translateY(20px)}}
@keyframes sc-tw{50%{opacity:.25}}
@keyframes sc-attract{0%,30%{transform:none}60%,90%{transform:translateY(-60px)}}
@keyframes sc-arc{0%,100%{transform:translate(0,40px)}50%{transform:translate(260px,0)}}
@keyframes sc-shad{0%,100%{transform:translateX(0) scaleX(1.3)}50%{transform:translateX(-140px) scaleX(.6)}}
@keyframes sc-ring{0%{opacity:0;transform:translateX(0)}30%{opacity:1}100%{opacity:0;transform:translateX(110px)}}
@keyframes sc-melt{0%,20%{transform:none}70%,100%{transform:scale(1.1,.35);opacity:.6}}
@keyframes sc-diss{0%{transform:none;opacity:1}60%{transform:translateY(60px);opacity:.8}100%{transform:translateY(80px);opacity:0}}
@keyframes sc-stir{50%{transform:rotate(14deg)}}
@keyframes sc-slide{0%{transform:translateX(0)}70%,100%{transform:translateX(250px)}}
@keyframes sc-fall{0%{transform:translateY(0)}80%,100%{transform:translateY(100px)}}
@keyframes sc-swim{50%{transform:translateX(70px) translateY(-10px)}}
@keyframes sc-fly{50%{transform:translate(90px,-10px)}}
@keyframes sc-drive{from{transform:translateX(-60px)}to{transform:translateX(420px)}}
@keyframes sc-tilt{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(-2deg)}}
@media(prefers-reduced-motion:reduce){.scene *{animation:none!important}}
</style>`);
})();
/* ---------- صور الكتاب الحقيقية تتحرّك ---------- */
(() => {
const S = window.SIRAJ;
let REG = null; fetch('assets/regions.json').then(r => r.json()).then(j => REG = j).catch(() => REG = {});
const cuts = () => { const out = []; (S.curPages || []).forEach(u => { const key = (u.match(/pages\/(.+)\.webp/) || [])[1]; (REG?.[key] || []).forEach(b => out.push([u, b])); }); return out; };
const MOVES = ['kb-in', 'kb-pan', 'kb-out', 'kb-up'];
const bookCut = ([u, [x, y, w, h]], i) => { const pad = .03; x = Math.max(0, x - pad); y = Math.max(0, y - pad * .7); w = Math.min(1 - x, w + pad * 2); h = Math.min(1 - y, h + pad * 1.4);
  const ar = (w * 760) / (h * 1073);
  return `<div class="bookcut ${MOVES[i % 4]}" style="aspect-ratio:${ar.toFixed(3)}"><img src="${u}" alt="" draggable="false" style="width:${(100 / w).toFixed(2)}%;left:${(-x / w * 100).toFixed(2)}%;top:${(-y / h * 100).toFixed(2)}%"><i class="bc-shine"></i></div>`; };
S.visual = (pic, t, k, scenes) => {
  const list = cuts(), sn = S.sceneFor?.(t), prev = k > 0 && S.sceneFor?.(scenes[k - 1][1]);
  if (sn) return S.scene(sn);
  if (sn) return S.scene(sn);
  return pic;
};
document.head.insertAdjacentHTML('beforeend', `<style>
.bookcut{position:relative;overflow:hidden;width:min(100%,760px);max-height:min(56vh,520px);margin:0 auto;border-radius:22px;border:1px solid #e6dcc8;box-shadow:0 16px 34px -20px rgba(45,42,38,.45);background:#fff}
.bookcut img{position:absolute;max-width:none;height:auto;transform-origin:50% 50%;user-select:none}
.bookcut.kb-in img{animation:kb-in 12s ease-in-out infinite alternate}
.bookcut.kb-pan img{animation:kb-pan 14s ease-in-out infinite alternate}
.bookcut.kb-out img{animation:kb-out 12s ease-in-out infinite alternate}
.bookcut.kb-up img{animation:kb-up 13s ease-in-out infinite alternate}
.bookcut .bc-shine{position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.35) 50%,transparent 60%);transform:translateX(-120%);animation:bc-shine 6s ease-in-out 1s infinite}
.bookcut{animation:bc-in .8s cubic-bezier(.2,1.2,.4,1) both}
@keyframes bc-in{from{opacity:0;transform:scale(.92) translateY(14px)}}
@keyframes kb-in{from{transform:scale(1)}to{transform:scale(1.14) translate(-2%,-1%)}}
@keyframes kb-out{from{transform:scale(1.16) translate(2%,1%)}to{transform:scale(1)}}
@keyframes kb-pan{from{transform:scale(1.1) translate(3%,0)}to{transform:scale(1.1) translate(-3%,0)}}
@keyframes kb-up{from{transform:scale(1.1) translate(0,3%)}to{transform:scale(1.12) translate(0,-3%)}}
@keyframes bc-shine{0%,70%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
@media(prefers-reduced-motion:reduce){.bookcut img,.bookcut .bc-shine{animation:none}}
</style>`);
})();
