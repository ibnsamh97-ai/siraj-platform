/* الصف الثالث — الرياضيات. المصدر: curriculum/grade3/math.pdf (المحتويات ص4–5). صفحات: assets/pages/g3-math/<page>.webp */
{
const S = window.SIRAJ, ui = () => S.ui, {R, ar} = S.math, F = (n, d) => S.math.fr(n, d);
const mix = a => a.sort(() => Math.random() - .5);
const mcq = (mk, n = 5) => (el, c) => ui().mcq(el, Array.from({length: n}, mk), {done: c.done});
const Q = (name, mk, n) => [name, mcq(mk, n)];
const LTR = s => `<span style="direction:ltr;display:inline-block">${s}</span>`;
const T = {
  aba: ['العدّاد (لوحة المنازل)', (el, c) => ui().abacus(el, {done: c.done})],
  col: (op, d, t = 2) => [op === '+' ? 'الجمع العمودي' : 'الطرح العمودي', (el, c) => ui().column(el, {op, digits: d, terms: t, regroup: true, done: c.done})],
  cmp: ['نقارن', (el, c) => ui().compare(el, {max: 9999, done: c.done})],
  srt: ['نرتّب', (el, c) => ui().sortnum(el, {max: 9999, done: c.done})],
  rl: to => ['خطّ الأعداد', (el, c) => ui().roundLine(el, {to, done: c.done})],
  tim: n => ['جدول الضرب ' + ar(n), (el, c) => ui().times(el, {n, done: c.done})],
  shr: ['التوزيع بالتساوي', (el, c) => ui().share(el, {done: c.done})],
  area: ['شبكة المساحة', (el, c) => ui().area(el, {done: c.done})],
  vol: ['مكعّبات الحجم', (el, c) => ui().volume(el, {done: c.done})],
  ang: ['صانع الزوايا', (el, c) => ui().angle(el, {done: c.done})],
  cap: ['الإبريق والأكواب', (el, c) => ui().capacity(el, {done: c.done})],
  fb: mode => ['أشرطة الكسور', (el, c) => ui().fracbar(el, {mode, done: c.done})],
  rul: ['المسطرة', (el, c) => ui().ruler(el, {done: c.done})],
  scl: ['الميزان', (el, c) => ui().scale(el, {done: c.done})],
  sol: ['المجسّمات 3D', el => ui().solids(el)],
  arr: m => ['مصفوفة الضرب', (el, c) => ui().array(el, {max: m, done: c.done})]
};
const U = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'], TT = ['', 'عشرة', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'],
  HH = ['', 'مئة', 'مئتان', 'ثلاثمئة', 'أربعمئة', 'خمسمئة', 'ستمئة', 'سبعمئة', 'ثمانمئة', 'تسعمئة'], TH = ['', 'ألف', 'ألفان', 'ثلاثة آلاف', 'أربعة آلاف', 'خمسة آلاف', 'ستة آلاف', 'سبعة آلاف', 'ثمانية آلاف', 'تسعة آلاف'];
const words = k => { const t = Math.floor(k / 1000), h = Math.floor(k / 100) % 10, d = Math.floor(k / 10) % 10, u = k % 10, p = [TH[t], HH[h]];
  if (u && d) p.push(U[u] + ' و' + TT[d]); else p.push(U[u] || TT[d]); return p.filter(Boolean).join(' و'); };

const thou = Q('مفهوم الألف', () => { const k = R(1, 9); return R(0, 1) ? {q: `${ar(k)} آلاف = ؟ مئة`, o: [ar(k * 10), ar(k * 100), ar(k)]} : {q: `${ar(k * 1000)} = ؟ ألف`, o: [ar(k), ar(k * 10), ar(k * 100)]}; });
const cnt1000 = Q('العدّ بالألوف', () => { const a = R(1, 6) * 1000, s = [1000, 100, 10][R(0, 2)]; return {q: `${[a, a + s, a + 2 * s].map(ar).join('، ')}، ؟`, o: [ar(a + 3 * s), ar(a + 2 * s + 1), ar(a + 4 * s)]}; });
const pv = Q('القيمة المكانية', () => { const k = R(1000, 9999), i = R(0, 3), N = ['الآحاد', 'العشرات', 'المئات', 'الآلاف'], d = Math.floor(k / 10 ** i) % 10; return {q: `ما قيمة رقم ${N[i]} في العدد ${ar(k)}؟`, o: mix([...new Set([ar(d * 10 ** i), ar(d), ar(d * 10 ** ((i + 1) % 4))])])}; });

