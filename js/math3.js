/* أدوات رياضيات الصف الثالث: لوحة المنازل (حتى ٩٩٩٩)، مستكشف جدول الضرب، التوزيع (القسمة)، شبكة المساحة، مكعّبات الحجم،
   الزاوية القائمة، أوعية السعة، أشرطة الكسور، وخطّ الأعداد للتقريب. كل أداة تولّد مهامّ جديدة ويحرّكها التلميذ بيده. */
(() => {
const S = window.SIRAJ, $ = (s, r) => r.querySelector(s), {ar, R, rounds, choices} = S.math;
const mix = a => a.sort(() => Math.random() - .5);
const opts3 = (a, d = [1, -1, 2]) => mix([...new Set([a, ...d.map(x => a + x)])].filter(x => x >= 0)).slice(0, 3).concat().sort(() => Math.random() - .5);

/* لوحة المنازل: أربع خانات (آلاف، مئات، عشرات، آحاد) بخرزات العدّاد */
S.ui.abacus = (el, {done} = {}) => rounds(el, 4, (box, next) => {
  const k = R(1000, 9999), c = [0, 0, 0, 0], N = ['آلاف', 'مئات', 'عشرات', 'آحاد'], COL = ['#C4572E', '#B8862B', '#2B9C9E', '#3E8A4F'];
  box.innerHTML = `<h3>كوِّن العدد على العدّاد: <b class="big">${ar(k)}</b></h3>
    <svg viewBox="0 0 400 230" style="max-width:520px;width:100%"><rect x="10" y="200" width="380" height="16" rx="6" fill="#8A5A2B"/>${N.map((_, i) => `<line x1="${60 + i * 95}" y1="30" x2="${60 + i * 95}" y2="200" stroke="#6B4B2B" stroke-width="5"/><g id="r${i}"></g><text x="${60 + i * 95}" y="228" text-anchor="middle" font-size="16">${N[i]}</text>`).join('')}</svg>
    <div class="b10-ctl" style="direction:ltr">${N.map((n, i) => `<div><button data-i="${i}" data-d="-1">−</button><b id="c${i}">٠</b><button data-i="${i}" data-d="1">＋</button></div>`).join('')}</div>
    <p class="note" id="nt"></p><button class="btn gold" id="ok">تحقّق</button>`;
  const draw = () => { N.forEach((_, i) => { $('#r' + i, box).innerHTML = Array.from({length: c[i]}, (_, j) => `<ellipse cx="${60 + i * 95}" cy="${188 - j * 17}" rx="22" ry="8" fill="${COL[i]}"/>`).join(''); $('#c' + i, box).textContent = ar(c[i]); });
    $('#nt', box).textContent = `${ar(c[0])} آلاف + ${ar(c[1])} مئات + ${ar(c[2])} عشرات + ${ar(c[3])} آحاد = ${ar(c[0] * 1000 + c[1] * 100 + c[2] * 10 + c[3])}`; };
  box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const i = +b.dataset.i; c[i] = Math.max(0, Math.min(9, c[i] + +b.dataset.d)); draw(); });
  $('#ok', box).onclick = () => { const ok = c[0] * 1000 + c[1] * 100 + c[2] * 10 + c[3] === k; $('#ok', box).textContent = ok ? 'صحيح ✓' : 'ليس بعد'; if (ok) S.say(String(k)); next(ok); };
  draw();
}, done);

/* مستكشف جدول الضرب: صفوف من النقاط تُبنى صفّاً صفّاً، ثمّ سؤال سريع */
S.ui.times = (el, {n = 6, done} = {}) => {
  let k = 1;
  const draw = () => { el.innerHTML = `<h3 class="center" style="font-size:28px">جدول الضرب في العدد ${ar(n)} — أضف صفّاً</h3>
    <div style="display:grid;gap:6px;justify-content:center;margin:10px auto">${Array.from({length: k}, (_, r) => `<div style="display:flex;gap:6px;align-items:center"><small style="width:30px">${ar(r + 1)}</small>${'<i style="width:22px;height:22px;border-radius:50%;background:#2B9C9E;display:inline-block"></i>'.repeat(n)}</div>`).join('')}</div>
    <p class="center" style="font-size:34px;direction:ltr">${ar(k)} × ${ar(n)} = <b>${ar(k * n)}</b></p>
    <div class="player"><button class="btn ghost" id="m">− صفّ</button><button class="btn gold" id="p">＋ صفّ</button><button class="btn ghost" id="q">🎯 اختبرني</button></div>`;
    $('#p', el).onclick = () => { if (k < 10) { k++; draw(); S.say(`${k} في ${n} يساوي ${k * n}`); } };
    $('#m', el).onclick = () => { if (k > 1) { k--; draw(); } };
    $('#q', el).onclick = () => rounds(el, 5, (box, next) => { const a = R(1, 10); box.innerHTML = `<h3 style="direction:ltr">${ar(a)} × ${ar(n)} = ؟</h3>`; choices(box, a * n, mix([a * n, a * n + n, Math.max(0, a * n - n)]), next); }, done);
  };
  draw();
};

