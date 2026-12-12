/* محاكاة علوم الصف الثالث: صناعة الغذاء في النبات، نموّ العفن، الضوء يسير بخطوط مستقيمة، انعكاس الضوء بالمرآة،
   انكسار الضوء والموشور، التوصيل الحراري، المحرار، فصل المخاليط، نفاذية التربة، اختبار صلادة المعادن. */
(() => {
const S = window.SIRAJ, $ = (s, r) => r.querySelector(s), ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const head = (t, s = '') => `<h3 class="center" style="font-size:28px;margin:0 0 6px">${t}</h3>${s ? `<p class="note center">${s}</p>` : ''}`;

/* النبات يصنع غذاءه: ضوء + ماء + ثنائي أكسيد الكربون ← سكّر + أكسجين */
S.ui.photo = (el, {done} = {}) => {
  const on = {sun: 0, water: 0, air: 0}; let t;
  const draw = () => { const ok = on.sun && on.water && on.air;
    el.innerHTML = head('ساعد النبتة على صنع غذائها 🌱', 'شغّل ما تحتاجه الورقة لصنع الغذاء') + `
    <svg viewBox="0 0 400 260" style="max-width:520px;display:block;margin:auto"><rect width="400" height="260" fill="${on.sun ? '#FFF6D6' : '#DCE3E8'}"/>
     ${on.sun ? '<circle cx="60" cy="50" r="30" fill="#F7C548"/><path d="M95 60L170 110M90 80L165 125" stroke="#F7C548" stroke-width="4" stroke-dasharray="8 6"><animate attributeName="stroke-dashoffset" from="28" to="0" dur="1s" repeatCount="indefinite"/></path>' : ''}
     ${on.air ? '<g font-size="14" fill="#555"><text x="300" y="70">CO₂ <animate attributeName="x" values="320;250" dur="2s" repeatCount="indefinite"/></text><text x="320" y="100">CO₂<animate attributeName="x" values="340;260" dur="2.4s" repeatCount="indefinite"/></text></g>' : ''}
     <rect x="0" y="210" width="400" height="50" fill="#8A5A2B"/>${on.water ? '<path d="M200 250v-40" stroke="#5DA9D6" stroke-width="6" stroke-dasharray="6 6"><animate attributeName="stroke-dashoffset" from="0" to="24" dur="1s" repeatCount="indefinite"/></path>' : ''}
     <path d="M200 210V120" stroke="#3E8A4F" stroke-width="8"/><ellipse cx="160" cy="125" rx="45" ry="20" fill="${ok ? '#2E9E4F' : '#9DBF7A'}" transform="rotate(-20 160 125)"/><ellipse cx="240" cy="110" rx="45" ry="20" fill="${ok ? '#2E9E4F' : '#9DBF7A'}" transform="rotate(20 240 110)"/>
     ${ok ? '<g font-size="15" fill="#2E7D4F"><text x="230" y="80">O₂ ↑<animate attributeName="y" values="90;20" dur="2s" repeatCount="indefinite"/></text><text x="120" y="90">O₂ ↑<animate attributeName="y" values="100;30" dur="2.6s" repeatCount="indefinite"/></text></g><text x="215" y="180" font-size="22">🍬 سكّر</text>' : ''}</svg>
    <div class="player">${[['sun', '☀️ ضوء الشمس'], ['water', '💧 الماء'], ['air', '💨 ثنائي أكسيد الكربون']].map(([k, n]) => `<button class="btn ${on[k] ? 'gold' : 'ghost'}" data-k="${k}">${n}</button>`).join('')}</div>
    <p class="center" style="font-size:22px">${ok ? '✅ الورقة الخضراء تصنع السكّر، وتُطلق الأكسجين الذي نتنفّسه!' : 'الورقة لا تستطيع صنع الغذاء بعد…'}</p>`;
    el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { on[b.dataset.k] ^= 1; draw(); if (on.sun && on.water && on.air) { S.say('الورقة تصنع الغذاء وتطلق الأكسجين'); done?.(3); } }); };
  draw();
};

/* العفن ينمو على الخبز: الرطوبة والدفء يسرّعان نموّه */
S.ui.mold = (el, {done} = {}) => {
  let day = 0, wet = 1, warm = 1;
  const draw = () => { const g = wet && warm ? day * 3 : wet || warm ? day : 0; let sp = '';
    for (let i = 0; i < g; i++) { const a = i * 2.4, r = 8 + (i * 7) % 60; sp += `<circle cx="${200 + r * Math.cos(a)}" cy="${120 + r * .6 * Math.sin(a)}" r="${4 + (i % 4)}" fill="${['#5E8C4A', '#3D6B4F', '#8AA26A', '#E6E1C5'][i % 4]}" opacity=".85"/>`; }
    el.innerHTML = head('تجربة: الخبز والعفن 🍞', 'غيّر الظروف وقدّم الأيام، ولاحظ نموّ الفطر (العفن)') + `
    <svg viewBox="0 0 400 220" style="max-width:480px;display:block;margin:auto"><rect x="90" y="50" width="220" height="150" rx="40" fill="#E9C27A" stroke="#B8862B" stroke-width="6"/>${sp}${wet ? '<text x="320" y="40" font-size="26">💧</text>' : ''}${warm ? '<text x="40" y="40" font-size="26">🔥</text>' : '<text x="40" y="40" font-size="26">❄️</text>'}</svg>
    <p class="center" style="font-size:24px">اليوم ${ar(day)}</p>
    <div class="player"><button class="btn ghost" id="w">${wet ? '💧 رطب' : '🏜️ جاف'}</button><button class="btn ghost" id="h">${warm ? '🔥 دافئ' : '❄️ بارد (ثلاجة)'}</button><button class="btn gold" id="d">⏩ يوم جديد</button><button class="btn ghost" id="r">↺ ابدأ</button></div>
    <p class="note center">${day > 3 ? (wet && warm ? 'نما العفن بسرعة: الفطريات تحبّ الرطوبة والدفء.' : !wet && !warm ? 'لم ينمُ العفن: الجفاف والبرودة يحفظان الطعام.' : 'نما العفن ببطء.') : ''}</p>`;
    $('#w', el).onclick = () => { wet ^= 1; day = 0; draw(); }; $('#h', el).onclick = () => { warm ^= 1; day = 0; draw(); };
    $('#d', el).onclick = () => { if (day < 7) { day++; draw(); if (day === 7) done?.(3); } }; $('#r', el).onclick = () => { day = 0; draw(); }; };
  draw();
};

/* الضوء يسير بخطوط مستقيمة: حرّك البطاقة الوسطى حتى يصل الضوء إلى العين */
S.ui.straight = (el, {done} = {}) => {
  let y = 60;
  const draw = () => { const ok = Math.abs(y - 110) < 6;
    el.innerHTML = head('هل يصل ضوء الشمعة إلى العين؟ 🕯️', 'حرّك البطاقة الوسطى حتى تصبح الثقوب الثلاثة على خطّ واحد') + `
    <svg viewBox="0 0 400 200" style="max-width:520px;display:block;margin:auto"><text x="20" y="122" font-size="34">🕯️</text><text x="350" y="124" font-size="34">👁️</text>
     ${[120, 200, 280].map((x, i) => { const hy = i === 1 ? y : 110; return `<rect x="${x}" y="20" width="10" height="${hy - 26}" fill="#8A5A2B"/><rect x="${x}" y="${hy + 6}" width="10" height="${180 - hy}" fill="#8A5A2B"/>`; }).join('')}
     <path d="M60 110 H${ok ? 350 : 200}" stroke="#F7C548" stroke-width="5" ${ok ? '' : 'stroke-dasharray="4 4"'}/></svg>
    <input type="range" min="40" max="170" step="2" value="${y}" id="rg" style="width:min(420px,90%);display:block;margin:auto"><p class="center" style="font-size:22px">${ok ? '✅ وصل الضوء! لأنّ الضوء يسير في خطوط مستقيمة.' : 'الضوء لا ينحني حول البطاقة…'}</p>`;
    $('#rg', el).oninput = e => { y = +e.target.value; draw(); if (Math.abs(y - 110) < 6) { S.say('وصل الضوء لأنه يسير في خطوط مستقيمة'); done?.(3); } }; };
  draw();
};

/* انعكاس الضوء: أدِر المرآة ليصيب الشعاعُ الهدف */
S.ui.mirror = (el, {done} = {}) => {
  const tg = [60, 90, 120, 150]; let k = 0, beta = 20, hits = 0;
  const draw = () => { const phi = tg[k], cx = 200, cy = 170, rad = d => d * Math.PI / 180, ref = 2 * beta, hit = Math.abs(ref - phi) <= 4;
    const tx = cx + 150 * Math.cos(rad(phi)), ty = cy - 150 * Math.sin(rad(phi)), rx = cx + 180 * Math.cos(rad(ref)), ry = cy - 180 * Math.sin(rad(ref));
    const mx = 40 * Math.cos(rad(beta)), my = 40 * Math.sin(rad(beta));
    el.innerHTML = head('أدِر المرآة ليصيب الضوءُ النجمة ⭐', `الهدف ${ar(k + 1)} من ${ar(tg.length)}`) + `
    <svg viewBox="0 0 400 200" style="max-width:520px;display:block;margin:auto;background:#1E2A33;border-radius:16px"><text x="${tx - 12}" y="${ty + 10}" font-size="26">⭐</text><text x="4" y="${cy + 8}" font-size="22">🔦</text>
     <line x1="30" y1="${cy}" x2="${cx}" y2="${cy}" stroke="#FF5A4E" stroke-width="4"/><line x1="${cx}" y1="${cy}" x2="${rx}" y2="${ry}" stroke="#FF5A4E" stroke-width="4" opacity=".9"/>
     <line x1="${cx - mx}" y1="${cy + my}" x2="${cx + mx}" y2="${cy - my}" stroke="#BFE3F2" stroke-width="8" stroke-linecap="round"/></svg>
    <input type="range" min="0" max="90" step="5" value="${beta}" id="rg" dir="ltr" style="width:min(420px,90%);display:block;margin:auto">
    <p class="center" style="font-size:22px">${hit ? '✅ أصبت! ينعكسُ الضوء عن السطح اللامع.' : 'حرّك المرآة…'}</p>${hit && k < tg.length - 1 ? '<div class="player"><button class="btn gold" id="nx">الهدف التالي ←</button></div>' : ''}`;
    $('#rg', el).oninput = e => { beta = +e.target.value; draw(); };
    if (hit && k === tg.length - 1 && !hits++) done?.(3);
    $('#nx', el) && ($('#nx', el).onclick = () => { k++; draw(); }); };
  draw();
};

/* انكسار الضوء وتحلّله: قلم في كأس ماء، وموشور يحلّل الضوء الأبيض */
S.ui.refract = (el, {done} = {}) => {
  let water = 0, prism = 0;
  const draw = () => { el.innerHTML = head('الضوء ينكسر 🥛🌈', 'جرّب الكأس ثمّ الموشور') + `
    <div style="display:flex;gap:20px;justify-content:center;flex-wrap:wrap">
    <svg viewBox="0 0 200 220" style="width:min(240px,44vw)"><path d="M40 30h120l-10 180h-100z" fill="${water ? '#BFE3F2' : '#F4FAFC'}" stroke="#7AA6B8" stroke-width="4"/>${water ? '<rect x="45" y="100" width="110" height="4" fill="#7AA6B8" opacity=".5"/>' : ''}
     <line x1="70" y1="10" x2="${water ? 112 : 120}" y2="100" stroke="#E3B451" stroke-width="10" stroke-linecap="round"/><line x1="${water ? 124 : 120}" y1="100" x2="${water ? 150 : 160}" y2="195" stroke="#E3B451" stroke-width="10" stroke-linecap="round"/></svg>
    <svg viewBox="0 0 240 220" style="width:min(280px,48vw);background:#1E2A33;border-radius:16px"><line x1="0" y1="110" x2="95" y2="105" stroke="#fff" stroke-width="5"/><path d="M90 160L130 60L170 160Z" fill="#BFE3F233" stroke="#BFE3F2" stroke-width="3"/>
     ${prism ? ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#3949AB', '#8E24AA'].map((c, i) => `<line x1="150" y1="118" x2="240" y2="${100 + i * 14}" stroke="${c}" stroke-width="5"/>`).join('') : '<line x1="150" y1="118" x2="240" y2="130" stroke="#fff" stroke-width="5" opacity=".3"/>'}</svg></div>
    <div class="player"><button class="btn ${water ? 'gold' : 'ghost'}" id="w">🫗 ${water ? 'أفرغ الماء' : 'املأ الكأس بالماء'}</button><button class="btn ${prism ? 'gold' : 'ghost'}" id="p">🔺 ${prism ? 'أطفئ' : 'سلّط الضوء على الموشور'}</button></div>
    <p class="center" style="font-size:21px">${water ? 'يبدو القلمُ مكسوراً! لأنّ الضوء ينكسر عندما ينتقل من الماء إلى الهواء.' : ''} ${prism ? 'الضوء الأبيض يتحلّل إلى ألوان الطيف السبعة، مثل قوس المطر 🌈.' : ''}</p>`;
    $('#w', el).onclick = () => { water ^= 1; draw(); }; $('#p', el).onclick = () => { prism ^= 1; draw(); if (water && prism) done?.(3); }; };
  draw();
};

/* التوصيل الحراري: سخّن طرف القضيب وراقب كرات الشمع تسقط */
S.ui.conduct = (el, {done} = {}) => {
  const M = {metal: ['🔩 فلز (حديد)', 1, '#9AA5AE'], wood: ['🪵 خشب', 0, '#A0703C'], plastic: ['🧴 بلاستيك', 0, '#4FA3C7']}; let m = 'metal', t = 0, tm;
  const draw = () => { const [n, cond, col] = M[m], fell = cond ? Math.min(5, Math.floor(t / 2)) : 0;
    el.innerHTML = head('أيّ المواد توصل الحرارة؟ 🔥', 'ثبّت كرات الشمع على القضيب ثمّ سخّن طرفه') + `
    <svg viewBox="0 0 420 180" style="max-width:540px;display:block;margin:auto"><rect x="40" y="60" width="340" height="16" rx="8" fill="${col}"/>${cond && t ? `<rect x="40" y="60" width="${Math.min(340, t * 36)}" height="16" rx="8" fill="#E0603A" opacity=".55"/>` : ''}
     ${[0, 1, 2, 3, 4].map(i => `<circle cx="${80 + i * 65}" cy="${i < fell ? 160 : 88}" r="10" fill="#F2E3B3" stroke="#B8862B" style="transition:cy .5s"/>`).join('')}
     ${t ? '<text x="10" y="80" font-size="34">🔥</text>' : '<text x="10" y="80" font-size="30">🕯️</text>'}</svg>
    <div class="player">${Object.entries(M).map(([k, v]) => `<button class="btn ${k === m ? 'gold' : 'ghost'}" data-m="${k}">${v[0]}</button>`).join('')}</div>
    <div class="player"><button class="btn gold" id="h">🔥 سخّن</button></div><p class="center" style="font-size:21px">${t > 9 ? (cond ? 'سقطت الكرات واحدة بعد الأخرى: الفلزّ موصلٌ جيّد للحرارة.' : 'لم تسقط الكرات: هذه المادة عازلة للحرارة.') : ''}</p>`;
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { clearInterval(tm); m = b.dataset.m; t = 0; draw(); });
    $('#h', el).onclick = () => { clearInterval(tm); t = 0; tm = setInterval(() => { t++; draw(); if (t > 10) { clearInterval(tm); done?.(3); } }, 400); }; };
  S.cleanup = () => clearInterval(tm);
  draw();
};

