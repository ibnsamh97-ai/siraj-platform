/* أدوات العلوم: محاكاة يشغّلها المعلم أو التلميذ بيده */
(() => {
const S = window.SIRAJ; S.ui = S.ui || {};
const $ = (s, r = document) => r.querySelector(s);
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const finish = (el, st, done, again) => {
  el.insertAdjacentHTML('beforeend', `<div class="sim-end"><b>${st === 3 ? 'ممتاز! ' : 'أحسنت! '}${'★'.repeat(st)}${'☆'.repeat(3 - st)}</b> <button class="btn ghost">مرّة أخرى</button></div>`);
  el.querySelector('.sim-end button').onclick = again; done?.(st);
};
const say = t => S.say?.(t);

/* شرح متحرك: كل مشهد رسم كبير وجملة؛ تشغيل تلقائي مع الصوت */
S.ui.explain = (el, scenes) => {
  el.innerHTML = `<div class="xpl"><div class="xpl-pic"></div><p class="xpl-t"></p><div class="xpl-bar"><button class="btn ghost" id="xp">→ السابق</button><span class="xpl-dots">${scenes.map(() => '<i></i>').join('')}</span><button class="btn" id="xn">التالي ←</button></div></div>`;
  let k = 0;
  const show = () => {
    const [pic, t] = scenes[k];
    const p = $('.xpl-pic', el); const sn = S.sceneFor?.(t); const prev = k > 0 && S.sceneFor?.(scenes[k - 1][1]); p.innerHTML = sn && sn !== prev && /xbig/.test(pic) ? S.scene(sn) : pic; p.classList.remove('in'); void p.offsetWidth; p.classList.add('in');
    $('.xpl-t', el).textContent = t; say(t);
    el.querySelectorAll('.xpl-dots i').forEach((d, i) => d.classList.toggle('on', i <= k));
    $('#xp', el).disabled = k === 0; $('#xn', el).disabled = k === scenes.length - 1;
  };
  $('#xn', el).onclick = () => { k++; show(); }; $('#xp', el).onclick = () => { k--; show(); };
  show();
};

/* فرز: المس الشيء ثم المس السلّة */
S.ui.sort = (el, bins, items, {title = 'ضع كلَّ شيءٍ في مكانه', done} = {}) => {
  const go = () => {
    let sel = null, miss = 0, left = items.length;
    el.innerHTML = `<div class="sort"><h3>${title}</h3><div class="sort-pool">${shuffle(items.map((x, i) => [x, i])).map(([[ic, b, nm], i]) => `<button data-i="${i}" data-b="${b}" title="${nm || ''}"><span>${ic}</span>${nm ? `<small>${nm}</small>` : ''}</button>`).join('')}</div>
      <div class="sort-bins">${bins.map(([n, ic], i) => `<div class="bin" data-b="${i}"><b>${ic || ''} ${n}</b><div class="in"></div></div>`).join('')}</div><p class="note">المس الشيء، ثم المس المكان الصحيح.</p></div>`;
    el.querySelectorAll('.sort-pool button').forEach(b => b.onclick = () => { el.querySelectorAll('.sort-pool button').forEach(x => x.classList.remove('sel')); sel = b; b.classList.add('sel'); });
    el.querySelectorAll('.bin').forEach(bin => bin.onclick = () => {
      if (!sel) return;
      if (sel.dataset.b === bin.dataset.b) {
        sel.classList.remove('sel'); sel.disabled = true; $('.in', bin).appendChild(sel); bin.classList.remove('no'); void bin.offsetWidth; bin.classList.add('ok');
        sel = null; if (--left === 0) finish(el.firstChild, miss === 0 ? 3 : miss < 3 ? 2 : 1, done, go);
      } else { miss++; bin.classList.remove('no', 'ok'); void bin.offsetWidth; bin.classList.add('no'); }
    });
  };
  go();
};

/* أجزاء الرسم: اسمع الاسم ثم المس الجزء */
S.ui.parts = (el, svg, names, {done} = {}) => {
  const go = () => {
    const order = shuffle(Object.keys(names)); let k = 0, miss = 0;
    el.innerHTML = `<div class="parts"><div class="parts-svg">${svg}</div><div><h3 class="parts-q"></h3><div class="parts-tags"></div></div></div>`;
    const ask = () => { if (k === order.length) return finish(el.firstChild, miss === 0 ? 3 : miss < 3 ? 2 : 1, done, go); $('.parts-q', el).textContent = 'المس: ' + names[order[k]]; say('المس ' + names[order[k]]); };
    el.querySelectorAll('[data-p]').forEach(g => g.onclick = () => {
      if (k >= order.length) return;
      if (g.dataset.p === order[k]) { g.classList.add('got'); $('.parts-tags', el).insertAdjacentHTML('beforeend', `<span>✓ ${names[order[k]]}</span>`); k++; ask(); }
      else { miss++; g.classList.remove('bad'); void g.getBBox; g.classList.add('bad'); setTimeout(() => g.classList.remove('bad'), 500); }
    });
    ask();
  };
  go();
};

/* ===== المحاكيات ===== */
const sim = (el, html) => { el.innerHTML = `<div class="sim">${html}</div>`; return el.firstChild; };

/* الطفو والغطس */
S.ui.floatSink = (el, {done} = {}) => {
  const things = [['🪵', 'خشبة', 1], ['🪨', 'حجر', 0], ['🔑', 'مفتاح', 0], ['🦆', 'بطّة بلاستيك', 1], ['🍎', 'تفاحة', 1], ['🥄', 'ملعقة', 0], ['🍃', 'ورقة شجر', 1], ['⚙️', 'برغي', 0]];
  const go = () => {
    const box = sim(el, `<h3>المس شيئاً لتُسقطه في الحوض: هل يطفو أم يغطس؟</h3>
      <div class="tank"><div class="water"></div></div><div class="tray">${things.map(([ic, n, f], i) => `<button data-i="${i}"><span>${ic}</span><small>${n}</small></button>`).join('')}</div>
      <div class="sim-log"><div><b>تطفو</b><p id="fl"></p></div><div><b>تغطس</b><p id="sk"></p></div></div>`);
    let n = 0; const tank = $('.tank', box);
    box.querySelectorAll('.tray button').forEach((b, idx) => b.onclick = () => {
      const [ic, nm, f] = things[b.dataset.i]; b.disabled = true;
      const o = document.createElement('span'); o.className = 'drop'; o.textContent = ic;
      o.style.left = (8 + (idx % 8) * 11) + '%'; tank.appendChild(o);
      requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add(f ? 'float' : 'sink')));
      setTimeout(() => { $(f ? '#fl' : '#sk', box).insertAdjacentHTML('beforeend', `<span>${ic} ${nm}</span>`); say(nm + (f ? ' يطفو' : ' يغطس')); }, 1100);
      if (++n === things.length) setTimeout(() => finish(box, 3, done, go), 1600);
    });
  };
  go();
};