/* التوزيع: قسمة الأشياء على أطباق بالتساوي */
S.ui.share = (el, {done} = {}) => rounds(el, 4, (box, next) => {
  const g = R(2, 5), q = R(2, 6), tot = g * q, ic = ['🍎', '🍬', '🍪', '⚽', '✏️'][R(0, 4)], plates = Array(g).fill(0); let left = tot;
  box.innerHTML = `<h3>وزِّع ${ar(tot)} ${ic} على ${ar(g)} أطفال بالتساوي — اضغط على طبق</h3><div class="objs" id="pile"></div>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:10px">${plates.map((_, i) => `<button class="card" data-p="${i}" style="min-width:90px;min-height:90px"><div>🧒</div><div id="p${i}" style="font-size:22px;word-break:break-all"></div></button>`).join('')}</div>
    <p class="note" id="nt"></p><div id="ask"></div>`;
  const draw = () => { $('#pile', box).textContent = ic.repeat(left); plates.forEach((v, i) => { $('#p' + i, box).textContent = ic.repeat(v); }); };
  box.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { if (!left) return; const i = +b.dataset.p; if (plates[i] >= Math.max(...plates) && plates.some(v => v < plates[i])) { $('#nt', box).textContent = 'أعطِ الطبق الأقلّ أوّلاً حتى يكون التوزيع عادلاً'; return; }
    plates[i]++; left--; draw(); $('#nt', box).textContent = '';
    if (!left) { $('#ask', box).innerHTML = `<h3 style="direction:ltr">${ar(tot)} ÷ ${ar(g)} = ؟</h3>`; choices($('#ask', box), q, mix([q, q + 1, Math.max(1, q - 1)]), next); } });
  draw();
}, done);

/* شبكة المساحة: لوِّن مستطيلاً بالأبعاد المطلوبة واحسب الوحدات المربّعة */
S.ui.area = (el, {done} = {}) => rounds(el, 4, (box, next) => {
  const w = R(2, 6), h = R(2, 4), W = 8, H = 6, on = new Set();
  box.innerHTML = `<h3>لوِّن مستطيلاً طوله ${ar(w)} وعرضه ${ar(h)} — ما مساحته؟</h3>
    <div style="display:grid;grid-template-columns:repeat(${W},40px);gap:2px;justify-content:center;margin:8px auto">${Array.from({length: W * H}, (_, i) => `<i data-i="${i}" style="height:40px;background:#F4E8D2;border:1px solid #D9C2A0;cursor:pointer"></i>`).join('')}</div>
    <p class="note" id="nt">لوّنتَ ٠ وحدة مربّعة</p><div id="ask"></div>`;
  box.querySelectorAll('[data-i]').forEach(c => c.onclick = () => { const i = c.dataset.i; on.has(i) ? on.delete(i) : on.add(i); c.style.background = on.has(i) ? '#2B9C9E' : '#F4E8D2';
    $('#nt', box).textContent = `لوّنتَ ${ar(on.size)} وحدة مربّعة`;
    if (on.size === w * h && !$('#ask', box).innerHTML) { $('#ask', box).innerHTML = `<h3>المساحة = ؟ وحدة مربّعة</h3>`; choices($('#ask', box), w * h, mix([w * h, 2 * (w + h), w + h]), next); } });
}, done);

