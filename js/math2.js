/* أدوات رياضيات الصف الثاني فما فوق: مكعّبات المئات، الجمع العمودي بإعادة التسمية، مصفوفات الضرب، الكسور، المسطرة، الميزان، إشارات العد، الرصف */
(() => {
const S = window.SIRAJ, $ = (s, r = document) => r.querySelector(s);
const {ar, R, rounds, choices} = S.math;
const mix = a => a.sort(() => Math.random() - .5);
const near = (k, d = [1, 10, 100]) => mix([...new Set([k, k + d[R(0, d.length - 1)], Math.max(0, k - d[R(0, d.length - 1)])])]).slice(0, 3);
S.math.fr = (n, d) => `<span class="fr"><b>${ar(n)}</b><b>${ar(d)}</b></span>`;
const ensure = (a, k) => a.includes(k) ? a : mix([k, ...a.slice(0, 2)]);

/* مكعّبات العدّ: ابنِ العدد بالمئات والعشرات والآحاد */
S.ui.blocks = (el, {max = 999, done} = {}) => rounds(el, 4, (box, next) => {
  const k = R(max > 99 ? 100 : 11, max), c = [0, 0, 0];
  box.innerHTML = `<h3>ابنِ العدد: <b class="big">${ar(k)}</b></h3><div class="b10"></div>
    <div class="b10-ctl">${[['مئات', 'flat'], ['عشرات', 'rod'], ['آحاد', 'one']].map(([n, cl], i) => max < 100 && i === 0 ? '' : `<div><b>${n}</b><button data-i="${i}" data-d="1">＋</button><span id="c${i}">٠</span><button data-i="${i}" data-d="-1">−</button></div>`).join('')}</div>
    <button class="btn gold" id="ok">تحقّق</button><p class="note" id="nt"></p>`;
  const draw = () => {
    $('.b10', box).innerHTML = `<div class="b10-h">${'<i class="flat"></i>'.repeat(c[0])}</div><div class="b10-t">${'<i class="rod"></i>'.repeat(c[1])}</div><div class="b10-o">${'<i class="one"></i>'.repeat(c[2])}</div>`;
    c.forEach((v, i) => { const s = $('#c' + i, box); if (s) s.textContent = ar(v); });
    $('#nt', box).textContent = `${ar(c[0])} مئات + ${ar(c[1])} عشرات + ${ar(c[2])} آحاد = ${ar(c[0] * 100 + c[1] * 10 + c[2])}`;
  };
  box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const i = +b.dataset.i; c[i] = Math.max(0, Math.min(9, c[i] + +b.dataset.d)); draw(); });
  $('#ok', box).onclick = () => { const ok = c[0] * 100 + c[1] * 10 + c[2] === k; $('#ok', box).textContent = ok ? 'صحيح ✓' : 'ليس بعد'; if (ok) S.say(String(k)); next(ok); };
  draw();
}, done);