/* المحرار: ضع المحرار في الكأس واقرأ درجة الحرارة */
S.ui.thermo = (el, {done} = {}) => {
  const C = [['🧊 ماء مثلّج', 0, '#BFE3F2'], ['🚰 ماء الحنفيّة', 25, '#D8ECF4'], ['☕ ماء دافئ', 50, '#F4D8C8'], ['♨️ ماء ساخن', 80, '#F2B8A0']]; let i = -1, v = 30, tm, right = 0, asked = new Set();
  const draw = () => { const h = 20 + v * 1.6;
    el.innerHTML = head('اقرأ المحرار 🌡️', 'اختر كأساً، ثمّ اقرأ درجة الحرارة') + `
    <div style="display:flex;gap:24px;justify-content:center;align-items:end;flex-wrap:wrap"><svg viewBox="0 0 90 220" style="height:220px"><rect x="35" y="10" width="20" height="180" rx="10" fill="#fff" stroke="#555" stroke-width="2"/><circle cx="45" cy="196" r="16" fill="#D23B33"/><rect x="40" y="${190 - h}" width="10" height="${h}" fill="#D23B33" style="transition:all .8s"/>
      ${[0, 20, 40, 60, 80, 100].map(d => `<line x1="55" x2="65" y1="${170 - d * 1.6}" y2="${170 - d * 1.6}" stroke="#555"/><text x="67" y="${174 - d * 1.6}" font-size="11">${ar(d)}</text>`).join('')}</svg>
     <div class="cards">${C.map(([n, , col], j) => `<button class="card" data-i="${j}" style="background:${col};${j === i ? 'outline:4px solid #B8862B' : ''}"><div style="font-size:20px">${n}</div></button>`).join('')}</div></div><div id="q"></div>`;
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { i = +b.dataset.i; v = C[i][1]; draw();
      const q = $('#q', el); q.innerHTML = '<h3 class="center">كم درجة الحرارة؟ (°س)</h3>'; S.math.choices(q, v, [v, v + 10, Math.abs(v - 20) || 10].sort(() => Math.random() - .5), ok => { if (ok && !asked.has(i)) { asked.add(i); right++; if (right === 3) done?.(3); } }); }); };
  draw();
};