/* مكعّبات الحجم: مجسّم من مكعّبات يُعدّ (طبقات) */
S.ui.volume = (el, {done} = {}) => rounds(el, 4, (box, next) => {
  const a = R(1, 3), b = R(1, 3), c = R(1, 3), n = a * b * c; let cubes = '';
  for (let z = 0; z < c; z++) for (let y = b - 1; y >= 0; y--) for (let x = 0; x < a; x++) { const X = 150 + x * 34 - y * 18, Y = 170 - z * 34 + y * 12;
    cubes += `<g transform="translate(${X} ${Y})"><path d="M0 0h34v-34h-34z" fill="#2B9C9E" stroke="#0E4D4F"/><path d="M0 -34l-18 -12h34l18 12z" fill="#6FC3C4" stroke="#0E4D4F"/><path d="M0 0l-18 -12v-34l18 12z" fill="#1E7375" stroke="#0E4D4F"/></g>`; }
  box.innerHTML = `<h3>كم مكعّباً في هذا المجسّم؟ (الحجم بالوحدات المكعّبة)</h3><svg viewBox="40 0 320 210" style="max-width:420px;width:100%">${cubes}</svg><p class="note">${ar(c)} طبقة، في كلّ طبقة ${ar(a * b)} مكعّبات</p>`;
  choices(box, n, mix([n, n + a, Math.max(1, n - b) === n ? n + 2 : Math.max(1, n - b)]), next);
}, done);

/* الزاوية: حرّك الضلع وصنّف الزاوية مقارنة بالقائمة */
S.ui.angle = (el, {done} = {}) => rounds(el, 4, (box, next) => {
  const want = ['حادّة', 'قائمة', 'منفرجة'][R(0, 2)]; let a = 45;
  box.innerHTML = `<h3>حرّك الضلع لتصنع زاوية <b class="big">${want}</b></h3>
    <svg viewBox="0 0 300 200" style="max-width:420px;width:100%"><path d="M150 170h120" stroke="#0E4D4F" stroke-width="6"/><line id="arm" x1="150" y1="170" stroke="#C4572E" stroke-width="6"/><path id="arc" fill="none" stroke="#B8862B" stroke-width="3"/><rect id="sq" x="150" y="150" width="20" height="20" fill="none" stroke="#B8862B" stroke-width="3"/><circle cx="150" cy="170" r="7" fill="#0E4D4F"/></svg>
    <input type="range" dir="ltr" min="10" max="170" step="5" value="45" id="rg" style="width:min(420px,90%)"><p class="note" id="nt"></p><button class="btn gold" id="ok">تحقّق</button>`;
  const kind = () => a < 90 ? 'حادّة' : a === 90 ? 'قائمة' : 'منفرجة';
  const draw = () => { const r = a * Math.PI / 180, x = 150 + 110 * Math.cos(r), y = 170 - 110 * Math.sin(r); const arm = $('#arm', box); arm.setAttribute('x2', x); arm.setAttribute('y2', y);
    $('#arc', box).setAttribute('d', `M190 170A40 40 0 0 0 ${150 + 40 * Math.cos(r)} ${170 - 40 * Math.sin(r)}`); $('#sq', box).style.display = a === 90 ? '' : 'none'; $('#arc', box).style.display = a === 90 ? 'none' : '';
    $('#nt', box).textContent = `الزاوية الآن ${kind()} ${a === 90 ? '(مثل زاوية الكتاب)' : a < 90 ? '(أصغر من القائمة)' : '(أكبر من القائمة)'}`; };
  $('#rg', box).oninput = e => { a = +e.target.value; draw(); };
  $('#ok', box).onclick = () => { const ok = kind() === want; $('#ok', box).textContent = ok ? 'صحيح ✓' : 'ليس بعد'; next(ok); };
  draw();
}, done);

/* السعة: كم كوباً يملأ الإبريق؟ يصبّ التلميذ الأكواب بيده */
S.ui.capacity = (el, {done} = {}) => rounds(el, 3, (box, next) => {
  const cap = R(3, 8); let f = 0;
  box.innerHTML = `<h3>اصببِ الأكواب في الإبريق حتى يمتلئ، ثمّ أجب</h3>
    <svg viewBox="0 0 200 220" style="max-width:240px"><clipPath id="jg"><path d="M40 30h110v170q0 10 -10 10h-90q-10 0 -10 -10z"/></clipPath><rect id="lv" x="30" y="210" width="130" height="0" fill="#5DA9D6" clip-path="url(#jg)"/><path d="M40 30h110v170q0 10 -10 10h-90q-10 0 -10 -10z M150 60q40 10 0 80" fill="none" stroke="#0E4D4F" stroke-width="5"/></svg>
    <div class="player"><button class="btn gold" id="po">🥛 اصبب كوباً</button></div><p class="note" id="nt">٠ كوب</p><div id="ask"></div>`;
  $('#po', box).onclick = () => { if (f >= cap) return; f++; const h = 180 * f / cap; const lv = $('#lv', box); lv.setAttribute('y', 210 - h); lv.setAttribute('height', h); $('#nt', box).textContent = `${ar(f)} كوب`;
    if (f === cap) { $('#ask', box).innerHTML = '<h3>امتلأ! سعةُ الإبريق كم كوباً؟</h3>'; choices($('#ask', box), cap, mix([cap, cap + 1, cap - 1]), next); } };
}, done);

