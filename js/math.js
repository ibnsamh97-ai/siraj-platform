/* Siraj — math manipulatives for the board: every tool is operated by hand, with random new tasks. */
(() => {
const S = window.SIRAJ, $ = (s, r = document) => r.querySelector(s);
S.ui = S.ui || {};
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const ICONS = ['🍎', '⭐', '🐟', '🎈', '🌸', '🚗', '🐥', '⚽', '🍊', '🦋'];
const stars = (right, n) => right === n ? 3 : right >= n * .6 ? 2 : 1;
S.math = {ar, R};

/* generic round runner: makes `n` tasks, each built by `mk(el, next)` that calls next(correct) */
const rounds = (el, n, mk, done) => {
  let i = 0, right = 0;
  const go = () => {
    if (i === n) { const st = stars(right, n); el.innerHTML = `<div class="empty"><h2>${st === 3 ? 'ممتاز!' : 'أحسنت المحاولة'}</h2><p style="font-size:26px">${ar(right)} من ${ar(n)}</p><p class="stars" style="font-size:48px">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</p><button class="btn" id="ag">مرّة أخرى</button></div>`; done?.(st); $('#ag', el).onclick = () => { i = right = 0; go(); }; return; }
    el.innerHTML = `<div class="mq"><div class="dots">${Array.from({length: n}, (_, j) => `<i class="${j < i ? 'on' : ''}"></i>`).join('')}</div><div class="mq-b"></div></div>`;
    let tried = false;
    mk($('.mq-b', el), ok => { if (ok) { if (!tried) right++; i++; setTimeout(go, 800); } else tried = true; });
  };
  go();
};
const choices = (box, ans, opts, cb, fmt = ar) => {
  box.insertAdjacentHTML('beforeend', `<div class="opts num">${opts.map(o => `<button data-v="${o}">${fmt(o)}</button>`).join('')}</div>`);
  box.querySelectorAll('.opts button').forEach(b => b.onclick = () => { const ok = b.dataset.v == ans; b.classList.add(ok ? 'ok' : 'no'); if (ok) S.say(String(ans)); cb(ok); });
};
const near = (a, lo = 0, hi = 20) => [...new Set([a, a + 1, a - 1, a + 2].filter(x => x >= lo && x <= hi))].slice(0, 3).sort(() => Math.random() - .5);
const objs = (n, ic) => `<div class="objs">${Array.from({length: n}, (_, i) => `<span style="--d:${i * .06}s">${ic}</span>`).join('')}</div>`;

/* 1. count objects (tap to count, then pick the number) */
S.ui.count = (el, {min = 1, max = 10, n = 5, done} = {}) => rounds(el, n, (box, next) => {
  const k = R(min, max), ic = ICONS[R(0, 9)];
  box.innerHTML = `<h3>كم عددُها؟ <small class="note">(المس كلَّ واحدةٍ لتعدّها)</small></h3>${objs(k, ic)}<p class="cnt"></p>`;
  let c = 0; box.querySelectorAll('.objs span').forEach(s => s.onclick = () => { if (s.dataset.c) return; s.dataset.c = ++c; s.classList.add('cn'); s.setAttribute('data-n', ar(c)); $('.cnt', box).textContent = ar(c); S.say(String(c)); });
  choices(box, k, near(k, 0, max + 2), next);
}, done);

/* 2. ten frame / number writing: show a number with dots, pick or build */
S.ui.frame = (el, {max = 10, done} = {}) => rounds(el, 5, (box, next) => {
  const k = R(1, max), cells = max > 10 ? 20 : 10;
  box.innerHTML = `<h3>اِملأ الإطار بالعدد <b class="big">${ar(k)}</b></h3><div class="tframe ${cells > 10 ? 'two' : ''}">${Array.from({length: cells}, () => '<button></button>').join('')}</div><button class="btn gold" id="ck">تحقّق</button>`;
  box.querySelectorAll('.tframe button').forEach(b => b.onclick = () => b.classList.toggle('on'));
  $('#ck', box).onclick = () => { const c = box.querySelectorAll('.tframe .on').length; const ok = c === k; $('#ck', box).textContent = ok ? 'صحيح ✓' : `وضعتَ ${ar(c)}، حاول مرّة أخرى`; next(ok); };
}, done);

/* 3. add / subtract with counters that move */
S.ui.addsub = (el, o = {}) => { const {op = '+', max = 10, done} = o; return rounds(el, 5, (box, next) => {
  let a = R(op === '+' ? 0 : 2, max), b = op === '+' ? R(0, max - a) : R(0, a);
  const ic = ICONS[R(0, 9)], ans = op === '+' ? a + b : a - b;
  box.innerHTML = `<div class="addsub ${op === '-' ? 'sub' : ''}"><div class="grp g1">${max > 20 ? `<b class="big">${ar(a)}</b>` : objs(a, ic)}</div><div class="sym">${op === '+' ? '+' : '−'}</div><div class="grp g2">${op === '+' && max <= 20 ? objs(b, ic) : `<b class="big">${ar(b)}</b>`}</div></div>
    <p class="eq">${ar(a)} ${op === '+' ? '+' : '−'} ${ar(b)} = <span>؟</span></p><button class="btn ghost" id="sh">${op === '+' ? '🔗 اِجمعها' : '✋ اُطرح'}</button>`;
  $('#sh', box).onclick = () => {
    if (op === '+') box.querySelector('.addsub').classList.add('join');
    else [...box.querySelectorAll('.g1 .objs span')].slice(-b).forEach((s, i) => setTimeout(() => s.classList.add('gone'), i * 150));
  };
  choices(box, ans, near(ans, 0, Math.max(20, max)), ok => { if (ok) $('.eq span', box).textContent = ar(ans); next(ok); });
}, done); };

/* 4. compare two groups/numbers: > < = */
S.ui.compare = (el, {max = 9, done} = {}) => rounds(el, 5, (box, next) => {
  const a = R(0, max), b = R(0, max), ans = a > b ? '>' : a < b ? '<' : '=';
  box.innerHTML = `<h3>قارِنْ: ضع العلامة المناسبة</h3><div class="cmp"><div>${max <= 10 ? objs(a, '🔵') : ''}<b class="big">${ar(a)}</b></div><div class="cmp-s">؟</div><div>${max <= 10 ? objs(b, '🟠') : ''}<b class="big">${ar(b)}</b></div></div>`;
  choices(box, ans, ['>', '<', '='], ok => { if (ok) $('.cmp-s', box).textContent = ans; next(ok); }, x => x);
}, done);

/* 5. number line: before / after / between, hop the frog */
S.ui.line = (el, {max = 10, mode = 'next', done} = {}) => rounds(el, 5, (box, next) => {
  const a = R(1, max - 2), ans = mode === 'prev' ? a - 1 : mode === 'mid' ? a + 1 : a + 1;
  const q = mode === 'prev' ? `ما العددُ السابقُ للعدد ${ar(a)}؟` : mode === 'mid' ? `ما العددُ بين ${ar(a)} و ${ar(a + 2)}؟` : `ما العددُ التالي للعدد ${ar(a)}؟`;
  const ticks = Array.from({length: max + 1}, (_, i) => i);
  box.innerHTML = `<h3>${q}</h3><div class="nline"><div class="frog" style="--x:${a / max}">🐸</div>${ticks.map(i => `<span style="--x:${i / max}"><i></i><b>${i === ans ? '؟' : ar(i)}</b></span>`).join('')}</div>`;
  choices(box, ans, near(ans, 0, max), ok => { if (ok) { box.querySelector('.frog').style.setProperty('--x', ans / max); box.querySelectorAll('.nline b').forEach(x => x.textContent === '؟' && (x.textContent = ar(ans))); } next(ok); });
}, done);

/* 6. order numbers: tap from smallest to largest */
S.ui.sortnum = (el, {max = 9, done} = {}) => rounds(el, 4, (box, next) => {
  const ns = [...new Set(Array.from({length: 8}, () => R(0, max)))].slice(0, 4), sorted = [...ns].sort((x, y) => x - y);
  let k = 0, bad = false;
  box.innerHTML = `<h3>رتّب الأعداد من الأصغر إلى الأكبر</h3><div class="slots">${ns.map(() => '<span></span>').join('')}</div><div class="tiles2">${ns.map(x => `<button>${ar(x)}</button>`).join('')}</div>`;
  box.querySelectorAll('.tiles2 button').forEach((b, j) => b.onclick = () => {
    if (ns[j] === sorted[k]) { box.querySelectorAll('.slots span')[k].textContent = ar(ns[j]); box.querySelectorAll('.slots span')[k].classList.add('in'); b.disabled = true; if (++k === ns.length) next(!bad); }
    else { bad = true; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); }
  });
}, done);

/* 7. patterns: complete the colour/shape pattern */
S.ui.pattern = (el, {done} = {}) => rounds(el, 5, (box, next) => {
  const sets = [['🔴', '🔵'], ['🟡', '🟢', '🟢'], ['⭐', '🌙'], ['🔺', '⬛', '⬛'], ['🍎', '🍌', '🍇']], u = sets[R(0, sets.length - 1)];
  const seq = Array.from({length: u.length * 3}, (_, i) => u[i % u.length]), ans = u[seq.length % u.length];
  box.innerHTML = `<h3>ما الشكلُ التالي في النمط؟</h3><div class="patt">${seq.map((x, i) => `<span style="--d:${i * .1}s">${x}</span>`).join('')}<span class="q">؟</span></div>`;
  choices(box, ans, [...new Set([...u, '🟣'])].slice(0, 3), ok => { if (ok) $('.patt .q', box).textContent = ans; next(ok); }, x => x);
}, done);

/* 8. tens and ones (place value) with rods and cubes */
S.ui.place = (el, {max = 99, done} = {}) => rounds(el, 5, (box, next) => {
  const k = R(11, max), t = Math.floor(k / 10), o = k % 10;
  box.innerHTML = `<h3>ما العددُ الذي تمثّله العشراتُ والآحاد؟</h3><div class="pv"><div class="pv-t">${Array.from({length: t}, () => '<i class="rod">' + '<b></b>'.repeat(10) + '</i>').join('')}<small>${ar(t)} عشرات</small></div><div class="pv-o">${'<b></b>'.repeat(o)}<small>${ar(o)} آحاد</small></div></div>`;
  choices(box, k, [...new Set([k, o * 10 + t, k + 10 > 99 ? k - 10 : k + 10])].sort(() => Math.random() - .5), next);
}, done);

/* 9. clock: drag the hand to the asked hour */
S.ui.clock = (el, {half = false, quarter = false, done} = {}) => rounds(el, 4, (box, next) => {
  if (quarter) half = true;
  const h = R(1, 12), m = quarter ? [0, 15, 30, 45][R(0, 3)] : half && R(0, 1) ? 30 : 0;
  let hh = 12, mm = 0;
  box.innerHTML = `<h3>اِضبطِ الساعةَ على: <b class="big" style="direction:ltr;display:inline-block">${ar(h)}:${ar(String(m).padStart(2, "0"))}</b> <small class="note">(اسحبِ العقربَ القصير${half ? '، والطويلَ للدقائق' : ''})</small></h3>
  <svg class="clock" viewBox="0 0 300 300"><circle cx="150" cy="150" r="140" fill="#fff" stroke="#0E4D4F" stroke-width="8"/>${Array.from({length: 12}, (_, i) => { const a = (i + 1) * Math.PI / 6; return `<text x="${150 + 112 * Math.sin(a)}" y="${160 - 112 * Math.cos(a)}" font-size="26" font-weight="700" text-anchor="middle" font-family="Noto Kufi Arabic">${ar(i + 1)}</text>`; }).join('')}
  <line id="mh" x1="150" y1="150" x2="150" y2="40" stroke="#2B9C9E" stroke-width="8" stroke-linecap="round"/><line id="hh" x1="150" y1="150" x2="150" y2="80" stroke="#C4572E" stroke-width="12" stroke-linecap="round"/><circle cx="150" cy="150" r="10" fill="#14302F"/></svg><button class="btn gold" id="ck">تحقّق</button>`;
  const svg = $('svg', box), H = $('#hh', svg), M = $('#mh', svg);
  const draw = () => { const ha = ((hh % 12) + mm / 60) * Math.PI / 6, ma = mm * Math.PI / 30; H.setAttribute('x2', 150 + 70 * Math.sin(ha)); H.setAttribute('y2', 150 - 70 * Math.cos(ha)); M.setAttribute('x2', 150 + 110 * Math.sin(ma)); M.setAttribute('y2', 150 - 110 * Math.cos(ma)); };
  let which;
  svg.onpointerdown = e => { which = half && e.target.id === 'mh' ? 'm' : 'h'; svg.setPointerCapture(e.pointerId); };
  svg.onpointermove = e => { if (!which) return; const r = svg.getBoundingClientRect(); const a = Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)); const t = (a < 0 ? a + 2 * Math.PI : a) / (2 * Math.PI);
    if (which === 'h') hh = Math.round(t * 12) || 12; else mm = quarter ? (Math.round(t * 4) % 4) * 15 : Math.round(t * 2) % 2 ? 30 : 0; draw(); };
  svg.onpointerup = () => { which = null; };
  draw();
  $('#ck', box).onclick = () => { const ok = hh === h && mm === m; $('#ck', box).textContent = ok ? 'صحيح ✓' : 'ليس بعد، حاول'; if (ok) S.say(m === 45 ? `الساعة ${h % 12 + 1} إلا ربعاً` : `الساعة ${h}${['', ' والربع', ' والنصف'][m / 15]}`); next(ok); };
}, done);