/* فصل المخاليط: اختر الأداة المناسبة لكلّ مخلوط */
S.ui.separate = (el, {done} = {}) => {
  const MX = [['🏖️+🪨', 'رمل وحصى', 'sieve', 'المنخل يُمرّر الرمل الناعم ويحجز الحصى.'], ['🏖️+🧲', 'رمل وبُرادة حديد', 'magnet', 'المغناطيس يجذب برادة الحديد ويترك الرمل.'], ['🏖️+💧', 'رمل وماء', 'filter', 'ورقة الترشيح تحجز الرمل ويمرّ الماء.'], ['🧂+💧', 'ملح وماء', 'heat', 'بالتبخير: يتبخّر الماء ويبقى الملح.'], ['🫘+🍚', 'فاصولياء ورز', 'hand', 'نلتقطُ الحبوب الكبيرة باليد.']];
  const TL = {sieve: '🥅 المنخل', magnet: '🧲 المغناطيس', filter: '🧻 ورقة الترشيح', heat: '🔥 التبخير', hand: '✋ الالتقاط باليد'};
  S.math.rounds(el, MX.length, (box, next) => { const [e, n, k, why] = MX.splice(R(0, MX.length - 1), 1)[0];
    box.innerHTML = `<h3>كيف نفصل مخلوط <b>${n}</b>؟</h3><div class="xbig" style="font-size:60px">${e}</div><div class="opts">${Object.entries(TL).map(([kk, t]) => `<button data-k="${kk}">${t}</button>`).join('')}</div><p class="note" id="w"></p>`;
    box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const ok = b.dataset.k === k; b.classList.add(ok ? 'ok' : 'no'); if (ok) { $('#w', box).textContent = why; S.say(why); setTimeout(() => next(true), 1400); } else next(false); });
  }, done);
};