/* الجمع/الطرح العمودي: عمود بعد عمود، مع حمل العشرة ظاهراً */
S.ui.column = (el, {op = '+', digits = 2, terms = 2, regroup = true, done} = {}) => rounds(el, 4, (box, next) => {
  const lo = 10 ** (digits - 1), hi = 10 ** digits - 1;
  let ns;
  if (op === '+') { do { ns = Array.from({length: terms}, () => R(lo, Math.floor(hi / terms))); } while (regroup && !(ns.reduce((a, b) => a + b % 10, 0) >= 10) && R(0, 3)); }
  else { const a = R(lo + 10, hi), b = R(Math.max(1, lo / 2 | 0), a - 1); ns = [a, b]; }
  const ans = op === '+' ? ns.reduce((a, b) => a + b) : ns[0] - ns[1], W = String(ans).length > digits ? digits + 1 : digits;
  const cols = Array.from({length: W}, (_, i) => W - 1 - i); // place index, left to right
  const dg = (n, p) => { const s = String(n); return p < s.length ? s[s.length - 1 - p] : ''; };
  let p = 0, carry = 0; const borrowed = [...String(ns[0]).padStart(W, '0')].map(Number).reverse(); let tried = false;
  box.innerHTML = `<h3>${op === '+' ? 'اجمع' : 'اطرح'} عموداً عموداً، ابدأ بالآحاد</h3>
    <table class="col"><tr class="cr">${cols.map(c => `<td id="k${c}"></td>`).join('')}<td></td></tr>
    ${ns.map((n, j) => `<tr>${cols.map(c => `<td data-r="${j}" data-c="${c}">${ar(dg(n, c))}</td>`).join('')}<td class="op">${j === ns.length - 1 ? (op === '+' ? '+' : '−') : ''}</td></tr>`).join('')}
    <tr class="ln">${cols.map(c => `<td id="a${c}" class="${c === 0 ? 'cur' : ''}">?</td>`).join('')}<td></td></tr></table>
    <p class="xpl-t" id="hint" style="font-size:22px;margin:4px"></p><div class="opts num" id="pad">${[...Array(10).keys()].map(d => `<button data-d="${d}">${ar(d)}</button>`).join('')}</div>`;
  const say = t => { $('#hint', box).textContent = t; };
  const step = () => {
    box.querySelectorAll('.col td').forEach(t => t.classList.remove('cur')); const a = $('#a' + p, box); if (a) a.classList.add('cur');
    if (op === '+') { const s = ns.reduce((x, n) => x + (+dg(n, p) || 0), 0) + carry; say(`${ns.map(n => ar(+dg(n, p) || 0)).join(' + ')}${carry ? ' + ' + ar(carry) + ' (المحمول)' : ''} = ${s >= 10 && p < W - 1 ? '؟ (اكتب الآحاد واحمل العشرة)' : '؟'}`); }
    else { let top = borrowed[p]; const b = +dg(ns[1], p) || 0;
      if (top < b) { borrowed[p] += 10; borrowed[p + 1] -= 1; $('#k' + p, box).textContent = ar(borrowed[p]); $('#k' + (p + 1), box).textContent = ar(borrowed[p + 1]); const tc = box.querySelector(`td[data-r="0"][data-c="${p + 1}"]`); if (tc) tc.classList.add('strike'); say(`${ar(top)} أصغر من ${ar(b)}: نستلف عشرة من المنزلة التالية فيصير ${ar(borrowed[p])}. الآن ${ar(borrowed[p])} − ${ar(b)} = ؟`); }
      else say(`${ar(top)} − ${ar(b)} = ؟`); }
  };
  box.querySelectorAll('#pad button').forEach(b => b.onclick = () => {
    const d = +b.dataset.d; let want, newCarry = 0;
    if (op === '+') { const s = ns.reduce((x, n) => x + (+dg(n, p) || 0), 0) + carry; want = s % 10; newCarry = Math.floor(s / 10); }
    else want = borrowed[p] - (+dg(ns[1], p) || 0);
    if (d !== want) { tried = true; b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400); return; }
    $('#a' + p, box).textContent = ar(d); $('#a' + p, box).classList.add('ok');
    if (op === '+') { carry = newCarry; if (carry && p + 1 < W) { const k = $('#k' + (p + 1), box); k.textContent = ar(carry); k.classList.add('pop'); } }
    p++;
    if (p >= W) { if ($('#a' + (W - 1), box).textContent === '?') $('#a' + (W - 1), box).textContent = ''; say(`${ns.map(ar).join(op === '+' ? ' + ' : ' − ')} = ${ar(ans)} ✓`); S.say(String(ans)); return next(!tried); }
    if (op === '-' && p === W - 1 && borrowed[p] - (+dg(ns[1], p) || 0) === 0 && W > 1) { $('#a' + p, box).textContent = ''; p++; say(`${ns.map(ar).join(' − ')} = ${ar(ans)} ✓`); return next(!tried); }
    step();
  });
  step();
}, done);