/* 10. 3D solids (three.js via S.ui.three) */
S.ui.solids = el => {
  const list = [['المكعّب', 'cube'], ['الكرة', 'sphere'], ['الأسطوانة', 'cyl'], ['المخروط', 'cone'], ['متوازي المستطيلات', 'box']];
  el.innerHTML = `<div class="ptabs">${list.map(([n, k], i) => `<button data-k="${k}" class="${i ? '' : 'on'}">${n}</button>`).join('')}</div><div id="sv"></div>`;
  const show = k => {
    el.querySelectorAll('.ptabs button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
    S.cleanup?.();
    S.ui.three($('#sv', el), (T, scene) => {
      const geo = {cube: new T.BoxGeometry(3, 3, 3), sphere: new T.SphereGeometry(2, 48, 32), cyl: new T.CylinderGeometry(1.6, 1.6, 3.4, 48), cone: new T.ConeGeometry(1.9, 3.6, 48), box: new T.BoxGeometry(4.6, 2.2, 2.6)}[k];
      const mesh = new T.Mesh(geo, new T.MeshStandardMaterial({color: 0x2B9C9E, roughness: .5, metalness: .05}));
      const edges = new T.LineSegments(new T.EdgesGeometry(geo, 30), new T.LineBasicMaterial({color: 0xB8862B}));
      const g = new T.Group(); g.add(mesh, edges); scene.add(g); return g;
    }, {hint: 'اسحب لتدوير الشكل، وقرّب بإصبعين', dist: 9});
  };
  el.querySelectorAll('.ptabs button').forEach(b => b.onclick = () => show(b.dataset.k)); show('cube');
};

/* 11. picture graph: tap to sort items into columns, then read the graph */
S.ui.graph = (el, {done} = {}) => {
  const kinds = ['🍎', '🍌', '🍇'], items = Array.from({length: 10}, () => kinds[R(0, 2)]);
  const cnt = {}; kinds.forEach(k => cnt[k] = 0);
  el.innerHTML = `<h3 class="center">صنِّف الفواكه: المس كلَّ فاكهة لتذهبَ إلى عمودها</h3><div class="objs pile">${items.map(x => `<span>${x}</span>`).join('')}</div><div class="pg">${kinds.map(k => `<div data-k="${k}"><div class="col"></div><b>${k}</b></div>`).join('')}</div><div id="gq"></div>`;
  let left = items.length;
  el.querySelectorAll('.pile span').forEach(s => s.onclick = () => {
    const k = s.textContent; cnt[k]++; s.remove(); el.querySelector(`.pg [data-k="${k}"] .col`).insertAdjacentHTML('afterbegin', `<span>${k}</span>`);
    if (--left === 0) { const mx = kinds.reduce((a, b) => cnt[a] >= cnt[b] ? a : b); rounds($('#gq', el), 1, (box, next) => { box.innerHTML = '<h3>أيُّ الفواكه أكثر؟</h3>'; choices(box, mx, kinds, next, x => x); }, done); }
  });
};

/* 12. sort by colour or shape */
S.ui.classify = (el, {done} = {}) => rounds(el, 5, (box, next) => {
  const groups = [['🔴', '🍎', '🍓', '🌹', '🍒'], ['🟢', '🥒', '🍏', '🌿', '🥦'], ['🟡', '🍌', '🌻', '🧀', '⭐']];
  const g = groups[R(0, 2)], odd = groups.filter(x => x !== g)[R(0, 1)][R(1, 4)];
  const set = [...g.slice(1, 4), odd].sort(() => Math.random() - .5);
  box.innerHTML = `<h3>أيُّ شيءٍ لا ينتمي إلى المجموعة؟</h3>`;
  choices(box, odd, set, next, x => `<span style="font-size:56px">${x}</span>`);
}, done);
S.math.rounds = rounds; S.math.choices = choices; S.math.stars = stars;
})();