/* نفاذية التربة: اسكب الماء على ثلاث تُرب وقارن الماء النافذ */
S.ui.soil = (el, {done} = {}) => {
  const T = [['رملية', '#E6C98A', 90], ['مزيجية', '#8A6A44', 55], ['طينية', '#6B4B3A', 15]]; let t = 0, tm;
  const draw = () => { el.innerHTML = head('أيّ تربة يمرّ منها الماء أسرع؟ 💧', 'اسكب الكمية نفسها من الماء على كلّ قمع وراقب الكؤوس') + `
    <svg viewBox="0 0 420 240" style="max-width:560px;display:block;margin:auto">${T.map(([n, c, p], i) => { const x = 30 + i * 135, lvl = Math.min(p, t * p / 10);
      return `<path d="M${x} 30h100l-35 60h-30z" fill="${c}" stroke="#555" stroke-width="2"/><rect x="${x + 44}" y="90" width="12" height="20" fill="#ccc"/>${t && t < 10 ? `<circle cx="${x + 50}" cy="125" r="4" fill="#5DA9D6"><animate attributeName="cy" from="112" to="150" dur="${1.4 - p / 100}s" repeatCount="indefinite"/></circle>` : ''}
       <rect x="${x + 20}" y="130" width="60" height="90" fill="none" stroke="#555" stroke-width="3"/><rect x="${x + 22}" y="${218 - lvl * .86}" width="56" height="${lvl * .86}" fill="#5DA9D6"/><text x="${x + 50}" y="236" text-anchor="middle" font-size="15">${n}</text>`; }).join('')}</svg>
    <div class="player"><button class="btn gold" id="p">🫗 اسكب الماء</button></div>${t >= 10 ? '<div id="q"></div>' : ''}`;
    $('#p', el).onclick = () => { clearInterval(tm); t = 0; tm = setInterval(() => { t++; draw(); if (t >= 10) { clearInterval(tm); const q = $('#q', el); S.ui.mcq(q, [{q: 'أيّ تربة نفاذيّتها للماء أكبر؟', o: ['الرملية', 'الطينية', 'المزيجية']}, {q: 'أيّ تربة تحتفظُ بالماء أكثر؟', o: ['الطينية', 'الرملية']}, {q: 'أفضلُ تربة للزراعة:', o: ['المزيجية', 'الرملية', 'الطينية']}], {done}); } }, 350); }; };
  S.cleanup = () => clearInterval(tm);
  draw();
};