/* مصفوفة الضرب: صفوف × أعمدة */
S.ui.array = (el, {max = 5, done} = {}) => {
  let r = 2, c = 3;
  el.innerHTML = `<div class="sim"><h3>كوِّن المصفوفة وشاهد الضرب جمعاً متكرّراً</h3><div class="arr" id="ar"></div>
    <div class="arr-ctl"><label>الصفوف <button data-k="r" data-d="-1">−</button><b id="rv"></b><button data-k="r" data-d="1">＋</button></label>
    <label>في كل صف <button data-k="c" data-d="-1">−</button><b id="cv"></b><button data-k="c" data-d="1">＋</button></label></div>
    <p class="xpl-t" id="eq"></p><button class="btn ghost" id="sw">↻ أدِر المصفوفة (الإبدال)</button></div><div id="aq" style="margin-top:16px"></div>`;
  const ic = ['🍎', '⭐', '🌸', '🍪'][R(0, 3)];
  const draw = () => {
    $('#ar', el).style.gridTemplateColumns = `repeat(${c},1fr)`;
    $('#ar', el).innerHTML = Array.from({length: r * c}, (_, i) => `<span style="--d:${i * .03}s">${ic}</span>`).join('');
    $('#rv', el).textContent = ar(r); $('#cv', el).textContent = ar(c);
    $('#eq', el).textContent = `${Array(r).fill(ar(c)).join(' + ')} = ${ar(r)} × ${ar(c)} = ${ar(r * c)}`;
  };
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const v = Math.max(1, Math.min(max, (b.dataset.k === 'r' ? r : c) + +b.dataset.d)); b.dataset.k === 'r' ? r = v : c = v; draw(); S.say(`${r} في ${c} يساوي ${r * c}`); });
  $('#sw', el).onclick = () => { [r, c] = [c, r]; draw(); S.say('تغيّر ترتيب العددين، والناتج نفسه'); };
  draw();
  rounds($('#aq', el), 4, (box, next) => { const a = R(1, max), b = R(1, max); box.innerHTML = `<h3>${Array(a).fill(ar(b)).join(' + ')} = ${ar(a)} × ${ar(b)} = ؟</h3>`; choices(box, a * b, ensure(near(a * b, [1, 2, b]), a * b), next); }, done);
};

/* الكسور: قطّع الشكل ولوّن */
S.ui.fraction = (el, {dens = [2, 3, 4], nums = false, done} = {}) => rounds(el, 4, (box, next) => {
  const d = dens[R(0, dens.length - 1)], n = nums ? R(1, d - 1) : 1, shape = R(0, 1);
  const on = new Set();
  const part = i => shape ? (() => { const a0 = i / d * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / d * 2 * Math.PI - Math.PI / 2; return `<path data-i="${i}" d="M100 100L${100 + 90 * Math.cos(a0)} ${100 + 90 * Math.sin(a0)}A90 90 0 ${d === 1 ? 1 : 0} 1 ${100 + 90 * Math.cos(a1)} ${100 + 90 * Math.sin(a1)}Z"/>`; })()
    : `<rect data-i="${i}" x="${10 + i * 180 / d}" y="40" width="${180 / d}" height="120"/>`;
  box.innerHTML = `<h3>لوِّن <b class="big" style="font-size:40px">${S.math.fr(n, d)}</b> من الشكل <small class="note">(${ar(n)} من ${ar(d)} أجزاء متساوية)</small></h3>
    <svg viewBox="0 0 200 200" class="frs">${Array.from({length: d}, (_, i) => part(i)).join('')}</svg><br><button class="btn gold" id="ok">تحقّق</button>`;
  box.querySelectorAll('[data-i]').forEach(p => p.onclick = () => { const i = p.dataset.i; on.has(i) ? on.delete(i) : on.add(i); p.classList.toggle('on'); });
  $('#ok', box).onclick = () => { const ok = on.size === n; $('#ok', box).textContent = ok ? 'صحيح ✓' : `لوّنت ${ar(on.size)}، المطلوب ${ar(n)}`; if (ok) S.say(n === 1 ? `واحد من ${d}` : `${n} من ${d}`); next(ok); };
}, done);

