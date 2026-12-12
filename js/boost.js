/* Siraj — motivation & classroom layer: mascot, XP/badges, teacher board tools, parent time limit & weekly summary. */
(() => {
const S = window.SIRAJ, $ = (s, r = document) => r.querySelector(s);
const st = {get: (k, d) => { try { const v = localStorage.getItem('siraj:' + k); return v ? JSON.parse(v) : d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem('siraj:' + k, JSON.stringify(v)); } catch {} }};
const me = () => st.get('me', null), ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const today = () => new Date().toISOString().slice(0, 10);

/* ---------- mascot ---------- */
const PRAISE = ['ما شاء الله! أحسنت', 'بارك الله فيك، رائع!', 'أنت نجم يا بطل!', 'ممتاز، استمر!', 'جميل جداً!'];
const TRY = ['لا بأس، حاول مرّة أخرى 💡', 'فكّر قليلاً، أنت قادر!', 'قريب! جرّب ثانيةً'];
const pick = a => a[Math.floor(Math.random() * a.length)];
const mascot = document.createElement('div'); mascot.className = 'mascot';
mascot.innerHTML = `<div class="m-bub"></div><svg viewBox="0 0 120 140"><ellipse cx="60" cy="132" rx="34" ry="6" fill="#000" opacity=".12"/>
  <path d="M60 8c18 22 30 34 30 58a30 30 0 0 1-60 0c0-24 12-36 30-58Z" fill="#E3B451"/><path d="M60 40c9 12 15 18 15 30a15 15 0 0 1-30 0c0-12 6-18 15-30Z" fill="#FFF3C9"/>
  <rect x="26" y="96" width="68" height="30" rx="12" fill="#0E4D4F"/><path d="M38 96h44" stroke="#B8862B" stroke-width="4"/>
  <g class="m-eye"><circle cx="50" cy="70" r="5" fill="#14302F"/><circle cx="70" cy="70" r="5" fill="#14302F"/></g><path class="m-mo" d="M52 82q8 7 16 0" stroke="#14302F" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
document.body.append(mascot);
let mt;
S.cheer = (txt, mood = 'ok') => {
  if (!me() || me().role === 'parent') return;
  $('.m-bub', mascot).textContent = txt; mascot.className = 'mascot on ' + mood;
  clearTimeout(mt); mt = setTimeout(() => mascot.className = 'mascot', 3200);
};
const burst = () => { const b = document.createElement('div'); b.className = 'burst'; b.innerHTML = Array.from({length: 18}, (_, i) => `<i style="--a:${i * 20}deg;--c:${['#E3B451', '#2B9C9E', '#C4572E', '#3E8A4F'][i % 4]}"></i>`).join(''); document.body.append(b); setTimeout(() => b.remove(), 1200); };

/* wrong-answer hints (adaptive nudge): after 2 misses in a step, point back to the explanation */
let miss = 0;
new MutationObserver(ms => {
  for (const m of ms) if (m.type === 'attributes' && m.target.classList) {
    const t = m.target, c = t.classList;
    if ((c.contains('no') && t.tagName === 'BUTTON') || c.contains('bad') || c.contains('shake')) {
      if (t._seen) continue; t._seen = 1; miss++;
      S.cheer(miss >= 2 ? 'ارجع إلى خطوة الشرح الأولى وانظر جيداً، ثم عُد 👀' : pick(TRY), 'try');
    }
    if (c.contains('ok') && t.tagName === 'BUTTON' && !t._seen) { t._seen = 1; miss = 0; if (Math.random() < .5) S.cheer(pick(PRAISE)); }
  }
}).observe(document.body, {subtree: true, attributes: true, attributeFilter: ['class']});
addEventListener('hashchange', () => { miss = 0; });

/* ---------- XP, level, badges ---------- */
const BADGES = [
  ['first', '🌟', 'أوّل نجمة', s => s.lessons >= 1], ['five', '📚', 'خمسة دروس', s => s.lessons >= 5], ['ten', '🏅', 'عشرة دروس', s => s.lessons >= 10],
  ['master', '💎', 'المُتقِن: ٥ دروس بثلاث نجوم', s => s.perfect >= 5], ['streak', '🔥', 'المواظب: ٣ أيام متتالية', s => s.streak >= 3],
  ['multi', '🧭', 'المستكشف: ٣ مواد', s => s.subjects >= 3], ['week', '🚀', 'نجم الأسبوع: ٧ دروس في أسبوع', s => s.week >= 7]];
const stats = id => {
  const p = st.get('p:' + id, {}), t = st.get('t:' + id, {}), days = new Set(Object.values(t).map(x => new Date(x).toISOString().slice(0, 10)));
  let streak = 0; for (let d = new Date(); days.has(d.toISOString().slice(0, 10)); d.setDate(d.getDate() - 1)) streak++;
  const xp = Object.values(p).reduce((a, b) => a + b * 10, 0);
  return {xp, level: 1 + Math.floor(xp / 100), lessons: Object.keys(p).length, perfect: Object.values(p).filter(x => x === 3).length, streak,
    subjects: new Set(Object.keys(p).map(k => k.split('-')[1])).size, week: Object.values(t).filter(x => Date.now() - x < 7 * 864e5).length};
};
S.stats = stats;
addEventListener('siraj:mark', e => {
  const {stars, prev} = e.detail, u = me(); if (!u) return;
  if (stars > prev) { burst(); S.cheer(`${pick(PRAISE)} +${ar((stars - prev) * 10)} نقطة`); }
  const s = stats(u.id), got = st.get('b:' + u.id, []);
  BADGES.forEach(([k, ic, n, f]) => { if (!got.includes(k) && f(s)) { got.push(k); setTimeout(() => S.cheer(`وسام جديد ${ic} ${n}`, 'badge'), 1600); } });
  st.set('b:' + u.id, got);
});

/* ---------- topbar chip + student badges panel + parent extras ---------- */
addEventListener('siraj:shell', () => {
  const u = me(); if (!u) return;
  if (u.role === 'student') {
    const s = stats(u.id);
    $('.top .who')?.insertAdjacentHTML('afterend', `<span class="xp" title="نقاطك">⭐ ${ar(s.xp)} · المستوى ${ar(s.level)}</span>`);
    if (location.hash === '#home' || location.hash === '') {
      const got = st.get('b:' + u.id, []);
      ($('.welcome') || $('main'))?.insertAdjacentHTML($('.welcome') ? 'afterend' : 'beforeend', `<h2 class="sec">أوسمتي</h2><div class="badges">${BADGES.map(([k, ic, n]) => `<div class="bdg ${got.includes(k) ? 'on' : ''}"><b>${ic}</b><span>${n}</span></div>`).join('')}</div>
        <div class="lvl"><span>المستوى ${ar(s.level)}</span><div class="pbar"><i style="width:${s.xp % 100}%"></i></div><small>${ar(100 - s.xp % 100)} نقطة للمستوى التالي</small></div>`);
    }
    usage(u);
  }
  if (u.role === 'parent' && (location.hash === '#home' || location.hash === '')) parentExtras();
  if (u.role === 'teacher' || document.body.classList.contains('board')) dock();
});

/* parent: daily time limit with PIN, weekly summary to share */
function usage(u) {
  const lim = st.get('limit', 0); if (!lim) return;
  const k = 'use:' + u.id + ':' + today();
  clearInterval(usage.t);
  usage.t = setInterval(() => {
    if (document.hidden) return;
    const m = st.get(k, 0) + 1 / 6; st.set(k, m);
    if (m >= lim && !$('.lock')) {
      document.body.insertAdjacentHTML('beforeend', `<div class="lock"><div><h2>انتهى وقتُ الدراسة لليوم 🌙</h2><p>أحسنت! أرِح عينيك، ونكمل غداً إن شاء الله.</p><input inputmode="numeric" maxlength="4" placeholder="رمز وليّ الأمر"><button class="btn">فتح</button></div></div>`);
      $('.lock button').onclick = () => { if ($('.lock input').value === st.get('pin', '')) { st.set(k, -30); $('.lock').remove(); } else $('.lock input').value = ''; };
    }
  }, 10000);
}
function parentExtras() {
  const kids = st.get('profiles', []).filter(x => x.role === 'student');
  const sum = k => { const s = stats(k.id), p = st.get('p:' + k.id, {}), t = st.get('t:' + k.id, {});
    const wk = Object.keys(t).filter(x => Date.now() - t[x] < 7 * 864e5), weak = wk.filter(x => p[x] === 1);
    return `ملخص أسبوع ${k.name} على منصة سراج 🌟\n- أنجز ${wk.length} درساً هذا الأسبوع.\n- نقاطه: ${s.xp} (المستوى ${s.level}).\n- أيام متتالية: ${s.streak}.\n${weak.length ? '- يحتاج مراجعة: ' + weak.map(x => S.lessonTitle?.(x) || x).join('، ') : '- لا يوجد درس يحتاج مراجعة، ما شاء الله!'}`; };
  $('main')?.insertAdjacentHTML('beforeend', `<h2 class="sec">أدوات وليّ الأمر</h2><div class="pbox">
    <label>⏱ وقت الدراسة اليومي: <select id="lim">${[[0, 'بلا حدّ'], [30, '٣٠ دقيقة'], [45, '٤٥ دقيقة'], [60, 'ساعة']].map(([v, n]) => `<option value="${v}" ${st.get('limit', 0) == v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label>🔒 رمز الفتح (٤ أرقام): <input id="pin" inputmode="numeric" maxlength="4" value="${st.get('pin', '')}"></label>
    ${kids.map((k, i) => `<div class="wk"><pre>${sum(k)}</pre><button class="btn ghost" data-i="${i}">📋 انسخ الملخص</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(sum(k))}">واتساب</a></div>`).join('')}</div>`);
  $('#lim').onchange = e => st.set('limit', +e.target.value);
  $('#pin').oninput = e => st.set('pin', e.target.value);
  document.querySelectorAll('.wk button').forEach(b => b.onclick = () => { navigator.clipboard?.writeText(sum(kids[b.dataset.i])); b.textContent = '✓ نُسخ'; });
}

/* ---------- teacher dock: pen, spotlight, timer, name wheel, team race ---------- */
function dock() {
  if ($('.dock')) return;
  document.body.insertAdjacentHTML('beforeend', `<div class="dock"><button class="dk" title="أدوات السبورة">⚙️</button><button data-t="pen" title="قلم">✏️</button><button data-t="spot" title="بقعة ضوء">🔦</button><button data-t="timer" title="مؤقّت">⏱️</button><button data-t="wheel" title="عجلة الأسماء">🎡</button><button data-t="race" title="سباق الفرق">🏁</button></div>`);
  document.querySelectorAll('.dock button[data-t]').forEach(b => b.onclick = () => TOOLS[b.dataset.t](b));
  $('.dock .dk').onclick = () => $('.dock').classList.toggle('open');
}
const close = id => $('#' + id)?.remove();
const panel = (id, html) => { close(id); document.body.insertAdjacentHTML('beforeend', `<div class="tpanel" id="${id}"><button class="x" onclick="this.parentNode.remove()">✕</button>${html}</div>`); return $('#' + id); };
const beep = () => { try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 660; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.3, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + 1.2); o.start(); o.stop(a.currentTime + 1.2); } catch {} };
const TOOLS = {
  pen(b) {
    if ($('#ink')) { close('ink'); b.classList.remove('on'); return; }
    b.classList.add('on');
    document.body.insertAdjacentHTML('beforeend', `<div id="ink"><canvas></canvas><div class="ink-bar">${['#C4572E', '#0E4D4F', '#E3B451', '#2F6FB0'].map(c => `<button style="background:${c}" data-c="${c}"></button>`).join('')}<button data-c="clear">🧽</button></div></div>`);
    const cv = $('#ink canvas'), g = cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight; let col = '#C4572E', dn;
    document.querySelectorAll('.ink-bar button').forEach(x => x.onclick = () => x.dataset.c === 'clear' ? g.clearRect(0, 0, cv.width, cv.height) : col = x.dataset.c);
    cv.onpointerdown = e => { dn = [e.clientX, e.clientY]; }; cv.onpointerup = () => { dn = null; };
    cv.onpointermove = e => { if (!dn) return; g.strokeStyle = col; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(...dn); g.lineTo(e.clientX, e.clientY); g.stroke(); dn = [e.clientX, e.clientY]; };
  },
  spot(b) {
    if ($('#spot')) { close('spot'); b.classList.remove('on'); return; }
    b.classList.add('on'); document.body.insertAdjacentHTML('beforeend', '<div id="spot"></div>');
    const s = $('#spot'); s.onpointermove = e => { s.style.setProperty('--x', e.clientX + 'px'); s.style.setProperty('--y', e.clientY + 'px'); };
    s.ondblclick = () => { close('spot'); b.classList.remove('on'); };
  },
  timer() {
    const p = panel('tmr', `<h3>المؤقّت</h3><div class="tbig">٠٠:٠٠</div><div class="row">${[1, 2, 3, 5].map(m => `<button class="btn ghost" data-m="${m}">${ar(m)} د</button>`).join('')}</div>`);
    let t; p.querySelectorAll('[data-m]').forEach(x => x.onclick = () => {
      clearInterval(t); let s = x.dataset.m * 60; const show = () => p.querySelector('.tbig').textContent = ar(String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'));
      show(); p.classList.remove('end'); t = setInterval(() => { s--; show(); if (s <= 0) { clearInterval(t); p.classList.add('end'); beep(); } }, 1000);
    });
  },
  wheel() {
    const names = st.get('names', ['أحمد', 'فاطمة', 'علي', 'زينب', 'حسن', 'مريم']);
    const p = panel('whl', `<h3>عجلة الأسماء</h3><div class="wh"><svg viewBox="-110 -110 220 220"><g id="wg"></g></svg><div class="wpin">▼</div></div><p class="wres"></p><button class="btn gold" id="spin">أدِر العجلة</button><textarea rows="3" placeholder="اكتب الأسماء، كلّ اسم بسطر">${names.join('\n')}</textarea>`);
    let rot = 0;
    const draw = () => { const ns = p.querySelector('textarea').value.split('\n').map(x => x.trim()).filter(Boolean); st.set('names', ns); const a = 360 / ns.length;
      p.querySelector('#wg').innerHTML = ns.map((n, i) => { const r1 = (i * a - 90) * Math.PI / 180, r2 = ((i + 1) * a - 90) * Math.PI / 180, m = ((i + .5) * a - 90) * Math.PI / 180;
        return `<path d="M0 0L${100 * Math.cos(r1)} ${100 * Math.sin(r1)}A100 100 0 ${a > 180 ? 1 : 0} 1 ${100 * Math.cos(r2)} ${100 * Math.sin(r2)}Z" fill="${['#2B9C9E', '#E3B451', '#C4572E', '#3E8A4F', '#2F6FB0', '#8A5A2B'][i % 6]}"/><text x="${62 * Math.cos(m)}" y="${62 * Math.sin(m) + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Noto Kufi Arabic">${n}</text>`; }).join(''); return ns; };
    draw(); p.querySelector('textarea').oninput = draw;
    p.querySelector('#spin').onclick = () => { const ns = draw(), k = Math.floor(Math.random() * ns.length), a = 360 / ns.length; rot += 1440 + (360 - (k + .5) * a) - rot % 360;
      const g = p.querySelector('#wg'); g.style.transform = `rotate(${rot}deg)`; p.querySelector('.wres').textContent = '';
      setTimeout(() => { p.querySelector('.wres').textContent = '🎉 ' + ns[k]; S.say(ns[k]); }, 3200); };
  },
  race() {
    const teams = [['الصقور', '🦅'], ['النجوم', '⭐'], ['الأسود', '🦁'], ['النخيل', '🌴']], sc = st.get('race', [0, 0, 0, 0]);
    const p = panel('rce', `<h3>سباق الفرق <small class="note">(الهدف ١٠ نقاط)</small></h3>${teams.map(([n, ic], i) => `<div class="lane"><b>${n}</b><div class="track"><span style="--p:${Math.min(sc[i], 10) / 10}">${ic}</span>🏁</div><button class="btn ghost" data-i="${i}">+١</button></div>`).join('')}<button class="btn ghost" id="rr">تصفير</button>`);
    p.querySelectorAll('[data-i]').forEach(x => x.onclick = () => { const i = +x.dataset.i; sc[i]++; st.set('race', sc); p.querySelectorAll('.track span')[i].style.setProperty('--p', Math.min(sc[i], 10) / 10); if (sc[i] === 10) { burst(); S.say('فاز فريق ' + teams[i][0]); } });
    p.querySelector('#rr').onclick = () => { st.set('race', [0, 0, 0, 0]); TOOLS.race(); };
  }
};
})();