/* اختبار الصلادة: هل يخدش الظفرُ أو المسمارُ المعدن؟ */
S.ui.hardness = (el, {done} = {}) => {
  const MN = [['التلك', 1, '#EDEBE4'], ['الجبس', 2, '#F4F1EA'], ['الكالسيت', 3, '#E9E2C8'], ['الكوارتز', 7, '#E8EEF2']], TL = [['💅 الظفر', 2.5], ['🔩 المسمار', 5.5]]; let res = {};
  const draw = () => { el.innerHTML = head('اختبار الصلادة 💎', 'اخدش كلّ معدن بالظفر ثمّ بالمسمار، وسجّل النتيجة') + `
    <table class="dt" style="margin:auto;font-size:20px"><tr><th>المعدن</th>${TL.map(t => `<th>${t[0]}</th>`).join('')}</tr>${MN.map(([n, h, c]) => `<tr><td><span style="display:inline-block;width:22px;height:22px;border-radius:6px;background:${c};border:1px solid #999"></span> ${n}</td>${TL.map(([t, th], j) => { const k = n + j; return `<td><button class="btn ${res[k] == null ? 'ghost' : ''}" data-k="${k}" data-r="${th > h ? 1 : 0}">${res[k] == null ? 'اخدش' : res[k] ? '✔ انخدش' : '✖ لم ينخدش'}</button></td>`; }).join('')}</tr>`).join('')}</table>
    <p class="center" style="font-size:21px">${Object.keys(res).length === 8 ? 'الكوارتز أصلدُ هذه المعادن، والتلك أليَنُها: الظفرُ يخدشه.' : ''}</p>`;
    el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { res[b.dataset.k] = +b.dataset.r; draw(); if (Object.keys(res).length === 8) done?.(3); }); };
  draw();
};
})();