/* أشرطة الكسور: قارن أو اجمع أو اطرح كسرين بالمقام نفسه، أو جد الكافئ */
S.ui.fracbar = (el, {mode = 'cmp', done} = {}) => rounds(el, 4, (box, next) => {
  const F = S.math.fr, bar = (n, d, col) => `<div style="display:flex;width:min(480px,90vw);margin:6px auto;border:2px solid #0E4D4F;border-radius:6px;overflow:hidden">${Array.from({length: d}, (_, i) => `<i style="flex:1;height:42px;border-left:1px solid #0E4D4F;background:${i < n ? col : '#fff'}"></i>`).join('')}</div>`;
  if (mode === 'eq') { const d = [2, 3, 4][R(0, 2)], n = R(1, d - 1), m = 2;
    box.innerHTML = `<h3>${F(n, d)} = <span class="fr"><b>؟</b><b>${ar(d * m)}</b></span></h3>${bar(n, d, '#2B9C9E')}${bar(n * m, d * m, '#B8862B')}`; return choices(box, n * m, mix([...new Set([n * m, n * m + 1, n * m + 2, n + m])].slice(0, 3)), next); }
  const d = [4, 5, 6, 8][R(0, 3)];
  if (mode === 'cmp') { let a = R(1, d - 1), b = R(1, d - 1); if (a === b) b = a === 1 ? 2 : a - 1;
    box.innerHTML = `<h3>أيّهما أكبر؟</h3>${bar(a, d, '#2B9C9E')}${bar(b, d, '#C4572E')}<div class="opts num" style="font-size:30px">${[a, b].map((x, i) => `<button data-v="${x}">${F(x, d)}</button>`).join('')}</div>`;
    return box.querySelectorAll('[data-v]').forEach(b2 => b2.onclick = () => { const ok = +b2.dataset.v === Math.max(a, b); b2.classList.add(ok ? 'ok' : 'no'); next(ok); }); }
  const a = mode === 'add' ? R(1, d - 2) : R(2, d - 1), b = mode === 'add' ? R(1, d - a) : R(1, a - 1), r = mode === 'add' ? a + b : a - b;
  box.innerHTML = `<h3>${F(a, d)} ${mode === 'add' ? '+' : '−'} ${F(b, d)} = ؟</h3>${bar(a, d, '#2B9C9E')}${bar(b, d, '#C4572E')}<p class="note">نجمع أو نطرح البسطين، ويبقى المقام ${ar(d)}</p>
    <div class="opts num" style="font-size:30px">${mix([r, r + 1, Math.max(0, r - 1) === r ? r + 2 : Math.max(0, r - 1)]).map(x => `<button data-v="${x}">${F(x, d)}</button>`).join('')}</div>`;
  box.querySelectorAll('[data-v]').forEach(b2 => b2.onclick = () => { const ok = +b2.dataset.v === r; b2.classList.add(ok ? 'ok' : 'no'); if (ok) S.say(`${r} من ${d}`); next(ok); });
}, done);

/* خطّ الأعداد للتقريب إلى أقرب ١٠ أو ١٠٠ */
S.ui.roundLine = (el, {to = 100, done} = {}) => rounds(el, 5, (box, next) => {
  const lo = R(1, 40) * to, k = lo + R(1, to - 1), hi = lo + to, near = k - lo >= to / 2 ? hi : lo, pos = (k - lo) / to * 100;
  box.innerHTML = `<h3>قرِّب ${ar(k)} إلى أقرب ${ar(to)}</h3>
    <div style="position:relative;max-width:520px;margin:30px auto 50px;height:6px;background:#0E4D4F;border-radius:3px">
      <b style="position:absolute;right:-20px;top:14px">${ar(lo)}</b><b style="position:absolute;left:-20px;top:14px">${ar(hi)}</b><i style="position:absolute;right:50%;top:-8px;height:22px;border-right:2px dashed #B8862B"></i>
      <span style="position:absolute;right:calc(${pos}% - 14px);top:-46px;font-size:28px">📍<small style="display:block;font-size:14px">${ar(k)}</small></span></div>`;
  choices(box, near, mix([lo, hi]), next);
}, done);
})();