const wrd = Q('قراءة العدد وكتابته', () => { const k = R(1001, 9999); const sw = Math.floor(k / 1000) * 1000 + (k % 10) * 100 + Math.floor(k / 10) % 10 * 10 + Math.floor(k / 100) % 10; return {q: `اكتب بالأرقام: «${words(k)}»`, o: mix([...new Set([ar(k), ar(sw), ar(k + 1000 > 9999 ? k - 1000 : k + 1000)])])}; });
const exp = Q('الصيغة التحليلية', () => { const k = R(1000, 9999), p = [...String(k)].map((d, i) => +d * 10 ** (3 - i)).filter(Boolean); return {q: `${p.map(ar).join(' + ')} = ؟`, o: [ar(k), ar(k + 10), ar(k - 1)]}; });
const sortP = Q('رتّب تصاعدياً', () => { const a = mix([R(1000, 9999), R(1000, 9999), R(1000, 9999)]), s = [...a].sort((x, y) => x - y); return {q: `رتّب من الأصغر إلى الأكبر: ${a.map(ar).join('، ')}`, o: [s.map(ar).join(' ، '), [...s].reverse().map(ar).join(' ، '), a.map(ar).join(' ، ')]}; });
const rnd = to => Q('التقريب إلى أقرب ' + ar(to), () => { const k = R(100, 9900), r = Math.round(k / to) * to; return {q: `قرِّب ${ar(k)} إلى أقرب ${ar(to)}`, o: mix([...new Set([ar(r), ar(r + to), ar(Math.max(0, r - to))])])}; });
const table = Q('أنشئ جدولاً', () => { const p = R(2, 6), n = R(4, 7); return {q: `يقرأ أحمد ${ar(p)} صفحات كلّ يوم. أكمل الجدول: يوم ١ = ${ar(p)}، يوم ٢ = ${ar(2 * p)}… كم صفحة في ${ar(n)} أيام؟`, o: [ar(n * p), ar(n + p), ar(n * p + p)]}; });
const props = Q('خصائص الجمع', () => { const a = R(100, 999), b = R(100, 999), k = R(0, 2); return [{q: `${ar(a)} + ${ar(b)} = ${ar(b)} + ▢`, o: [ar(a), ar(b), ar(a + b)]}, {q: `${ar(a)} + ٠ = ؟`, o: [ar(a), '٠', ar(a + 1)]}, {q: `(${ar(a)} + ${ar(b)}) + ١٠ = ${ar(a)} + (${ar(b)} + ▢)`, o: ['١٠', ar(a), ar(b)]}][k]; });
const estA = Q('تقدير ناتج الجمع', () => { const a = R(1000, 4000), b = R(1000, 4000), r = Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000; return {q: `قدّر بالتقريب إلى أقرب ألف: ${ar(a)} + ${ar(b)} ≈ ؟`, o: [ar(r), ar(r + 1000), ar(r - 1000)]}; });
const four = Q('الخطوات الأربع', () => { const a = R(1200, 3500), b = R(800, 2500); return {q: `<small class="note">أفهم ← أخطّط ← أحلّ ← أتحقّق</small><br>في المكتبة ${ar(a)} كتاب عربي و${ar(b)} كتاب علمي. كم كتاباً في المكتبة؟`, o: [ar(a + b), ar(a - b), ar(a + b + 100)]}; });
const zeros = Q('الطرح مع الأصفار', () => { const a = R(2, 9) * 1000, b = R(101, 999); return {q: `${ar(a)} − ${ar(b)} = ؟`, o: [ar(a - b), ar(a - b + 10), ar(a - b + 100)]}; });
const link = Q('الربط بين الجمع والطرح', () => { const a = R(1000, 5000), b = R(100, 4000); return {q: `${ar(a)} + ${ar(b)} = ${ar(a + b)}، إذن ${ar(a + b)} − ${ar(b)} = ؟`, o: [ar(a), ar(b), ar(a + b)]}; });
const open = Q('الجمل المفتوحة', () => { const a = R(1000, 5000), b = R(100, 3000); return R(0, 1) ? {q: `${ar(a)} + ▢ = ${ar(a + b)}`, o: [ar(b), ar(a), ar(b + 10)]} : {q: `▢ − ${ar(b)} = ${ar(a)}`, o: [ar(a + b), ar(a - b), ar(a)]}; });
const npat = Q('الأنماط العددية', () => { const s = [50, 100, 500, 1000][R(0, 3)], a = R(1, 4) * s, dn = R(0, 1); const seq = dn ? [a + 4 * s, a + 3 * s, a + 2 * s] : [a, a + s, a + 2 * s]; const ans = dn ? a + s : a + 3 * s; return {q: `${seq.map(ar).join('، ')}، ؟`, o: [ar(ans), ar(ans + 1), ar(ans + s)]}; });
const back = Q('أحلّ عكسياً', () => { const e = R(1000, 3000), g = R(200, 900); return {q: `في خزّان ماء لترات، أضيف ${ar(g)} لتر فصار فيه ${ar(e + g)} لتراً. كم كان فيه أوّلاً؟`, o: [ar(e), ar(e + 2 * g), ar(g)]}; });
const bars = Q('تمثيل البيانات بالأعمدة', () => { const D = [['🍎', R(2, 9)], ['🍌', R(2, 9)], ['🍊', R(2, 9)], ['🍇', R(2, 9)]], mx = D.reduce((a, b) => a[1] >= b[1] ? a : b), k = R(0, 1);
  const svg = `<svg viewBox="0 0 260 180" width="260" style="direction:ltr"><g font-size="12">${[0, 2, 4, 6, 8, 10].map(v => `<text x="2" y="${160 - v * 14}">${ar(v)}</text><line x1="22" x2="255" y1="${156 - v * 14}" y2="${156 - v * 14}" stroke="#ddd"/>`).join('')}</g>${D.map(([e, v], i) => `<rect x="${35 + i * 55}" y="${156 - v * 14}" width="34" height="${v * 14}" fill="${['#C4572E', '#E3B451', '#E39B4F', '#7B4F9E'][i]}"/><text x="${44 + i * 55}" y="176" font-size="16">${e}</text>`).join('')}</svg>`;
  if (!k) return {q: `${svg}<br>أيّ فاكهة أحبّها أكثر التلاميذ؟`, o: [mx[0], ...D.filter(d => d !== mx).slice(0, 2).map(d => d[0])]};
  const [a, b] = mix([...D]).slice(0, 2); return {q: `${svg}<br>كم يزيد ${a[0]} على ${b[0]}؟`, o: mix([...new Set([ar(Math.abs(a[1] - b[1])), ar(a[1] + b[1]), ar(Math.abs(a[1] - b[1]) + 1)])])}; }, 4);
