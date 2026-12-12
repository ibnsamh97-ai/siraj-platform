/* محاكيات علوم الصف الثاني: القلب، الرئتان، رحلة الطعام، طبق الغذاء، المغناطيس، السطوح، الجاذبية، الأرض والليل والنهار، أطوار القمر، النظام الشمسي ثلاثي الأبعاد، دورة الماء */
(() => {
const S = window.SIRAJ, $ = (s, r = document) => r.querySelector(s);
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const say = t => S.say?.(t);
const sim = (el, html) => { el.innerHTML = `<div class="sim">${html}</div>`; return el.firstChild; };
const once = (box, done, st = 3) => { if (!box.dataset.ok) { box.dataset.ok = 1; done?.(st); } };

/* القلب ينبض: اختر النشاط وراقب سرعة النبض، وعدّ النبضات */
S.ui.heart = (el, {done} = {}) => {
  const box = sim(el, `<h3>القلبُ مضخّة: اختر ما تفعله وراقب سرعة النبض</h3><div class="hrt"><svg viewBox="0 0 240 220"><g id="hg"><path d="M120 200C40 140 10 100 10 64 10 34 34 12 64 12c24 0 42 14 56 34 14-20 32-34 56-34 30 0 54 22 54 52 0 36-30 76-110 136z" fill="#C4384A"/><path d="M70 50q-20 10-18 40" stroke="#fff" stroke-width="8" fill="none" opacity=".35" stroke-linecap="round"/></g>
    <path id="ecg" d="" fill="none" stroke="#3E8A4F" stroke-width="3"/></svg>
    <div><div class="tog">${[['🪑', 'جالس', 70], ['🚶', 'أمشي', 100], ['🏃', 'أركض', 140], ['😴', 'نائم', 55]].map(([i, n, b], k) => `<button class="${k ? '' : 'on'}" data-b="${b}">${i} ${n}</button>`).join('')}</div>
    <p class="xpl-t" id="bpm"></p><button class="btn gold" id="cnt">عُدّ معي ١٠ ثوانٍ ⏱️</button><p id="cr" class="note"></p></div></div>`);
  let bpm = 70, t0 = performance.now(), alive = true, beats = 0, counting = false; const used = new Set();
  const loop = now => { if (!alive || !box.isConnected) return; const per = 60000 / bpm, ph = ((now - t0) % per) / per, s = ph < .12 ? 1.13 - ph : ph < .25 ? 1.05 : 1;
    $('#hg', box).setAttribute('transform', `translate(120 110) scale(${s}) translate(-120 -110)`);
    if (counting && ph < .03 && !loop.l) { beats++; loop.l = 1; $('#cr', box).textContent = 'نبضة: ' + ar(beats); } if (ph > .1) loop.l = 0;
    requestAnimationFrame(loop); };
  const setB = b => { bpm = b; used.add(b); $('#bpm', box).textContent = `${ar(b)} نبضة في الدقيقة تقريباً`; $('#ecg', box).setAttribute('d', 'M0 210' + Array.from({length: Math.round(b / 20)}, (_, i) => { const x = i * 240 / Math.round(b / 20); return `L${x + 10} 210L${x + 14} 190L${x + 18} 218L${x + 22} 210`; }).join('') + 'L240 210'); if (used.size >= 3) once(box, done); };
  box.querySelectorAll('.tog button').forEach(b => b.onclick = () => { box.querySelectorAll('.tog button').forEach(x => x.classList.toggle('on', x === b)); setB(+b.dataset.b); say(b.textContent.trim() + ': ' + $('#bpm', box).textContent); });
  $('#cnt', box).onclick = () => { beats = 0; counting = true; $('#cnt', box).disabled = true; setTimeout(() => { counting = false; $('#cnt', box).disabled = false; $('#cr', box).textContent = `في ١٠ ثوانٍ: ${ar(beats)} نبضات، أي ${ar(beats * 6)} في الدقيقة تقريباً.`; }, 10000); };
  setB(70); requestAnimationFrame(loop); S.cleanup = () => { alive = false; };
  box.insertAdjacentHTML('beforeend', '<p class="note">القلبُ بحجم قبضة يدك، يضخّ الدم إلى كل الجسم. كلّما تحرّكت أكثر، نبض أسرع.</p>');
};

/* الرئتان: اضغط مطوّلاً للشهيق */
S.ui.lungs = (el, {done} = {}) => {
  const box = sim(el, `<h3>اضغط مطوّلاً على الزر للشهيق، واترك للزفير</h3><div class="lng"><svg viewBox="0 0 260 240">
    <path d="M130 20v60M130 80l-30 20M130 80l30 20" stroke="#D88" stroke-width="10" fill="none" stroke-linecap="round"/>
    <g id="lg" style="transform-origin:130px 130px;transition:transform 1.4s ease"><path d="M100 90C60 90 40 140 44 190c2 18 50 22 62 6 8-12 6-70-6-106z" fill="#F29BA8"/><path d="M160 90c40 0 60 50 56 100-2 18-50 22-62 6-8-12-6-70 6-106z" fill="#F29BA8"/></g>
    <path id="dia" d="M30 214Q130 180 230 214" stroke="#8A5A2B" stroke-width="8" fill="none" style="transition:all 1.4s ease"/><g id="air"></g></svg>
    <button class="btn" id="br">🌬️ اضغط للشهيق</button><p class="xpl-t" id="ls">زفير: يخرج ثاني أكسيد الكربون</p></div>`);
  let n = 0; const b = $('#br', box);
  const set = inh => { $('#lg', box).style.transform = inh ? 'scale(1.15)' : 'scale(1)'; $('#dia', box).setAttribute('d', inh ? 'M30 224Q130 224 230 224' : 'M30 214Q130 180 230 214');
    $('#air', box).innerHTML = Array.from({length: 8}, (_, i) => `<circle class="${inh ? 'in' : 'out'}" cx="${110 + (i % 4) * 12}" cy="10" r="5" fill="${inh ? '#4BA3D9' : '#999'}" style="animation-delay:${i * .1}s"/>`).join('');
    $('#ls', box).textContent = inh ? 'شهيق: يدخل الأكسجين، والحجاب الحاجز ينزل' : 'زفير: يخرج ثاني أكسيد الكربون'; if (!inh && ++n >= 3) once(box, done); };
  b.onpointerdown = () => { set(true); say('شهيق'); }; b.onpointerup = b.onpointerleave = () => { if ($('#lg', box).style.transform.includes('1.15')) { set(false); say('زفير'); } };
};

/* رحلة الطعام */
S.ui.digest = (el, {done} = {}) => {
  const ST = [[200, 40, 'الفم: الأسنان تقطّع الطعام وتطحنه، واللعاب يبلّله.'], [200, 110, 'المريء: أنبوب ينقل الطعام إلى المعدة.'], [185, 175, 'المعدة: تهضم الطعام وتحوّله إلى عجينة طرية.'], [205, 255, 'الأمعاء: يُمتصّ الغذاء المفيد وينتقل إلى الدم.']];
  const box = sim(el, `<h3>رحلة اللقمة داخل الجسم: اضغط «التالي»</h3><div class="dg"><svg viewBox="0 0 400 320"><ellipse cx="200" cy="40" rx="40" ry="26" fill="#F2C6A0"/><path d="M180 34q20 14 40 0" stroke="#A33" stroke-width="4" fill="none"/>
    <path d="M200 66v80" stroke="#E79" stroke-width="16"/><path d="M200 140c-60 0-60 70 -10 70c50 0 70-40 40-70z" fill="#E7849A"/>
    <path d="M160 240q40-20 80 0t-80 20t80 20" stroke="#F2A55A" stroke-width="16" fill="none"/><circle id="fd" cx="200" cy="40" r="10" fill="#8A5A2B" style="transition:all 1s ease"/></svg>
    <div><p class="xpl-t" id="dt"></p><button class="btn" id="dn">التالي ←</button></div></div>`);
  let k = 0; const go = () => { const [x, y, t] = ST[k]; const f = $('#fd', box); f.setAttribute('cx', x); f.setAttribute('cy', y); f.setAttribute('r', 10 - k * 2); $('#dt', box).textContent = t; say(t); };
  $('#dn', box).onclick = () => { k = (k + 1) % ST.length; go(); if (k === ST.length - 1) once(box, done); }; go();
};

/* طبق الغذاء الصحي */
S.ui.plate = (el, {done} = {}) => {
  const F = [['🥦', 'خضار', 0], ['🥕', 'خضار', 0], ['🍎', 'فاكهة', 1], ['🍌', 'فاكهة', 1], ['🍞', 'حبوب', 2], ['🍚', 'حبوب', 2], ['🍗', 'بروتين', 3], ['🐟', 'بروتين', 3], ['🥛', 'حليب', 4], ['🍭', 'حلويات', 5], ['🍟', 'مقليات', 5], ['🥤', 'غازية', 5]];
  const box = sim(el, `<h3>كوِّن وجبة صحية: اختر من كل مجموعة</h3><div class="plt"><div class="pl"><div class="pl-in"></div></div>
    <div class="tray">${F.map(([i, n, g], k) => `<button data-k="${k}"><span>${i}</span><small>${n}</small></button>`).join('')}</div></div><p class="xpl-t" id="pv">الطبق فارغ</p><button class="btn ghost" id="pc">إفراغ الطبق</button>`);
  let on = [];
  const up = () => { $('.pl-in', box).innerHTML = on.map(k => `<span>${F[k][0]}</span>`).join('');
    const gs = new Set(on.map(k => F[k][2])), junk = on.filter(k => F[k][2] === 5).length, good = [0, 1, 2, 3, 4].filter(g => gs.has(g)).length;
    const msg = !on.length ? 'الطبق فارغ' : junk >= 2 ? 'كثيرٌ من الحلويات والمقليات يضرّ الجسم ويسبّب السمنة!' : good === 5 ? 'ممتاز! وجبة متوازنة فيها كل المجموعات 🌟' : `جيّد، ينقصك: ${['خضار', 'فاكهة', 'حبوب', 'بروتين', 'حليب'].filter((_, g) => !gs.has(g)).join('، ')}`;
    $('#pv', box).textContent = msg; if (good === 5 && junk < 2) { say(msg); once(box, done); } };
  box.querySelectorAll('.tray button').forEach(b => b.onclick = () => { if (on.length < 8) on.push(+b.dataset.k); up(); });
  $('#pc', box).onclick = () => { on = []; up(); };
};

/* المغناطيس: اسحبه فوق الأشياء */
S.ui.magnet = (el, {done} = {}) => {
  const I = [['📎', 'مشبك', 1], ['🔩', 'برغي', 1], ['🔑', 'مفتاح حديد', 1], ['🪙', 'قطعة نقود', 0], ['✏️', 'قلم خشب', 0], ['🧽', 'إسفنجة', 0], ['🥄', 'ملعقة حديد', 1], ['🧸', 'دمية', 0]];
  const box = sim(el, `<h3>اسحب المغناطيس قرب الأشياء: أيّها ينجذب؟</h3><div class="mg" id="mf">${I.map(([i, n], k) => `<span class="it" data-k="${k}" style="left:${8 + (k % 4) * 23}%;top:${55 + Math.floor(k / 4) * 22}%">${i}<small>${n}</small></span>`).join('')}
    <div class="mag" id="mag"><svg viewBox="0 0 80 80" width="80"><path d="M14 10v30a26 26 0 0 0 52 0V10H48v30a8 8 0 0 1-16 0V10z" fill="#C4384A"/><rect x="14" y="4" width="18" height="12" fill="#ddd"/><rect x="48" y="4" width="18" height="12" fill="#ddd"/></svg></div></div>
    <div class="sim-log"><div><b>ينجذب (حديد)</b><p id="y"></p></div><div><b>لا ينجذب</b><p id="n"></p></div></div>`);
  const f = $('#mf', box), m = $('#mag', box), got = new Set(), tested = new Set();
  let drag = false;
  m.onpointerdown = e => { drag = true; m.setPointerCapture(e.pointerId); };
  m.onpointerup = () => { drag = false; };
  m.onpointermove = e => { if (!drag) return; const r = f.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; m.style.left = (x - 40) + 'px'; m.style.top = (y - 40) + 'px';
    box.querySelectorAll('.it').forEach(it => { const k = +it.dataset.k, ir = it.getBoundingClientRect(), dx = ir.left + ir.width / 2 - e.clientX, dy = ir.top + ir.height / 2 - e.clientY, d = Math.hypot(dx, dy);
      if (d < 120 && !tested.has(k)) { tested.add(k); const [ic, n, fe] = I[k]; $(fe ? '#y' : '#n', box).insertAdjacentHTML('beforeend', `<span>${ic} ${n}</span>`); if (fe) { got.add(k); it.classList.add('stuck'); } say(n + (fe ? ' ينجذب للمغناطيس' : ' لا ينجذب')); if (tested.size === I.length) once(box, done); }
      if (got.has(k)) { it.style.left = (x - 10 + (k % 3) * 14 - 14) + 'px'; it.style.top = (y + 26) + 'px'; } }); };
  box.insertAdjacentHTML('beforeend', '<p class="note">المغناطيس يجذب الأشياء المصنوعة من الحديد فقط. وقوّته أكبر عند طرفيه (القطبين).</p>');
};

/* قطبا المغناطيس: تجاذب وتنافر */
S.ui.poles = (el, {done} = {}) => {
  const box = sim(el, `<h3>اقلب المغناطيس الثاني وقرّبه: تجاذب أم تنافر؟</h3><div class="pls"><div class="bar" id="b1"><i>ش</i><i>ج</i></div><div class="bar" id="b2"><i>ش</i><i>ج</i></div></div>
    <button class="btn" id="fl">↔️ اقلب</button> <button class="btn gold" id="nr">قرِّب</button><p class="xpl-t" id="pr"></p>`);
  let flip = false; const seen = new Set();
  $('#fl', box).onclick = () => { flip = !flip; $('#b2', box).classList.toggle('flip', flip); $('#b2', box).style.transform = ''; $('#pr', box).textContent = ''; };
  $('#nr', box).onclick = () => { const att = flip; // b1: ش ج | b2 normal: ش ج → ج يقابل ش = تجاذب؛ مقلوب: ج ش → ج يقابل ج = تنافر
    const at = !att; $('#b2', box).style.transform = `translateX(${at ? 60 : -60}px)${flip ? ' scaleX(-1)' : ''}`; seen.add(at);
    const t = at ? 'تجاذب! القطبان المختلفان (شمالي وجنوبي) يتجاذبان.' : 'تنافر! القطبان المتشابهان يتنافران.'; $('#pr', box).textContent = t; say(t); if (seen.size === 2) once(box, done); };
};

/* الحركة على السطوح: كرة على منحدر */
S.ui.ramp = (el, {done} = {}) => {
  const SF = [['🧊', 'جليد', .02], ['🪵', 'خشب أملس', .08], ['🧶', 'سجّاد', .22], ['🏖️', 'رمل', .4]];
  const box = sim(el, `<h3>اختر السطح وأطلق الكرة: على أيّ سطح تذهب أبعد؟</h3><div class="rmp"><svg viewBox="0 0 500 200"><path d="M10 40L140 160H490" stroke="#0E4D4F" stroke-width="6" fill="none"/><rect id="sf" x="140" y="160" width="350" height="16"/><circle id="bl" cx="20" cy="30" r="12" fill="#C4572E"/><text id="dl" x="300" y="195" font-size="16" text-anchor="middle"></text></svg>
    <div class="tog">${SF.map(([i, n], k) => `<button class="${k ? '' : 'on'}" data-k="${k}">${i} ${n}</button>`).join('')}</div><button class="btn gold" id="go">أطلق الكرة ▶</button></div>
    <div class="sim-log" style="grid-template-columns:1fr"><div><b>المسافات</b><p id="rs"></p></div></div>`);
  let k = 0; const fill = ['#CFEFFF', '#C9A46B', '#B85C7A', '#E8D29A'], done4 = new Set();
  const sel = () => { $('#sf', box).setAttribute('fill', fill[k]); box.querySelectorAll('.tog button').forEach(b => b.classList.toggle('on', +b.dataset.k === k)); };
  box.querySelectorAll('.tog button').forEach(b => b.onclick = () => { k = +b.dataset.k; sel(); });
  $('#go', box).onclick = () => { const b = $('#bl', box), mu = SF[k][2], dist = Math.min(330, 18 / mu); let t = 0; $('#go', box).disabled = true;
    const st = () => { t += .02; let x, y; if (t < 1) { x = 20 + 120 * t; y = 30 + 128 * t; } else { const u = Math.min(1, (t - 1) / 1.5), e = 1 - (1 - u) ** 2; x = 140 + dist * e; y = 148; if (u >= 1) { $('#go', box).disabled = false; $('#dl', box).textContent = SF[k][1] + ': ' + ar(Math.round(dist / 10)) + ' م'; if (!done4.has(k)) { done4.add(k); $('#rs', box).insertAdjacentHTML('beforeend', `<span>${SF[k][0]} ${SF[k][1]}: ${ar(Math.round(dist / 10))}</span>`); } say(SF[k][1] + (mu < .1 ? ': سطح أملس، الاحتكاك قليل فتذهب الكرة بعيداً' : ': سطح خشن، الاحتكاك كبير فتتوقف الكرة بسرعة')); if (done4.size >= 3) once(box, done); return; } }
      b.setAttribute('cx', x); b.setAttribute('cy', y); requestAnimationFrame(st); };
    st(); };
  sel();
};

/* الجاذبية: أسقط الأشياء */
S.ui.gravity = (el, {done} = {}) => {
  const O = [['⚽', 'كرة', 1], ['🍎', 'تفاحة', 1], ['🪶', 'ريشة', 0], ['📄', 'ورقة', 0], ['🪨', 'حجر', 1]];
  const box = sim(el, `<h3>اضغط شيئاً لتسقطه: الأرض تجذب كل الأشياء نحوها</h3><div class="grv" id="gv">${O.map(([i, n], k) => `<button data-k="${k}" style="left:${6 + k * 19}%">${i}<small>${n}</small></button>`).join('')}<div class="gnd"></div></div>
    <label class="tog" style="margin-top:10px"><input type="checkbox" id="vac"> بلا هواء (مثل القمر)</label><p class="xpl-t" id="gt"></p>`);
  const seen = new Set();
  box.querySelectorAll('#gv button').forEach(b => b.onclick = () => { const k = +b.dataset.k, vac = $('#vac', box).checked, slow = !O[k][2] && !vac;
    b.style.transition = 'none'; b.style.top = '4%'; b.style.transform = ''; void b.offsetWidth;
    b.style.transition = `top ${slow ? 2.6 : .9}s ${slow ? 'ease-out' : 'cubic-bezier(.5,0,1,1)'}, transform ${slow ? 2.6 : .9}s`; b.style.top = '72%'; if (slow) b.style.transform = 'rotate(40deg) translateX(20px)';
    seen.add(k); const t = slow ? `${O[k][1]} تسقط ببطء لأنّ الهواء يقاومها` : `${O[k][1]} تسقط بسرعة نحو الأرض`; $('#gt', box).textContent = t; say(t); if (seen.size >= 4) once(box, done); });
};

/* الأرض تدور: الليل والنهار */
S.ui.dayNight = (el, {done} = {}) => {
  const box = sim(el, `<h3>حرّك المنزلق لتدور الأرض حول نفسها: متى يكون النهار في العراق؟</h3><div class="dn"><svg viewBox="0 0 420 240"><defs><radialGradient id="sg"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#F2B233"/></radialGradient><clipPath id="ec"><circle cx="280" cy="120" r="90"/></clipPath></defs>
    <rect width="420" height="240" fill="#0B1F2A"/><circle cx="50" cy="120" r="40" fill="url(#sg)"/>${[0, 1, 2, 3, 4].map(i => `<path d="M95 ${80 + i * 20}L180 ${80 + i * 20}" stroke="#FFE27A" stroke-width="3" opacity=".5"/>`).join('')}
    <g clip-path="url(#ec)"><circle cx="280" cy="120" r="90" fill="#3A8FC4"/><g id="land"><path d="M220 60q30-10 50 10t40 0q20 30-10 50t-50 0q-40-20-30-60z" fill="#6BAA4A"/><path d="M300 150q30 0 40 20t-30 30q-30-10-10-50z" fill="#6BAA4A"/><circle id="iq" cx="265" cy="90" r="7" fill="#C4384A" stroke="#fff" stroke-width="2"/></g>
    <rect x="280" y="20" width="100" height="200" fill="#000" opacity=".55"/></g><text id="dl" x="280" y="230" fill="#fff" font-size="16" text-anchor="middle"></text></svg>
    <input type="range" id="rot" min="0" max="360" value="0" style="width:min(400px,80vw)"></div>`);
  const seen = new Set();
  const up = () => { const a = +$('#rot', box).value * Math.PI / 180, lx = 280 - 75 * Math.cos(a), sc = Math.abs(Math.sin(a)) * .5 + .5;
    $('#land', box).setAttribute('transform', `translate(${lx - 265} 0)`); $('#land', box).style.opacity = Math.sin(a) > .85 ? .4 : 1;
    const day = lx < 280; $('#dl', box).textContent = day ? '☀️ نهار في العراق' : '🌙 ليل في العراق'; seen.add(day); if (seen.size === 2) once(box, done); void sc; };
  $('#rot', box).oninput = up; up();
  box.insertAdjacentHTML('beforeend', '<p class="note">الأرضُ تدور حول نفسها مرّةً كل يوم (٢٤ ساعة): الجهة المقابلة للشمس نهار، والجهة الأخرى ليل.</p>');
};

/* أطوار القمر */
S.ui.moon = (el, {done} = {}) => {
  const box = sim(el, `<h3>حرّك أيّام الشهر وشاهد شكل القمر</h3><div class="mn"><svg viewBox="0 0 200 200"><rect width="200" height="200" rx="20" fill="#0B1F2A"/><circle cx="100" cy="100" r="60" fill="#2A3A44"/><path id="lit" fill="#F4EBC8"/></svg>
    <input type="range" id="dy" min="1" max="29" value="3" style="width:min(400px,80vw)"><p class="xpl-t" id="mt"></p></div>`);
  const seen = new Set();
  const up = () => { const d = +$('#dy', box).value, f = d / 29.5, ph = f * 2 * Math.PI, k = Math.cos(ph), r = 60;
    const right = f < .5, sweep = right ? 1 : 0, rx = Math.abs(k) * r, inner = (k > 0) === right ? 0 : 1;
    $('#lit', box).setAttribute('d', `M100 40A${r} ${r} 0 0 ${sweep} 100 160A${rx} ${r} 0 0 ${right ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0)} 100 40`);
    const n = d <= 2 || d >= 28 ? 'محاق: لا يُرى القمر' : d <= 6 ? 'هلال' : d <= 9 ? 'تربيع أول' : d <= 13 ? 'أحدب' : d <= 16 ? 'بدر: القمر كامل' : d <= 21 ? 'أحدب' : d <= 24 ? 'تربيع أخير' : 'هلال';
    $('#mt', box).textContent = `اليوم ${ar(d)} من الشهر القمري: ${n}`; seen.add(n); if (seen.size >= 4) once(box, done); void inner; };
  $('#dy', box).oninput = up; up();
  box.insertAdjacentHTML('beforeend', '<p class="note">القمر لا يُضيء بنفسه، بل يعكس ضوء الشمس. وبالهلال نعرف بداية الأشهر الهجرية مثل رمضان.</p>');
};

/* النظام الشمسي ثلاثي الأبعاد */
S.ui.solar = el => {
  const P = [['عطارد', .25, 2.2, 0x9A8F87, 4.1], ['الزهرة', .38, 3, 0xE3B451, 1.6], ['الأرض', .4, 3.9, 0x3A8FC4, 1], ['المريخ', .3, 4.8, 0xC4572E, .53], ['المشتري', .8, 6.3, 0xD9A066, .08], ['زحل', .7, 7.8, 0xE8D29A, .03]];
  el.innerHTML = `<div class="sol-l">${P.map(([n, , , c]) => `<span><i style="background:#${c.toString(16).padStart(6, '0')}"></i>${n}</span>`).join('')}</div><div id="s3"></div>`;
  S.ui.three($('#s3', el), (T, root) => {
    root.position.y = 1;
    const sun = new T.Mesh(new T.SphereGeometry(1.1, 40, 30), new T.MeshBasicMaterial({color: 0xFFC94A})); root.add(sun);
    const glow = new T.Mesh(new T.SphereGeometry(1.4, 30, 20), new T.MeshBasicMaterial({color: 0xFFE27A, transparent: true, opacity: .25})); root.add(glow);
    const lamp = new T.PointLight(0xffffff, 1.6, 60); root.add(lamp);
    const ps = P.map(([n, r, d, c, sp]) => {
      const ring = new T.Mesh(new T.RingGeometry(d - .01, d + .01, 96), new T.MeshBasicMaterial({color: 0x88a0a8, side: T.DoubleSide, transparent: true, opacity: .4})); ring.rotation.x = Math.PI / 2; root.add(ring);
      const m = new T.Mesh(new T.SphereGeometry(r, 32, 24), new T.MeshStandardMaterial({color: c, roughness: .8}));
      if (n === 'زحل') { const rr = new T.Mesh(new T.RingGeometry(r * 1.3, r * 2, 48), new T.MeshBasicMaterial({color: 0xCDB98A, side: T.DoubleSide})); rr.rotation.x = 1.2; m.add(rr); }
      if (n === 'الأرض') { const moon = new T.Mesh(new T.SphereGeometry(.11, 16, 12), new T.MeshStandardMaterial({color: 0xdddddd})); moon.position.x = .7; const g = new T.Group(); g.add(moon); m.add(g); m.userData.moon = g; }
      root.add(m); return {m, d, sp, a: Math.random() * 6};
    });
    return {tick: t => ps.forEach(p => { const a = p.a + t * p.sp * .35; p.m.position.set(Math.cos(a) * p.d, 0, Math.sin(a) * p.d); p.m.rotation.y = t; if (p.m.userData.moon) p.m.userData.moon.rotation.y = t * 2; })};
  }, {hint: 'اسحب لتدوير المجموعة الشمسية، وقرّب بإصبعين', dist: 16});
};

/* دورة الماء: التبخر والتكاثف والهطول */
S.ui.waterCycle = (el, {done} = {}) => {
  const box = sim(el, `<h3>شغّل الشمس وراقب دورة الماء</h3><div class="wc"><svg viewBox="0 0 420 240"><rect width="420" height="240" fill="#DDEFF7"/><circle id="sn" cx="370" cy="40" r="26" fill="#F2B233" opacity=".3"/>
    <path d="M0 170Q100 150 210 175T420 165V240H0z" fill="#3A8FC4"/><path d="M240 175l60-90 60 90z" fill="#7A8A6A"/>
    <g id="vap"></g><g id="cl" opacity=".2"><ellipse cx="160" cy="50" rx="50" ry="22" fill="#fff"/><ellipse cx="200" cy="44" rx="40" ry="24" fill="#fff"/></g><g id="rn"></g></svg>
    <div><button class="btn gold" id="s1">☀️ سخّن الماء</button> <button class="btn" id="s2" disabled>❄️ برّد الهواء</button></div><p class="xpl-t" id="wt"></p></div>`);
  $('#s1', box).onclick = () => { $('#sn', box).setAttribute('opacity', 1); $('#vap', box).innerHTML = Array.from({length: 10}, (_, i) => `<circle class="up" cx="${60 + i * 16}" cy="165" r="4" fill="#9CC" style="animation-delay:${i * .2}s"/>`).join('');
    $('#cl', box).style.transition = 'opacity 3s'; $('#cl', box).setAttribute('opacity', 1); const t = 'التبخّر: حرارة الشمس تحوّل الماء إلى بخار يصعد إلى الأعلى'; $('#wt', box).textContent = t; say(t); $('#s2', box).disabled = false; };
  $('#s2', box).onclick = () => { $('#rn', box).innerHTML = Array.from({length: 14}, (_, i) => `<path class="drop2" d="M${130 + i * 8} 70l-3 8" stroke="#3A8FC4" stroke-width="3" style="animation-delay:${(i % 5) * .15}s"/>`).join('');
    const t = 'التكاثف: يبرد البخار فيتحوّل إلى قطرات تكوّن الغيوم، ثم تسقط مطراً'; $('#wt', box).textContent = t; say(t); once(box, done); };
};

/* الانصهار والانجماد: اختر مادّة وسخّنها أو برّدها */
S.ui.melt = (el, {done} = {}) => {
  const M = [['🧊', 'ثلج', '💧 ماء'], ['🧈', 'زبدة', '🫗 زبدة سائلة'], ['🍫', 'شوكولاتة', '🫕 شوكولاتة سائلة'], ['🕯️', 'شمع', '💧 شمع سائل']];
  const box = sim(el, `<h3>سخّن المادّة الصلبة لتنصهر، ثم برّدها لتتجمّد</h3><div class="ml"><div class="ml-pot"><span id="mi">🧊</span></div>
    <div class="tog">${M.map(([i, n], k) => `<button class="${k ? '' : 'on'}" data-k="${k}">${i} ${n}</button>`).join('')}</div>
    <div><button class="btn gold" id="ht">🔥 سخّن</button> <button class="btn" id="cd">❄️ برّد</button></div><p class="xpl-t" id="mt"></p></div>`);
  let k = 0, liquid = false; const seen = new Set();
  const show = () => { $('#mi', box).textContent = liquid ? M[k][2].split(' ')[0] : M[k][0]; $('#mi', box).classList.remove('pop'); void box.offsetWidth; $('#mi', box).classList.add('pop'); };
  box.querySelectorAll('.tog button').forEach(b => b.onclick = () => { k = +b.dataset.k; liquid = false; box.querySelectorAll('.tog button').forEach(x => x.classList.toggle('on', x === b)); show(); });
  $('#ht', box).onclick = () => { liquid = true; show(); const t = `الانصهار: ${M[k][1]} تحوّلت من صلبة إلى سائلة بالحرارة`; $('#mt', box).textContent = t; say(t); seen.add('h'); if (seen.size === 2) once(box, done); };
  $('#cd', box).onclick = () => { liquid = false; show(); const t = `الانجماد: ${M[k][1]} عادت صلبة بعد التبريد`; $('#mt', box).textContent = t; say(t); seen.add('c'); if (seen.size === 2) once(box, done); };
};
})();
/* عبور الشارع بأمان: الإشارة الضوئية */
(() => {
const S = window.SIRAJ, $ = (s, r = document) => r.querySelector(s);
S.ui.crossing = (el, {done} = {}) => {
  el.innerHTML = `<div class="sim"><h3>ساعد سارة على عبور الشارع بأمان: اضغط «اعبري» في الوقت الصحيح</h3>
    <div class="road2"><div class="zebra"></div><div class="car" id="car">🚗</div><div class="kid" id="kid">🧒</div>
    <div class="tl"><i id="lr"></i><i id="lg"></i></div></div><button class="btn gold" id="cross">🚶 اعبري</button><p class="xpl-t" id="cm"></p></div>`;
  let green = false, t = 0, alive = true, ok = 0;
  const tick = () => { if (!alive || !el.isConnected) return; t++; if (t % 6 === 0) { green = !green; $('#lr', el).classList.toggle('on', !green); $('#lg', el).classList.toggle('on', green); $('#car', el).classList.toggle('drive', !green); } setTimeout(tick, 1000); };
  $('#lr', el).classList.add('on'); $('#car', el).classList.add('drive'); tick();
  $('#cross', el).onclick = () => { const k = $('#kid', el);
    if (green) { k.classList.add('go'); const m = 'أحسنتِ! عبرتِ من ممرّ المشاة والإشارة خضراء.'; $('#cm', el).textContent = m; S.say(m); if (++ok === 2) done?.(3); setTimeout(() => k.classList.remove('go'), 2500); }
    else { k.classList.add('stop'); const m = 'توقّفي! الإشارة حمراء والسيارات تمرّ. انتظري الضوء الأخضر.'; $('#cm', el).textContent = m; S.say(m); setTimeout(() => k.classList.remove('stop'), 600); } };
  S.cleanup = () => { alive = false; };
};
})();