/* حالات المادة بمنزلق الحرارة */
S.ui.states = (el, {done} = {}) => {
  const box = sim(el, `<h3>حرّك منزلق الحرارة وراقب الماء</h3>
    <div class="states"><svg viewBox="0 0 300 240"><path d="M70 60h160l-14 160H84z" fill="#EAF4F7" stroke="#0E4D4F" stroke-width="5"/>
      <g id="ice"><rect x="110" y="140" width="40" height="40" rx="6" fill="#CFEFFF" stroke="#7FB8D6" stroke-width="3"/><rect x="152" y="150" width="40" height="40" rx="6" fill="#CFEFFF" stroke="#7FB8D6" stroke-width="3"/></g>
      <path id="liq" d="M80 150h140l-6 66H86z" fill="#4BA3D9" opacity="0"/>
      <g id="steam" opacity="0" fill="none" stroke="#9BB" stroke-width="6" stroke-linecap="round"><path d="M120 50q-12-16 0-30q12-14 0-30" class="st1"/><path d="M150 50q-12-16 0-30q12-14 0-30" class="st2"/><path d="M180 50q-12-16 0-30q12-14 0-30" class="st1"/></g>
      <rect x="60" y="222" width="180" height="12" rx="6" id="fire" fill="#C4572E" opacity="0"/></svg>
      <div class="thermo"><input type="range" min="0" max="100" value="0" id="tp"><b id="tl"></b></div></div>`);
  const seen = new Set();
  const up = () => {
    const t = +$('#tp', box).value, st = t < 30 ? 0 : t < 75 ? 1 : 2;
    $('#ice', box).style.opacity = st === 0 ? 1 : 0; $('#liq', box).style.opacity = st === 0 ? 0 : st === 1 ? 1 : .45;
    $('#steam', box).style.opacity = st === 2 ? 1 : 0; $('#fire', box).style.opacity = t / 100;
    const name = ['صلب: ثلج', 'سائل: ماء', 'غاز: بخار'][st];
    if ($('#tl', box).textContent !== name) { $('#tl', box).textContent = name; say(name); }
    seen.add(st); if (seen.size === 3 && !box.dataset.ok) { box.dataset.ok = 1; done?.(3); }
  };
  $('#tp', box).oninput = up; up();
};