const list = Q('أنشئ قائمة', () => { const a = R(2, 4), b = R(2, 3); return {q: `عند مريم ${ar(a)} أنواع عصير و${ar(b)} أنواع كعك. كم وجبة مختلفة (عصير + كعكة) تستطيع أن تختار؟ <small class="note">(اكتب قائمة بكلّ الاحتمالات)</small>`, o: [ar(a * b), ar(a + b), ar(a * b + 1)]}; });
const lenU = Q('وحدات الطول', () => { const m = R(2, 9); return mix([{q: 'وحدةٌ مناسبة لقياس طول القلم:', o: ['السنتيمتر', 'الكيلومتر', 'المتر']}, {q: 'وحدةٌ مناسبة لقياس المسافة بين بغداد والبصرة:', o: ['الكيلومتر', 'السنتيمتر', 'المتر']}, {q: `${ar(m)} متر = ؟ سنتيمتر`, o: [ar(m * 100), ar(m * 10), ar(m * 1000)]}, {q: 'وحدةٌ مناسبة لقياس طول الصفّ:', o: ['المتر', 'الكيلومتر', 'السنتيمتر']}])[0]; });
const kg = Q('الكيلوغرام والغرام', () => { const k = R(0, 1); if (k) { const m = R(1, 5); return {q: `${ar(m)} كيلوغرام = ؟ غرام`, o: [ar(m * 1000), ar(m * 100), ar(m * 10)]}; } return mix([{q: 'نقيس كتلة كيس الطحين بـ:', o: ['الكيلوغرام', 'الغرام']}, {q: 'نقيس كتلة القلم بـ:', o: ['الغرام', 'الكيلوغرام']}])[0]; });
const clockSvg = (h, m) => { const a = m * 6, b = (h % 12) * 30 + m / 2, P = (deg, r) => [100 + r * Math.sin(deg * Math.PI / 180), 100 - r * Math.cos(deg * Math.PI / 180)];
  return `<svg viewBox="0 0 200 200" width="170"><circle cx="100" cy="100" r="92" fill="#FFF8EA" stroke="#0E4D4F" stroke-width="6"/>${Array.from({length: 12}, (_, i) => { const [x, y] = P((i + 1) * 30, 72); return `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20">${ar(i + 1)}</text>`; }).join('')}${Array.from({length: 60}, (_, i) => { const [x1, y1] = P(i * 6, 88), [x2, y2] = P(i * 6, i % 5 ? 84 : 80); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0E4D4F" stroke-width="${i % 5 ? 1 : 3}"/>`; }).join('')}<line x1="100" y1="100" x2="${P(b, 45)[0]}" y2="${P(b, 45)[1]}" stroke="#0E4D4F" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="100" x2="${P(a, 70)[0]}" y2="${P(a, 70)[1]}" stroke="#C4572E" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#0E4D4F"/></svg>`; };
