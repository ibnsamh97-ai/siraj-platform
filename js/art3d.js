/* رسوم ثلاثية الأبعاد ناعمة (إضاءة، ظل، عمق) مرسومة بالكود — S.art(name) يرجع SVG متحرك */
{
const S = window.SIRAJ = window.SIRAJ || {};
let uid = 0;
const A = {};
/* أدوات: تدرجات بإضاءة من أعلى اليسار */
const lin = (id, c1, c2, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
const rad = (id, c1, c2, cx = .35, cy = .3) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
const base = p => `<filter id="${p}sh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter><filter id="${p}soft"><feGaussianBlur stdDeviation="1.2"/></filter>`;
const ground = (p, cx, cy, rx, ry = rx * .18, o = .28) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#1b2a2c" opacity="${o}" filter="url(#${p}sh)"/>`;
const wrap = (p, defs, body, bg) => `<svg class="art3d" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>${base(p)}${defs}</defs>${bg}${body}</svg>`;

/* سماء + أرض */
A.rabb = p => wrap(p, lin(p+'sky', '#8fd3f4', '#e9f7fb') + lin(p+'h1', '#8cc56d', '#4e8f3a') + lin(p+'h2', '#a9d77f', '#6aa94c') + rad(p+'sun', '#fff6c9', '#f6b73c', .4, .4) + lin(p+'tr', '#8a5a33', '#5b3a1f', 1, 0) + rad(p+'lf', '#7fd06a', '#2f7a34') + lin(p+'wt', '#6fd0ff', '#1f86c9'),
 `<g class="a-sun"><circle cx="320" cy="70" r="46" fill="#ffe9a0" opacity=".35"/><circle cx="320" cy="70" r="32" fill="url(#${p}sun)"/></g>
  <g class="a-cloud" fill="#fff" opacity=".95"><ellipse cx="110" cy="62" rx="40" ry="16"/><ellipse cx="135" cy="52" rx="26" ry="18"/><ellipse cx="90" cy="56" rx="20" ry="13"/></g>
  <path d="M0 190q90-60 190-20t210-10v140H0z" fill="url(#${p}h2)"/>
  <path d="M0 230q120-50 220-10t180 0v80H0z" fill="url(#${p}h1)"/>
  <path d="M180 300q20-40 90-55t130-5v60z" fill="url(#${p}wt)" opacity=".9"/><path class="a-shine" d="M250 262q40-8 90-6" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7" fill="none"/>
  ${ground(p, 100, 236, 46)}<rect x="92" y="150" width="16" height="86" rx="6" fill="url(#${p}tr)"/>
  <g class="a-sway"><circle cx="100" cy="132" r="44" fill="url(#${p}lf)"/><circle cx="72" cy="150" r="28" fill="url(#${p}lf)"/><circle cx="128" cy="150" r="30" fill="url(#${p}lf)"/><circle cx="86" cy="116" r="12" fill="#bff0a8" opacity=".5"/></g>
  <g class="a-bird" fill="none" stroke="#2c3e50" stroke-width="3" stroke-linecap="round"><path d="M230 90q8-8 16 0q8-8 16 0"/><path d="M268 112q6-6 12 0q6-6 12 0"/></g>`,
 `<rect width="400" height="300" fill="url(#${p}sky)"/>`);

/* القبة الخضراء — المسجد النبوي */
A.nabi = p => wrap(p, lin(p+'sky', '#fbe3b8', '#f6f1e6') + rad(p+'dome', '#7ee0a4', '#127a4a', .32, .28) + lin(p+'wall', '#fbf6ec', '#d9cfbd', 1, 0) + lin(p+'min', '#ffffff', '#cfc4ae', 1, 0) + lin(p+'gold', '#ffe49a', '#c58b1c'),
 `${ground(p, 200, 262, 150)}
  <g class="a-rise">
  <rect x="58" y="70" width="34" height="190" rx="4" fill="url(#${p}min)"/><rect x="52" y="120" width="46" height="10" rx="3" fill="#cfc4ae"/><rect x="52" y="180" width="46" height="10" rx="3" fill="#cfc4ae"/>
  <path d="M58 70q17-34 34 0z" fill="url(#${p}dome)"/><path d="M75 30v10" stroke="url(#${p}gold)" stroke-width="4"/><circle cx="75" cy="28" r="5" fill="url(#${p}gold)"/>
  <rect x="110" y="170" width="250" height="92" rx="6" fill="url(#${p}wall)"/>
  <g fill="#8a6d3b" opacity=".55">${[0,1,2,3,4].map(i => `<path d="M${130 + i * 46} 262v-40a14 14 0 0 1 28 0v40z"/>`).join('')}</g>
  <rect x="180" y="150" width="120" height="26" rx="4" fill="url(#${p}wall)"/>
  <path d="M178 152q62-118 124 0z" fill="url(#${p}dome)"/>
  <path d="M200 140q18-60 40-80" stroke="#c9ffe0" stroke-width="7" stroke-linecap="round" fill="none" opacity=".45"/>
  <g stroke="#0d5c37" stroke-width="2" opacity=".35" fill="none">${[-40,-20,0,20,40].map(d => `<path d="M${240 + d} 152q${-d * .2} -60 0 -95"/>`).join('')}</g>
  <path d="M240 57v-20" stroke="url(#${p}gold)" stroke-width="5"/><circle cx="240" cy="32" r="7" fill="url(#${p}gold)"/>
  </g><g class="a-glow"><circle cx="240" cy="32" r="16" fill="#ffe49a" opacity=".35"/></g>`,
 `<rect width="400" height="300" fill="url(#${p}sky)"/><circle cx="330" cy="60" r="70" fill="#fff" opacity=".45"/>`);

/* مسجد في الليل — الإسلام ديننا */
A.islam = p => wrap(p, lin(p+'sky', '#0e2a47', '#1f5c7a') + rad(p+'dome', '#5fd6e6', '#13707f', .32, .28) + lin(p+'wall', '#e9f3f2', '#9fc1c2', 1, 0) + rad(p+'moon', '#fffbe0', '#f2d77a', .4, .4) + lin(p+'win', '#ffe9a6', '#f5b942'),
 `<g class="a-twinkle" fill="#fff">${[[40,40],[90,80],[150,30],[300,110],[360,40],[220,60],[30,120]].map(([x,y],i) => `<circle cx="${x}" cy="${y}" r="${1.6 + i % 3 * .6}" style="--d:${i * .4}s"/>`).join('')}</g>
  <g class="a-glow"><circle cx="320" cy="62" r="40" fill="#fff6c9" opacity=".18"/></g><path d="M320 34a28 28 0 1 0 22 46a24 24 0 1 1 -22-46z" fill="url(#${p}moon)"/>
  ${ground(p, 200, 272, 170, 18, .5)}
  <rect x="70" y="90" width="30" height="180" rx="4" fill="url(#${p}wall)"/><path d="M70 90q15-36 30 0z" fill="url(#${p}dome)"/>
  <rect x="300" y="90" width="30" height="180" rx="4" fill="url(#${p}wall)"/><path d="M300 90q15-36 30 0z" fill="url(#${p}dome)"/>
  <rect x="115" y="180" width="170" height="92" rx="6" fill="url(#${p}wall)"/>
  <path d="M130 184q70-130 140 0z" fill="url(#${p}dome)"/><path d="M160 160q10-50 40-70" stroke="#d8fbff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".4"/>
  <g class="a-lights">${[0,1,2,3].map(i => `<path d="M${135 + i * 38} 262v-34a11 11 0 0 1 22 0v34z" fill="url(#${p}win)" style="--d:${i * .3}s"/>`).join('')}</g>
  <path d="M200 70v-22" stroke="#f2d77a" stroke-width="4"/><path d="M200 30a10 10 0 1 0 8 16a8 8 0 1 1 -8-16z" fill="#f2d77a"/>`,
 `<rect width="400" height="300" fill="url(#${p}sky)"/>`);

/* مصحف مفتوح على رحل */
A.quran = p => wrap(p, lin(p+'bg', '#f7efe0', '#eadbc0') + lin(p+'pg', '#fffdf6', '#efe3c8', 1, 0) + lin(p+'pg2', '#efe3c8', '#fffdf6', 1, 0) + lin(p+'cov', '#1f8a5b', '#0c4d32') + lin(p+'wood', '#b07a45', '#6e4421') + lin(p+'gold', '#ffe49a', '#c58b1c'),
 `<g class="a-glow"><ellipse cx="200" cy="140" rx="150" ry="90" fill="#fff6d6" opacity=".7"/></g>
  ${ground(p, 200, 268, 140, 16, .35)}
  <path d="M90 268l110-70 110 70" stroke="url(#${p}wood)" stroke-width="16" stroke-linecap="round" fill="none"/>
  <path d="M110 268l90-58 90 58" stroke="#5a361a" stroke-width="5" stroke-linecap="round" fill="none" opacity=".5"/>
  <g class="a-float">
  <path d="M60 190l140 30 140-30-8-12-132 28-132-28z" fill="url(#${p}cov)"/>
  <path d="M70 180q65-46 130-10v48q-65-34-130 10z" fill="url(#${p}pg2)"/>
  <path d="M330 180q-65-46-130-10v48q65-34 130 10z" fill="url(#${p}pg)"/>
  <rect x="80" y="160" width="0" height="0"/>
  <g stroke="#7a6a4a" stroke-width="2.4" stroke-linecap="round" opacity=".55">${[0,1,2,3].map(i => `<path d="M${88 + i * 3} ${172 - i * 9 + 14}q48-26 100-8"/><path d="M${312 - i * 3} ${172 - i * 9 + 14}q-48-26 -100-8"/>`).join('')}</g>
  <path d="M70 180q65-46 130-10M330 180q-65-46-130-10" stroke="url(#${p}gold)" stroke-width="3" fill="none"/>
  <path d="M200 170v48" stroke="#c9b48a" stroke-width="2"/>
  </g>
  <g class="a-rays" stroke="#f2c14e" stroke-width="3" stroke-linecap="round" opacity=".7">${[-60,-35,-12,12,35,60].map(a => `<path d="M200 120l${Math.sin(a * Math.PI / 180) * 26} ${-Math.cos(a * Math.PI / 180) * 26}" transform="translate(${Math.sin(a * Math.PI / 180) * 30} ${-Math.cos(a * Math.PI / 180) * 30})"/>`).join('')}</g>`,
 `<rect width="400" height="300" fill="url(#${p}bg)"/>`);

/* الكعبة المشرفة بمنظور ثلاثي الأبعاد */
A.kaaba = p => wrap(p, lin(p+'sky', '#0b1f33', '#2b4f6e') + lin(p+'fl', '#f4f1ea', '#cfc7b6') + lin(p+'fr', '#2a2a2a', '#0a0a0a', 1, 0) + lin(p+'sd', '#161616', '#000', 1, 0) + lin(p+'tp', '#3a3a3a', '#1a1a1a') + lin(p+'gold', '#ffe49a', '#b8801a', 1, 0) + lin(p+'door', '#ffd76a', '#a8720f'),
 `<ellipse cx="200" cy="250" rx="190" ry="44" fill="url(#${p}fl)"/>
  <g class="a-orbit" fill="#fff" opacity=".85">${Array.from({length: 26}, (_, i) => { const a = i / 26 * Math.PI * 2; return `<circle cx="${200 + Math.cos(a) * 150}" cy="${250 + Math.sin(a) * 34}" r="3.2"/>`; }).join('')}</g>
  ${ground(p, 200, 244, 90, 14, .55)}
  <path d="M120 112l70-22 90 22-0 0v130l-90 14-70-20z" fill="none"/>
  <path d="M120 110l80 18v130l-80-22z" fill="url(#${p}fr)"/>
  <path d="M200 128l84-22v128l-84 24z" fill="url(#${p}sd)"/>
  <path d="M120 110l80-22 84 18-84 22z" fill="url(#${p}tp)"/>
  <path d="M120 140l80 18 84-22v14l-84 22-80-18z" fill="url(#${p}gold)"/>
  <g fill="#7a5410" opacity=".55">${[0,1,2,3,4,5].map(i => `<rect x="${128 + i * 12}" y="${146 + i * 2.7}" width="6" height="3" rx="1"/>`).join('')}</g>
  <path d="M220 200l26-6v46l-26 7z" fill="url(#${p}door)"/><path d="M222 204l22-5" stroke="#fff3c4" stroke-width="1.5" opacity=".7"/>
  <path d="M124 116l74 16" stroke="#555" stroke-width="1.5" opacity=".6"/>
  <g class="a-glow"><ellipse cx="200" cy="80" rx="120" ry="40" fill="#ffe9a6" opacity=".12"/></g>
  <g fill="#fffbe0">${[[30,60],[80,30],[330,40],[370,90],[260,30]].map(([x,y],i) => `<circle class="a-star" cx="${x}" cy="${y}" r="1.8" style="--d:${i * .5}s"/>`).join('')}</g>`,
 `<rect width="400" height="300" fill="url(#${p}sky)"/>`);

/* شخصية ثلاثية الأبعاد ناعمة */
const kid = (p, x, o) => {
  const {skin = '#f2c29a', shirt = '#2b8fd6', hair = '#3b2414', hijab, wave} = o;
  return `<g transform="translate(${x} 0)">
  ${ground(p, 0, 268, 52, 10, .3)}
  <rect x="-24" y="214" width="20" height="52" rx="9" fill="#3d4a5c"/><rect x="4" y="214" width="20" height="52" rx="9" fill="#34404f"/>
  <path d="M-40 222q0-74 40-78q40 4 40 78z" fill="${hijab ? `url(#${p}hj${x})` : `url(#${p}sh${x})`}"/>
  <g class="${wave ? 'a-wave' : ''}" style="transform-origin:${x > 200 ? -34 : 34}px 160px"><rect x="${wave ? (x > 200 ? -58 : 34) : -50}" y="158" width="20" height="54" rx="10" fill="${hijab ? `url(#${p}hj${x})` : `url(#${p}sh${x})`}" transform="rotate(${wave ? (x > 200 ? 30 : -30) : 8} ${wave ? (x > 200 ? -48 : 44) : -40} 160)"/></g>
  <rect x="30" y="158" width="20" height="54" rx="10" fill="${hijab ? `url(#${p}hj${x})` : `url(#${p}sh${x})`}" transform="rotate(-8 40 160)" opacity="${wave ? 0 : 1}"/>
  ${hijab ? `<path d="M-38 112q0-62 38-62t38 62q0 34-38 44q-38-10-38-44z" fill="url(#${p}hj${x})"/>` : ''}
  <circle cx="0" cy="104" r="${hijab ? 27 : 34}" fill="url(#${p}sk${x})"/>
  ${hijab ? '' : `<path d="M-34 100q2-40 36-40q34 2 32 38q-14-18-36-16q-20 2-32 18z" fill="${hair}"/><circle cx="-34" cy="108" r="7" fill="url(#${p}sk${x})"/><circle cx="34" cy="108" r="7" fill="url(#${p}sk${x})"/>`}
  <g class="a-blink"><ellipse cx="-11" cy="106" rx="4" ry="5" fill="#222"/><ellipse cx="11" cy="106" rx="4" ry="5" fill="#222"/><circle cx="-9.5" cy="104" r="1.4" fill="#fff"/><circle cx="12.5" cy="104" r="1.4" fill="#fff"/></g>
  <circle cx="-18" cy="118" r="5" fill="#f08a7a" opacity=".45"/><circle cx="18" cy="118" r="5" fill="#f08a7a" opacity=".45"/>
  <path d="M-8 122q8 7 16 0" stroke="#7a3b2a" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  </g>`;
};
const kidDefs = (p, x, o) => rad(p+'sk'+x, '#ffe2c8', o.skin || '#e6b086') + lin(p+'sh'+x, o.shirtL || '#5fb8f2', o.shirt || '#1d6fae', 1, 1) + lin(p+'hj'+x, o.hjL || '#6fd2c4', o.hijab || '#1f8a7c', 1, 1);

A.ikhwa = p => { const a = {shirt: '#1d6fae', shirtL: '#62b6ee'}, b = {shirt: '#c0542a', shirtL: '#f29a5c', skin: '#c98d5e', hair: '#1c120a'};
  return wrap(p, lin(p+'bg', '#fdf1cf', '#f3dba0') + kidDefs(p, 130, a) + kidDefs(p, 270, b),
   `<g class="a-heart"><path d="M200 70c-10-18-36-10-30 10 4 14 30 30 30 30s26-16 30-30c6-20-20-28-30-10z" fill="#e8545a"/><path d="M182 74q4-8 12-6" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6" fill="none"/></g>
   ${kid(p, 130, a)}${kid(p, 270, b)}`, `<rect width="400" height="300" fill="url(#${p}bg)"/><circle cx="200" cy="150" r="130" fill="#fff" opacity=".35"/>`); };

A.akhawat = p => { const a = {hijab: '#1f8a7c', hjL: '#6fd2c4'}, b = {hijab: '#8a3a6b', hjL: '#d47fb0', skin: '#c98d5e'};
  return wrap(p, lin(p+'bg', '#e6f4ec', '#cfe7da') + kidDefs(p, 130, a) + kidDefs(p, 270, b),
   `<g class="a-heart"><path d="M200 70c-10-18-36-10-30 10 4 14 30 30 30 30s26-16 30-30c6-20-20-28-30-10z" fill="#e8545a"/></g>
   ${kid(p, 130, a)}${kid(p, 270, b)}
   <g class="a-twinkle" fill="#f2c14e">${[[60,60],[340,70],[320,180],[70,190]].map(([x,y],i) => `<path d="M${x} ${y - 8}l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" style="--d:${i * .5}s"/>`).join('')}</g>`,
   `<rect width="400" height="300" fill="url(#${p}bg)"/><circle cx="200" cy="150" r="130" fill="#fff" opacity=".4"/>`); };

/* أغلفة الكتب: رسم مجسّم لكل مادة فوق لون الكتاب */
const CV = (p, body, defs = '') => `<svg class="art3d cov" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>${base(p)}${defs}<radialGradient id="${p}lt" cx=".3" cy=".2" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient></defs>
  <g opacity=".12" fill="none" stroke="#fff" stroke-width="2">${Array.from({length: 6}, (_, i) => `<path d="M${i * 80} 0l40 40-40 40-40-40z"/><path d="M${i * 80 + 40} 260l40 40-40 40-40-40z"/>`).join('')}</g>${body}<rect width="400" height="300" fill="url(#${p}lt)"/></svg>`;
A['cov-islamic'] = p => CV(p, `<g class="a-glow"><circle cx="200" cy="150" r="110" fill="#ffe9a6" opacity=".22"/></g>${ground(p, 200, 250, 120, 14, .45)}
  <path d="M110 250l90-56 90 56" stroke="#7a4a20" stroke-width="14" stroke-linecap="round" fill="none"/>
  <g class="a-float"><path d="M70 196l130 26 130-26-6-12-124 26-124-26z" fill="url(#${p}cv)"/><path d="M80 186q60-44 120-8v46q-60-36-120 8z" fill="url(#${p}pg2)"/><path d="M320 186q-60-44-120-8v46q60-36 120 8z" fill="url(#${p}pg)"/>
  <path d="M80 186q60-44 120-8M320 186q-60-44-120-8" stroke="#e6b84a" stroke-width="3" fill="none"/><g stroke="#8a7350" stroke-width="2.2" opacity=".5">${[0,1,2].map(i => `<path d="M${96} ${190 - i * 10}q46-24 92-6"/><path d="M${304} ${190 - i * 10}q-46-24 -92-6"/>`).join('')}</g></g>
  <g class="a-rays" stroke="#ffe08a" stroke-width="4" stroke-linecap="round">${[-50,-25,0,25,50].map(a => { const r = a * Math.PI / 180; return `<path d="M${200 + Math.sin(r) * 70} ${140 - Math.cos(r) * 70}l${Math.sin(r) * 20} ${-Math.cos(r) * 20}"/>`; }).join('')}</g>`,
  lin(p+'pg', '#fffdf6', '#e9dcc0', 1, 0) + lin(p+'pg2', '#e9dcc0', '#fffdf6', 1, 0) + lin(p+'cv', '#2a9a68', '#0c4d32'));
A['cov-reading'] = p => CV(p, `${ground(p, 200, 262, 130, 14, .4)}
  ${[['أ', 90, 120, '#f2c14e', '#c4852a'], ['ب', 200, 90, '#5fc0e8', '#1f7fb0'], ['ت', 310, 130, '#f28a8a', '#c0423f']].map(([l, x, y, a, b], i) => `<g class="a-float" style="animation-delay:${i * .5}s"><rect x="${x - 46}" y="${y + 8}" width="92" height="92" rx="20" fill="#000" opacity=".18"/><rect x="${x - 46}" y="${y}" width="92" height="92" rx="20" fill="url(#${p}b${i})"/><rect x="${x - 40}" y="${y + 6}" width="80" height="24" rx="12" fill="#fff" opacity=".25"/><text x="${x}" y="${y + 66}" font-size="62" font-weight="800" text-anchor="middle" fill="#fff" font-family="'Baloo Bhaijaan 2','Noto Kufi Arabic',sans-serif">${l}</text></g>`).join('')}`,
  [['#f2c14e', '#c4852a'], ['#5fc0e8', '#1f7fb0'], ['#f28a8a', '#c0423f']].map(([a, b], i) => lin(p+'b'+i, a, b)).join(''));
A['cov-grammar'] = p => CV(p, `${ground(p, 200, 262, 130, 14, .4)}<g class="a-float"><rect x="70" y="96" width="260" height="120" rx="24" fill="#000" opacity=".18" transform="translate(0 8)"/><rect x="70" y="96" width="260" height="120" rx="24" fill="#fffdf6"/>
  <text x="200" y="176" font-size="58" font-weight="800" text-anchor="middle" fill="#24578C" font-family="'Baloo Bhaijaan 2','Noto Kufi Arabic',sans-serif">كَتَبَ</text>
  ${[[150, '#e8545a'], [200, '#2b9c9e'], [250, '#f2c14e']].map(([x, c], i) => `<circle class="a-twinkle" style="--d:${i * .4}s" cx="${x}" cy="120" r="8" fill="${c}"/>`).join('')}</g>`);
A['cov-math'] = p => CV(p, `${ground(p, 200, 262, 140, 14, .4)}
  <g class="a-float"><rect x="60" y="150" width="90" height="90" rx="16" fill="url(#${p}m0)"/><rect x="66" y="156" width="78" height="20" rx="10" fill="#fff" opacity=".3"/><text x="105" y="218" font-size="56" font-weight="800" text-anchor="middle" fill="#fff" font-family="'Baloo Bhaijaan 2',sans-serif">٣</text></g>
  <g class="a-float" style="animation-delay:.5s"><circle cx="210" cy="120" r="52" fill="url(#${p}m1)"/><ellipse cx="192" cy="100" rx="16" ry="10" fill="#fff" opacity=".45"/><text x="210" y="142" font-size="58" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif">+</text></g>
  <g class="a-float" style="animation-delay:1s"><path d="M310 140l52 96h-104z" fill="url(#${p}m2)"/><text x="310" y="222" font-size="50" font-weight="800" text-anchor="middle" fill="#fff" font-family="'Baloo Bhaijaan 2',sans-serif">٧</text></g>`,
  lin(p+'m0', '#ffb36b', '#d9541a') + rad(p+'m1', '#8fe0f0', '#1f86b0') + lin(p+'m2', '#a8e07a', '#3a8a2a'));
A['cov-science'] = p => CV(p, `${ground(p, 200, 262, 130, 14, .45)}
  <g><path d="M170 80h60v20h-6v50l52 90q6 14-10 16h-132q-16-2-10-16l52-90v-50h-6z" fill="url(#${p}gl)" opacity=".9"/><path d="M148 196h104l26 44q6 14-10 16h-136q-16-2-10-16z" fill="url(#${p}lq)"/>
  ${[0,1,2,3].map(i => `<circle class="sc-up" style="animation:a-bub 2.4s ${i * .5}s ease-in infinite" cx="${182 + i * 12}" cy="${226 - i * 4}" r="${5 + i % 2 * 2}" fill="#fff" opacity=".8"/>`).join('')}<path d="M182 104v46" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round"/></g>
  <g class="a-sway" style="transform-origin:320px 250px"><path d="M320 250v-70" stroke="#2f7d35" stroke-width="6"/><ellipse cx="300" cy="190" rx="26" ry="12" fill="url(#${p}lf)" transform="rotate(-30 300 190)"/><ellipse cx="340" cy="174" rx="26" ry="12" fill="url(#${p}lf)" transform="rotate(30 340 174)"/></g>
  <g class="a-sun"><circle cx="80" cy="80" r="28" fill="url(#${p}sn)"/></g>`,
  lin(p+'gl', '#ffffff', '#cfe8f2', 1, 0) + lin(p+'lq', '#7ff0c0', '#14a06a') + rad(p+'lf', '#9be07a', '#2f7d35') + rad(p+'sn', '#fffbe2', '#f2a020'));
A['cov-social'] = p => CV(p, `${ground(p, 200, 266, 120, 14, .45)}<path d="M200 230v26M168 258h64" stroke="#7a4a20" stroke-width="10" stroke-linecap="round"/><path d="M118 150a82 82 0 0 0 164 0" fill="none" stroke="#c9962c" stroke-width="8"/>
  <g class="a-spin" style="transform-origin:200px 150px"><circle cx="200" cy="150" r="70" fill="url(#${p}oc)"/><path d="M160 110q20-20 50-8q14 16-6 30q-26 6-20 30q-20 4-28-14q-6-22 4-38zM222 160q24-6 34 14q2 24-20 30q-12-14-14-44z" fill="url(#${p}ld)"/></g><ellipse cx="176" cy="116" rx="20" ry="12" fill="#fff" opacity=".35"/>`,
  rad(p+'oc', '#8fd8ff', '#1f6fb0') + rad(p+'ld', '#a8e07a', '#3a8a2a'));
A['cov-english'] = p => CV(p, `${ground(p, 200, 262, 140, 14, .4)}${[['A', 100, '#f2c14e', '#c4852a'], ['B', 200, '#f28a8a', '#c0423f'], ['C', 300, '#7fd8a0', '#2a8a5a']].map(([l, x, a, b], i) => `<g class="a-float" style="animation-delay:${i * .4}s"><rect x="${x - 44}" y="${118 + (i % 2) * -20}" width="88" height="88" rx="20" fill="${b}"/><rect x="${x - 44}" y="${110 + (i % 2) * -20}" width="88" height="88" rx="20" fill="${a}"/><text x="${x}" y="${174 + (i % 2) * -20}" font-size="60" font-weight="800" text-anchor="middle" fill="#fff" font-family="'Baloo 2',system-ui,sans-serif">${l}</text></g>`).join('')}`);

S.art = name => A[name] ? A[name]('a' + (uid++) + '_') : '';
S.artList = A;
document.head.insertAdjacentHTML('beforeend', `<style>
.art3d{width:100%;height:100%;display:block}
.art3d .a-sun{animation:a-pulse 4s ease-in-out infinite;transform-origin:320px 70px;transform-box:view-box}
.art3d .a-cloud{animation:a-drift 9s ease-in-out infinite alternate}
.art3d .a-sway{animation:a-sway 4s ease-in-out infinite;transform-origin:100px 236px;transform-box:view-box}
.art3d .a-bird{animation:a-fly 6s ease-in-out infinite alternate}
.art3d .a-glow{animation:a-glow 3s ease-in-out infinite}
.art3d .a-rise{animation:a-rise .9s cubic-bezier(.2,.8,.2,1) both}
.art3d .a-twinkle>*,.art3d .a-star{animation:a-tw 2.4s ease-in-out infinite;animation-delay:var(--d,0s)}
.art3d .a-lights>*{animation:a-tw 3s ease-in-out infinite;animation-delay:var(--d,0s)}
.art3d .a-float{animation:a-float 4s ease-in-out infinite}
.art3d .a-rays{animation:a-glow 2.4s ease-in-out infinite}
.art3d .a-orbit>*{animation:a-tw 1.6s ease-in-out infinite}.art3d .a-orbit>*:nth-child(3n){animation-delay:.5s}.art3d .a-orbit>*:nth-child(3n+1){animation-delay:1s}
.art3d .a-heart{animation:a-beat 1.6s ease-in-out infinite;transform-origin:200px 90px;transform-box:view-box}
.art3d .a-blink{animation:a-blink 4s infinite;transform-box:fill-box;transform-origin:center}
.art3d .a-wave{animation:a-wave 1.8s ease-in-out infinite}
.art3d .a-shine{animation:a-glow 2.5s ease-in-out infinite}
@keyframes a-pulse{50%{transform:scale(1.06)}}@keyframes a-drift{to{transform:translateX(40px)}}
@keyframes a-sway{50%{transform:rotate(2.5deg)}}@keyframes a-fly{to{transform:translate(-30px,-10px)}}
@keyframes a-glow{50%{opacity:.45}}@keyframes a-rise{from{transform:translateY(30px);opacity:0}}
@keyframes a-tw{50%{opacity:.3}}@keyframes a-float{50%{transform:translateY(-6px)}}
@keyframes a-orbit{to{transform:rotate(-360deg) }}@keyframes a-beat{15%{transform:scale(1.15)}30%{transform:scale(1)}}
@keyframes a-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}@keyframes a-wave{50%{transform:rotate(-12deg)}}
@keyframes a-bub{0%{transform:translateY(0);opacity:0}20%{opacity:.8}100%{transform:translateY(-110px);opacity:0}}.art3d .a-spin{animation:a-spin 20s linear infinite}@keyframes a-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.art3d *{animation:none!important}}
</style>`);
}
