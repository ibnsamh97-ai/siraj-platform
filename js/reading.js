/* Siraj — reading engine: animated book page, letter character, word analysis, finger tracing, letter hunt. */
(() => {
const S = window.SIRAJ, $ = (s, r = document) => r.querySelector(s);
S.ui = S.ui || {};

const NAMES = {ا: 'الألف', ب: 'الباء', ت: 'التاء', ث: 'الثاء', ج: 'الجيم', ح: 'الحاء', خ: 'الخاء', د: 'الدال', ذ: 'الذال', ر: 'الراء', ز: 'الزاي', س: 'السين', ش: 'الشين', ص: 'الصاد', ض: 'الضاد', ط: 'الطاء', ظ: 'الظاء', ع: 'العين', غ: 'الغين', ف: 'الفاء', ق: 'القاف', ك: 'الكاف', ل: 'اللام', م: 'الميم', ن: 'النون', ه: 'الهاء', و: 'الواو', ي: 'الياء', ء: 'الهمزة', ة: 'التاء المربوطة'};
const NOJOIN = 'اأإآدذرزوؤة';
const HUE = ['#2B9C9E', '#C4572E', '#2F6FB0', '#3E8A4F', '#B8862B', '#8A5A2B', '#6B4E9B', '#24578C'];
const hue = l => HUE[[...Object.keys(NAMES)].indexOf(l) % HUE.length] || HUE[0];
const base = s => s.normalize('NFC').replace(/[ً-ْٰ]/g, '').replace(/[أإآ]/g, 'ا');
S.letters = {NAMES, base};

/* ---- book page with slow motion (Ken Burns) and tap-to-zoom ---- */
S.ui.page = (el, src, {cap} = {}) => {
  el.innerHTML = `<div class="bpage"><div class="bp-in"><img src="${src}" alt="صفحة الكتاب" draggable="false"></div>${cap ? `<p class="bp-cap">${cap}</p>` : ''}<p class="note center">المس الصورة للتكبير، واسحب للتنقّل.</p></div>`;
  const box = $('.bp-in', el), img = $('img', el);
  let z = 1, x = 0, y = 0, drag;
  const set = () => { img.style.transform = `translate(${x}px,${y}px) scale(${z})`; };
  box.onpointerdown = e => { drag = {x: e.clientX, y: e.clientY, ox: x, oy: y, moved: 0}; box.setPointerCapture(e.pointerId); img.classList.remove('kb'); };
  box.onpointermove = e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy)); if (z > 1) { x = drag.ox + dx; y = drag.oy + dy; set(); } };
  box.onpointerup = e => {
    if (drag && drag.moved < 8) {
      const r = box.getBoundingClientRect();
      if (z > 1) { z = 1; x = y = 0; } else { z = 2.2; x = (r.width / 2 - (e.clientX - r.left)) * 1.2; y = (r.height / 2 - (e.clientY - r.top)) * 1.2; }
      set();
    }
    drag = null;
  };
  img.classList.add('kb');
};