/* المسطرة: اقرأ الطول بالسنتيمتر */
S.ui.ruler = (el, {done} = {}) => rounds(el, 4, (box, next) => {
  const L = R(3, 14), it = [['✏️', '#E3B451'], ['🖍️', '#C4572E'], ['🥕', '#F28C38'], ['🪥', '#2B9C9E']][R(0, 3)], u = 40;
  box.innerHTML = `<h3>كم طول الشيء بالسنتيمتر؟</h3><svg viewBox="0 0 ${16 * u + 20} 120" class="rul">
    <rect x="10" y="10" width="${L * u}" height="30" rx="10" fill="${it[1]}"/><text x="${10 + L * u / 2}" y="34" font-size="22" text-anchor="middle">${it[0]}</text>
    <rect x="0" y="50" width="${16 * u + 20}" height="60" fill="#F6E7B8" stroke="#B8862B"/>${Array.from({length: 16}, (_, i) => `<line x1="${10 + i * u}" y1="50" x2="${10 + i * u}" y2="72" stroke="#333" stroke-width="2"/><text x="${10 + i * u}" y="96" font-size="16" text-anchor="middle">${ar(i)}</text>`).join('')}
    ${Array.from({length: 15}, (_, i) => `<line x1="${30 + i * u}" y1="50" x2="${30 + i * u}" y2="62" stroke="#333"/>`).join('')}</svg>`;
  choices(box, L, mix([L, L + 1, L - 1]), next, x => ar(x) + ' سم');
}, done);

/* الميزان بالغرام: ضع الأثقال حتى يتوازن */
S.ui.scale = (el, {done} = {}) => rounds(el, 3, (box, next) => {
  const it = [['🍎', 'تفاحة', 150], ['🍌', 'موزة', 120], ['🧀', 'قطعة جبن', 250], ['🍞', 'صمّونة', 80], ['🥚', 'بيضة', 60]][R(0, 4)];
  let w = 0; const W = [10, 20, 50, 100];
  box.innerHTML = `<h3>ضع الأثقال حتى يتوازن الميزان مع ${it[1]}</h3><svg viewBox="0 0 400 220" class="scl"><path d="M200 60v130M150 200h100" stroke="#555" stroke-width="8"/>
    <g id="beam"><line x1="60" y1="60" x2="340" y2="60" stroke="#0E4D4F" stroke-width="8" stroke-linecap="round"/><path d="M40 60h80l-10 40h-60z" fill="#E3B451"/><path d="M280 60h80l-10 40h-60z" fill="#E3B451"/>
    <text x="80" y="54" font-size="40" text-anchor="middle">${it[0]}</text><text id="wt" x="320" y="54" font-size="20" text-anchor="middle"></text></g><circle cx="200" cy="60" r="9" fill="#333"/></svg>
    <div class="opts num">${W.map(g => `<button data-g="${g}">+${ar(g)} غ</button>`).join('')}<button data-g="0">إفراغ</button></div><p class="xpl-t" id="sr"></p>`;
  const draw = () => { const t = Math.max(-14, Math.min(14, (it[2] - w) / 8)); $('#beam', box).setAttribute('transform', `rotate(${-t} 200 60)`); $('#wt', box).textContent = w ? ar(w) + ' غ' : ''; };
  box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = +b.dataset.g; w = g ? w + g : 0; draw();
    if (w === it[2]) { $('#sr', box).textContent = `توازن! كتلة ${it[1]} = ${ar(w)} غراماً`; S.say(`كتلة ${it[1]} ${w} غراماً`); next(true); } else if (w > it[2]) $('#sr', box).textContent = 'ثقيل جداً! أفرغ وجرّب'; });
  draw();
}, done);

/* إشارات العد */
S.ui.tally = (el, {done} = {}) => rounds(el, 4, (box, next) => {
  const k = R(3, 23), g = Math.floor(k / 5), r = k % 5;
  const five = '<svg viewBox="0 0 70 60" width="70"><path d="M10 5v50M22 5v50M34 5v50M46 5v50M2 45L58 12" stroke="#0E4D4F" stroke-width="5" stroke-linecap="round"/></svg>';
  const ones = `<svg viewBox="0 0 ${r * 12 + 6} 60" width="${r * 12 + 6}">${Array.from({length: r}, (_, i) => `<path d="M${8 + i * 12} 5v50" stroke="#0E4D4F" stroke-width="5" stroke-linecap="round"/>`).join('')}</svg>`;
  box.innerHTML = `<h3>كم تمثّل إشاراتُ العد؟ <small class="note">(كل حزمة = ٥)</small></h3><div class="tly">${five.repeat(g)}${r ? ones : ''}</div>`;
  choices(box, k, mix([k, k + 1, k + 5 > 25 ? k - 5 : k + 5]), next);
}, done);