/* الدائرة الكهربائية: مفتاح ومواد موصلة */
S.ui.circuit = (el, {done} = {}) => {
  const mats = [['🥄', 'ملعقة معدن', 1], ['🔑', 'مفتاح حديد', 1], ['🧽', 'إسفنجة', 0], ['✏️', 'قلم خشب', 0], ['📎', 'مشبك', 1], ['🧸', 'دمية قماش', 0]];
  const box = sim(el, `<h3>أغلق المفتاح، ثم جرّب مواد مختلفة في الفراغ</h3>
    <div class="circ"><svg viewBox="0 0 400 240">
      <path d="M60 60H340V200H60Z" fill="none" stroke="#B8862B" stroke-width="7" stroke-linejoin="round" stroke-dasharray="0" id="wire"/>
      <rect x="150" y="40" width="100" height="40" fill="#FBF8F1"/>
      <g id="gap"><circle cx="150" cy="60" r="7" fill="#555"/><circle cx="250" cy="60" r="7" fill="#555"/><text id="mat" x="200" y="74" text-anchor="middle" font-size="40"></text></g>
      <rect x="20" y="105" width="80" height="50" rx="8" fill="#2E4A4B"/><rect x="40" y="96" width="40" height="10" fill="#2E4A4B"/><text x="60" y="137" text-anchor="middle" fill="#fff" font-size="18">بطارية</text>
      <g id="bulb"><circle cx="340" cy="130" r="34" fill="#F4EBD0" stroke="#0E4D4F" stroke-width="4"/><path d="M328 135q12-20 24 0" fill="none" stroke="#888" stroke-width="3"/></g>
      <g id="sw" style="cursor:pointer"><rect x="150" y="185" width="100" height="30" fill="#FBF8F1"/><circle cx="160" cy="200" r="7" fill="#555"/><circle cx="240" cy="200" r="7" fill="#555"/><line id="lever" x1="160" y1="200" x2="238" y2="200" stroke="#0E4D4F" stroke-width="7" stroke-linecap="round"/></g>
    </svg><button class="btn" id="swb">المفتاح: مفتوح</button></div>
    <div class="tray">${mats.map(([ic, n], i) => `<button data-i="${i}"><span>${ic}</span><small>${n}</small></button>`).join('')}</div>
    <div class="sim-log"><div><b>تُوصل الكهرباء</b><p id="yes"></p></div><div><b>لا تُوصل</b><p id="no"></p></div></div>`);
  let on = false, mat = null; const tried = new Set();
  const up = () => {
    $('#lever', box).setAttribute('transform', on ? '' : 'rotate(-30 160 200)');
    $('#swb', box).textContent = 'المفتاح: ' + (on ? 'مغلق' : 'مفتوح');
    const lit = on && mat && mat[2];
    $('#bulb circle', box).setAttribute('fill', lit ? '#FFE27A' : '#F4EBD0'); $('#bulb', box).classList.toggle('lit', !!lit);
  };
  $('#swb', box).onclick = () => { on = !on; up(); if (on && mat) record(); };
  const record = () => { if (tried.has(mat[1])) return; tried.add(mat[1]); $(mat[2] ? '#yes' : '#no', box).insertAdjacentHTML('beforeend', `<span>${mat[0]} ${mat[1]}</span>`); say(mat[1] + (mat[2] ? ' تُوصل الكهرباء، فأضاء المصباح' : ' لا تُوصل الكهرباء')); if (tried.size === mats.length) done?.(3); };
  box.querySelectorAll('.tray button').forEach(b => b.onclick = () => { mat = mats[b.dataset.i]; $('#mat', box).textContent = mat[0]; up(); if (on) record(); });
  up();
};