const mins = Q('الوقت بالدقائق', () => { const h = R(1, 12), m = R(1, 11) * 5 + (R(0, 1) ? R(1, 4) : 0), f = (hh, mm) => ar(hh) + ':' + ar(String(mm).padStart(2, '0'));
  return {q: `${clockSvg(h, m)}<br>كم الساعة؟`, o: mix([...new Set([f(h, m), f(h, (m + 5) % 60), f(h % 12 + 1, m)])])}; }, 4);
const hijri = ['أشهر السنة الهجرية', (el, c) => ui().order(el, ['مُحرّم', 'صَفَر', 'ربيع الأوّل', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوّال', 'ذو القعدة', 'ذو الحجّة'], {title: 'رتّب أشهر السنة الهجرية', done: c.done})];
const hijQ = Q('السنة الهجرية', () => mix([{q: 'أوّل شهر في السنة الهجرية:', o: ['مُحرّم', 'رمضان', 'شوّال']}, {q: 'شهر الصيام:', o: ['رمضان', 'رجب', 'صفر']}, {q: 'يأتي عيد الفطر في شهر:', o: ['شوّال', 'رمضان', 'ذو الحجّة']}, {q: 'يأتي عيد الأضحى في شهر:', o: ['ذو الحجّة', 'مُحرّم', 'شوّال']}, {q: 'بدأ التاريخ الهجري بهجرة النبيّ ﷺ من مكّة إلى:', o: ['المدينة المنوّرة', 'الطائف', 'الحبشة']}, {q: 'عدد أشهر السنة الهجرية:', o: ['١٢', '١٠', '١٣']}])[0]);
const capQ = Q('اللتر والمليلتر', () => { const k = R(0, 1); if (k) { const m = R(1, 5); return {q: `${ar(m)} لتر = ؟ مليلتر`, o: [ar(m * 1000), ar(m * 100), ar(m * 10)]}; } return mix([{q: 'نقيس سعة خزّان الماء بـ:', o: ['اللتر', 'المليلتر']}, {q: 'نقيس سعة ملعقة الدواء بـ:', o: ['المليلتر', 'اللتر']}])[0]; });
const useT = Q('استعمل جدولاً', () => { const p = R(250, 750); return {q: `<table class="dt"><tr><td>📕 قصة</td><td>${ar(p)} دينار</td></tr><tr><td>✏️ قلم</td><td>٢٥٠ دينار</td></tr></table>كم ثمن قصة وقلم؟`, o: [ar(p + 250), ar(p - 250), ar(p + 500)]}; }, 4);
const SH = [['مثلّث', 3, '<path d="M50 10L92 88H8Z"/>'], ['مربّع', 4, '<rect x="14" y="14" width="72" height="72"/>'], ['مستطيل', 4, '<rect x="4" y="26" width="92" height="48"/>'], ['خماسي', 5, '<path d="M50 6L94 38 77 90H23L6 38Z"/>'], ['سداسي', 6, '<path d="M28 10H72L94 50 72 90H28L6 50Z"/>']];
const make = Q('تكوين الأشكال', () => mix([{q: '🔺🔺 مثلّثان قائمان متطابقان يكوّنان معاً:', o: ['مستطيلاً', 'دائرة', 'خماسياً']}, {q: '◼️◼️ مربّعان متجاوران يكوّنان:', o: ['مستطيلاً', 'مثلّثاً', 'دائرة']}, {q: 'ستّة مثلّثات متساوية الأضلاع تكوّن:', o: ['سداسياً', 'مربّعاً', 'خماسياً']}, ...SH.map(s => ({q: `<svg viewBox="0 0 100 100" width="100" fill="#2B9C9E" stroke="#0E4D4F" stroke-width="3">${s[2]}</svg><br>كم ضلعاً لهذا الشكل؟`, o: [ar(s[1]), ar(s[1] + 1), ar(s[1] - 1)]}))])[0]);
const draw = ['أرسم على الشبكة', (el, c) => { const pts = []; const go = () => { const P = pts.map(i => [20 + (i % 8) * 40, 20 + Math.floor(i / 8) * 40]);
  el.innerHTML = `<h3 class="center" style="font-size:26px">اضغط النقاط لترسم شكلاً مستوياً، ثمّ أغلقه</h3><svg viewBox="0 0 320 200" style="max-width:520px;display:block;margin:auto;touch-action:none">${P.length > 1 ? `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="#2B9C9E55" stroke="#0E4D4F" stroke-width="4"/>` : ''}${Array.from({length: 40}, (_, i) => `<circle data-i="${i}" cx="${20 + (i % 8) * 40}" cy="${20 + Math.floor(i / 8) * 40}" r="${pts.includes(i) ? 9 : 6}" fill="${pts.includes(i) ? '#C4572E' : '#0E4D4F'}" style="cursor:pointer"/>`).join('')}</svg>
   <p class="center" style="font-size:24px">${pts.length < 3 ? 'اختر ٣ نقاط على الأقل' : `رسمتَ شكلاً له ${ar(pts.length)} أضلاع و${ar(pts.length)} رؤوس: ${(SH.find(s => s[1] === pts.length) || ['مضلّع'])[0]}`}</p><div class="player"><button class="btn ghost" id="cl">🧽 امسح</button></div>`;
  el.querySelectorAll('[data-i]').forEach(d => d.onclick = () => { const i = +d.dataset.i; if (!pts.includes(i)) { pts.push(i); go(); if (pts.length === 4) c.done(3); } });
  el.querySelector('#cl').onclick = () => { pts.length = 0; go(); }; }; go(); }];
const shpPat = Q('ابحث عن نمط', () => { const s = mix(['🔺', '🟦', '🟡']).slice(0, 2), n = R(2, 3) * 2 + 1; return {q: `${s[0]} ${s[1]} ${s[0]} ${s[1]} … ما الشكل رقم ${ar(n)}؟`, o: [s[0], s[1]]}; }, 4);

const unitFix = Q('مضاعفات كسور الوحدة', () => { const d = R(3, 8), n = R(2, d - 1); return {q: `${Array(n).fill(F(1, d)).join(' + ')} = ؟`, o: [F(n, d), F(1, d * n), F(n, n + d)]}; });
const ordF = Q('ترتيب الكسور', () => { const d = [5, 6, 8][R(0, 2)], a = mix([1, 2, 3, 4].slice(0, 3)); const s = [...a].sort((x, y) => x - y); return {q: `رتّب تصاعدياً: ${a.map(x => F(x, d)).join(' ، ')}`, o: [s.map(x => F(x, d)).join(' ، '), [...s].reverse().map(x => F(x, d)).join(' ، ')]}; }, 4);
const drawF = Q('ارسم شكلاً', () => { const d = [4, 5, 6][R(0, 2)], a = R(1, d - 2), b = R(1, d - a - 1); return {q: `أكلت سلمى ${F(a, d)} الكعكة، وأكل أخوها ${F(b, d)}. كم أكلا معاً؟ <small class="note">(ارسم كعكة وقسّمها ${ar(d)} أجزاء)</small>`, o: [F(a + b, d), F(a + b, d + d), F(Math.abs(a - b) || 1, d)]}; }, 4);
const m01 = Q('الضرب في ٠ و ١', () => { const a = R(2, 99), k = R(0, 1); return {q: LTR(`${ar(a)} × ${ar(k)} = ؟`), o: k ? [ar(a), '١', '٠'] : ['٠', ar(a), '١']}; });
const m2x1 = Q('ضرب عدد من رقمين في رقم', () => { const a = R(11, 49), b = R(2, 5), t = Math.floor(a / 10) * 10, u = a % 10; return {q: `${LTR(`${ar(a)} × ${ar(b)} = ؟`)}<br><small class="note">فكّر: ${LTR(`(${ar(t)} × ${ar(b)}) + (${ar(u)} × ${ar(b)})`)}</small>`, o: [ar(a * b), ar(t * b + u), ar(a * b + b)]}; });
const m3 = Q('ضرب ثلاثة أعداد', () => { const a = R(2, 5), b = R(2, 5), c = R(1, 3); return {q: LTR(`${ar(a)} × ${ar(b)} × ${ar(c)} = ؟`), o: [ar(a * b * c), ar(a + b + c), ar(a * b + c)]}; });
const m4 = Q('الخطوات الأربع', () => { const a = R(3, 9), b = R(4, 9); return {q: `في الصفّ ${ar(a)} صفوف، في كلّ صفّ ${ar(b)} رحلات. كم رحلة في الصفّ؟`, o: [ar(a * b), ar(a + b), ar(a * b - b)]}; });
const divRel = Q('العلاقة بين القسمة والضرب', () => { const a = R(2, 9), b = R(2, 9); return {q: `${LTR(`${ar(a)} × ${ar(b)} = ${ar(a * b)}`)} إذن ${LTR(`${ar(a * b)} ÷ ${ar(a)} = ؟`)}`, o: [ar(b), ar(a), ar(a * b)]}; });
const divQ = Q('تدريبات على القسمة', () => { const a = R(2, 10), b = R(2, 10); return {q: LTR(`${ar(a * b)} ÷ ${ar(b)} = ؟`), o: mix([...new Set([ar(a), ar(a + 1), ar(b)])])}; });
const divRules = Q('قواعد القسمة', () => { const a = R(2, 50); return mix([{q: LTR(`${ar(a)} ÷ ${ar(a)} = ؟`), o: ['١', ar(a), '٠']}, {q: LTR(`${ar(a)} ÷ ١ = ؟`), o: [ar(a), '١', '٠']}, {q: LTR(`٠ ÷ ${ar(a)} = ؟`), o: ['٠', ar(a), '١']}])[0]; });
const sent = Q('كتابة جملة عددية', () => { const g = R(2, 6), q = R(3, 8); return {q: `وُزّعت ${ar(g * q)} برتقالة على ${ar(g)} سلال بالتساوي. ما الجملة العددية المناسبة؟`, o: [LTR(`${ar(g * q)} ÷ ${ar(g)} = ${ar(q)}`), LTR(`${ar(g * q)} − ${ar(g)} = ${ar(g * q - g)}`), LTR(`${ar(g * q)} + ${ar(g)} = ${ar(g * q + g)}`)]}; });

const CH = [
  ['الأعداد حتى ٩٩٩٩', [['مفهوم الألف والعدّ بالألوف', 8, thou, cnt1000], ['الأعداد من ١٠٠٠ إلى ٩٩٩٩', 10, T.aba, cnt1000], ['القيمة المكانية للأعداد حتى ٩٩٩٩', 12, T.aba, pv], ['قراءة العدد وكتابته', 14, wrd, exp], ['مقارنة الأعداد', 16, T.cmp], ['ترتيب الأعداد', 19, T.srt, sortP], ['التقريب إلى أقرب عشرة ومئة', 21, T.rl(10), T.rl(100), rnd(100)], ['خطة حلّ المسألة (أنشئ جدولاً)', 23, table]]],
  ['الجمع حتى العدد ٩٩٩٩', [['خصائص الجمع', 32, props], ['تقدير ناتج الجمع', 34, estA], ['جمع الأعداد المكوّنة من أربع مراتب', 36, T.col('+', 4)], ['الجمع مع إعادة التسمية', 38, T.col('+', 4)], ['جمع ثلاثة أعداد', 41, T.col('+', 3, 3)], ['خطة حلّ المسألة (الخطوات الأربع)', 43, four]]],
  ['الطرح حتى العدد ٩٩٩٩', [['طرح الأعداد المكوّنة من أربع مراتب', 50, T.col('-', 4)], ['الطرح مع إعادة التسمية', 52, T.col('-', 4)], ['الطرح مع وجود الأصفار', 55, zeros], ['الربط بين الجمع والطرح', 57, link], ['الأنماط العددية والجمل المفتوحة', 59, npat, open], ['خطة حلّ المسألة (أحلّ عكسياً)', 61, back]]],
  ['تمثيل البيانات وتفسيرها', [['تمثيل البيانات بالأعمدة', 68, bars], ['تفسير البيانات الممثّلة بالأعمدة', 70, bars], ['خطة حلّ المسألة (أنشئ قائمة)', 72, list]]],
  ['القياس', [['قياس الطول', 78, T.rul, lenU], ['قياس الكتلة', 80, T.scl, kg], ['الوقت بالدقائق', 82, mins], ['السنة الهجرية', 84, hijri, hijQ], ['وحدات السعة غير المعيارية', 86, T.cap], ['قياس السعة', 89, capQ], ['خطة حلّ المسألة (استعمل جدولاً)', 91, useT]]],
  ['الهندسة', [['الزوايا', 98, T.ang], ['تكوين الأشكال الهندسية', 100, make], ['رسم الأشكال الهندسية المستوية', 102, draw], ['قياس المساحة', 104, T.area], ['قياس الحجم', 106, T.vol, T.sol], ['خطة حلّ المسألة (ابحث عن نمط)', 108, shpPat]]],
  ['الكسور', [['مضاعفات كسور الوحدة', 116, unitFix], ['الكسور المتكافئة', 118, T.fb('eq')], ['مقارنة الكسور', 120, T.fb('cmp')], ['ترتيب الكسور', 122, ordF], ['جمع الكسور', 124, T.fb('add')], ['طرح الكسور', 126, T.fb('sub')], ['خطة حلّ المسألة (ارسم شكلاً)', 128, drawF]]],
  ['الضرب', [['الضرب في العدد صفر والعدد واحد', 136, m01], ['الضرب في العدد ٦', 138, T.tim(6)], ['الضرب في العدد ٧', 140, T.tim(7)], ['الضرب في العدد ٨', 142, T.tim(8)], ['الضرب في العدد ٩', 144, T.tim(9)], ['الضرب في العدد ١٠', 147, T.tim(10)], ['ضرب عدد من رقمين في عدد من رقم واحد', 149, m2x1], ['ضرب ثلاثة أعداد', 151, m3], ['خطة حلّ المسألة (الخطوات الأربع)', 153, T.arr(9), m4]]],
  ['القسمة', [['معنى القسمة', 162, T.shr], ['العلاقة بين القسمة والضرب', 164, divRel, T.arr(9)], ['تدريبات على القسمة', 167, divQ], ['قواعد القسمة', 169, divRules], ['خطة حلّ المسألة (كتابة جملة عددية)', 171, sent]]]
];
const lessons = [], C = S.content['3-math'] = {};
CH.forEach(([cn, ls], ci) => ls.forEach(([t, p0, ...tools]) => {
  lessons.push({t, k: 'الفصل ' + ar(ci + 1) + ': ' + cn, g: `أن يتقن التلميذ «${t}» بالأدوات المحسوسة على الشاشة ثم بالتمارين المتجدّدة.`});
  const pages = [p0, p0 + 1];
  C[lessons.length] = {steps: [
    {name: 'صفحات الكتاب', render: el => {
      el.innerHTML = `<div class="ptabs">${pages.map((n, i) => `<button class="${i ? '' : 'on'}" data-n="${n}">ص ${ar(n)}</button>`).join('')}</div><div id="pg"></div>`;
      const show = n => { ui().page(el.querySelector('#pg'), `assets/pages/g3-math/${n}.webp`); el.querySelectorAll('.ptabs button').forEach(x => x.classList.toggle('on', +x.dataset.n === n)); };
      el.querySelectorAll('.ptabs button').forEach(x => x.onclick = () => show(+x.dataset.n)); show(p0);
    }},
    ...tools.map(([name, fn]) => ({name, render: fn}))]};
}));
S.lessons['3-math'] = lessons;
}
