/* رسوم سراج: كل رمز في المنصة يُرسم مجسّماً بأسلوب واحد (لا إيموجي أبداً).
   كل رسم داخل مربع 64×64، بإضاءة من أعلى اليسار، وظلّ على الأرض، وحدّ رفيع. */
(() => {
const S = window.SIRAJ = window.SIRAJ || {};
let uid = 0;
/* ---------- ألوان ---------- */
const hx = c => { c = c.replace('#', ''); if (c.length === 3) c = [...c].map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16)); };
const mixc = (c, t, k) => { const a = hx(c), b = hx(t); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const lt = (c, k = .35) => mixc(c, '#ffffff', k), dk = (c, k = .3) => mixc(c, '#1d1a17', k);
const INK = '#2d2a26', SW = 'stroke="#2d2a26" stroke-opacity=".16" stroke-width=".7" stroke-linejoin="round" stroke-linecap="round"';
/* ---------- أدوات رسم ---------- */
const grad = (c, kind = 'r', a = {}) => { const id = 'pg' + (++uid);
  const stops = `<stop offset="0" stop-color="${lt(c, a.hi ?? .6)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${dk(c, a.lo ?? .42)}"/>`;
  const def = kind === 'r' ? `<radialGradient id="${id}" cx="${a.cx ?? .35}" cy="${a.cy ?? .3}" r="${a.r ?? .8}">${stops}</radialGradient>` : `<linearGradient id="${id}" x1="${a.x1 ?? 0}" y1="${a.y1 ?? 0}" x2="${a.x2 ?? 1}" y2="${a.y2 ?? 0}">${stops}</linearGradient>`;
  return [def, `url(#${id})`]; };
const G = []; /* تعريفات الرسم الحالي */
const R = (c, a) => { const [d, u] = grad(c, 'r', a); G.push(d); return u; };
const Lg = (c, a) => { const [d, u] = grad(c, 'l', a); G.push(d); return u; };
const shadow = (cx = 32, cy = 57, rx = 18, ry = 3.6) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#2d2a26" opacity=".14"/>`;
const ball = (cx, cy, r, c, a = {}) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${R(c, a)}" ${SW}/>` + (a.shine === 0 ? '' : `<ellipse cx="${cx - r * .38}" cy="${cy - r * .42}" rx="${r * .22}" ry="${r * .14}" transform="rotate(-35 ${cx - r * .38} ${cy - r * .42})" fill="#fff" opacity=".7"/>`);
const ell = (cx, cy, rx, ry, c, a = {}) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${a.flat ? c : R(c, a)}" ${SW}${a.rot ? ` transform="rotate(${a.rot} ${cx} ${cy})"` : ''}/>`;
const path = (d, c, a = {}) => `<path d="${d}" fill="${c === 'none' ? 'none' : a.flat ? c : a.lin ? Lg(c, a.lin) : R(c, a)}" ${a.nostroke ? '' : SW}${a.sw ? ` stroke-width="${a.sw}"` : ''}${a.op ? ` opacity="${a.op}"` : ''}/>`;
const line = (d, c = INK, w = 1.2, a = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
/* صندوق مجسّم: x,y = الزاوية الأمامية السفلى اليسرى للوجه الأمامي */
const box = (x, y, w, h, d, c, a = {}) => { const dx = d * .7, dy = d * .45;
  return `<path d="M${x} ${y}h${w}v${-h}h${-w}z" fill="${a.front || Lg(c, {x2: 0, y2: 1, hi: .15, lo: .12})}" ${SW}/>
  <path d="M${x + w} ${y}l${dx} ${-dy}v${-h}l${-dx} ${dy}z" fill="${dk(a.side || c, .22)}" ${SW}/>
  <path d="M${x} ${y - h}l${dx} ${-dy}h${w}l${-dx} ${dy}z" fill="${lt(a.top || c, .28)}" ${SW}/>`; };
/* أسطوانة واقفة */
const cyl = (cx, y, rx, h, c, a = {}) => { const ry = rx * .32;
  return `<path d="M${cx - rx} ${y - h}v${h}a${rx} ${ry} 0 0 0 ${2 * rx} 0v${-h}" fill="${Lg(c, {hi: .35, lo: .35})}" ${SW}/><ellipse cx="${cx}" cy="${y - h}" rx="${rx}" ry="${ry}" fill="${a.top || lt(c, .3)}" ${SW}/>`; };
const T = (x, y, s, txt, c = INK, w = 800) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${c}" text-anchor="middle" font-family="Tajawal,system-ui,sans-serif">${txt}</text>`;
const leaf = (x, y, s, rot, c = '#5f9e3e') => `<path d="M0 0C${s * .35} ${-s * .55} ${s * .9} ${-s * .45} ${s} 0C${s * .6} ${s * .35} ${s * .25} ${s * .3} 0 0z" transform="translate(${x} ${y}) rotate(${rot})" fill="${R(c, {cx: .3, cy: .3})}" ${SW}/>` + line(`M${x} ${y}l${s * .85 * Math.cos(rot * Math.PI / 180)} ${s * .85 * Math.sin(rot * Math.PI / 180)}`, dk(c, .35), .6);

/* ---------- عائلات قابلة للتخصيص ---------- */
const SKIN = '#e9b98f', SKIN2 = '#c98d64';
/* وجه: تعبير */
const face = (mood, c = '#f4c542') => { let m = '';
  const eyes = (y = 28, k = 0) => k === 'x' ? line('M21 24l6 6M27 24l-6 6M37 24l6 6M43 24l-6 6', INK, 1.6) : k === 'z' ? line('M20 29q4 3 8 0M36 29q4 3 8 0', INK, 1.6) : `<ellipse cx="24" cy="${y}" rx="2.6" ry="3.4" fill="${INK}"/><ellipse cx="40" cy="${y}" rx="2.6" ry="3.4" fill="${INK}"/><circle cx="25" cy="${y - 1.4}" r=".9" fill="#fff"/><circle cx="41" cy="${y - 1.4}" r=".9" fill="#fff"/>`;
  const M = {smile: eyes() + line('M22 38q10 9 20 0', INK, 2), happy: line('M20 28q4-5 8 0M36 28q4-5 8 0', INK, 2) + path('M20 36h24q-2 12-12 12t-12-12z', '#8a2b22', {flat: 1}) + `<path d="M24 43q8 5 16 0" fill="#e5737a"/>`,
    sad: eyes(29) + line('M22 44q10-8 20 0', INK, 2) + line('M18 22l7-3M46 22l-7-3', INK, 1.4), cry: eyes(29) + line('M22 44q10-8 20 0', INK, 2) + path('M41 33q-3 6 0 8q3-2 0-8z', '#6fb3e0', {flat: 1}) + path('M23 33q-3 6 0 8q3-2 0-8z', '#6fb3e0', {flat: 1}),
    angry: eyes(30) + line('M18 21l9 4M46 21l-9 4', INK, 2.2) + line('M23 43q9-6 18 0', INK, 2), sleep: eyes(0, 'z') + `<ellipse cx="32" cy="42" rx="3" ry="2.4" fill="${INK}"/>` + T(51, 17, 10, 'z', '#5b7fb5') + T(57, 10, 7, 'z', '#5b7fb5'),
    sick: eyes(0, 'z') + path('M19 36h26v9q-13 5-26 0z', '#dff1f8', {flat: 1}) + line('M19 37l-6-6M45 37l6-6', '#9bbccb', 1), dizzy: eyes(0, 'x') + `<ellipse cx="32" cy="42" rx="4" ry="3" fill="${INK}"/>`,
    think: eyes() + line('M25 42h12', INK, 2) + ball(50, 50, 5, SKIN, {shine: 0}), wow: eyes() + `<ellipse cx="32" cy="42" rx="4" ry="5" fill="${INK}"/>`, worry: eyes(29) + line('M24 43q8-4 16 0', INK, 2) + line('M19 22l7 2M45 22l-7 2', INK, 1.4),
    yum: line('M20 28q4-5 8 0M36 28q4-5 8 0', INK, 2) + line('M22 38q10 9 20 0', INK, 2) + path('M34 42q4 7 8 1', '#e5737a', {flat: 1}), shh: eyes() + line('M26 42h12', INK, 2) + path('M30 34h5v16h-5z', SKIN, {}), zip: eyes() + line('M21 41h22', INK, 2) + line('M23 39v4M27 39v4M31 39v4M35 39v4M39 39v4', INK, 1),
    lie: eyes() + line('M24 42q8 3 16 0', INK, 2) + path('M30 33h20l-2 3h-18z', '#e0a070', {}), mask: eyes() + path('M18 35h28v9q-14 6-28 0z', '#dff1f8', {flat: 1}) + line('M18 36l-6-5M46 36l6-5', '#9bbccb', 1)};
  return ball(32, 32, 22, c) + (M[mood] || M.smile) + (mood === 'smile' || mood === 'happy' ? `<ellipse cx="17" cy="38" rx="4" ry="2.6" fill="#ef8f7a" opacity=".5"/><ellipse cx="47" cy="38" rx="4" ry="2.6" fill="#ef8f7a" opacity=".5"/>` : ''); };
/* شخص: نوع اللباس وغطاء الرأس */
const person = (o = {}) => { const s = o.small ? .82 : 1, cl = o.cloth || '#3f7f8f', skin = o.skin || SKIN;
  const head = o.head || 'hair', hy = o.small ? 20 : 17;
  let h = shadow(32, 58, 14, 3) + `<g transform="translate(32 0) scale(${s} 1) translate(-32 0)">`;
  h += path(`M17 58q0-22 15-22t15 22z`, cl, {cx: .3}) + (o.thobe ? line('M32 38v20', dk(cl, .25), .8) : '');
  if (o.arms === 'up') h += path('M18 44l-6-16 4-2 7 15z', cl) + path('M46 44l6-16-4-2-7 15z', cl) + ball(13, 25, 3.4, skin, {shine: 0}) + ball(51, 25, 3.4, skin, {shine: 0});
  if (o.arms === 'pray') h += path('M22 42l9 5M42 42l-9 5', 'none') + path('M27 41q5-1 5 4v3q-6-1-9-4z', skin) + path('M37 41q-5-1-5 4v3q6-1 9-4z', skin);
  h += ball(32, hy, 11, skin, {shine: 0});
  if (head === 'hair') h += path(`M21 ${hy - 1}q0-12 11-12t11 12q-3-6-11-6t-11 6z`, o.hair || '#3a2a20', {flat: 1});
  if (head === 'girl') h += path(`M20 ${hy + 6}q-3-18 12-18t12 18q-2-10-12-12q-10 2-12 12z`, o.hair || '#4a2e20', {flat: 1}) + ball(20, hy + 8, 3, o.hair || '#4a2e20', {shine: 0}) + ball(44, hy + 8, 3, o.hair || '#4a2e20', {shine: 0});
  if (head === 'hijab') h = h.replace(/$/, '') + path(`M19 ${hy + 14}q-3-26 13-26t13 26q-4 6-13 6t-13-6z`, o.hijab || '#6d5a8a', {cx: .3}) + `<ellipse cx="32" cy="${hy + 1}" rx="8" ry="9" fill="${skin}" ${SW}/>`;
  if (head === 'ghutra') h += path(`M19 ${hy + 12}q-2-24 13-24t13 24l-5-2q-1-14-8-14t-8 14z`, '#f7f4ee', {}) + path(`M21 ${hy - 6}q11-5 22 0v3q-11-5-22 0z`, '#2d2a26', {flat: 1});
  if (head === 'cap') h += path(`M21 ${hy - 2}q0-11 11-11t11 11z`, o.capc || '#c94c3f', {}) + path(`M38 ${hy - 3}h12q0 3-3 3h-9z`, dk(o.capc || '#c94c3f', .2), {flat: 1});
  if (head === 'helmet') h += path(`M20 ${hy - 1}q0-13 12-13t12 13z`, '#f2c230', {}) + path(`M18 ${hy - 1}h28v3h-28z`, '#d9a520', {flat: 1});
  if (head === 'nurse') h += path(`M23 ${hy - 6}h18v-4q-9-4-18 0z`, '#fff', {flat: 1}) + path(`M31 ${hy - 10}h2v5h-2zM29.5 ${hy - 8.5}h5v2h-5z`, '#d9412b', {flat: 1});
  if (o.beard) h += path(`M23 ${hy + 4}q9 14 18 0q-2 4-9 4t-9-4z`, o.beard, {flat: 1});
  if (head === 'baby') h += line(`M31 ${hy - 11}q3-3 1-5`, '#8a5a3a', 1.2);
  h += `<circle cx="28" cy="${hy + 1}" r="1.3" fill="${INK}"/><circle cx="36" cy="${hy + 1}" r="1.3" fill="${INK}"/>` + line(`M29 ${hy + 6}q3 2 6 0`, INK, 1.1);
  if (o.glasses) h += `<circle cx="28" cy="${hy + 1}" r="3.2" fill="none" ${SW}/><circle cx="36" cy="${hy + 1}" r="3.2" fill="none" ${SW}/>` + line(`M31 ${hy + 1}h2`);
  if (o.steth) h += line('M27 37q-2 12 5 12t5-12', '#555', 1.4) + ball(32, 51, 2, '#9aa3aa', {shine: 0});
  if (o.hold) h += o.hold;
  return h + '</g>'; };
/* حيوان رباعي من جانب */
const quad = (o = {}) => { const c = o.c || '#b98a5a', b = o.belly; let h = shadow(32, 57, 21, 3.4);
  const legs = (o.legs || [17, 24, 40, 47]).map(x => path(`M${x - 2.2} 40v15h4.4v-15z`, dk(c, .1), {lin: {x2: 1}}) + (o.hoof ? path(`M${x - 2.4} 53h4.8v3h-4.8z`, '#3a3330', {flat: 1}) : '')).join('');
  h += legs + (o.tail ? o.tail : line('M12 32q-6 4-4 12', dk(c, .2), 2));
  h += ell(31, 34, o.bw || 18, o.bh || 10, c, {});
  if (b) h += path('M18 39q13 6 26 0q-13 3-26 0z', b, {flat: 1});
  if (o.hump) h += path('M20 26q6-12 13 0', c, {});
  if (o.spots) h += o.spots;
  const nx = o.neck ? 46 : 47, ny = o.neck ? 14 : 26;
  if (o.neck) h += path('M42 30l3-16h6l-1 18z', c, {});
  h += ell(nx + 4, ny, o.hw || 8, o.hh || 7, o.hc || c, {});
  if (o.ears) h += o.ears; else h += path(`M${nx} ${ny - 5}l2-7 4 5z`, dk(c, .15), {});
  if (o.horns) h += line(`M${nx + 1} ${ny - 6}q-2-6 2-9M${nx + 5} ${ny - 6}q2-6 6-6`, '#d9c9a0', 2.2);
  if (o.mane) h += o.mane;
  h += `<circle cx="${nx + 6}" cy="${ny - 1.5}" r="1.4" fill="${INK}"/>` + (o.nose ? o.nose : `<circle cx="${nx + 11}" cy="${ny + 2}" r=".9" fill="${INK}"/>`);
  return h + (o.extra || ''); };
/* طائر */
const bird = (o = {}) => { const c = o.c || '#d9a03a'; let h = shadow(32, 57, 14, 3);
  if (!o.fly) h += line('M28 46v9M35 46v9M25 55h6M32 55h6', o.leg || '#e0902a', 1.6);
  h += path('M14 36q-4-8 4-10l10 6z', dk(c, .15), {}) + ell(32, 38, 15, 11, c, {});
  h += o.fly ? path('M24 32q6-20 20-18q-6 10-14 20z', lt(c, .2), {}) : path('M22 36q10-4 18 6q-12 4-18-6z', dk(c, .12), {});
  h += ball(44, 26, 8.5, o.hc || c, {shine: 0}) + `<circle cx="46" cy="24.5" r="1.6" fill="${INK}"/><circle cx="46.5" cy="24" r=".5" fill="#fff"/>`;
  h += o.beak || path('M51 25l9 3-9 3z', o.bc || '#e6962a', {flat: 1});
  return h + (o.extra || ''); };
const fish = (c = '#e58a3a', o = {}) => shadow(32, 57, 16, 2.8) + path('M10 32l-6-9v18z', dk(c, .1), {}) + ell(30, 32, 20, 11, c, {}) + path('M24 22q6-8 14 0z', dk(c, .15), {}) + `<circle cx="42" cy="29" r="2.2" fill="#fff" ${SW}/><circle cx="42.6" cy="29" r="1.1" fill="${INK}"/>` + line('M33 24q-4 8 0 16', dk(c, .3), .9) + (o.extra || '');
/* فاكهة كرويّة */
const fruit = (c, o = {}) => shadow(32, 57, 15, 3) + ball(32, 36, o.r || 17, c, {}) + (o.dent !== 0 ? line('M28 21q4 3 8 0', dk(c, .35), 1) : '') + line('M32 21q0-6 3-8', '#6b4a2a', 2) + (o.leaf !== 0 ? leaf(34, 15, 11, -20, o.lc) : '') + (o.extra || '');
/* يد مفتوحة */
const hand = (o = {}) => { const k = o.skin || SKIN; let h = '';
  h += path('M20 58v-8q-6-8-8-16q-1-4 3-4q3 0 5 6l2 5v-26q0-3 3-3t3 3v16v-20q0-3 3-3t3 3v20v-17q0-3 3-3t3 3v18v-12q0-3 3-3t3 3v20q0 10-6 16v6z', k, {cx: .4, cy: .3});
  return h + line('M27 40v-6M33 40v-6M39 40v-6', dk(k, .25), .7); };
/* ---------- قائمة الرسوم ---------- */
const P = {};
const def = (keys, f) => keys.split(' ').forEach(k => P[k] = f);
/* علامات ورموز */
def('✓ ✅ ✔', () => ball(32, 32, 24, '#3f9a5a') + line('M20 33l8 8 16-17', '#fff', 5));
def('✗ ❌ ✕ ✖ ✖️ 🚫 ⛔', () => ball(32, 32, 24, '#d0473b') + line('M22 22l20 20M42 22l-20 20', '#fff', 5));
def('★ ⭐ 🌟', () => path('M32 6l7.6 15.5 17 2.5-12.3 12 2.9 17L32 45l-15.2 8 2.9-17L7.4 24l17-2.5z', '#f2b632', {cx: .4, cy: .35}));
def('☆', () => path('M32 6l7.6 15.5 17 2.5-12.3 12 2.9 17L32 45l-15.2 8 2.9-17L7.4 24l17-2.5z', '#f4efe4', {flat: 1}));
def('✨ 💫', () => path('M24 8l4 12 12 4-12 4-4 12-4-12-12-4 12-4z', '#f2b632', {}) + path('M46 32l3 8 8 3-8 3-3 8-3-8-8-3 8-3z', '#f6cf62', {}));
def('❓', () => ball(32, 32, 24, '#3f7f8f') + T(32, 44, 34, '؟', '#fff'));
def('⚠️', () => path('M32 8l26 46h-52z', '#f2b632', {cx: .5}) + path('M30 24h4l-1 16h-2z', INK, {flat: 1}) + `<circle cx="32" cy="46" r="2.4" fill="${INK}"/>`);
def('➡️ ➡', () => path('M8 26h30v-10l20 16-20 16v-10h-30z', '#3f7f8f', {cx: .3}));
def('⬅️ ⬅', () => path('M56 26h-30v-10l-20 16 20 16v-10h30z', '#3f7f8f', {cx: .3}));
def('⬆️ ⬆', () => path('M26 56v-30h-10l16-20 16 20h-10v30z', '#3f7f8f', {cx: .3}));
def('⬇️ ⬇', () => path('M26 8v30h-10l16 20 16-20h-10v-30z', '#3f7f8f', {cx: .3}));
def('🔁 🔄 ♻️', () => line('M14 30a18 18 0 0 1 32-10', '#3f9a5a', 6) + path('M50 10v14h-14z', '#3f9a5a', {flat: 1}) + line('M50 34a18 18 0 0 1-32 10', '#3f9a5a', 6) + path('M14 54v-14h14z', '#3f9a5a', {flat: 1}));
def('🔀', () => line('M8 20h14l20 24h12M8 44h14l20-24h12', '#3f7f8f', 5) + path('M52 12l8 8-8 8zM52 36l8 8-8 8z', '#3f7f8f', {flat: 1}));
/* علامات التشغيل: بلون الزرّ نفسه لتُقرأ فوراً */
const flat = d => `<path d="${d}" fill="currentColor"/>`;
def('▶ ▶️', () => flat('M18 9.500q0-4 3.500-2l33 22q3.500 2.500 0 5l-33 22q-3.500 2-3.500-2z'));
def('⏺ ⏺️', () => `<circle cx="32" cy="32" r="19" fill="#d63a32"/><circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width="4"/>`);
def('⏹ ⏹️', () => flat('M17 13h30a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4h-30a4 4 0 0 1-4-4v-30a4 4 0 0 1 4-4z'));
def('⏩ ⏩️', () => flat('M8 14l22 18-22 18zM32 14l22 18-22 18z'));
def('↔️ ↔', () => path('M4 32l15-14v9h26v-9l15 14-15 14v-9h-26v9z', '#3f7f8f', {cx: .3}));
def('↕️ ↕', () => path('M32 4l14 15h-9v26h9l-14 15-14-15h9v-26h-9z', '#3f7f8f', {cx: .3}));
def('〰️ 〰', () => line('M5 32q7-22 13.500 0t13.500 0t13.500 0t13.500 0', '#3f78c4', 5.500));
def('◼️ ◼', () => box(12, 52, 32, 32, 12, '#3f4f5a'));
def('⌚ ⌚️', () => path('M24 4h16l2 14h-20zM22 46h20l-2 14h-16z', '#6b4a32', {}) + ball(32, 32, 18, '#d8b25a', {shine: 0}) + `<circle cx="32" cy="32" r="13.500" fill="#fffaf0"/>` + line('M32 24v8l6 4', INK, 2.400) + `<rect x="50" y="29.500" width="4.500" height="5" rx="1.500" fill="#a8822f"/>`);
def('🏮', () => line('M32 3v7', '#8a5b14', 2.400) + path('M22 10h20l4 7h-28z', '#c9962e', {}) + path('M18 17h28l3 30h-34z', '#f6c25a', {cx: .5, cy: .5}) + path('M32 24q8 9 8 15a8 8 0 0 1-16 0q0-6 8-15z', '#f0822e', {cy: .7}) + `<path d="M32 33q4 4 4 7a4 4 0 0 1-8 0q0-3 4-7z" fill="#fff3c0"/>` + line('M24.500 17l-2.500 30M39.500 17l2.500 30', '#8a5b14', 1.800) + path('M13 47h38l-4 8h-30z', '#c9962e', {}));
def('🐴', () => path('M23 5q-3 6-1 11M41 5q3 6 1 11', 'none', {}) + path('M20 18l-1-13 9 7zM44 18l1-13-9 7z', '#8a5a3a', {}) + path('M20 14q12-7 24 0q3 14-1 28q-2 15-11 15t-11-15q-4-14-1-28z', '#a06a42', {}) + path('M32 6q8 5 5 21l-5 5-5-5q-3-16 5-21z', '#3a2a20', {}) + ell(32, 50, 10, 8, '#d9b08c', {}) + `<ellipse cx="24" cy="28" rx="2.400" ry="3.300" fill="${INK}"/><ellipse cx="40" cy="28" rx="2.400" ry="3.300" fill="${INK}"/><circle cx="28" cy="49" r="1.500" fill="${INK}"/><circle cx="36" cy="49" r="1.500" fill="${INK}"/>` + line('M28 54q4 2.500 8 0', INK, 1.300));
def('🦚', () => shadow(32, 59, 12) + [-66, -44, -22, 0, 22, 44, 66].map(r => `<g transform="rotate(${r} 32 50)">` + ell(32, 21, 6.500, 17, '#2f9a7a', {}) + `<circle cx="32" cy="12" r="4.200" fill="#e3b451"/><circle cx="32" cy="12" r="2.500" fill="#2a5ab0"/></g>`).join('') + path('M32 24q6 2 5 10q7 6 5 15q-3 9-10 9t-10-9q-2-9 5-15q-1-8 5-10z', '#2a62c0', {}) + `<circle cx="30" cy="30" r="1.300" fill="#fff"/><circle cx="35" cy="30" r="1.300" fill="#fff"/>` + path('M30.500 33h4l-2 4z', '#e8a02f', {}) + line('M32 24v-6M32 24l-4-5M32 24l4-5', '#2a62c0', 1.200));
def('🐌', () => shadow(32, 55, 24) + path('M6 53q3-9 14-9h24q4-12 3-20q6-5 10 0q3 8-3 20q-3 9-12 9z', '#d9b27a', {}) + line('M49 23l-3-9M54 23l4-8', '#b98e52', 2) + `<circle cx="46" cy="13" r="2.300" fill="${INK}"/><circle cx="58.500" cy="14" r="2.300" fill="${INK}"/>` + ball(27, 33, 17, '#b5653a', {}) + line('M27 33q5-1 4 4q-3 6-9 2q-6-8 2-14q12-4 15 8q1 11-10 13', '#7a3d1e', 2.200));
def('🍑', () => fruit('#f4a06a') + line('M32 24q-5 12 0 26', '#d87a4a', 1.800));
def('🪰', () => shadow(32, 55, 14) + line('M22 34l-10-5M21 41l-11 3M42 34l10-5M43 41l11 3M25 48l-6 7M39 48l6 7', INK, 1.700) + ell(32, 40, 9.500, 13, '#4a5560', {}) + ell(20, 34, 6, 14, '#cfe3ee', {rot: 48}) + ell(44, 34, 6, 14, '#cfe3ee', {rot: -48}) + ball(32, 24, 8, '#3a434c', {shine: 0}) + ball(27, 22, 4.500, '#c4433a', {}) + ball(37, 22, 4.500, '#c4433a', {}));
def('🦴', () => shadow(32, 55, 20) + path('M18 40l20-20q-3-8 3-11t9 4q7-1 9 5t-8 9q-3 1-6 0l-20 20q3 8-3 11t-9-4q-7 1-9-5t8-9q3-1 6 0z', '#f2ead8', {}));
def('🎩', () => shadow(32, 56, 24) + path('M17 14q15-7 30 0l-2 32h-26z', '#2f3440', {}) + path('M18 36q14 6 28 0l-.600 9h-26.800z', '#b8342c', {}) + ell(32, 47, 26, 6.500, '#2f3440', {}) + path('M19 44q13 5 26 0v3q-13 5-26 0z', '#22262f', {flat: 1}) + ell(32, 13.500, 15, 3.200, '#4a5160', {}));
def('⏸ ⏸️ ❚', () => flat('M14 9h13v46h-13zM37 9h13v46h-13z'));
def('⛶', () => line('M10 22v-12h12M42 10h12v12M54 42v12h-12M22 54h-12v-12', '#3f7f8f', 4));
def('🔴', () => ball(32, 32, 20, '#d0473b')); def('🟢', () => ball(32, 32, 20, '#3f9a5a')); def('🔵', () => ball(32, 32, 20, '#3f78c4')); def('🟡', () => ball(32, 32, 20, '#f2c230'));
def('🟠', () => ball(32, 32, 20, '#e8862f')); def('🟣', () => ball(32, 32, 20, '#8a5ab5')); def('🟤', () => ball(32, 32, 20, '#8a5a3a')); def('⚪', () => ball(32, 32, 20, '#f4f1ea'));
def('🟦', () => box(14, 50, 30, 30, 12, '#3f78c4')); def('🟨', () => box(14, 50, 30, 30, 12, '#f2c230')); def('🟫', () => box(14, 50, 30, 30, 12, '#8a5a3a'));
def('⬛', () => box(14, 50, 30, 30, 12, '#3a3a40')); def('⬜', () => box(14, 50, 30, 30, 12, '#f4f1ea'));
def('🔺', () => path('M32 8l24 44h-48z', '#d0473b', {cx: .4}));
def('❤️ 💓 💞 💝 💚 🤍', k => { const c = {'💚': '#3f9a5a', '🤍': '#f4f1ea'}[k] || '#d9413b'; return path('M32 54C10 38 6 26 12 17s18-6 20 4c2-10 14-13 20-4s2 21-20 37z', c, {cx: .35, cy: .3}) + (k === '💝' ? line('M32 21v33M14 28h36', '#f2b632', 3) : '') + (k === '💞' ? path('M50 8c-4-6-12 0-6 6l6 6 6-6c4-6-2-12-6-6z', '#ef8fa0', {}) : ''); });
def('💔', () => path('M32 54C10 38 6 26 12 17s18-6 20 4l-4 9 7 6-5 8z', '#d9413b', {}) + path('M34 54l5-10-7-6 6-9 2-8c6-8 14-4 15 2s0 18-21 31z', '#c33a32', {}));
def('🔢', () => box(8, 52, 46, 38, 8, '#3f7f8f') + T(30, 42, 22, '١٢٣', '#fff'));
def('🔤', () => box(8, 52, 46, 38, 8, '#c94c3f') + T(30, 42, 22, 'أ ب', '#fff'));
def('🇮🇶', () => path('M8 14h46v12h-46z', '#ce1126', {flat: 1}) + path('M8 26h46v12h-46z', '#fff', {flat: 1}) + path('M8 38h46v12h-46z', '#111', {flat: 1}) + T(31, 35, 8, 'الله أكبر', '#007a3d') + `<rect x="8" y="14" width="46" height="36" fill="none" ${SW}/>` + line('M8 14v46', '#7a6a5a', 2.4));
def('🇬🇧', () => `<rect x="8" y="14" width="48" height="34" fill="#25408f" ${SW}/>` + line('M8 14l48 34M56 14l-48 34', '#fff', 6) + line('M8 14l48 34M56 14l-48 34', '#cf142b', 2) + line('M32 14v34M8 31h48', '#fff', 9) + line('M32 14v34M8 31h48', '#cf142b', 5));
/* طبيعة وجوّ */
def('☀️', () => Array.from({length: 12}, (_, i) => { const a = i * 30 * Math.PI / 180; return line(`M${32 + Math.cos(a) * 20} ${32 + Math.sin(a) * 20}L${32 + Math.cos(a) * 28} ${32 + Math.sin(a) * 28}`, '#f2a62a', 3.2); }).join('') + ball(32, 32, 15, '#f8c53a', {cx: .4}));
def('🌙', () => path('M40 8a24 24 0 1 0 16 38a19 19 0 1 1-16-38z', '#f2c94c', {cx: .4}));
def('🌕', () => ball(32, 32, 22, '#efe6c4', {}) + ball(24, 26, 4, '#d8cfa8', {shine: 0}) + ball(38, 38, 5, '#d8cfa8', {shine: 0}) + ball(40, 22, 2.6, '#d8cfa8', {shine: 0}));
def('🌑', () => ball(32, 32, 22, '#4a4f5a', {}));
def('🌒', () => ball(32, 32, 22, '#4a4f5a', {shine: 0}) + path('M32 10a22 22 0 0 1 0 44a14 22 0 0 0 0-44z', '#efe6c4', {flat: 1}));
def('🌓', () => ball(32, 32, 22, '#4a4f5a', {shine: 0}) + path('M32 10a22 22 0 0 1 0 44z', '#efe6c4', {flat: 1}));
def('☁️ 🌫️ 🌁', () => path('M14 46a10 10 0 0 1 2-20a13 13 0 0 1 24-5a11 11 0 0 1 12 25z', '#f4f6f8', {cx: .4, cy: .2}));
def('🌤️', () => P['☀️']().replace(/translate/g, 'translate') .slice(0) + path('M18 54a9 9 0 0 1 2-17a12 12 0 0 1 22-4a10 10 0 0 1 10 21z', '#f4f6f8', {cx: .4, cy: .2}));
def('🌧️ ☔', () => path('M14 38a10 10 0 0 1 2-20a13 13 0 0 1 24-5a11 11 0 0 1 12 25z', '#cfd8e0', {cx: .4, cy: .2}) + [18, 30, 42].map((x, i) => path(`M${x} ${44 + i % 2 * 4}q-3 6 0 8q3-2 0-8z`, '#4a9ad8', {flat: 1})).join(''));
def('⚡', () => path('M36 4l-20 32h14l-6 24 22-34h-14l8-22z', '#f2c230', {cx: .4}));
def('❄️', () => [0, 60, 120].map(a => `<g transform="rotate(${a} 32 32)">${line('M32 6v52M26 12l6 6 6-6M26 52l6-6 6 6', '#6fb3e0', 3)}</g>`).join(''));
def('🌈', () => ['#d0473b', '#e8862f', '#f2c230', '#3f9a5a', '#3f78c4', '#8a5ab5'].map((c, i) => line(`M${8 + i * 3} 50a${24 - i * 3} ${24 - i * 3} 0 0 1 ${48 - i * 6} 0`, c, 3.2)).join(''));
def('🌬️ 💨', () => line('M8 22h30a6 6 0 1 0-6-6M8 34h40a7 7 0 1 1-7 7M8 46h22', '#7fa9bf', 3.4));
def('🌪️ 🌀', () => line('M12 12h40M16 22h32M20 32h22M24 42h14M28 52h6', '#8a98a8', 4));
def('💧', () => shadow(32, 58, 10, 2.4) + path('M32 6C24 22 16 30 16 40a16 16 0 0 0 32 0c0-10-8-18-16-34z', '#4a9ad8', {cx: .35, cy: .55}));
def('🌊', () => path('M4 40q8-14 16-4t16-4t16-4t10 2v26h-58z', '#3f8fcf', {lin: {x2: 0, y2: 1}}) + line('M4 40q8-14 16-4t16-4t16-4', '#fff', 2.4) + path('M12 34q2-12 14-12q-6 4-6 12z', '#bfe0f2', {}));
def('🫧', () => ball(26, 36, 14, '#cfe8f6', {}) + ball(46, 20, 8, '#cfe8f6', {}) + ball(46, 46, 5, '#cfe8f6', {}));
def('🔥', () => shadow(32, 58, 12, 2.6) + path('M32 4c4 12 18 18 18 34a18 18 0 0 1-36 0c0-8 4-12 8-16c0 6 2 9 5 10c-2-10 1-20 5-28z', '#e8622a', {cx: .5, cy: .8}) + path('M32 30c3 6 9 9 9 16a9 9 0 0 1-18 0c0-5 4-8 9-16z', '#f8c53a', {cx: .5, cy: .7}));
def('♨️', () => P['🔥']());
def('🕯️', () => shadow(32, 58, 12, 2.6) + cyl(32, 56, 9, 28, '#f4e6b0') + line('M32 28v-5', INK, 1.2) + path('M32 8c3 6 5 9 5 12a5 5 0 0 1-10 0c0-3 2-6 5-12z', '#f2a62a', {cx: .5, cy: .7}));
def('🪨', () => shadow(32, 56, 22, 3.6) + path('M10 52l4-16 12-12 16 2 12 14 2 12z', '#9a948a', {cx: .35, cy: .25}) + line('M26 24l4 12 14 4M30 36l-14 0', dk('#9a948a', .3), .8));
def('⛰️ 🏔️', k => shadow(32, 56, 26, 3.4) + path('M4 54l20-36 10 14 8-10 18 32z', '#8a8578', {cx: .35, cy: .25}) + path(k === '🏔️' ? 'M24 18l7 12-4-2-3 4-3-4-4 3z' : 'M24 18l5 9-3-1-2 3-2-3-3 2z', '#fff', {flat: 1}));
def('🌋', () => shadow(32, 56, 26, 3.4) + path('M4 54l16-28h22l18 28z', '#7a6a5a', {cx: .35, cy: .25}) + path('M22 26q10-6 20 0', '#e8622a', {flat: 1}) + path('M26 24q-4-12 6-18q8 8 4 18z', '#e8622a', {cx: .5, cy: .8}) + path('M44 30l-6 14l-4-10z', '#e8622a', {flat: 1}));
def('🏜️', () => path('M2 52q14-14 30-6t30-6v18h-60z', '#e3c07a', {lin: {x2: 0, y2: 1}}) + P['🌵']().replace('<ellipse','<ellipse opacity="0"').replace(/^/, '<g transform="translate(22 6) scale(.6)">') + '</g>' + ball(16, 16, 7, '#f8c53a'));
def('🏖️ 🏝️', () => path('M2 46q30-10 60 0v14h-60z', '#e8d29a', {lin: {x2: 0, y2: 1}}) + path('M2 48q10-4 20 0', '#3f8fcf', {flat: 1}) + line('M40 48q-4-18 2-32', '#8a5a3a', 3) + leaf(42, 16, 16, 200) + leaf(42, 16, 16, -20) + leaf(42, 16, 14, -70) + leaf(42, 16, 14, 250));
def('🏞️', () => path('M2 56v-16l16-20 14 18 10-10 20 28z', '#7aa95a', {cx: .4}) + path('M20 56q10-10 24-14l10 14z', '#4a9ad8', {flat: 1}));
def('🌍 🗺️ 🧭', k => k === '🧭' ? shadow() + ball(32, 32, 22, '#c9a86a') + ball(32, 32, 17, '#f7f3ea', {shine: 0}) + path('M32 16l5 16h-10z', '#d0473b', {flat: 1}) + path('M32 48l5-16h-10z', '#3f7f8f', {flat: 1}) + T(32, 13, 7, 'ش', INK) :
  ball(32, 32, 24, '#3f8fcf') + path('M18 18q6-6 12 0q4 6-2 10q-8 2-6 10q-6 2-8-6q-2-8 4-14zM36 34q8-4 12 4q2 8-6 12q-4-4-6-16z', '#6cab4a', {flat: 1}));
def('🌳 🌲 🌴 🎋', k => { if (k === '🌴') return P['🏖️']().replace(/<path d="M2 46[^>]*>|<path d="M2 48[^>]*>/g, ''); const c = k === '🌲' ? '#3f7f4a' : '#5f9e3e';
  return shadow(32, 58, 16, 3) + path('M29 58v-18h6v18z', '#8a5a3a', {lin: {x2: 1}}) + (k === '🌲' ? path('M32 4l16 22h-8l12 16h-40l12-16h-8z', c, {cx: .35}) : ball(22, 32, 12, c, {shine: 0}) + ball(42, 32, 12, c, {shine: 0}) + ball(32, 20, 15, lt(c, .1), {})); });
def('🌱 🪴', k => (k === '🪴' ? shadow() + path('M20 40h24l-3 18h-18z', '#c9693a', {lin: {x2: 1}}) + path('M18 36h28v5h-28z', '#d87a4a', {flat: 1}) : shadow(32, 56, 14, 3) + path('M16 52q16-8 32 0v4h-32z', '#7a5a3a', {flat: 1})) + line('M32 40v-14', '#4f8e33', 2.4) + leaf(32, 28, 15, -150) + leaf(32, 26, 15, -30));
def('🌿 🍃 🍂', k => { const c = k === '🍂' ? '#d98a2a' : '#5f9e3e'; return leaf(10, 54, 30, -50, c) + leaf(22, 46, 26, -10, k === '🍂' ? '#c9693a' : '#4f8e33'); });
def('🌾', () => [24, 32, 40].map((x, i) => line(`M${x} 58q${i - 1} -20 ${(i - 1) * 6} -30`, '#c9a040', 1.6) + Array.from({length: 5}, (_, j) => ell(x + (i - 1) * 6 + (j % 2 ? 3 : -3) * .7, 28 - j * 5 + 4, 2.4, 4.4, '#e0b84a', {rot: j % 2 ? 30 : -30})).join('')).join(''));
def('🌸 🌷 🌻 🌹 🌼 💐 🪷', k => { const c = {'🌻': '#f2b632', '🌹': '#c92f3a', '🌼': '#f6dc5a', '🪷': '#ef9fb8', '🌷': '#e8504a'}[k] || '#ef8fb0';
  let h = shadow(32, 58, 10, 2.4) + line('M32 58v-26', '#4f8e33', 2.4) + leaf(32, 48, 12, -30) + leaf(32, 44, 12, -150);
  if (k === '🌷' || k === '🌹') return h + path('M22 14q0 18 10 20q10-2 10-20l-5 5-5-8-5 8z', c, {cx: .4});
  return h + Array.from({length: 6}, (_, i) => `<g transform="rotate(${i * 60} 32 22)">${ell(32, 12, 5, 9, c, {})}</g>`).join('') + ball(32, 22, 6, k === '🌻' ? '#6b4a2a' : '#f2b632'); });
def('🌵', () => shadow(32, 58, 12, 3) + line('M32 56v-44M22 36v-10q0-4 4-4h6M42 32v-8q0-4-4-4h-6', '#4f8e33', 7) + line('M32 56v-44', lt('#4f8e33', .3), 1.4));
def('🍄', () => shadow(32, 58, 12, 2.6) + path('M26 56v-18h12v18z', '#f4efe4', {}) + path('M8 38q0-26 24-26t24 26z', '#d0473b', {cx: .4}) + ball(22, 26, 3.4, '#fff', {shine: 0}) + ball(38, 22, 3, '#fff', {shine: 0}) + ball(44, 32, 2.6, '#fff', {shine: 0}));
def('🌰', () => shadow() + path('M14 34q0-20 18-20t18 20q0 20-18 22q-18-2-18-22z', '#8a5a3a', {}) + path('M14 30q18-8 36 0q0-14-18-14t-18 14z', '#c9a86a', {flat: 1}));
/* فواكه وخضار وطعام */
def('🍎', () => fruit('#d63a32')); def('🍏', () => fruit('#8cc04a')); def('🍊', () => fruit('#f0922a', {dent: 0})); def('🍋', () => shadow() + ell(32, 36, 20, 14, '#f4d03a', {}) + leaf(36, 22, 10, -30));
def('🍒', () => shadow() + ball(22, 44, 9, '#c92f3a') + ball(42, 46, 9, '#c92f3a') + line('M22 35q6-20 16-26M42 37q0-18-4-28', '#5a7a2a', 1.6) + leaf(38, 9, 12, 10));
def('🍇', () => shadow() + [[26, 24], [38, 24], [20, 34], [32, 34], [44, 34], [26, 44], [38, 44], [32, 53]].map(([x, y]) => ball(x, y, 7, '#7a4a9a')).join('') + line('M32 18v-8', '#6b4a2a', 2) + leaf(32, 12, 12, -20));
def('🍓', () => shadow() + path('M16 24q16-8 32 0q0 22-16 32q-16-10-16-32z', '#d9413b', {}) + Array.from({length: 9}, (_, i) => `<ellipse cx="${22 + (i % 3) * 10}" cy="${30 + Math.floor(i / 3) * 8}" rx="1" ry="1.5" fill="#f6dc5a"/>`).join('') + path('M20 22l6-6 6 4 6-4 6 6-12 4z', '#4f8e33', {flat: 1}));
def('🍌', () => shadow() + path('M10 26q6 26 32 26q12 0 14-6q-24 2-34-24z', '#f2cf3a', {}) + line('M10 26l-2-4', '#6b4a2a', 2.4));
def('🍉', () => shadow() + path('M6 26a26 26 0 0 0 52 0z', '#3f8a3a', {flat: 1}) + path('M10 26a22 22 0 0 0 44 0z', '#e8504a', {flat: 1}) + [18, 26, 34, 42, 30, 22, 38].map((x, i) => `<ellipse cx="${x}" cy="${32 + i % 3 * 5}" rx="1.2" ry="2" fill="${INK}"/>`).join(''));
def('🍅', () => fruit('#e0402f', {leaf: 0, dent: 0, extra: path('M24 20l8 3 8-3-4 5h-8z', '#4f8e33', {flat: 1})}));
def('🥕', () => path('M44 10q4 4 0 8M48 14q4 0 6-4M40 12q0-6 4-8', '#4f8e33', {flat: 1}) + line('M46 16l6-8M46 16l8-2M46 16l-2-8', '#4f8e33', 2.4) + path('M48 18l-38 38q-4-2-2-6l30-38q6-2 10 6z', '#ec8a2a', {}) + line('M30 30l4 2M22 40l4 2M38 24l3 2', dk('#ec8a2a', .3), 1));
def('🥒', () => shadow() + ell(32, 34, 24, 9, '#4f8e33', {rot: -30}) + [0, 1, 2, 3].map(i => `<circle cx="${20 + i * 8}" cy="${42 - i * 5}" r=".9" fill="#d8eec0"/>`).join(''));
def('🥦 🥬', () => shadow() + path('M28 56l2-20h6l2 20z', '#8cc04a', {}) + ball(22, 30, 10, '#3f8a3a') + ball(42, 30, 10, '#3f8a3a') + ball(32, 22, 12, '#4f9a3a'));
def('🫒', () => shadow() + ell(26, 38, 10, 13, '#6a7a2a', {}) + ell(42, 34, 10, 13, '#3a3a2a', {}) + leaf(30, 18, 16, -10));
def('🥔 🍠', k => shadow() + path('M10 36q0-14 22-14t22 14q0 16-22 16t-22-16z', k === '🍠' ? '#b85a4a' : '#c9a06a', {}) + `<circle cx="24" cy="34" r="1" fill="#6b4a2a"/><circle cx="38" cy="40" r="1" fill="#6b4a2a"/>`);
def('🍆', () => shadow() + path('M44 16q8 6 2 22q-8 20-26 18q-10-4-4-16q10-10 14-22z', '#6a3a8a', {}) + path('M40 14l8-6 4 6-6 4z', '#4f8e33', {flat: 1}));
def('🫘', () => shadow() + [[22, 36], [36, 30], [40, 44], [26, 48]].map(([x, y]) => ell(x, y, 8, 5.5, '#8a3a2a', {rot: 30})).join(''));
def('🍞', () => shadow() + path('M10 54v-22q-4-14 12-16h20q16 2 12 16v22z', '#d9a05a', {cx: .4}) + path('M14 30q18-10 36 0', 'none') + line('M22 26l4 6M32 24l4 6M42 26l4 6', dk('#d9a05a', .3), 1.4));
def('🥖', () => P['🍞']());
def('🥚 🐣', k => shadow(32, 58, 12, 2.6) + (k === '🐣' ? path('M14 38l5 4 5-6 5 6 5-6 5 6 5-6 6 4v4q0 14-18 14t-18-14z', '#f4ecdc', {}) + ball(32, 30, 11, '#f6d43a') + `<circle cx="36" cy="28" r="1.4" fill="${INK}"/>` + path('M41 30l6 2-6 2z', '#e6962a', {flat: 1}) : path('M32 8q16 0 16 28q0 20-16 20t-16-20q0-28 16-28z', '#f4ecdc', {})));
def('🥛 🍼', k => shadow(32, 58, 12, 2.6) + cyl(32, 56, 11, 38, '#f7f7f4', {top: '#ffffff'}) + (k === '🍼' ? path('M27 18h10l-2-8h-6z', '#e8a7b5', {}) : ''));
def('☕ 🍵', () => shadow() + path('M14 26h30v18q0 10-15 10t-15-10z', '#f4f1ea', {lin: {x2: 1}}) + `<ellipse cx="29" cy="26" rx="15" ry="4" fill="#6b4a2a" ${SW}/>` + line('M44 30q10 0 8 8t-9 6', INK, 2) + line('M24 18q-3-4 0-8M32 18q-3-4 0-8', '#9aa', 1.4));
def('🧃 🥤 🧋', () => shadow() + box(18, 56, 22, 36, 10, '#3fa0c8') + line('M34 18l2-12', '#e8504a', 2.4) + path('M22 34h14v8h-14z', '#f8c53a', {flat: 1}));
def('🍯', () => shadow() + path('M16 24h32v22q0 10-16 10t-16-10z', '#e8a02a', {lin: {x2: 1}}) + path('M14 18h36v6h-36z', '#8a5a3a', {}) + T(32, 42, 9, 'عسل', '#7a4a1a'));
def('🧂', () => shadow() + path('M20 56l2-30q0-12 10-12t10 12l2 30z', '#f4f1ea', {lin: {x2: 1}}) + path('M22 22q10-10 20 0z', '#c9cdd0', {}) + `<circle cx="29" cy="16" r="1" fill="${INK}"/><circle cx="35" cy="16" r="1" fill="${INK}"/>`);
def('🍬 🍭', k => k === '🍭' ? line('M32 34v26', '#f4f1ea', 3) + ball(32, 22, 16, '#ef8fb0') + line('M32 22m-10 0a10 10 0 1 0 10-10', '#fff', 3) : path('M8 24l10 8-10 8zM56 24l-10 8 10 8z', '#ef8fb0', {}) + ell(32, 32, 15, 11, '#e8504a', {}));
def('🍫', () => shadow() + box(12, 54, 34, 30, 6, '#6b3a22') + line('M24 54v-30M35 54v-30M12 44h34M12 34h34', dk('#6b3a22', .3), 1));
def('🍪', () => shadow() + ball(32, 32, 22, '#d9a05a') + [[24, 24], [38, 26], [28, 38], [42, 40], [20, 36]].map(([x, y]) => ell(x, y, 2.4, 2, '#5a3a22', {flat: 1})).join(''));
def('🧁', () => shadow() + path('M16 34h32l-5 22h-22z', '#e8a7b5', {lin: {x2: 1}}) + path('M14 34q0-16 18-16t18 16z', '#fbe8ee', {}) + ball(32, 16, 4, '#d63a32'));
def('🍦', () => path('M22 30h20l-10 28z', '#d9a05a', {}) + ball(32, 24, 11, '#fbf3e6'));
def('🧀', () => shadow() + path('M8 46l40-18 10 8v14h-50z', '#f2c94c', {}) + path('M8 46l40-18 10 8z', '#f8dc7a', {flat: 1}) + `<circle cx="22" cy="50" r="2.6" fill="#d9a520"/><circle cx="40" cy="46" r="2" fill="#d9a520"/>`);
def('🥩 🍖 🍗', k => shadow() + path('M10 36q0-16 20-16q18 0 18 14q0 16-18 18q-20 0-20-16z', k === '🍗' ? '#c97a3a' : '#c9504a', {}) + (k === '🥩' ? path('M22 34q8-6 16 0', 'none') + line('M20 36q10-6 20 0', '#f4ccc4', 2) : line('M44 40l10 10', '#f4efe4', 5) + ball(55, 50, 3.4, '#f4efe4', {shine: 0}) + ball(52, 54, 3.4, '#f4efe4', {shine: 0})));
def('🍚 🥣 🥗 🍽️', k => shadow(32, 56, 22, 3.6) + path('M8 34h48q-2 20-24 20t-24-20z', k === '🍽️' ? '#f4f1ea' : '#e8e2d4', {lin: {x2: 1}}) + `<ellipse cx="32" cy="34" rx="24" ry="6" fill="${k === '🥗' ? '#6cab4a' : k === '🥣' ? '#e8c88a' : '#fbfaf6'}" ${SW}/>` + (k === '🥗' ? ball(26, 30, 3.4, '#e0402f') + ball(38, 31, 3, '#ec8a2a') : '') + (k === '🍽️' ? line('M4 22v30M60 22v30M2 22v8q2 4 4 0', '#9aa3aa', 2) : ''));
def('🍳', () => shadow() + ell(28, 36, 22, 10, '#3a3a40', {}) + line('M48 36h14', '#3a3a40', 4) + path('M18 34q4-8 12-4q8-2 8 6q-2 6-10 4q-10 2-10-6z', '#fff', {flat: 1}) + ball(28, 34, 4.4, '#f6b42a'));
def('🍟', () => shadow() + [20, 26, 32, 38, 44].map((x, i) => path(`M${x - 2} 34v${-18 + i % 2 * 4}h4v${18 - i % 2 * 4}z`, '#f6cf5a', {flat: 1})).join('') + path('M14 30h36l-4 26h-28z', '#d0473b', {}));
def('🫕 🫙 🏺 🪣', k => shadow() + (k === '🪣' ? path('M14 22h36l-4 34h-28z', '#3f8fcf', {lin: {x2: 1}}) + line('M14 22q18-20 36 0', '#555', 2) : path('M22 14h20v6q10 6 10 18q0 18-20 18t-20-18q0-12 10-18z', k === '🏺' ? '#c9693a' : k === '🫙' ? '#cfe8f0' : '#8a5a3a', {lin: {x2: 1}})));
def('🧈', () => shadow() + box(12, 50, 32, 14, 14, '#f6dc7a'));
def('🥜', () => P['🌰']());
/* حيوانات */
def('🐄 🐮 🐂', k => quad({c: '#f4f1ea', b: 0, hoof: 1, horns: k === '🐂', spots: ell(26, 31, 6, 4, '#3a3330', {flat: 1}) + ell(38, 36, 4, 3, '#3a3330', {flat: 1}), nose: ell(57, 29, 4, 3, '#efb3a8', {})}));
def('🐑', () => quad({c: '#f2ede2', hc: '#3a3330', bw: 19, bh: 12, hoof: 1, extra: [18, 26, 34, 42].map(x => ball(x, 26, 5, '#f7f3ea', {shine: 0})).join('')}));
def('🐐', () => quad({c: '#d9cdb5', hoof: 1, horns: 1}));
def('🐪 🐫', () => quad({c: '#d0a76a', neck: 1, hump: 1, legs: [18, 24, 38, 44]}));
def('🫏', () => quad({c: '#8a8278', hoof: 1, ears: path('M48 18l-2-12 5 10zM52 18l2-12 2 12z', '#8a8278', {}), nose: ell(57, 29, 3.4, 3, '#c9bfb0', {})}));
def('🐎', () => quad({c: '#8a5a3a', hoof: 1, neck: 1, mane: path('M43 14q-2 10 0 18l-4-2q-2-8 1-16z', '#3a2a20', {flat: 1}), tail: path('M13 30q-8 6-6 18q2-8 8-12z', '#3a2a20', {flat: 1})}));
def('🦌', () => quad({c: '#b9825a', neck: 1, hoof: 1, horns: 1, spots: `<circle cx="24" cy="30" r="1.4" fill="#f4e6d4"/><circle cx="32" cy="28" r="1.4" fill="#f4e6d4"/><circle cx="38" cy="32" r="1.4" fill="#f4e6d4"/>`}));
def('🐘', () => quad({c: '#9aa0a6', bw: 20, bh: 13, legs: [16, 24, 38, 46], hw: 11, hh: 10, ears: ell(46, 26, 7, 10, '#8a9096', {}), nose: line('M59 30q4 10-2 18', '#9aa0a6', 5)}));
def('🦁 🐯', k => quad({c: k === '🐯' ? '#e8862f' : '#d9a03a', mane: k === '🦁' ? ball(51, 26, 12, '#9a5a22', {shine: 0}) + ell(51, 26, 8, 7, '#d9a03a', {}) + `<circle cx="53" cy="24" r="1.4" fill="${INK}"/>` : '', spots: k === '🐯' ? line('M24 26v8M30 25v9M36 26v8', '#3a2a20', 1.8) : '', tail: line('M13 30q-8 0-6 12', '#9a5a22', 2)}));
def('🐻', () => quad({c: '#7a5a3a', bw: 19, bh: 13, ears: ball(47, 19, 3, '#7a5a3a', {shine: 0}) + ball(54, 19, 3, '#7a5a3a', {shine: 0}), nose: ell(57, 28, 3, 2.4, '#3a2a20', {flat: 1})}));
def('🐺 🦊 🐕', k => quad({c: {'🐺': '#8a8a90', '🦊': '#e0782a', '🐕': '#c9a06a'}[k], bh: 8, ears: path('M47 20l1-8 4 6zM53 20l3-8 2 8z', {'🐺': '#8a8a90', '🦊': '#e0782a', '🐕': '#a87a4a'}[k], {}), tail: path('M13 30q-10-2-8 10q4-6 9-6z', {'🐺': '#8a8a90', '🦊': '#e0782a', '🐕': '#c9a06a'}[k], {})}));
def('🐈 🐱', () => quad({c: '#e8a050', bh: 8, bw: 15, ears: path('M47 20l1-8 4 6zM53 20l3-8 2 8z', '#e8a050', {}), tail: line('M14 32q-8-4-4-16', '#e8a050', 3), spots: line('M26 27v6M32 26v7', '#b9702a', 1.6)}));
def('🐇', () => quad({c: '#efe8de', bw: 14, bh: 11, legs: [22, 26, 38, 42], ears: ell(48, 10, 2.6, 9, '#efe8de', {}) + ell(53, 10, 2.6, 9, '#efe8de', {}), tail: ball(15, 32, 4, '#fff', {shine: 0})}));
def('🐭', () => quad({c: '#a8a4a0', bw: 13, bh: 9, legs: [24, 28, 36, 40], ears: ball(48, 18, 4, '#e8b4b0'), tail: line('M18 34q-10 4-12-6', '#e8b4b0', 1.4)}));
def('🐿️', () => quad({c: '#b9702a', bw: 12, bh: 10, legs: [26, 30, 36, 40], tail: path('M20 34q-16-4-10-26q8 6 4 16q4 4 8 6z', '#c9803a', {})}));
def('🐒', () => quad({c: '#8a5a3a', bw: 13, ears: ball(46, 26, 3, '#e0b08a', {shine: 0}), tail: line('M18 34q-12 0-8-16q4-4 6 2', '#8a5a3a', 2.4), nose: ell(55, 28, 4, 3.4, '#e0b08a', {})}));
def('🦍', () => P['🐒']());
def('🦘', () => quad({c: '#c9864a', legs: [30, 36], tail: line('M14 38q-6 10-10 16', '#c9864a', 4), ears: ell(49, 16, 2.4, 6, '#c9864a', {})}));
def('🐢', () => shadow() + path('M10 44q0-22 22-22t22 22z', '#5a8a3a', {}) + path('M18 34l8-6h12l8 6-8 6h-12z', '#7aaa4a', {flat: 1}) + ell(54, 42, 7, 5, '#8aae6a', {}) + `<circle cx="57" cy="40" r="1.2" fill="${INK}"/>` + [16, 44].map(x => ell(x, 48, 4, 3, '#8aae6a', {})).join(''));
def('🐍', () => shadow() + line('M8 50q12 0 12-10t12-10t12 10t12-6', '#5a9a3a', 7) + ell(54, 32, 5, 4, '#5a9a3a', {}) + line('M58 32l4-1M58 32l4 2', '#d0473b', 1));
def('🦎', () => shadow() + line('M6 46q10-8 22-6t26-8', '#6aaa3a', 6) + line('M20 44l-4 8M24 40l2-8M40 36l-4 8M44 34l4-8', '#6aaa3a', 2.4) + ell(56, 30, 5, 3.4, '#6aaa3a', {}));
def('🐊', () => shadow() + line('M4 44h44', '#4a7a3a', 8) + path('M44 40h18q0 6-18 8z', '#4a7a3a', {}) + line('M10 40l2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3', '#3a6a2a', 1.4));
def('🐸', () => shadow() + ell(32, 40, 18, 13, '#5aaa3a', {}) + ball(23, 26, 6, '#5aaa3a') + ball(41, 26, 6, '#5aaa3a') + `<circle cx="23" cy="26" r="2.4" fill="${INK}"/><circle cx="41" cy="26" r="2.4" fill="${INK}"/>` + line('M24 42q8 5 16 0', INK, 1.4));
def('🐟 🐠', k => fish(k === '🐠' ? '#f0922a' : '#6fa0c8', {extra: k === '🐠' ? line('M26 23v18M34 22v20', '#fff', 2.4) : ''}));
def('🐋 🐬 🦈', k => shadow() + path('M4 30l6 6-6 6M10 36q10-16 30-14q16 2 20 14q-8 8-26 6q-18-2-24-6z', {'🐋': '#4a6a9a', '🐬': '#7aa0c0', '🦈': '#8a98a8'}[k], {}) + path('M30 22l6-10 4 10z', {'🐋': '#4a6a9a', '🐬': '#7aa0c0', '🦈': '#8a98a8'}[k], {}) + `<circle cx="48" cy="32" r="1.4" fill="${INK}"/>` + (k === '🐋' ? line('M40 20q0-8-4-10M40 20q0-8 4-10', '#6fb3e0', 1.6) : ''));
def('🐙', () => shadow() + Array.from({length: 6}, (_, i) => line(`M${18 + i * 5.6} 38q${i % 2 ? 4 : -4} 10 ${i % 2 ? -2 : 2} 16`, '#b85a8a', 4)).join('') + ball(32, 26, 16, '#c96a9a') + `<circle cx="26" cy="28" r="2" fill="${INK}"/><circle cx="38" cy="28" r="2" fill="${INK}"/>`);
def('🦀', () => shadow() + ell(32, 38, 16, 10, '#d0473b', {}) + line('M18 40l-8 8M18 36l-10 2M46 40l8 8M46 36l10 2', '#d0473b', 2.4) + ball(12, 22, 6, '#d0473b') + ball(52, 22, 6, '#d0473b') + line('M18 32l-4-6M46 32l4-6', '#d0473b', 2.4));
def('🐚', () => shadow() + path('M10 50q-2-22 22-30q14 4 20 30z', '#f2d6c4', {}) + line('M20 50l6-26M30 50l2-28M40 50l-2-26', dk('#f2d6c4', .3), 1));
def('🐜 🐞 🪲 🦗 🐝 🦋 🕸️ 🦠', k => {
  if (k === '🦋') return ell(22, 24, 12, 10, '#e8862f', {rot: -20}) + ell(42, 24, 12, 10, '#e8862f', {rot: 20}) + ell(24, 42, 9, 8, '#f2b632', {rot: 20}) + ell(40, 42, 9, 8, '#f2b632', {rot: -20}) + ell(32, 32, 2.6, 14, '#3a2a20', {}) + line('M32 18l-4-8M32 18l4-8', INK, 1.2);
  if (k === '🕸️') return [0, 45, 90, 135].map(a => line(`M32 32l${Math.cos(a * Math.PI / 180) * 26} ${Math.sin(a * Math.PI / 180) * 26}M32 32l${-Math.cos(a * Math.PI / 180) * 26} ${-Math.sin(a * Math.PI / 180) * 26}`, '#8a98a8', 1)).join('') + [8, 15, 22].map(r => `<circle cx="32" cy="32" r="${r}" fill="none" stroke="#8a98a8" stroke-width="1"/>`).join('') + ball(40, 24, 4, '#2d2a26', {shine: 0});
  if (k === '🦠') return ball(32, 32, 16, '#6aaa5a') + Array.from({length: 8}, (_, i) => { const a = i * 45 * Math.PI / 180; return line(`M${32 + Math.cos(a) * 16} ${32 + Math.sin(a) * 16}l${Math.cos(a) * 7} ${Math.sin(a) * 7}`, '#4a8a3a', 2) + ball(32 + Math.cos(a) * 24, 32 + Math.sin(a) * 24, 2.4, '#4a8a3a', {shine: 0}); }).join('') + ball(28, 30, 3, '#4a8a3a', {shine: 0});
  const c = {'🐜': '#3a2a20', '🐞': '#d0473b', '🪲': '#2a5a4a', '🦗': '#6aaa3a', '🐝': '#f2b632'}[k];
  let h = shadow(32, 54, 16, 2.6) + line('M22 40l-8 10M30 42l-4 10M38 42l4 10M44 40l8 10', INK, 1.4);
  if (k === '🐜') return h + ball(18, 36, 6, c) + ball(31, 36, 5, c) + ball(46, 34, 9, c) + line('M14 32l-6-8M18 30l-2-10', INK, 1.2);
  h += ell(32, 36, 16, 12, c, {}) + ball(50, 34, 7, '#2d2a26', {shine: 0});
  if (k === '🐞') h += line('M32 24v24', INK, 1.2) + [[25, 32], [39, 32], [26, 42], [38, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${INK}"/>`).join('');
  if (k === '🐝') h += line('M26 25v22M34 24v24', INK, 3) + ell(28, 20, 9, 6, '#dff1fa', {rot: -20});
  return h; });
def('🐔 🐓', k => bird({c: '#f4efe4', extra: path('M42 17l2-6 3 5 3-5 2 6z', '#d0473b', {flat: 1}) + path('M50 30l2 5-4-1z', '#d0473b', {flat: 1})}));
def('🐥 🐤', () => bird({c: '#f6d43a'}));
def('🦆', () => bird({c: '#f4efe4', hc: '#3f8a5a', bc: '#e8a02a', beak: path('M51 25h9q0 5-9 4z', '#e8a02a', {flat: 1})}));
def('🕊️', () => bird({c: '#f7f7f4', fly: 1, extra: leaf(56, 26, 8, 30)}));
def('🐦', () => bird({c: '#5a8ad0'}));
def('🦜', () => bird({c: '#3fa04a', hc: '#d0473b', bc: '#2d2a26'}));
def('🦅', () => bird({c: '#7a5a3a', hc: '#f4f1ea', fly: 1, bc: '#f2b632'}));
def('🦉', () => shadow() + ell(32, 38, 16, 18, '#8a6a4a', {}) + ball(25, 28, 7, '#f4efe4', {shine: 0}) + ball(39, 28, 7, '#f4efe4', {shine: 0}) + `<circle cx="25" cy="28" r="3" fill="${INK}"/><circle cx="39" cy="28" r="3" fill="${INK}"/>` + path('M30 32l2 5 2-5z', '#e8a02a', {flat: 1}) + path('M18 22l4-8 4 6zM46 22l-4-8-4 6z', '#8a6a4a', {flat: 1}));
def('🐧', () => shadow() + ell(32, 36, 15, 20, '#2d2a26', {}) + ell(32, 40, 10, 15, '#f7f7f4', {flat: 1}) + `<circle cx="28" cy="24" r="1.6" fill="#fff"/><circle cx="36" cy="24" r="1.6" fill="#fff"/>` + path('M29 28h6l-3 4z', '#f2a62a', {flat: 1}));
def('🪶', () => path('M14 56q4-30 36-48q-4 30-36 48z', '#c9d8e8', {}) + line('M14 56q14-20 36-48', '#7a8a9a', 1.2));
/* الإنسان وجسمه */
def('👦 🧒', () => person({cloth: '#3f78c4'})); def('👧', () => person({cloth: '#d86a8a', head: 'girl'})); def('👶 🧸', k => k === '🧸' ? shadow() + ball(32, 42, 14, '#c9864a') + ball(32, 22, 11, '#c9864a') + ball(23, 13, 4, '#c9864a') + ball(41, 13, 4, '#c9864a') + ell(32, 26, 5, 3.4, '#f0d2a8', {}) + `<circle cx="28" cy="20" r="1.3" fill="${INK}"/><circle cx="36" cy="20" r="1.3" fill="${INK}"/>` : person({cloth: '#f4d6a0', head: 'baby', small: 1}));
def('👨 🧑 👤 🧍', () => person({cloth: '#4a6a7a', thobe: 0})); def('👩 🧕', () => person({head: 'hijab', cloth: '#6d5a8a'}));
def('🧔', () => person({head: 'ghutra', cloth: '#f4f1ea', thobe: 1, beard: '#3a2a20'})); def('👴 🧓', () => person({head: 'ghutra', cloth: '#d8d0c0', thobe: 1, beard: '#e8e6e0', glasses: 1}));
def('🧑‍⚕️ 🩺', k => k === '🩺' ? line('M18 10v16q0 12 14 12t14-12v-16', '#555', 3) + line('M32 38v8q0 8 8 8h4', '#555', 3) + ball(48, 54, 6, '#9aa3aa') : person({cloth: '#f7f7f4', steth: 1}));
def('👥', () => `<g transform="translate(-10 0) scale(.9)">${person({cloth: '#3f78c4'})}</g><g transform="translate(16 4) scale(.85)">${person({head: 'hijab', cloth: '#6d5a8a'})}</g>`);
def('💂 👮', () => person({head: 'cap', capc: '#2d4a6a', cloth: '#2d4a6a'}));
def('👼 🙆 🧘 🙇 🙏', k => person({cloth: '#3f7f8f', arms: k === '🙆' ? 'up' : 'pray'}));
def('🏃 🚶 🤸 🚴 🏊 🏋️ ⛸️', k => { const c = '#3f78c4';
  if (k === '🚴') return shadow() + `<circle cx="16" cy="46" r="10" fill="none" ${SW} stroke-width="2"/><circle cx="48" cy="46" r="10" fill="none" ${SW} stroke-width="2"/>` + line('M16 46l12-14h14l6 14M28 32l4 14l10-14', '#d0473b', 2.4) + ball(34, 14, 6, SKIN, {shine: 0}) + line('M34 20l-4 12l8 6', c, 4);
  if (k === '🏊') return path('M2 40q8-6 16 0t16 0t16 0t14 0v20h-62z', '#3f8fcf', {flat: 1}) + ball(40, 30, 6, SKIN, {shine: 0}) + line('M34 36l-14-6M44 34l12-12', SKIN, 3.4);
  if (k === '🏋️') return shadow() + line('M8 16h48', '#555', 3) + [8, 56].map(x => path(`M${x - 4} 8h8v16h-8z`, '#3a3a40', {})).join('') + ball(32, 26, 6, SKIN, {shine: 0}) + line('M32 32v12M32 44l-8 12M32 44l8 12M32 34l-10-16M32 34l10-16', c, 3.4);
  if (k === '🤸') return shadow() + ball(32, 40, 6, SKIN, {shine: 0}) + line('M32 34v-14M32 20l-12-10M32 20l12-10M32 46l-12 10M32 46l12 10', c, 3.4);
  const run = k !== '🚶'; return shadow() + ball(36, 12, 6.4, SKIN, {shine: 0}) + line(`M34 19l-4 18M33 24l${run ? -12 : -6} 6M33 24l${run ? 12 : 6} ${run ? -2 : 8}M30 37l${run ? -12 : -6} ${run ? 6 : 18}M30 37l${run ? 10 : 6} ${run ? 18 : 18}`, c, 4.4); });
def('👁️ 👀', () => ell(32, 32, 26, 15, '#fbfaf6', {flat: 1}) + `<ellipse cx="32" cy="32" rx="26" ry="15" fill="none" ${SW}/>` + ball(32, 32, 11, '#6a8a4a') + `<circle cx="32" cy="32" r="5" fill="${INK}"/><circle cx="29" cy="29" r="2" fill="#fff"/>`);
def('👂', () => path('M24 56q-6-6-6-14q0-6-4-12q-4-22 18-24q20 0 20 20q0 10-10 14q-4 2-4 8t-6 10q-4 2-8-2z', SKIN, {}) + line('M28 28q0-10 8-10q8 0 8 10q0 6-6 8', SKIN2, 2));
def('👃', () => path('M28 8q-4 30-12 38q0 10 16 10t16-10q-8-8-12-38z', SKIN, {}) + ell(24, 48, 3, 2, SKIN2, {flat: 1}) + ell(40, 48, 3, 2, SKIN2, {flat: 1}));
def('👅 👄', k => path('M8 30q24-14 48 0q-24 22-48 0z', '#d9605a', {}) + (k === '👅' ? path('M20 34q12 2 24 0q0 18-12 18t-12-18z', '#ef8f8a', {}) + line('M32 36v12', '#c9504a', 1) : line('M8 30q24 6 48 0', '#9a3a32', 1.6)));
def('🦷', () => shadow() + path('M14 18q0-10 10-10q4 0 8 3q4-3 8-3q10 0 10 10q0 12-4 20l-4 18q-3 2-5-2l-3-14q-2-2-4 0l-3 14q-2 4-5 2l-4-18q-4-8-4-20z', '#fbfaf6', {}));
def('🦶 👣', () => path('M20 58q-6-16 0-34q4-8 12-6q8 4 6 20q-2 12 2 20z', SKIN, {}) + [[22, 12], [28, 9], [34, 9], [39, 11], [43, 15]].map(([x, y], i) => ball(x, y, 3.6 - i * .3, SKIN, {shine: 0})).join(''));
def('🦵', () => path('M24 4h14q2 20-2 34l4 14q8 2 8 6h-22l2-20q-6-16-4-34z', SKIN, {}));
def('💪', () => path('M8 50q4-14 14-18l6-16q8-8 16-2l2 8q-8-2-10 6q14-6 18 6q4 14-12 18z', SKIN, {}));
def('🧠', () => shadow() + path('M10 34q-4-12 6-18q2-10 16-8q14-2 16 8q10 6 6 18q2 12-10 14q-6 8-12 2q-6 6-12-2q-12-2-10-14z', '#ef9fb0', {}) + line('M32 10v38M18 24q6 2 8 8M46 24q-6 2-8 8M16 38q6-2 10 2M48 38q-6-2-10 2', '#c96a7a', 1.4));
def('🫀', () => path('M32 56q-24-14-24-32q0-14 14-14q8 0 10 8q2-8 10-8q14 0 14 14q0 18-24 32z', '#c9403a', {}) + line('M26 12v-8M34 14l2-10M40 12l6-6', '#3f78c4', 3.4));
def('🫁', () => line('M32 4v18M32 22l-8 6M32 22l8 6', '#c9a0a0', 3) + path('M28 26q-18-4-20 20q0 12 10 12q10 0 10-10z', '#e8909a', {}) + path('M36 26q18-4 20 20q0 12-10 12q-10 0-10-10z', '#e8909a', {}));
def('🫃', () => person({cloth: '#4a6a7a'}));
def('✋ 🖐️ 🤚', () => hand());
def('🤲', () => `<g transform="translate(-6 0) scale(.75 .75) translate(6 18)">${hand()}</g><g transform="translate(70 0) scale(-.75 .75) translate(6 18)">${hand()}</g>`);
def('👋', () => `<g transform="rotate(-18 32 40)">${hand()}</g>` + line('M8 18q-4 6 0 12M14 14q-4 8 0 16', '#9aa', 1.4));
def('☝️', () => path('M24 58v-10q-6-8-4-18l4-2v-18q0-4 4-4t4 4v24h6q8 0 8 8v6q0 8-6 10v4z', SKIN, {}));
def('👍 👏 👊 ✊ 🫸 🫷 🤝 🤘', k => k === '🤝' ? path('M2 34l12-10l10 4l10-4l10 4l18-4v14l-14 8q-4 2-8 0l-12-6l-12 4l-14-4z', SKIN, {}) + path('M24 38l10 6M30 34l10 6M36 31l8 5', SKIN2, {nostroke: 0, flat: 1}) + line('M24 38l10 6M30 34l10 6M36 31l8 5', SKIN2, 1.4) :
  k === '👏' ? `<g transform="rotate(-20 32 32)">${hand()}</g>` + line('M10 14l-4-4M14 8l-2-6M20 6v-5', '#f2b632', 2) : path('M14 26q0-6 6-6h22q6 0 6 6v20q0 10-12 10h-12q-10 0-10-10z', SKIN, {}) + line('M20 26v10M28 24v12M36 24v12', SKIN2, 1.4) + path('M14 34q-6-2-6 4t8 6z', SKIN, {}));
def('🗣️ 💬 💭 🎙️ 📢', k => k === '🎙️' ? shadow() + line('M32 40v14M22 56h20', '#555', 3) + path('M24 12a8 8 0 0 1 16 0v18a8 8 0 0 1-16 0z', '#7a8288', {lin: {x2: 1}}) + line('M18 26q0 16 14 16t14-16', '#555', 2) :
  k === '📢' ? path('M10 26h10l26-14v40l-26-14h-10z', '#d0473b', {}) + path('M14 38l4 14h6l-2-14z', '#7a8288', {}) :
  path('M8 14q0-6 6-6h36q6 0 6 6v22q0 6-6 6h-20l-12 12v-12h-4q-6 0-6-6z', k === '💭' ? '#f4f6f8' : '#fbfaf6', {}) + [22, 32, 42].map(x => ball(x, 25, 2.6, '#3f7f8f', {shine: 0})).join(''));
def('😊 🙂 😄 🥰', () => face('smile')); def('😋', () => face('yum')); def('😢 😭 😞 🙁', k => face(k === '😭' || k === '😢' ? 'cry' : 'sad')); def('😠', () => face('angry')); def('😴 🛌', k => face('sleep'));
def('🤒 🤧', () => face('sick')); def('😷', () => face('mask')); def('😵', () => face('dizzy')); def('🤔', () => face('think')); def('😟', () => face('worry')); def('🤫', () => face('shh')); def('🤐', () => face('zip')); def('🤥', () => face('lie'));
def('🙈 🙉', k => face('smile', '#a8784a').replace(/<ellipse cx="2[45]"[^>]*>|<ellipse cx="4[01]"[^>]*>/g, '') + (k === '🙈' ? ell(24, 28, 8, 6, '#e0b08a', {}) + ell(40, 28, 8, 6, '#e0b08a', {}) : ell(10, 32, 6, 9, '#e0b08a', {}) + ell(54, 32, 6, 9, '#e0b08a', {})));
/* البيت والمدرسة والأدوات */
def('🏠 🏡', () => shadow(32, 58, 26, 3.4) + box(8, 56, 30, 22, 20, '#f2e6d0') + path('M8 34l15-18 15 18z', '#c9504a', {}) + path('M23 16l14-9 15 18-14 9z', '#a83a32', {}) + path('M18 56v-12h8v12z', '#8a5a3a', {flat: 1}) + path('M42 44l7-4v8l-7 4z', '#bfe0ef', {flat: 1}));
def('🏫', () => shadow(32, 58, 28, 3.4) + box(4, 56, 40, 28, 14, '#f2e6d0') + path('M4 28h40l-2-6h-36z', '#c9504a', {}) + path('M20 56v-12h8v12z', '#8a5a3a', {flat: 1}) + [8, 34].map(x => path(`M${x} 40h6v-6h-6z`, '#bfe0ef', {flat: 1})).join('') + line('M24 22v-14', '#555', 1.2) + path('M24 8h10v6h-10z', '#ce1126', {flat: 1}));
def('🕌', () => shadow(32, 58, 28, 3.4) + box(8, 56, 36, 18, 10, '#f2ead8') + path('M14 38q0-16 12-18q12 2 12 18z', '#3f8f7f', {}) + line('M26 20v-6', '#c9a040', 1.6) + path('M26 10a3 3 0 1 0 2 4a2.4 2.4 0 1 1-2-4z', '#c9a040', {flat: 1}) + box(48, 56, 6, 40, 4, '#f2ead8') + path('M48 16l5-8 5 8z', '#3f8f7f', {}) + path('M22 56v-10q4-6 8 0v10z', '#6b4a2a', {flat: 1}));
def('🕋', () => shadow(32, 58, 26, 3.4) + box(10, 56, 32, 32, 16, '#262626', {top: '#3a3a3a'}) + path('M10 32h32l11-7v4l-11 7h-32z', '#c9a040', {flat: 1}) + path('M22 56v-12h8v12z', '#c9a040', {flat: 1}));
def('🏛️ 🏰 🏙️ 🏭 🏗️ 🏪 🏥 🏢', k => { const c = {'🏥': '#f4f1ea', '🏭': '#b9b0a0', '🏪': '#f2e6d0'}[k] || '#e8e0cc'; let h = shadow(32, 58, 28, 3.4);
  if (k === '🏙️') return h + box(4, 56, 14, 40, 8, '#8a98a8') + box(20, 56, 14, 30, 8, '#a8b4c0') + box(36, 56, 14, 46, 8, '#7a8898');
  if (k === '🏭') return h + box(6, 56, 40, 22, 12, c) + box(32, 34, 6, 22, 4, '#8a7a6a') + path('M38 10q4-4 10-2q4 4 0 6q-6 2-10-4z', '#cfd4d8', {});
  if (k === '🏗️') return h + line('M14 56v-46h34M20 10l-6 8M44 10v20', '#f2b632', 3) + box(36, 56, 16, 10, 10, '#c9693a');
  h += box(6, 56, 40, 30, 14, c);
  if (k === '🏛️') h += path('M4 26l22-14 30 4-6 10z', '#d8ccb0', {}) + [10, 18, 26, 34, 42].map(x => path(`M${x} 56v-28h3v28z`, '#fbfaf6', {flat: 1})).join('');
  if (k === '🏥') h += path('M22 38h8v-8h6v8h8v6h-8v8h-6v-8h-8z', '#d0473b', {flat: 1});
  if (k === '🏰') h += [6, 18, 30, 40].map(x => path(`M${x} 26v-4h4v4z`, c, {})).join('');
  if (k === '🏪') h += path('M6 30h40l-2-6h-36z', '#d0473b', {}) + line('M14 30v-6M22 30v-6M30 30v-6M38 30v-6', '#fff', 2);
  return h; });
def('🚪', () => shadow() + path('M16 58v-50h30v50z', '#9a6a3a', {lin: {x2: 1}}) + path('M20 26h22v-14h-22zM20 52h22v-22h-22z', 'none') + `<rect x="20" y="12" width="22" height="14" fill="none" ${SW}/><rect x="20" y="30" width="22" height="22" fill="none" ${SW}/>` + ball(40, 34, 2, '#f2b632'));
def('🪟', () => `<rect x="10" y="8" width="44" height="48" fill="#bfe0ef" ${SW}/>` + line('M32 8v48M10 32h44', '#fbfaf6', 3) + `<rect x="10" y="8" width="44" height="48" fill="none" stroke="#9a6a3a" stroke-width="3"/>` + line('M16 14l10 10', '#fff', 1.6));
def('🪑', () => shadow() + box(16, 40, 28, 4, 18, '#c9864a') + path('M18 40v16h3v-16zM40 40v16h3v-16z', '#a8683a', {flat: 1}) + box(28, 28, 16, 20, 3, '#c9864a'));
def('🛏️', () => shadow(32, 58, 26, 3) + box(6, 52, 44, 10, 18, '#8a5a3a') + box(6, 42, 44, 4, 18, '#f4f1ea', {top: '#ffffff'}) + box(8, 38, 12, 4, 14, '#9ac0e0'));
def('🛋️', () => shadow(32, 58, 26, 3) + box(6, 52, 44, 12, 16, '#3f7f8f') + box(6, 40, 44, 12, 4, '#3f7f8f'));
def('🚽 🚰 🧼 🧽 🪥 🧴 🧻 🛁', k => { const h = shadow();
  if (k === '🧼') return h + box(12, 52, 32, 12, 18, '#9fd0e8') + ball(46, 22, 6, '#e8f4fa') + ball(38, 14, 4, '#e8f4fa');
  if (k === '🧽') return h + box(10, 52, 34, 16, 16, '#f2cf3a') + `<circle cx="20" cy="44" r="1.6" fill="#d9a520"/><circle cx="32" cy="46" r="1.6" fill="#d9a520"/>`;
  if (k === '🪥') return line('M8 54l40-40', '#3f78c4', 5) + path('M44 10l10-6 4 6-10 6z', '#f7f7f4', {}) + line('M46 8l2 4M50 6l2 4M54 4l2 4', '#9fd0e8', 1.6);
  if (k === '🧴') return h + path('M20 24h24v32h-24z', '#7ac0c8', {lin: {x2: 1}}) + path('M26 24v-8h12v8z', '#f4f1ea', {}) + line('M32 16v-8h8', '#555', 2);
  if (k === '🧻') return h + cyl(32, 54, 14, 30, '#fbfaf6') + `<ellipse cx="32" cy="24" rx="4" ry="1.4" fill="#c9bfb0"/>`;
  if (k === '🚰') return h + line('M10 20h24q6 0 6 6v6', '#8a98a8', 5) + path('M38 34q-3 8 0 10q3-2 0-10z', '#4a9ad8', {flat: 1}) + cyl(36, 58, 14, 8, '#cfe8f0');
  return h + cyl(32, 56, 14, 14, '#f7f7f4') + box(22, 30, 20, 18, 6, '#f7f7f4'); });
def('🗑️', () => shadow() + path('M16 18h32l-4 38h-24z', '#7a8890', {lin: {x2: 1}}) + path('M12 14h40v5h-40z', '#5a6870', {}) + line('M26 24v26M32 24v26M38 24v26', dk('#7a8890', .3), 1));
def('📚 📕 📖 📜 📰 📄 📋 📝 🗂️ 📊 🗄️ 📑', k => { const h = shadow(32, 57, 24, 3);
  if (k === '📖') return h + path('M4 18q14-6 28 2v36q-14-8-28-2z', '#fbfaf6', {}) + path('M60 18q-14-6-28 2v36q14-8 28-2z', '#f4efe4', {}) + line('M10 26q8-2 16 2M10 32q8-2 16 2M38 28q8-4 16-2M38 34q8-4 16-2', '#9a948a', 1);
  if (k === '📚') return h + box(8, 56, 40, 8, 14, '#c9504a', {front: '#c9504a'}) + box(10, 48, 36, 8, 14, '#3f7f8f', {front: '#3f7f8f'}) + box(8, 40, 38, 8, 14, '#d9a520', {front: '#d9a520'});
  if (k === '📕') return h + box(12, 56, 30, 40, 8, '#c9504a') + T(27, 38, 10, 'كتاب', '#fff');
  if (k === '📜') return h + path('M14 10h36v44h-36z', '#f2e2c0', {flat: 1}) + cyl(32, 14, 20, 6, '#d9c090').replace(/rx/, 'rx') + line('M20 24h24M20 30h24M20 36h18', '#9a7a5a', 1.4) + `<rect x="14" y="10" width="36" height="44" fill="none" ${SW}/>`;
  if (k === '📊') return h + `<rect x="8" y="8" width="48" height="44" fill="#fbfaf6" ${SW}/>` + [[14, 30, '#3f7f8f'], [26, 20, '#d9a520'], [38, 36, '#c9504a']].map(([x, hh, c]) => `<rect x="${x}" y="${48 - hh}" width="9" height="${hh}" fill="${c}" ${SW}/>`).join('');
  return h + path('M14 6h28l10 10v40h-38z', '#fbfaf6', {flat: 1}) + `<path d="M14 6h28l10 10v40h-38z" fill="none" ${SW}/>` + path('M42 6v10h10', '#e8e2d4', {flat: 1}) + line('M20 24h26M20 31h26M20 38h26M20 45h16', '#9a948a', 1.6) + (k === '📝' ? line('M36 52l18-26', '#f2b632', 4) : ''); });
def('✏️ 🖊️ 🖍️ ✍️', k => { const c = k === '🖍️' ? '#d0473b' : k === '🖊️' ? '#3f78c4' : '#f2b632'; return `<g transform="rotate(45 32 32)">${path('M26 4h12v42h-12z', c, {lin: {x2: 1}})}${path('M26 46h12l-6 14z', '#f0d2a8', {})}${path('M30.5 55h3l-1.5 5z', INK, {flat: 1})}${path('M26 4h12v6h-12z', '#ef8fa0', {})}</g>` + (k === '✍️' ? path('M2 58q4-12 14-14q6 2 4 10z', SKIN, {}) : ''); });
def('📏 📐', k => k === '📐' ? path('M8 56v-46l46 46z', '#f6dc7a', {}) + path('M16 48v-22l22 22z', '#fbfaf6', {flat: 1}) + line('M8 50h4M8 42h4M8 34h4M8 26h4', INK, 1) : `<g transform="rotate(-30 32 32)">${box(4, 40, 52, 12, 4, '#f6dc7a')}${Array.from({length: 11}, (_, i) => line(`M${8 + i * 4.6} 40v${i % 5 ? -4 : -7}`, INK, .9)).join('')}</g>`);
def('✂️ ✂', () => line('M14 10l32 34M50 10l-32 34', '#8a98a8', 4) + `<circle cx="14" cy="50" r="8" fill="none" stroke="#d0473b" stroke-width="4"/><circle cx="50" cy="50" r="8" fill="none" stroke="#d0473b" stroke-width="4"/>`);
def('📎 📌 📍 🏷️ 🔗', k => k === '📌' || k === '📍' ? line('M32 30v28', '#8a98a8', 2) + ball(32, 20, 13, '#d0473b') : k === '🔗' ? `<rect x="6" y="22" width="30" height="16" rx="8" fill="none" stroke="#8a98a8" stroke-width="5"/><rect x="28" y="26" width="30" height="16" rx="8" fill="none" stroke="#8a98a8" stroke-width="5"/>` : k === '🏷️' ? path('M8 30l22-22h26v26l-22 22z', '#f2c94c', {}) + `<circle cx="46" cy="18" r="3.4" fill="#fff" ${SW}/>` : line('M24 50v-34a8 8 0 0 1 16 0v30a4 4 0 0 1-8 0v-26', '#8a98a8', 3));
def('🎒', () => shadow() + path('M14 24q0-14 18-14t18 14v32h-36z', '#3f7f8f', {lin: {x2: 1}}) + path('M20 38h24v14h-24z', '#2f6f7f', {}) + line('M26 14q6-8 12 0', '#555', 2.4));
def('💼', () => shadow() + box(8, 56, 40, 28, 10, '#8a5a3a') + path('M22 28v-6h12v6', 'none') + line('M22 28v-6h12v6', '#5a3a22', 3));
def('🧮', () => shadow() + `<rect x="8" y="8" width="48" height="46" fill="none" stroke="#8a5a3a" stroke-width="4"/>` + [18, 28, 38, 48].map((y, i) => line(`M10 ${y}h44`, '#8a98a8', 1.2) + [0, 1, 2, 3, 4].map(j => ball(14 + j * 6 + (j > i ? 14 : 0), y, 3, ['#d0473b', '#f2b632', '#3f9a5a', '#3f78c4'][i], {shine: 0})).join('')).join(''));
def('🔍 🔎 🔬 🔭', k => k === '🔬' ? shadow() + box(12, 56, 34, 6, 14, '#555') + line('M38 50v-26l-10-14', '#3a3a40', 6) + path('M22 6l10 6-4 6-10-6z', '#3a3a40', {}) + box(18, 38, 22, 3, 10, '#7a8288') :
  k === '🔭' ? line('M20 56l10-18l10 18', '#555', 2.4) + `<g transform="rotate(-30 32 30)">${path('M8 24h44v12h-44z', '#3f78c4', {lin: {x2: 0, y2: 1}})}${path('M50 22h6v16h-6z', '#2f5fa4', {})}</g>` :
  `<circle cx="26" cy="26" r="16" fill="#cfe8f6" fill-opacity=".6" stroke="#3a3a40" stroke-width="4"/>` + line('M38 38l18 18', '#8a5a3a', 7) + line('M18 20q4-6 10-6', '#fff', 2.4));
def('🔦', () => `<g transform="rotate(-30 32 32)">${path('M10 26h28v12h-28z', '#3a3a40', {lin: {x2: 0, y2: 1}})}${path('M38 22l10-4v28l-10-4z', '#555', {})}</g>` + path('M50 10l14-6v40l-14-8z', '#f8e08a', {op: .6, nostroke: 1}));
def('💡', () => shadow(32, 60, 8, 2) + ball(32, 24, 17, '#f8d84a') + path('M24 38h16v10h-16z', '#9aa3aa', {}) + line('M24 42h16M24 46h16', '#7a8288', 1) + line('M28 30l4-8 4 8', '#e8862f', 1.6));
def('🔌 🔋', k => k === '🔋' ? shadow() + path('M14 20h36v28h-36z', '#3a3a40', {lin: {x2: 0, y2: 1}}) + path('M50 28h6v12h-6z', '#9aa3aa', {}) + path('M18 24h20v20h-20z', '#3f9a5a', {flat: 1}) : line('M32 60v-20', '#3a3a40', 4) + path('M20 18h24v18q0 8-12 8t-12-8z', '#f4f1ea', {}) + line('M26 18v-12M38 18v-12', '#c9a040', 4));
def('🔔 🛎️', () => shadow() + path('M14 46q4-4 4-16q0-14 14-14t14 14q0 12 4 16z', '#f2b632', {}) + ball(32, 50, 4, '#d9a520') + ball(32, 14, 3, '#d9a520'));
def('🔈 🔊 🔇', k => path('M8 24h10l14-12v40l-14-12h-10z', '#3f7f8f', {}) + (k === '🔇' ? line('M40 22l16 20M56 22l-16 20', '#d0473b', 3.4) : line('M40 24q6 8 0 16' + (k === '🔊' ? 'M46 18q12 14 0 28' : ''), '#3f7f8f', 3)));
def('🎧', () => line('M12 40v-10a20 20 0 0 1 40 0v10', '#3a3a40', 4) + path('M8 36h10v18h-10z', '#3f7f8f', {}) + path('M46 36h10v18h-10z', '#3f7f8f', {}));
def('📱 📞', k => k === '📞' ? path('M14 8l10 2 4 12-6 4q4 10 14 14l4-6 12 4 2 10q-4 8-14 6q-26-8-32-32q-2-10 6-14z', '#3f7f8f', {}) : shadow() + path('M18 4h28v56h-28z', '#2d2a26', {}) + path('M21 10h22v42h-22z', '#7ac0e0', {flat: 1}));
def('⏱️ ⏰ 🕐 ⌛', k => shadow() + ball(32, 34, 22, '#f4f1ea', {}) + ball(32, 34, 18, '#fbfaf6', {shine: 0}) + Array.from({length: 12}, (_, i) => { const a = i * 30 * Math.PI / 180; return line(`M${32 + Math.sin(a) * 15} ${34 - Math.cos(a) * 15}L${32 + Math.sin(a) * 17} ${34 - Math.cos(a) * 17}`, INK, 1.2); }).join('') + line('M32 34v-12M32 34l8 4', INK, 2.2) + (k === '⏱️' || k === '⏰' ? path('M28 8h8v5h-8z', '#d0473b', {}) : ''));
def('⚖️', () => shadow() + line('M32 10v42M20 54h24M10 18h44', '#8a7a5a', 3) + path('M2 36q8 8 16 0z', '#c9a040', {}) + path('M46 36q8 8 16 0z', '#c9a040', {}) + line('M10 18l-8 18M10 18l8 18M54 18l-8 18M54 18l8 18', '#8a7a5a', 1) + ball(32, 9, 3, '#c9a040'));
def('🌡️', () => line('M32 8v36', '#e9f1f4', 8) + `<path d="M32 8v36" stroke="#7fa9bf" stroke-width="9" fill="none" opacity=".4" stroke-linecap="round"/>` + line('M32 26v20', '#d9412b', 4) + ball(32, 50, 7, '#d9412b') + [14, 20, 26, 32, 38].map(y => line(`M38 ${y}h5`, INK, 1)).join(''));
def('🧲', () => path('M10 10h14v26a8 8 0 0 0 16 0v-26h14v26a22 22 0 0 1-44 0z', '#d0473b', {}) + path('M10 10h14v8h-14zM40 10h14v8h-14z', '#c9cdd0', {flat: 1}));
def('🔩 ⚙️ 🔧 🔨 ⛏️ 🪓 🛠️', k => { if (k === '⚙️') return Array.from({length: 8}, (_, i) => `<rect x="28" y="4" width="8" height="10" fill="#8a98a8" ${SW} transform="rotate(${i * 45} 32 32)"/>`).join('') + ball(32, 32, 18, '#8a98a8') + ball(32, 32, 6, '#f4f1ea', {shine: 0});
  if (k === '🔩') return line('M32 20v38', '#8a98a8', 8) + line('M28 26l8 2M28 32l8 2M28 38l8 2M28 44l8 2M28 50l8 2', '#5a6870', 1.2) + box(20, 20, 20, 8, 8, '#9aa3aa');
  return line('M14 56l28-30', '#9a6a3a', 5) + (k === '⛏️' ? path('M20 20q20-14 40 4q-20-6-40 0z', '#8a98a8', {}) : k === '🪓' ? path('M38 14l18 4-6 18-10-10z', '#8a98a8', {}) : path('M34 14l16 0 4 8-8 6-14-6z', '#7a8288', {})); });
def('🧪 🧫 ⚗️', () => line('M24 6h16', INK, 2) + path('M27 6v22l-14 24q-2 6 4 6h30q6 0 4-6l-14-24v-22z', '#e9f1f4', {flat: 1}) + path('M19 42h26l5 10q1 5-4 5h-28q-5 0-4-5z', '#5ab08a', {flat: 1}) + `<path d="M27 6v22l-14 24q-2 6 4 6h30q6 0 4-6l-14-24v-22z" fill="none" ${SW}/>` + ball(28, 48, 2, '#fff', {shine: 0}) + ball(36, 44, 1.6, '#fff', {shine: 0}));
def('💊 🩹', k => k === '🩹' ? `<g transform="rotate(-35 32 32)">${path('M6 24h52v16h-52z', '#e8c08a', {})}${path('M24 24h16v16h-16z', '#f4dcb8', {flat: 1})}</g>` : `<g transform="rotate(-35 32 32)">${path('M14 22h18v20h-18a10 10 0 0 1 0-20z', '#d0473b', {})}${path('M32 22h18a10 10 0 0 1 0 20h-18z', '#f4f1ea', {})}</g>`);
def('🧤 🧦 👕 🧥 🧣 👟 👞 🧢 👓 👑 💍 🎀 👗', k => { const h = shadow();
  if (k === '👓') return line('M8 30h48', INK, 1.6) + `<circle cx="20" cy="34" r="10" fill="#cfe8f6" fill-opacity=".5" stroke="${INK}" stroke-width="2.4"/><circle cx="44" cy="34" r="10" fill="#cfe8f6" fill-opacity=".5" stroke="${INK}" stroke-width="2.4"/>`;
  if (k === '👑') return h + path('M10 50l-2-30 12 12 12-20 12 20 12-12-2 30z', '#f2b632', {}) + ball(32, 38, 3.4, '#d0473b') + ball(18, 42, 2.4, '#3f78c4') + ball(46, 42, 2.4, '#3f9a5a');
  if (k === '💍') return `<circle cx="32" cy="40" r="14" fill="none" stroke="#f2b632" stroke-width="5"/>` + path('M26 22l6-10 6 10-6 6z', '#9fd8f0', {});
  if (k === '🎀') return path('M32 30l-22-12v24zM32 30l22-12v24z', '#ef6f90', {}) + ball(32, 30, 5, '#d9506f') + line('M30 34l-6 20M34 34l6 20', '#ef6f90', 4);
  if (k === '👟' || k === '👞') return h + path('M6 50v-12q10 0 14-10l14 6q16 2 24 10v6z', k === '👟' ? '#3f78c4' : '#6b3a22', {}) + path('M6 50h52v4h-52z', '#f4f1ea', {});
  if (k === '🧢') return h + path('M12 40q0-26 22-26t22 26z', '#d0473b', {}) + path('M8 40h30l-4 6h-26z', dk('#d0473b', .2), {});
  if (k === '🧤') return path('M18 58v-12l-6-14q0-4 4-2l4 6v-22q0-3 3-3t3 3v14v-18q0-3 3-3t3 3v18v-14q0-3 3-3t3 3v16v-10q0-3 3-3t3 3v22q0 8-6 12v6z', '#d0473b', {});
  if (k === '🧦') return path('M20 6h18v28l8 8q6 8-2 14q-8 4-14-4l-10-12z', '#3f9a5a', {}) + path('M20 6h18v6h-18z', '#f4f1ea', {flat: 1});
  if (k === '🧣') return path('M14 14q18 8 36 0v8q-18 8-36 0zM34 20h10v36h-10z', '#c9504a', {}) + line('M34 52h10M34 46h10', '#fff', 1.4);
  return h + path('M18 10l-12 10 6 10 6-4v30h28v-30l6 4 6-10-12-10q-4 6-14 6t-14-6z', k === '🧥' ? '#6b4a2a' : '#3f78c4', {}); });
def('🎈 🎉 🏆 🏅 🎁 🎨 🎭 🎬 🎯 🎡 🎢 🏁 🎶 🎵 🥁 📯 🎴 🧩 🧶 🪁 🎣 🪄 🔮 🏹 ⚽ 🥅 🎓 🛡️ ⚔️', k => { const h = shadow();
  if (k === '🎈') return line('M32 44q-4 8 2 16', '#555', 1.2) + path('M32 4q14 0 14 18t-14 22q-14-4-14-22t14-18z', '#d0473b', {});
  if (k === '🎉') return path('M8 56l12-36 24 24z', '#f2b632', {}) + [['#d0473b', 40, 10], ['#3f78c4', 52, 20], ['#3f9a5a', 30, 6], ['#8a5ab5', 54, 34]].map(([c, x, y]) => `<rect x="${x}" y="${y}" width="4" height="6" fill="${c}" transform="rotate(30 ${x} ${y})"/>`).join('');
  if (k === '🏆') return h + path('M20 8h24v14q0 14-12 16q-12-2-12-16z', '#f2b632', {}) + line('M20 14h-8q0 12 10 12M44 14h8q0 12-10 12', '#d9a520', 3) + path('M28 38h8v8h-8z', '#d9a520', {}) + box(20, 56, 22, 8, 4, '#8a5a3a');
  if (k === '🏅') return path('M22 4l10 20 10-20', '#3f78c4', {flat: 1}) + ball(32, 38, 16, '#f2b632') + path('M32 28l3 6h6l-5 4 2 6-6-4-6 4 2-6-5-4h6z', '#fff4c0', {flat: 1});
  if (k === '🎁') return h + box(10, 56, 34, 24, 12, '#d0473b') + path('M25 56v-24h5v24z', '#f2b632', {flat: 1}) + path('M10 36h34l8-5', 'none') + path('M22 26q-8-10 4-10q6 2 6 10zM42 26q8-10-4-10q-6 2-6 10z', '#f2b632', {});
  if (k === '🎨') return path('M32 6q26 0 26 22q0 12-12 10q-8-2-8 6t-8 10q-24 0-24-22t26-26z', '#e8c88a', {}) + [['#d0473b', 20, 22], ['#3f78c4', 32, 16], ['#3f9a5a', 44, 22], ['#f2b632', 18, 36]].map(([c, x, y]) => ball(x, y, 4, c, {shine: 0})).join('');
  if (k === '🎭') return path('M6 12h24v14q0 14-12 14t-12-14z', '#f4f1ea', {}) + path('M34 22h24v14q0 14-12 14t-12-14z', '#3f78c4', {}) + line('M12 30q6 4 12 0M40 44q6-4 12 0', INK, 1.6);
  if (k === '🎬') return h + path('M8 24h46v30h-46z', '#3a3a40', {}) + path('M8 14l44-8 2 10-44 8z', '#f4f1ea', {}) + line('M16 13l4 9M28 11l4 9M40 9l4 9', INK, 3);
  if (k === '🎯') return ['#d0473b', '#fbfaf6', '#d0473b', '#fbfaf6', '#d0473b'].map((c, i) => `<circle cx="32" cy="32" r="${26 - i * 5}" fill="${c}" ${SW}/>`).join('') + line('M32 32l22-22', '#555', 2) + path('M52 6l6 2-2 6z', '#3f78c4', {flat: 1});
  if (k === '🎡') return h + line('M32 30l-12 28M32 30l12 28', '#7a8288', 2.4) + `<circle cx="32" cy="30" r="22" fill="none" stroke="#3f78c4" stroke-width="2.4"/>` + Array.from({length: 8}, (_, i) => { const a = i * 45 * Math.PI / 180; return line(`M32 30l${Math.cos(a) * 22} ${Math.sin(a) * 22}`, '#7a8288', 1) + ball(32 + Math.cos(a) * 22, 30 + Math.sin(a) * 22, 3.4, ['#d0473b', '#f2b632', '#3f9a5a'][i % 3], {shine: 0}); }).join('');
  if (k === '🎢') return line('M4 52q10-40 22-10t18-30q8 12 16 40', '#d0473b', 3) + path('M34 18l10-4 2 6-10 4z', '#3f78c4', {});
  if (k === '🏁') return line('M12 6v54', '#555', 2.4) + Array.from({length: 16}, (_, i) => `<rect x="${12 + (i % 4) * 10}" y="${8 + Math.floor(i / 4) * 7}" width="10" height="7" fill="${(i + Math.floor(i / 4)) % 2 ? '#fbfaf6' : INK}"/>`).join('') + `<rect x="12" y="8" width="40" height="28" fill="none" ${SW}/>`;
  if (k === '🎶' || k === '🎵') return line('M22 46v-36l28-6v34', INK, 3) + ell(17, 46, 7, 5, INK, {flat: 1}) + ell(45, 40, 7, 5, INK, {flat: 1});
  if (k === '🥁') return h + cyl(32, 54, 22, 22, '#d0473b', {top: '#f4efe4'}) + line('M10 36l10 16M30 38l8 14M50 36l-6 16', '#f2b632', 1.4) + line('M16 4l14 26M50 4l-14 26', '#8a5a3a', 3);
  if (k === '🧩') return path('M10 20h14q-4-10 6-10t6 10h14v14q10-4 10 6t-10 6v12h-40z', '#3f9a5a', {});
  if (k === '🧶') return ball(32, 34, 20, '#d0473b') + line('M14 28q18 8 34-8M16 42q18 4 32-18M24 52q12-6 22-26', dk('#d0473b', .3), 1.2) + line('M48 48q8 6 12 0', '#d0473b', 2);
  if (k === '🪁') return path('M32 4l20 22-20 22-20-22z', '#d0473b', {}) + line('M32 4v44M12 26h40', '#fff', 1.2) + line('M32 48q-6 6 0 8t-2 8', '#555', 1.2);
  if (k === '⚽') return ball(32, 32, 22, '#fbfaf6') + path('M32 24l7 5-3 8h-8l-3-8z', INK, {flat: 1}) + line('M32 24v-12M39 29l10-4M36 37l6 9M28 37l-6 9M25 29l-10-4', INK, 1.2);
  if (k === '🥅') return h + line('M8 54v-36h48v36', '#fbfaf6', 3) + Array.from({length: 6}, (_, i) => line(`M${14 + i * 7} 18v36`, '#c9cdd0', .8)).join('') + Array.from({length: 4}, (_, i) => line(`M8 ${26 + i * 8}h48`, '#c9cdd0', .8)).join('');
  if (k === '🎓') return path('M2 24l30-12 30 12-30 12z', '#2d2a26', {}) + path('M16 30v14q16 8 32 0v-14l-16 6z', '#3a3a40', {}) + line('M56 26v16', '#f2b632', 2);
  if (k === '🛡️') return path('M32 4l24 8v16q0 20-24 32q-24-12-24-32v-16z', '#3f7f8f', {}) + path('M32 12v40q16-8 16-24v-10z', '#2f6f7f', {flat: 1});
  if (k === '⚔️') return line('M10 10l40 40M54 10l-40 40', '#9aa3aa', 4) + line('M44 52l8-8M20 52l-8-8', '#8a5a3a', 4);
  if (k === '🏹') return line('M14 6q32 26 0 52', '#8a5a3a', 3) + line('M14 6v52', '#555', 1) + line('M8 32h50', '#8a5a3a', 2) + path('M56 28l6 4-6 4z', '#9aa3aa', {flat: 1});
  if (k === '🔮') return h + ball(32, 28, 18, '#9a7ad0') + box(20, 56, 24, 8, 6, '#8a5a3a');
  if (k === '🪄') return line('M10 54l34-34', '#2d2a26', 4) + line('M44 20l3-3', '#fff', 4) + path('M50 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z', '#f2b632', {});
  if (k === '🎣') return line('M8 56l40-44', '#8a5a3a', 3) + line('M48 12q8 10 6 30', '#555', 1) + ball(54, 44, 3, '#d0473b');
  return h + box(14, 50, 30, 30, 12, '#3f7f8f'); });
/* وسائل نقل */
const car = (c, o = {}) => shadow(32, 54, 26, 3.4) + path('M4 46v-10l8-2 8-12h22l10 12 8 2v10z', c, {lin: {x2: 0, y2: 1}}) + path('M22 24h18l7 10h-29z', '#bfe0ef', {flat: 1}) + line('M31 24v10', c, 2) + [16, 48].map(x => ball(x, 47, 6.4, '#2d2a26', {shine: 0}) + `<circle cx="${x}" cy="47" r="2.6" fill="#c9cdd0"/>`).join('') + (o.extra || '');
def('🚗 🚙', () => car('#d0473b')); def('🚕', () => car('#f2c230', {extra: path('M26 18h10v4h-10z', '#2d2a26', {flat: 1})}));
def('🚌 🚚 🚛 🚑', k => shadow(32, 54, 28, 3.4) + path('M2 46v-30h46l12 14v16z', {'🚌': '#f2b632', '🚚': '#3f7f8f', '🚛': '#3f7f8f', '🚑': '#f7f7f4'}[k], {lin: {x2: 0, y2: 1}}) + (k === '🚌' ? [6, 18, 30].map(x => path(`M${x} 20h9v9h-9z`, '#bfe0ef', {flat: 1})).join('') : '') + path('M48 20l9 10h-9z', '#bfe0ef', {flat: 1}) + (k === '🚑' ? path('M18 24h6v-6h4v6h6v4h-6v6h-4v-6h-6z', '#d0473b', {flat: 1}) : '') + [14, 46].map(x => ball(x, 47, 6.4, '#2d2a26', {shine: 0}) + `<circle cx="${x}" cy="47" r="2.6" fill="#c9cdd0"/>`).join(''));
def('🚲', () => shadow() + `<circle cx="16" cy="42" r="11" fill="none" stroke="${INK}" stroke-width="2.4"/><circle cx="48" cy="42" r="11" fill="none" stroke="${INK}" stroke-width="2.4"/>` + line('M16 42l12-18h16l4 18M28 24l6 18l10-18M26 20h6M44 24l-2-8h6', '#3f78c4', 3));
def('✈️ 🚀 🚁', k => k === '🚀' ? path('M32 4q14 10 12 36h-24q-2-26 12-36z', '#f4f1ea', {}) + ball(32, 22, 5, '#3f78c4') + path('M20 32l-8 14h10zM44 32l8 14h-10z', '#d0473b', {}) + path('M26 42q6 22 12 0z', '#f2a62a', {}) :
  k === '🚁' ? shadow() + line('M6 12h52M32 12v8', '#3a3a40', 2.4) + ell(30, 32, 16, 12, '#3f7f8f', {}) + line('M44 30h16M56 24v12M18 46h24', '#3a3a40', 2.4) : path('M4 30l22-4 10-20h6l-4 20 22-2 4-8h4l-2 14 2 14h-4l-4-8-22-2 4 20h-6l-10-20-22-4z', '#e8eef2', {}));
def('⛵ 🚢 🛶', k => path('M2 44q30 12 60 0v6q-30 12-60 0z', '#3f8fcf', {flat: 1}) + (k === '🚢' ? path('M6 36h52l-8 12h-36z', '#d0473b', {}) + box(16, 36, 28, 10, 6, '#f4f1ea') + box(26, 26, 6, 8, 4, '#3a3a40') : k === '🛶' ? path('M4 36q28 14 56 0l-6 8h-44z', '#9a6a3a', {}) : path('M10 40h44l-6 8h-32z', '#9a6a3a', {}) + line('M32 40v-34', '#5a3a22', 2) + path('M32 8v28h22z', '#f4f1ea', {}) + path('M30 10v26h-18z', '#e8e2d4', {})));
def('🚂 🚆', () => shadow() + box(6, 50, 36, 22, 10, '#3f7f8f') + box(40, 50, 10, 30, 8, '#2f6f7f') + path('M14 22h6v-10h-6z', '#3a3a40', {}) + [14, 30, 46].map(x => ball(x, 50, 5.4, '#2d2a26', {shine: 0})).join(''));
def('🚦', () => shadow() + line('M32 52v8', '#555', 3) + path('M22 4h20v48h-20z', '#3a3a40', {}) + ball(32, 14, 5, '#d0473b') + ball(32, 28, 5, '#f2b632', {}) + ball(32, 42, 5, '#3f9a5a'));
def('🛣️ 🚏 🛒 🛍️', k => k === '🛒' ? shadow() + line('M4 10h8l6 30h32l6-20h-40', INK, 2.6) + ball(22, 50, 4, '#555') + ball(46, 50, 4, '#555') + path('M18 22h36l-4 14h-30z', '#3f7f8f', {op: .5, nostroke: 1}) :
  k === '🛍️' ? shadow() + path('M14 22h36l-4 34h-28z', '#d86a8a', {}) + line('M24 22v-6a8 8 0 0 1 16 0v6', INK, 2) : k === '🚏' ? line('M32 58v-44', '#555', 3) + ball(32, 14, 10, '#3f78c4') + T(32, 18, 10, 'م', '#fff') : path('M24 6h16l16 54h-48z', '#5a5a60', {}) + line('M32 10v8M32 26v10M32 44v12', '#f2c230', 3));
def('⛺ 🏕️', () => shadow() + path('M4 54l28-46 28 46z', '#e8862f', {}) + path('M24 54l8-18 8 18z', '#5a3a22', {flat: 1}));
/* متفرقات */
def('💰 🪙 💎', k => k === '💎' ? path('M14 20h36l10 10-28 26-28-26z', '#7ad0e8', {}) + line('M4 30h56M22 20l10 36M42 20l-10 36', '#4aa0c0', 1) : k === '🪙' ? ball(32, 32, 20, '#f2b632') + `<circle cx="32" cy="32" r="14" fill="none" stroke="#d9a520" stroke-width="2"/>` : shadow() + path('M18 22q-12 12-6 26q6 10 20 10t20-10q6-14-6-26z', '#c9a06a', {}) + path('M22 22l-4-10h28l-4 10z', '#b88a50', {}) + T(32, 46, 14, '$', '#6b4a2a'));
def('🔑 🗝️ 🔒 🔓 🔐', k => k === '🔑' || k === '🗝️' ? `<circle cx="18" cy="24" r="11" fill="none" stroke="#f2b632" stroke-width="5"/>` + line('M26 32l26 26M42 48l-6 6M48 54l-6 6', '#f2b632', 5) : shadow() + path('M14 30h36v26h-36z', '#f2b632', {lin: {x2: 1}}) + line(k === '🔓' ? 'M22 30v-10a10 10 0 0 1 20 0' : 'M22 30v-8a10 10 0 0 1 20 0v8', '#8a98a8', 5) + ball(32, 42, 3, '#6b4a2a', {shine: 0}));
def('📦', () => shadow() + box(10, 54, 32, 26, 18, '#c9a06a') + path('M21 28l12-8h5l-12 8z', '#b88a50', {flat: 1}));
def('🧱', () => shadow() + box(8, 54, 40, 30, 12, '#c9693a') + line('M8 44h40M8 34h40M28 54v-10M18 44v-10M38 44v-10M28 34v-10', '#f4e0c8', 1.6));
def('🪵', () => shadow() + `<g transform="rotate(-12 32 32)">${path('M10 24h40v18h-40z', '#9a6a3a', {lin: {x2: 0, y2: 1}})}<ellipse cx="50" cy="33" rx="5" ry="9" fill="#e8c890" ${SW}/>${line('M48 30q4 3 0 6', '#b88a50', 1)}</g>`);
def('🛢️', () => shadow() + cyl(32, 56, 16, 40, '#3a5a7a') + line('M16 30h32M16 44h32', '#2a4a6a', 2));
def('🧯 🧹 🪒 🧺 🧵 🪡', k => k === '🧹' ? line('M48 6l-22 34', '#9a6a3a', 3.4) + path('M20 34l14 10-10 16q-10-2-16-10z', '#e0b84a', {}) : k === '🧵' ? shadow() + cyl(32, 54, 12, 30, '#d0473b') + line('M32 24q14 0 20 20', '#d0473b', 1.4) : shadow() + path('M10 26h44l-6 30h-32z', '#c9a06a', {}));
def('📿', () => Array.from({length: 18}, (_, i) => { const a = i * 20 * Math.PI / 180; return ball(32 + Math.cos(a) * 18, 26 + Math.sin(a) * 18, 3.4, '#5a8a7a', {shine: 0}); }).join('') + line('M32 44v8', '#c9a040', 2) + path('M28 52h8l-4 10z', '#c9a040', {}));
def('📯 📞 📡 ⏳', () => P['🔔']());
def('✉️ 📩 📧', () => shadow() + path('M6 16h52v34h-52z', '#fbfaf6', {}) + line('M6 16l26 20 26-20', INK, 1.4));
def('🎴 🗃️ 🃏', () => box(12, 54, 34, 42, 4, '#fbfaf6') + T(29, 38, 16, 'أ', '#c9504a'));
def('🕳️', () => ell(32, 40, 26, 10, '#2d2a26', {flat: 1}) + `<ellipse cx="32" cy="40" rx="26" ry="10" fill="none" stroke="#7a6a5a" stroke-width="3"/>`);
def('⛓️', () => [0, 1, 2].map(i => `<ellipse cx="${16 + i * 16}" cy="32" rx="10" ry="6" fill="none" stroke="#8a98a8" stroke-width="4" transform="rotate(${i % 2 ? 0 : 0} 32 32)"/>`).join(''));
def('🚭', () => ball(32, 32, 24, '#fbfaf6') + path('M12 30h34v6h-34z', '#f4efe4', {}) + path('M46 30h6v6h-6z', '#e8622a', {}) + `<circle cx="32" cy="32" r="22" fill="none" stroke="#d0473b" stroke-width="4"/>` + line('M16 16l32 32', '#d0473b', 4));
def('🛗 🎪 🏟️', () => P['🏠']());
def('🌅 🌇', () => path('M2 40h60v20h-60z', '#3f8fcf', {flat: 1}) + path('M14 40a18 18 0 0 1 36 0z', '#f2a62a', {}) + line('M2 40h60', INK, 1.2) + line('M18 46h28M24 52h16', '#f8c53a', 2));
def('🪐', () => ball(32, 32, 16, '#e0b06a') + `<ellipse cx="32" cy="32" rx="28" ry="8" fill="none" stroke="#c9a06a" stroke-width="3" transform="rotate(-18 32 32)"/>`);
def('🌌 🌠', () => P['✨']());
def('🎙 📻 📺 💻 🖥️', () => shadow() + path('M8 10h48v32h-48z', '#2d2a26', {}) + path('M11 13h42v26h-42z', '#7ac0e0', {flat: 1}) + path('M2 46h60l-4 6h-52z', '#9aa3aa', {}));
def('🧑‍🏫 👨‍🏫 👩‍🏫', () => person({head: 'hijab', cloth: '#3f7f8f', hold: path('M44 34h14v18h-14z', '#c9504a', {})}));
def('👨‍👩‍👧 👪', () => `<g transform="translate(-14 4) scale(.85)">${person({head: 'ghutra', cloth: '#f4f1ea', beard: '#3a2a20'})}</g><g transform="translate(18 4) scale(.85)">${person({head: 'hijab'})}</g><g transform="translate(8 22) scale(.6)">${person({head: 'girl', cloth: '#d86a8a'})}</g>`);
def('👷', () => person({head: 'helmet', cloth: '#e8862f'})); def('🧑‍🌾 👨‍🌾', () => person({head: 'ghutra', cloth: '#7a9a5a'})); def('🧑‍🍳 👨‍🍳', () => person({head: 'nurse', cloth: '#f7f7f4'}).replace(/#d9412b/g, '#f7f7f4'));
def('👩‍⚕️ 👨‍⚕️', () => person({head: 'nurse', cloth: '#f7f7f4', steth: 1}));
def('🙋 🙌', () => person({cloth: '#3f78c4', arms: 'up'}));
def('🛑', () => path('M22 4h20l14 14v20l-14 14h-20l-14-14v-20z', '#d0473b', {}) + T(32, 34, 12, 'قف', '#fff'));
def('🔞 🆕 🆗 🆘 ℹ️', () => P['❓']());
def('🗻 🌐 🌏 🌎', k => P['🌍'](k));
def('🌝 🌚 🌛 🌜', () => P['🌙']());

def('🧊', () => shadow() + box(12, 54, 28, 26, 16, '#cfeaf6', {top: '#eaf7fc'}) + line('M16 46l6-6M18 36l4-4', '#fff', 2));
def('🥄', () => line('M14 54l24-24', '#9aa3aa', 4) + ell(44, 22, 9, 12, '#b9c0c5', {rot: 45}));
def('🪞', () => shadow() + ell(32, 28, 18, 24, '#c9a06a', {}) + ell(32, 28, 14, 20, '#dff1fa', {}) + line('M24 18l8-6M24 28l14-12', '#fff', 2));
def('🫗', () => `<g transform="rotate(-40 32 32)">${cyl(32, 50, 10, 30, '#e9f1f4')}</g>` + path('M44 28q-2 14 0 26q4-12 0-26z', '#4a9ad8', {flat: 1}));
def('🍾', () => shadow() + path('M26 6h12v12q8 6 8 16v22h-28v-22q0-10 8-16z', '#3f7f4a', {lin: {x2: 1}}) + path('M18 34h28v12h-28z', '#f4efe4', {flat: 1}));
def('🐻‍❄️', () => quad({c: '#f4f1ea', bw: 19, bh: 13, ears: ball(47, 19, 3, '#f4f1ea', {shine: 0}) + ball(54, 19, 3, '#f4f1ea', {shine: 0}), nose: ell(57, 28, 3, 2.4, '#2d2a26', {flat: 1})}));
def('👨‍👩‍👦', () => P['👪']());
def('💅', () => hand());
def('🔫', () => P['🪄']());
def('😵‍💫', () => face('dizzy'));
def('🦯', () => line('M20 6q-8 0-8 8M20 6l24 52', '#f4f1ea', 4) + line('M38 46l4 8', '#d0473b', 4));
def('🧑‍💼', () => person({cloth: '#2d4a6a', hold: box(42, 54, 14, 10, 4, '#8a5a3a')}));
/* ---------- الرسم والاستبدال في الصفحة ---------- */
/* حركة كل رسم حسب طبيعته: موشن جرافيك داخل الشرح */
const MOT = {};
const mv = (cls, keys) => keys.split(' ').forEach(k => MOT[k.replace(/\uFE0F/g, '')] = cls);
mv('m-spin', '☀️ ⚙️ 🎡 🌀 🌪️ 🧶');
mv('m-beat', '❤️ 💓 💞 💝 💚 🫀 🫁 💡 🔔 ⭐ 🌟 ★ ✨ 💫 🏅 🏆');
mv('m-grow', '🌱 🪴 🌳 🌲 🌴 🌾 🌸 🌷 🌻 🌹 🌼 🌵 🍄 🎋 🪷');
mv('m-flick', '🔥 ♨️ 🕯️ 🌋 ⚡');
mv('m-drop', '💧 🌧️ ☔ ❄️ 🫗 🚰');
mv('m-drift', '☁️ 🌤️ 🌫️ 🌁 🌬️ 💨 🌊 🫧 🎈 🪁');
mv('m-fly', '🐦 🕊️ 🦅 🦋 🐝 ✈️ 🚁 🚀 🦜 🪶');
mv('m-swim', '🐟 🐠 🐋 🐬 🦈 🐙 ⛵ 🚢 🛶 🦆');
mv('m-roll', '🚗 🚙 🚕 🚌 🚚 🚛 🚑 🚲 🚂 🚆 ⚽ 🚴 🏃 🚶');
mv('m-walk', '🐄 🐮 🐂 🐑 🐐 🐪 🐫 🫏 🐎 🦌 🐘 🦁 🐯 🐻 🐺 🦊 🐕 🐈 🐱 🐇 🐭 🐿️ 🐒 🦘 🐢 🐍 🦎 🐊 🐔 🐓 🐥 🐤 🐜 🐞 🪲 🦗 🐧 🦀 🐸');
mv('m-wave', '✋ 🖐️ 👋 🤲 🙏 ☝️ 👏 🙋 🙌 🤝 💪');
mv('m-push', '➡️ ⬅️ ⬆️ ⬇️ ➡ ⬅ ⬆ ⬇ 🔁 🔄 ♻️ 🔀');
mv('m-tick', '⏱️ ⏰ 🕐 ⌛ 🧭 ⚖️ 🌡️');
mv('m-pop', '✓ ✅ ✔ ✗ ❌ ✕ ✖ 🚫 ⛔ ❓ ⚠️');
mv('m-look', '👁️ 👀 🔍 🔎 🔬 🔭 🧲');
mv('m-bob', '🌙 🌕 🌍 🪐 🌑 🌒 🌓');

const EMO = /(\p{RI}\p{RI}|\p{Extended_Pictographic}(️|‍\p{Extended_Pictographic}️?)*|[✓✗★☆❚⛶])/gu;
const HAS = new RegExp(EMO.source, 'u');
const cache = new Map();
const svgOf = k => { const key = k.replace(/️/g, ''); if (cache.has(key)) return cache.get(key);
  let f = P[k] || P[key] || P[key + '️'] || P[[...key][0]] || P[[...key][0] + '️'];
  G.length = 0; uid = 0;
  const body = f ? f(k) : P['★']();
  const s = `<svg class="pic ${MOT[key] || MOT[[...key][0]] || ''}" viewBox="0 0 64 64" aria-hidden="true">${G.length ? `<defs>${G.join('')}</defs>` : ''}${body}</svg>`;
  /* معرّفات التدرّج فريدة لكل نسخة */
  cache.set(key, s); return s; };
let n = 0;
const html = k => { n++; return svgOf(k).replace(/pg(\d+)/g, (_, d) => `p${n}_${d}`); };
S.pic = html; S.picList = P;
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'TITLE', 'svg', 'SVG', 'text', 'tspan']);
const walk = root => { const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: t => HAS.test(t.data) && !SKIP.has(t.parentNode?.nodeName) && !t.parentNode?.closest?.('svg') ? 1 : 2});
  const list = []; while (tw.nextNode()) list.push(tw.currentNode);
  list.forEach(t => { EMO.lastIndex = 0; const span = document.createElement('span'); span.className = 'picw';
    span.innerHTML = t.data.replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c])).replace(EMO, m => html(m));
    const frag = document.createDocumentFragment(); while (span.firstChild) frag.appendChild(span.firstChild); t.replaceWith(frag); });
  EMO.lastIndex = 0; };