/* الضوء والظل: حرّك المصباح */
S.ui.shadow = (el, {done} = {}) => {
  const box = sim(el, `<h3>حرّك المصباح يميناً ويساراً، وقرّبه وأبعده: راقب الظل</h3>
    <div class="shd"><svg viewBox="0 0 400 220"><rect width="400" height="220" fill="#1F3436"/><rect y="180" width="400" height="40" fill="#3A5254"/>
      <ellipse id="sh" cx="200" cy="182" rx="40" ry="8" fill="#000" opacity=".55"/>
      <path id="shp" fill="#000" opacity=".5"/>
      <g transform="translate(185 100)"><rect width="30" height="80" rx="6" fill="#C4572E"/><circle cx="15" cy="-14" r="16" fill="#E3B451"/></g>
      <g id="lamp"><circle r="16" fill="#FFE27A"/><circle r="40" fill="#FFE27A" opacity=".15"/></g></svg>
      <label>المكان <input type="range" id="lx" min="20" max="380" value="80"></label><label>الارتفاع <input type="range" id="ly" min="20" max="150" value="60"></label></div>`);
  let moved = 0;
  const up = () => {
    const x = +$('#lx', box).value, y = +$('#ly', box).value;
    $('#lamp', box).setAttribute('transform', `translate(${x} ${y})`);
    const topY = 86, base = 180, dx = 200 - x, h = Math.max(8, base - y);
    const len = Math.min(190, 20 + Math.abs(dx) * 94 / h + (150 - y) * .4);
    const dir = dx >= 0 ? 1 : -1, x0 = dir > 0 ? 215 : 185;
    $('#shp', box).setAttribute('d', `M${x0} ${base}L${x0 + dir * len} ${base + 6}L${x0 + dir * len} ${base - 4}L${x0} ${base - 2}Z`);
    $('#sh', box).setAttribute('opacity', '.3'); void topY;
    if (++moved === 25) done?.(3);
  };
  $('#lx', box).oninput = up; $('#ly', box).oninput = up; up();
  box.insertAdjacentHTML('beforeend', '<p class="note">الضوءُ يسير بخطوطٍ مستقيمة؛ والجسمُ المُعتِم يحجبه فيتكوّن الظل في الجهة المقابلة للمصدر.</p>');
};