/* ---- the letter as a character that introduces itself ---- */
const forms = l => NOJOIN.includes(l) ? [[l, 'منفصل'], ['ـ' + l, 'متصل']] : [[l, 'منفصل'], [l + 'ـ', 'في أوّل الكلمة'], ['ـ' + l + 'ـ', 'في وسط الكلمة'], ['ـ' + l, 'في آخر الكلمة']];
S.ui.letter = (el, l, {words = []} = {}) => {
  const c = hue(l), nm = NAMES[l] || l;
  const intro = `أنا حرفُ ${nm}. صوتي: ${l}َ ${l}ُ ${l}ِ. ${words.length ? 'تجدونني في: ' + words.join('، ') : ''}`;
  el.innerHTML = `<div class="lchar"><svg viewBox="0 0 300 300" class="lc-svg"><g class="lc-body">
    <path d="M150 28c70 0 118 44 118 116s-48 128-118 128S32 216 32 144 80 28 150 28Z" fill="${c}"/>
    <ellipse cx="150" cy="278" rx="80" ry="10" fill="#000" opacity=".1"/>
    <g class="lc-arm l"><path d="M40 160q-30 -10 -30 -40" stroke="${c}" stroke-width="16" stroke-linecap="round" fill="none"/></g>
    <g class="lc-arm r"><path d="M260 160q30 -10 30 -40" stroke="${c}" stroke-width="16" stroke-linecap="round" fill="none"/></g>
    <g class="eye"><circle cx="112" cy="96" r="16" fill="#fff"/><circle cx="188" cy="96" r="16" fill="#fff"/><circle cx="115" cy="99" r="8" fill="#14302F"/><circle cx="191" cy="99" r="8" fill="#14302F"/></g>
    <text x="150" y="222" font-size="120" fill="#fff" font-family="Noto Naskh Arabic" font-weight="700" text-anchor="middle">${l}</text>
    <path class="mo" d="M128 132q22 18 44 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g></svg>
    <div><h3 style="font-size:34px;margin:0 0 6px;color:${c}">حرفُ ${nm}</h3><p class="lc-say">${intro}</p>
    <div class="lforms">${forms(l).map(([f, n]) => `<button><b style="color:${c}">${f}</b><small>${n}</small></button>`).join('')}</div>
    <div class="lvow">${['َ', 'ُ', 'ِ', 'ْ'].map((v, i) => `<button data-v="${i}">${l}${v}<small>${['فتحة', 'ضمّة', 'كسرة', 'سكون'][i]}</small></button>`).join('')}</div>
    <button class="btn gold" id="lsay">🔈 الحرف يتكلّم</button></div></div>`;
  const svg = $('.lc-svg', el);
  const talk = t => { svg.classList.add('talk'); S.say(t).then(() => setTimeout(() => svg.classList.remove('talk'), 300)); if (!S.hasTts?.()) setTimeout(() => svg.classList.remove('talk'), 2500); };
  $('#lsay', el).onclick = () => talk(intro);
  svg.onclick = () => talk(intro);
  el.querySelectorAll('.lvow button').forEach(b => b.onclick = () => talk(b.firstChild.textContent));
  el.querySelectorAll('.lforms button').forEach(b => b.onclick = () => { b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 600); talk(b.querySelector('small').textContent); });
};

/* ---- word analysis: word -> letters -> word (the book's analytic-synthetic method) ---- */
S.ui.analyze = (el, words, target) => {
  let i = 0;
  const draw = () => {
    const w = words[i], ls = [...base(w)].filter(ch => ch.trim());
    el.innerHTML = `<div class="anz"><div class="anz-w">${w}</div>
      <div class="anz-ls">${ls.map((ch, j) => `<span style="--d:${j * .18}s;${ch === target ? `background:${hue(ch)};color:#fff` : ''}">${ch}</span>`).join('')}</div>
      <div class="row center" style="gap:10px;justify-content:center;flex-wrap:wrap"><button class="btn gold" id="sp">✂ حلِّل الكلمة</button><button class="btn" id="jn">🔗 ركِّب الكلمة</button>${words.length > 1 ? '<button class="btn ghost" id="nx">الكلمة التالية ←</button>' : ''}</div></div>`;
    const box = $('.anz', el);
    $('#sp', el).onclick = () => { box.classList.add('split'); S.say(ls.join(' ')); };
    $('#jn', el).onclick = () => { box.classList.remove('split'); S.say(w); };
    if ($('#nx', el)) $('#nx', el).onclick = () => { i = (i + 1) % words.length; draw(); };
  };
  draw();
};