/* الرصف: غطِّ الشبكة بالأشكال بلا فراغات */
S.ui.tiles = (el, {done} = {}) => {
  const N = 6, cols = ['#2B9C9E', '#E3B451'];
  el.innerHTML = `<div class="sim"><h3>الرصف: المس المربّعات لتكوّن نمطاً يغطّي الأرضية بلا فراغات</h3><div class="tls">${Array.from({length: N * N}, (_, i) => `<button data-i="${i}"></button>`).join('')}</div>
    <div><button class="btn ghost" id="pt">نمط جاهز (رقعة)</button> <button class="btn ghost" id="cl">مسح</button></div><p class="note" id="tn"></p></div>`;
  const cells = [...el.querySelectorAll('.tls button')]; let fired = false;
  const chk = () => { const n = cells.filter(b => b.dataset.v).length; $('#tn', el).textContent = `غطّيت ${ar(n)} من ${ar(N * N)}`; if (n === N * N && !fired) { fired = true; S.say('أحسنت! غطّيت الأرضية كلها بلا فراغات'); done?.(3); } };
  cells.forEach(b => b.onclick = () => { const v = ((+b.dataset.v || 0) + 1) % 3; b.dataset.v = v || ''; b.style.background = v ? cols[v - 1] : ''; chk(); });
  $('#pt', el).onclick = () => { cells.forEach((b, i) => { const v = (i % N + Math.floor(i / N)) % 2 + 1; b.dataset.v = v; b.style.background = cols[v - 1]; }); chk(); };
  $('#cl', el).onclick = () => { cells.forEach(b => { b.dataset.v = ''; b.style.background = ''; }); fired = false; chk(); };
};

/* زوجي وفردي: رتّب الأشياء أزواجاً */
S.ui.oddEven = (el, {done} = {}) => rounds(el, 5, (box, next) => {
  const k = R(3, 14), ic = ['🧦', '👟', '🍒', '🐤'][R(0, 3)];
  box.innerHTML = `<h3>نرتّب ${ar(k)} أزواجاً: هل العدد زوجي أم فردي؟</h3><div class="pairs">${Array.from({length: Math.ceil(k / 2)}, (_, i) => `<span>${ic}${2 * i + 1 < k ? ic : '<i class="lone"></i>'}</span>`).join('')}</div>`;
  const opts = ['زوجي', 'فردي'];
  box.insertAdjacentHTML('beforeend', `<div class="opts num">${opts.map(o => `<button data-v="${o}">${o}</button>`).join('')}</div>`);
  box.querySelectorAll('.opts button').forEach(b => b.onclick = () => { const ok = (b.dataset.v === 'زوجي') === (k % 2 === 0); b.classList.add(ok ? 'ok' : 'no'); if (ok) S.say(k + (k % 2 ? ' عدد فردي، بقي واحد بلا زوج' : ' عدد زوجي')); next(ok); });
}, done);

/* تقريب إلى أقرب عشرة على خط الأعداد */
S.ui.round10 = (el, {done} = {}) => rounds(el, 5, (box, next) => {
  let k; do { k = R(11, 98); } while (k % 10 === 0);
  const lo = k - k % 10, hi = lo + 10, ans = k % 10 >= 5 ? hi : lo;
  box.innerHTML = `<h3>قرّب ${ar(k)} إلى أقرب عشرة</h3><svg viewBox="0 0 420 90" class="nl10"><line x1="20" y1="50" x2="400" y2="50" stroke="#0E4D4F" stroke-width="4"/>
    ${Array.from({length: 11}, (_, i) => `<line x1="${20 + i * 38}" y1="40" x2="${20 + i * 38}" y2="60" stroke="#0E4D4F" stroke-width="${i % 10 ? 2 : 4}"/><text x="${20 + i * 38}" y="84" font-size="${i % 10 ? 13 : 18}" text-anchor="middle" font-weight="${i % 10 ? 400 : 700}">${ar(lo + i)}</text>`).join('')}
    <circle cx="${20 + (k - lo) * 38}" cy="30" r="12" fill="#C4572E"/><text x="${20 + (k - lo) * 38}" y="14" font-size="14" text-anchor="middle">${ar(k)}</text></svg>`;
  choices(box, ans, mix([lo, hi]), next);
}, done);
})();