/* الصوت: اضرب الطبلة بقوة مختلفة */
S.ui.sound = (el, {done} = {}) => {
  const box = sim(el, `<h3>اضرب الطبلة: ضربة خفيفة ثم قوية</h3><div class="snd"><svg viewBox="0 0 400 220"><g id="waves" fill="none" stroke="#2B9C9E" stroke-width="5"></g>
    <ellipse cx="200" cy="110" rx="80" ry="22" fill="#F1E3C2" stroke="#8A5A2B" stroke-width="5"/><path d="M120 110v60q80 40 160 0v-60" fill="#C4572E" stroke="#8A5A2B" stroke-width="5"/></svg>
    <div><button class="btn ghost" data-f="1">ضربة خفيفة</button> <button class="btn" data-f="3">ضربة قوية</button></div></div>`);
  let ac; const hits = new Set();
  box.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
    const f = +b.dataset.f; hits.add(f);
    $('#waves', box).innerHTML = Array.from({length: f + 1}, (_, i) => `<path d="M${200 - 100 - i * 30} ${80 - i * 18}q${100 + i * 30} ${-40 - i * 10} ${200 + i * 60} 0" style="animation-delay:${i * .12}s"/>`).join('');
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 90; g.gain.setValueAtTime(.12 * f, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .5); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .5); } catch (e) {}
    $('#waves', box).classList.remove('go'); void box.offsetWidth; $('#waves', box).classList.add('go');
    if (hits.size === 2) done?.(3);
  });
  box.insertAdjacentHTML('beforeend', '<p class="note">الصوتُ ينتج عن اهتزاز الأجسام؛ كلّما زادت قوّة الضربة كان الصوتُ أعلى.</p>');
};

/* القوة: ادفع أو اسحب العربة */
S.ui.force = (el, {done} = {}) => {
  const box = sim(el, `<h3>اختر قوّة الدفع أو السحب وراقب العربة</h3><div class="frc"><div class="road"><div class="cart" id="cart">🛒</div></div>
    <label>القوّة <input type="range" id="fs" min="1" max="5" value="2"></label>
    <div><button class="btn" id="push">ادفع ←</button> <button class="btn ghost" id="pull">→ اسحب</button> <button class="btn ghost" id="rs">أعد</button></div></div>`);
  let x = 50; const used = new Set();
  const mv = d => { const f = +$('#fs', box).value; x = Math.max(5, Math.min(95, x + d * f * 8)); $('#cart', box).style.insetInlineStart = x + '%'; used.add(d + ':' + (f > 3)); say(d > 0 ? 'دفعنا العربة فابتعدت' : 'سحبنا العربة فاقتربت'); if (used.size >= 3) done?.(3); };
  $('#push', box).onclick = () => mv(-1); $('#pull', box).onclick = () => mv(1); $('#rs', box).onclick = () => { x = 50; $('#cart', box).style.insetInlineStart = '50%'; };
  box.insertAdjacentHTML('beforeend', '<p class="note">الدفعُ يُبعد الجسم عنّا، والسحبُ يقرّبه إلينا؛ والقوّةُ الأكبر تحرّكه مسافةً أطول.</p>');
};