const fixAttrs = root => root.querySelectorAll?.('[title],[aria-label],[placeholder]').forEach(e => ['title', 'aria-label', 'placeholder'].forEach(a => { const v = e.getAttribute(a); if (v && HAS.test(v)) { e.setAttribute(a, v.replace(EMO, '').trim()); } EMO.lastIndex = 0; }));
let busy = 0;
const run = root => { if (busy) return; busy = 1; try { walk(root); fixAttrs(root); } finally { busy = 0; } };
const start = () => { run(document.body); new MutationObserver(ms => { if (busy) return; busy = 1; try { ms.forEach(m => { m.addedNodes.forEach(nd => { if (nd.nodeType === 1) { walk(nd); fixAttrs(nd); } else if (nd.nodeType === 3 && nd.parentNode) walk(nd.parentNode); }); if (m.type === 'characterData' && m.target.parentNode) walk(m.target.parentNode); }); } finally { busy = 0; } })
  .observe(document.body, {childList: true, subtree: true, characterData: true}); };
/* نص يُكتب عبر textContent مباشرة يمرّ أيضاً عبر المراقب */
document.head.insertAdjacentHTML('beforeend', `<style>
svg.pic{display:inline-block;width:1.25em;height:1.25em;vertical-align:-.28em;overflow:visible}
.xbig{position:relative;align-items:flex-end;gap:clamp(8px,3vw,34px);padding:clamp(18px,3vw,34px) 10px clamp(26px,4vw,44px);margin:0 auto;max-width:900px}
.xbig::before{content:"";position:absolute;inset:auto 6% 10px;height:clamp(40px,8vw,74px);border-radius:50%;background:radial-gradient(closest-side,#efe7d6,#efe7d600);z-index:0}
.xbig::after{content:"";position:absolute;inset:auto 14% 18px;height:clamp(14px,2.6vw,24px);border-radius:50%;background:#e4d9c2;box-shadow:inset 0 -3px 0 #d6c8ab;z-index:0}
.xbig>span{position:relative;z-index:1;display:inline-flex;align-items:flex-end;font-size:clamp(28px,5vw,48px);font-weight:800;color:#0E4D4F}
.xbig svg.pic{width:clamp(92px,24vw,180px);height:clamp(92px,24vw,180px);vertical-align:bottom;filter:drop-shadow(0 8px 10px rgba(45,42,38,.14))}
.xbig>span:has(svg.pic)+span:has(svg.pic) svg.pic{width:clamp(84px,21vw,160px);height:clamp(84px,21vw,160px)}
.xbig>span{animation:pic-in .7s cubic-bezier(.2,1.3,.4,1) both var(--d),pic-bob 3.4s ease-in-out infinite calc(var(--d) + .7s)}
@keyframes pic-in{from{opacity:0;transform:translateY(30px) scale(.6)}}
@keyframes pic-bob{50%{transform:translateY(-6px)}}
@media(prefers-reduced-motion:reduce){.xbig>span{animation:none}}
.xbig svg.pic{transform-box:fill-box;transform-origin:50% 90%}
.xbig svg.m-spin>*:not(defs){transform-origin:32px 32px;animation:m-spin 14s linear infinite}
.xbig svg.m-beat{animation:m-beat 1.1s ease-in-out infinite}
.xbig svg.m-grow{transform-origin:50% 95%;animation:m-grow 3.6s cubic-bezier(.3,1.4,.5,1) infinite}
.xbig svg.m-flick{transform-origin:50% 95%;animation:m-flick .5s ease-in-out infinite alternate}
.xbig svg.m-drop{animation:m-drop 1.8s ease-in infinite}
.xbig svg.m-drift{animation:m-drift 5s ease-in-out infinite}
.xbig svg.m-fly{animation:m-fly 3.2s ease-in-out infinite}
.xbig svg.m-swim{animation:m-swim 3.6s ease-in-out infinite}
.xbig svg.m-roll{animation:m-roll 3s ease-in-out infinite}
.xbig svg.m-walk{animation:m-walk 1.6s ease-in-out infinite}
.xbig svg.m-wave{transform-origin:50% 100%;animation:m-wave 1.4s ease-in-out infinite}
.xbig svg.m-push{animation:m-push 1.4s ease-in-out infinite}
.xbig svg.m-tick{animation:m-tick 2s steps(2) infinite}
.xbig svg.m-pop{animation:m-pop 1.6s cubic-bezier(.3,1.6,.5,1) infinite}
.xbig svg.m-look{animation:m-look 4s ease-in-out infinite}
.xbig svg.m-bob{animation:m-bob 6s ease-in-out infinite}
@keyframes m-spin{to{transform:rotate(360deg)}}
@keyframes m-beat{0%,100%{transform:scale(1)}15%{transform:scale(1.12)}30%{transform:scale(.97)}45%{transform:scale(1.07)}}
@keyframes m-grow{0%{transform:scaleY(.25) scaleX(.6);opacity:.4}35%,85%{transform:none;opacity:1}100%{transform:none}}
@keyframes m-flick{from{transform:scale(1,1) skewX(-2deg)}to{transform:scale(1.05,1.1) skewX(3deg)}}
@keyframes m-drop{0%{transform:translateY(-30px);opacity:0}20%{opacity:1}80%{transform:translateY(14px);opacity:1}100%{transform:translateY(20px) scaleY(.6);opacity:0}}
@keyframes m-drift{50%{transform:translateX(16px)}}
@keyframes m-fly{0%,100%{transform:translate(-14px,4px) rotate(-4deg)}50%{transform:translate(14px,-16px) rotate(4deg)}}
@keyframes m-swim{0%,100%{transform:translateX(-14px) rotate(-3deg)}50%{transform:translateX(14px) rotate(3deg)}}
@keyframes m-roll{0%,100%{transform:translateX(-22px)}50%{transform:translateX(22px)}}
@keyframes m-walk{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-4px) rotate(-2deg)}75%{transform:translateY(-4px) rotate(2deg)}}
@keyframes m-wave{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}}
@keyframes m-push{0%,100%{transform:translateX(0)}50%{transform:translateX(-12px)}}
@keyframes m-tick{50%{transform:rotate(4deg)}}
@keyframes m-pop{0%{transform:scale(.6)}30%,100%{transform:scale(1)}}
@keyframes m-look{0%,100%{transform:translateX(0)}30%{transform:translateX(-8px) rotate(-4deg)}60%{transform:translateX(8px) rotate(4deg)}}
@keyframes m-bob{50%{transform:translateY(-10px) rotate(6deg)}}
@media(prefers-reduced-motion:reduce){.xbig svg.pic,.xbig svg.pic>*{animation:none!important}}

button svg.pic,.btn svg.pic{width:1.3em;height:1.3em}
</style>`);
if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
/* الكلام لا يقرأ الرموز */
const sayOrig = () => { if (S.say && !S.say._clean) { const o = S.say; S.say = t => o(String(t).replace(EMO, '').replace(/\s+/g, ' ').trim()); S.say._clean = 1; } };
setTimeout(sayOrig, 0); document.addEventListener('DOMContentLoaded', sayOrig);
})();
/* تحديث تلقائي: إذا نُشرت نسخة أحدث من الصفحة يعيد التحميل مرّة واحدة */
(() => { const cur = document.querySelector('meta[name=siraj-v]')?.content; if (!cur || location.protocol === 'file:') return;
  const chk = () => fetch('index.html?t=' + Date.now(), {cache: 'no-store'}).then(r => r.text()).then(t => { const m = t.match(/name="siraj-v" content="(\d+)"/); if (m && m[1] !== cur && sessionStorage.getItem('siraj-rl') !== m[1]) { sessionStorage.setItem('siraj-rl', m[1]); location.reload(); } }).catch(() => {});
  setTimeout(chk, 1500); document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && chk()); })();