/* ---- trace the letter with a finger ---- */
S.ui.trace = (el, glyph, {done} = {}) => {
  el.innerHTML = `<div class="trace"><canvas width="900" height="560"></canvas><div class="row" style="gap:10px;justify-content:center"><button class="btn ghost" id="tc">امسح</button><button class="btn gold" id="tk">تحقّق ✓</button><span class="note" id="tr" style="font-size:22px"></span></div></div>`;
  const cv = $('canvas', el), g = cv.getContext('2d');
  const mask = document.createElement('canvas'); mask.width = 900; mask.height = 560; const mg = mask.getContext('2d');
  const font = `700 ${glyph.length > 2 ? 230 : 520}px "Noto Naskh Arabic", serif`;
  const bg = () => {
    g.clearRect(0, 0, 900, 560); g.fillStyle = '#FBF8F1'; g.fillRect(0, 0, 900, 560);
    g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
    g.setLineDash([10, 12]); g.lineWidth = 4; g.strokeStyle = '#B8862B'; g.strokeText(glyph, 450, 250); g.setLineDash([]);
    g.fillStyle = 'rgba(184,134,43,.10)'; g.fillText(glyph, 450, 250);
    mg.clearRect(0, 0, 900, 560); mg.font = font; mg.textAlign = 'center'; mg.textBaseline = 'middle'; mg.direction = 'rtl'; mg.fillStyle = '#000'; mg.fillText(glyph, 450, 250);
  };
  document.fonts?.ready.then(bg); bg();
  let down = false, last, ink = [];
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 900 / r.width, (e.clientY - r.top) * 560 / r.height]; };
  cv.onpointerdown = e => { down = true; last = pt(e); cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => {
    if (!down) return; const p = pt(e);
    g.strokeStyle = '#0E4D4F'; g.lineWidth = 26; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); g.moveTo(...last); g.lineTo(...p); g.stroke(); ink.push(p); last = p;
  };
  cv.onpointerup = () => { down = false; };
  $('#tc', el).onclick = () => { ink = []; bg(); $('#tr', el).textContent = ''; };
  $('#tk', el).onclick = () => {
    const m = mg.getImageData(0, 0, 900, 560).data, d = g.getImageData(0, 0, 900, 560).data;
    let on = 0, hit = 0, out = 0;
    for (let i = 0; i < m.length; i += 4 * 9) {
      const inL = m[i + 3] > 100, inked = d[i] < 60 && d[i + 1] < 110 && d[i + 2] < 110;
      if (inL) { on++; if (inked) hit++; } else if (inked) out++;
    }
    const cov = hit / Math.max(1, on), spill = out / Math.max(1, hit + out);
    const st = cov > .55 && spill < .5 ? 3 : cov > .35 ? 2 : 1;
    $('#tr', el).textContent = st === 3 ? 'ممتاز! ★★★' : st === 2 ? 'جيّد، أكمل الخطّ ★★' : 'حاول أن تمشي على النقاط ★';
    if (ink.length > 5) done?.(st);
  };
};

/* ---- hunt: tap every bubble holding the target letter ---- */
S.ui.hunt = (el, l, {done, pool = 'بتثجحخدذرزسشصطعفقكلمنهوي'} = {}) => {
  const others = [...pool].filter(x => x !== l);
  const cells = Array.from({length: 18}, (_, i) => i % 3 === 0 ? l : others[(i * 7) % others.length]).sort(() => Math.random() - .5);
  const need = cells.filter(x => x === l).length; let got = 0, miss = 0;
  el.innerHTML = `<h3 class="center" style="font-size:30px;margin:0 0 14px">اِلمسْ كلَّ فقاعةٍ فيها حرف <span style="color:${hue(l)}">${l}</span></h3><div class="hunt">${cells.map((x, i) => `<button style="--d:${(i % 6) * .3}s">${x}</button>`).join('')}</div><p class="note center" id="hr"></p>`;
  el.querySelectorAll('.hunt button').forEach(b => b.onclick = () => {
    if (b.disabled) return; b.disabled = true;
    if (b.textContent === l) { b.classList.add('ok'); got++; S.say(b.textContent); } else { b.classList.add('no'); miss++; }
    $('#hr', el).textContent = `${got} من ${need}`;
    if (got === need) { const st = miss === 0 ? 3 : miss < 3 ? 2 : 1; $('#hr', el).textContent = 'وجدتَها كلَّها! ' + '★'.repeat(st); done?.(st); }
  });
};

/* ---- build the word from shuffled letters ---- */
S.ui.build = (el, word, {done} = {}) => {
  const ls = [...base(word)].filter(c => c.trim()); let k = 0, err = 0;
  const sh = ls.map((c, i) => ({c, i})).sort(() => Math.random() - .5);
  el.innerHTML = `<h3 class="center" style="font-size:30px;margin:0 0 10px">ركِّب كلمة: <span class="anz-w" style="font-size:44px">${word}</span></h3><div class="slots">${ls.map(() => '<span></span>').join('')}</div><div class="tiles2">${sh.map(o => `<button data-i="${o.i}">${o.c}</button>`).join('')}</div><p class="note center" id="br"></p>`;
  const slots = el.querySelectorAll('.slots span');
  el.querySelectorAll('.tiles2 button').forEach(b => b.onclick = () => {
    if (b.textContent === ls[k]) { slots[k].textContent = ls[k]; slots[k].classList.add('in'); b.disabled = true; k++; S.say(b.textContent);
      if (k === ls.length) { $('#br', el).textContent = 'أحسنت! ' + word; const st = err === 0 ? 3 : err < 3 ? 2 : 1; done?.(st); S.say(word); } }
    else { err++; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 500); }
  });
};
})();