/* الفصول الأربعة على شجرة */
S.ui.seasons = (el, {only, done} = {}) => {
  const SZ = {winter: ['الشتاء', '#DDE8EE', '❄️', 'باردٌ وممطر، الأشجارُ عارية ونلبس الملابس الثقيلة.'], spring: ['الربيع', '#E7F4DE', '🌸', 'معتدل، تتفتّح الأزهار وتخضرّ الأشجار.'], summer: ['الصيف', '#FFF1CC', '☀️', 'حارٌّ جدّاً، تنضج الثمار ونلبس الملابس الخفيفة.'], autumn: ['الخريف', '#F6E2CC', '🍂', 'تتساقط أوراقُ الأشجار ويعتدل الجو.']};
  const ks = only || Object.keys(SZ), seen = new Set();
  const box = sim(el, `<div class="ptabs">${ks.map(k => `<button data-k="${k}">${SZ[k][2]} ${SZ[k][0]}</button>`).join('')}</div>
    <div class="ssn"><svg viewBox="0 0 300 240"><rect id="sky" width="300" height="240"/><circle id="sun" cx="250" cy="40" r="22" fill="#F2B233"/>
      <rect x="140" y="120" width="20" height="100" fill="#7A4E2D"/><path d="M150 140L110 100M150 130L195 95" stroke="#7A4E2D" stroke-width="8"/>
      <g id="crown"></g><g id="fx"></g><rect y="215" width="300" height="25" id="gr"/></svg><p id="sd" class="xpl-t"></p></div>`);
  const draw = k => {
    const [n, bg, , d] = SZ[k]; $('#sky', box).setAttribute('fill', bg); seen.add(k);
    box.querySelectorAll('.ptabs button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
    $('#sun', box).setAttribute('opacity', k === 'winter' ? .25 : 1); $('#sun', box).setAttribute('r', k === 'summer' ? 30 : 20);
    $('#gr', box).setAttribute('fill', k === 'winter' ? '#F3F6F8' : k === 'autumn' ? '#C9A46B' : k === 'summer' ? '#B9C46A' : '#7DBB5A');
    const c = {winter: '', spring: '<circle cx="150" cy="95" r="58" fill="#7DBB5A"/>' + Array.from({length: 12}, (_, i) => `<circle cx="${110 + (i * 37) % 85}" cy="${60 + (i * 23) % 70}" r="7" fill="#F6A6C1"/>`).join(''),
      summer: '<circle cx="150" cy="95" r="62" fill="#3E8A4F"/>' + Array.from({length: 8}, (_, i) => `<circle cx="${112 + (i * 31) % 80}" cy="${65 + (i * 29) % 65}" r="8" fill="#D9412B"/>`).join(''),
      autumn: '<circle cx="150" cy="100" r="50" fill="#D9892B"/>'}[k];
    $('#crown', box).innerHTML = c;
    $('#fx', box).innerHTML = k === 'winter' ? Array.from({length: 30}, (_, i) => `<circle class="fall" cx="${(i * 47) % 300}" cy="0" r="3" fill="#fff" style="animation-delay:${(i % 10) * .3}s"/>`).join('')
      : k === 'autumn' ? Array.from({length: 10}, (_, i) => `<ellipse class="fall slow" cx="${100 + (i * 23) % 110}" cy="60" rx="6" ry="3" fill="#B8622B" style="animation-delay:${i * .4}s"/>`).join('') : '';
    $('#sd', box).textContent = n + ': ' + d; say(n + '. ' + d);
    if (seen.size === ks.length) done?.(3);
  };
  box.querySelectorAll('.ptabs button').forEach(b => b.onclick = () => draw(b.dataset.k)); draw(ks[0]);
};

/* نمو البذرة: ماء + ضوء */
S.ui.grow = (el, {done} = {}) => {
  const box = sim(el, `<h3>أعطِ البذرة ماءً وضوءاً، وراقبها تنمو</h3><div class="grw"><svg viewBox="0 0 300 240"><rect width="300" height="240" fill="#F3EEDF"/>
    <path d="M90 170h120l-12 60h-96z" fill="#B8622B"/><rect x="88" y="160" width="124" height="14" rx="4" fill="#9C4F22"/><ellipse cx="150" cy="168" rx="56" ry="6" fill="#5B3A22"/>
    <g id="pl"></g><g id="drops"></g></svg>
    <div><button class="btn" id="wa">💧 اسقِ</button> <button class="btn" id="li">☀️ ضوء</button></div><p id="gs" class="xpl-t"></p></div>`);
  let w = 0, l = 0, stage = 0;
  const ST = ['بذرة في التربة', 'خرج الجذر إلى الأسفل', 'خرجت الساق والورقتان', 'كبرت النبتة وزادت أوراقها', 'أزهرت النبتة'];
  const draw = () => {
    const s = stage, g = [];
    g.push('<ellipse cx="150" cy="178" rx="9" ry="6" fill="#C9A46B"/>');
    if (s >= 1) g.push('<path d="M150 182q-4 20 2 40M150 190q-12 8-16 20M151 196q12 6 14 18" stroke="#EADDC0" stroke-width="3" fill="none"/>');
    const h = [0, 0, 40, 75, 95][s];
    if (s >= 2) g.push(`<path d="M150 172v-${h}" stroke="#3E8A4F" stroke-width="6"/><path d="M150 ${172 - h + 14}q-26-10-30-26q22 0 30 20M150 ${172 - h + 14}q26-10 30-26q-22 0-30 20" fill="#5BAA4A"/>`);
    if (s >= 3) g.push('<path d="M150 140q-30-4-38-22q26 0 38 18M150 125q30-4 38-22q-26 0-38 18" fill="#5BAA4A"/>');
    if (s >= 4) g.push(`<g transform="translate(150 ${172 - h})">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="7" ry="13" cy="-11" fill="#F6A6C1" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="#F2B233"/></g>`);
    $('#pl', box).innerHTML = g.join(''); $('#gs', box).textContent = ST[s];
  };
  const tick = () => { if (w > stage && l > stage - 1 && stage < 4) { stage++; draw(); say(ST[stage]); if (stage === 4) done?.(3); } else if (stage < 4) $('#gs', box).textContent = ST[stage] + ' — تحتاج ' + (w <= stage ? 'ماءً' : 'ضوءاً'); };
  $('#wa', box).onclick = () => { w++; $('#drops', box).innerHTML = [130, 150, 170].map((x, i) => `<path class="drip" d="M${x} 100q-6 10 0 14q6-4 0-14" fill="#4BA3D9" style="animation-delay:${i * .1}s"/>`).join(''); setTimeout(tick, 600); };
  $('#li', box).onclick = () => { l++; box.querySelector('svg rect').setAttribute('fill', '#FFF4CF'); setTimeout(() => box.querySelector('svg rect').setAttribute('fill', '#F3EEDF'), 900); tick(); };
  draw();
};

/* احتياجات الكائن الحي: ماء/ضوء/هواء/غذاء */
S.ui.needs = (el, {done} = {}) => {
  const N = [['💧', 'الماء'], ['☀️', 'الضوء'], ['💨', 'الهواء']];
  const box = sim(el, `<h3>أطفئ أو شغّل كلَّ حاجة وراقب النبتة</h3><div class="nds"><svg viewBox="0 0 240 220"><path d="M80 160h80l-8 50h-64z" fill="#B8622B"/>
    <g id="pt"><path d="M120 160v-70" stroke="#3E8A4F" stroke-width="7"/><path d="M120 120q-34-6-40-30q30 0 40 24M120 105q34-6 40-30q-30 0-40 24" fill="#5BAA4A"/><circle cx="120" cy="84" r="14" fill="#F2B233"/></g></svg>
    <div class="tog">${N.map(([ic, n], i) => `<button class="on" data-i="${i}">${ic} ${n}</button>`).join('')}</div><p id="nd" class="xpl-t"></p></div>`);
  const st = [1, 1, 1], tried = new Set();
  const up = () => {
    const ok = st.every(Boolean), pt = $('#pt', box);
    pt.style.transformOrigin = '120px 160px'; pt.style.transform = ok ? '' : 'rotate(18deg) scaleY(.8)'; pt.style.filter = ok ? '' : 'grayscale(.8) brightness(.9)';
    $('#nd', box).textContent = ok ? 'النبتة سليمة: عندها كلُّ ما تحتاجه.' : 'النبتة تذبل! تحتاج: ' + N.filter((_, i) => !st[i]).map(x => x[1]).join(' و');
  };
  box.querySelectorAll('.tog button').forEach(b => b.onclick = () => { const i = +b.dataset.i; st[i] ^= 1; b.classList.toggle('on', !!st[i]); tried.add(i); up(); say($('#nd', box).textContent); if (tried.size === 3) done?.(3); });
  up();
};

/* المخاليط: ضع في الماء وحرّك */
S.ui.mix = (el, {done} = {}) => {
  const M = [['🧂', 'ملح', 1, '#fff'], ['🍬', 'سكّر', 1, '#fff'], ['🏖️', 'رمل', 0, '#D8B66A'], ['🪨', 'حصى', 0, '#888'], ['🫘', 'عدس', 0, '#B8622B']];
  const go = () => {
    const box = sim(el, `<h3>ضع مادّةً في كأس الماء، ثم حرّك</h3><div class="mx"><svg viewBox="0 0 200 220"><path d="M40 30h120l-12 180H52z" fill="#EAF4F7" stroke="#0E4D4F" stroke-width="5"/><path d="M45 80h110l-9 125H54z" fill="#9FD0EA"/><g id="bits"></g><line id="sp" x1="140" y1="10" x2="110" y2="170" stroke="#999" stroke-width="7" stroke-linecap="round" opacity="0"/></svg>
      <div class="tray">${M.map(([ic, n], i) => `<button data-i="${i}"><span>${ic}</span><small>${n}</small></button>`).join('')}</div><button class="btn" id="stir" disabled>حرّك 🥄</button><p id="mr" class="xpl-t"></p></div>
      <div class="sim-log"><div><b>تذوب</b><p id="ds"></p></div><div><b>لا تذوب</b><p id="nds"></p></div></div>`);
    let cur = null, n = 0;
    box.querySelectorAll('.tray button').forEach(b => b.onclick = () => { cur = M[b.dataset.i]; b.disabled = true;
      $('#bits', box).innerHTML = Array.from({length: 18}, (_, i) => `<circle cx="${60 + (i * 37) % 80}" cy="${180 + (i % 3) * 8}" r="${cur[2] ? 3 : 5}" fill="${cur[3]}" stroke="#555" stroke-width=".5"/>`).join('');
      $('#stir', box).disabled = false; $('#mr', box).textContent = 'وضعنا ' + cur[1] + '. الآن حرّك.'; });
    $('#stir', box).onclick = () => { const sp = $('#sp', box); sp.style.opacity = 1; sp.classList.add('stir'); $('#stir', box).disabled = true;
      setTimeout(() => { sp.classList.remove('stir'); sp.style.opacity = 0;
        if (cur[2]) $('#bits', box).innerHTML = ''; const t = cur[1] + (cur[2] ? ' ذاب في الماء واختفى' : ' لم يذب، بقي في القاع');
        $('#mr', box).textContent = t; say(t); $(cur[2] ? '#ds' : '#nds', box).insertAdjacentHTML('beforeend', `<span>${cur[0]} ${cur[1]}</span>`);
        if (++n === M.length) finish(box, 3, done, go); }, 1500); };
  };
  go();
};

/* الحرارة: مقياس حرارة في كوب حار وبارد */
S.ui.heat = (el, {done} = {}) => {
  const C = [['🧊', 'ماء بارد', 15], ['🥛', 'ماء عادي', 45], ['☕', 'شاي حار', 90]];
  const box = sim(el, `<h3>ضع المحرار في كوب واقرأ الحرارة</h3><div class="ht"><svg viewBox="0 0 80 260"><rect x="28" y="10" width="24" height="210" rx="12" fill="#fff" stroke="#0E4D4F" stroke-width="4"/><circle cx="40" cy="232" r="20" fill="#D9412B" stroke="#0E4D4F" stroke-width="4"/><rect id="mer" x="34" y="200" width="12" height="30" fill="#D9412B" style="transition:all .8s"/></svg>
    <div class="tray">${C.map(([ic, n], i) => `<button data-i="${i}"><span>${ic}</span><small>${n}</small></button>`).join('')}</div><p id="hr" class="xpl-t"></p></div>`);
  const seen = new Set();
  box.querySelectorAll('.tray button').forEach(b => b.onclick = () => { const [, n, t] = C[b.dataset.i], h = 20 + t * 1.8; const m = $('#mer', box); m.setAttribute('y', 225 - h); m.setAttribute('height', h);
    const s = n + ': ' + (t < 30 ? 'بارد' : t < 60 ? 'دافئ' : 'حارّ — احذر!'); $('#hr', box).textContent = s; say(s); seen.add(n); if (seen.size === 3) done?.(3); });
};

/* اختبار سريع جاهز من أسئلة [سؤال، صحيح، خطأ...] */
S.ui.quiz = (el, qs, done) => S.ui.mcq(el, shuffle(qs).map(([q, ...o]) => ({q, o})), {done});
})();
