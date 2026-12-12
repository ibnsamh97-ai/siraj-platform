{
const S = window.SIRAJ;
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pat = '<svg class="pat" aria-hidden="true"><rect width="100%" height="100%" fill="url(#girih)"/></svg>';
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

/* ---------- storage: profiles & progress (on this device) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('siraj:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('siraj:' + k, JSON.stringify(v)); } catch {} }
};
let me = store.get('me', null);
const prog = () => store.get('p:' + (me ? me.id : 'guest'), {});
function mark(key, stars, id = me ? me.id : 'guest') {
  const p = store.get('p:' + id, {}), prev = p[key] || 0; p[key] = Math.max(prev, stars); store.set('p:' + id, p);
  const t = store.get('t:' + id, {}); t[key] = Date.now(); store.set('t:' + id, t);
  dispatchEvent(new CustomEvent('siraj:mark', {detail: {key, stars, prev}}));
}
const lessonTitle = key => { const [g, k, i] = key.split('-'); const l = (S.lessons[g + '-' + k] || [])[i - 1]; return l ? l.t : key; };
const ago = ms => { const d = Math.floor((Date.now() - ms) / 864e5); return d <= 0 ? 'اليوم' : d === 1 ? 'أمس' : 'قبل ' + ar(d) + ' أيام'; };

/* ---------- tts (explanations only, never Quran) ---------- */
let tts = null;
window.claude?.use?.('tts').then(t => { tts = t; document.body.classList.add('has-tts'); }).catch(() => {});
S.say = text => { if (!tts) return Promise.resolve(false); text = String(text).replace(/﴿[^﴾]*﴾/g, '').replace(/\s+/g, ' ').trim(); if (!text) return Promise.resolve(false); return tts.speak(text, {language: 'ar'}).then(() => true, () => false); };
S.hasTts = () => !!tts;
const sayBtn = text => tts ? `<button class="speak" data-say="${esc(text)}">🔈 استمع للشرح</button>` : '';
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) S.say(b.dataset.say); });

/* ---------- audio (recitations) ---------- */
S.reciters = [
  {id: 'Husary_64kbps', name: 'الحصري'},
  {id: 'Minshawy_Murattal_128kbps', name: 'المنشاوي'},
  {id: 'Abdul_Basit_Murattal_64kbps', name: 'عبد الباسط'}
];
const audio = new Audio();
let reciter = store.get('reciter', S.reciters[0].id);
const file = (s, a) => `assets/audio/${reciter}/${String(s).padStart(3, '0')}${String(a).padStart(3, '0')}.mp3`;
function stopAudio() { audio.onended = null; audio.pause(); }

/* ---------- board tools ---------- */
function setBoard(on) { document.body.classList.toggle('board', on); store.set('board', on); }
setBoard(store.get('board', false));

/* ---------- views ---------- */
const app = $('#app');
const roleIcon = {
  teacher: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="6" y="8" width="36" height="22" rx="3"/><path d="M24 30v8M16 40h16M13 16h14M13 22h9"/></svg>',
  student: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M24 8 4 17l20 9 20-9z"/><path d="M12 21v9c0 3 5 6 12 6s12-3 12-6v-9M44 17v10"/></svg>',
  parent: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="17" cy="14" r="6"/><circle cx="33" cy="20" r="4.5"/><path d="M6 40c0-7 5-12 11-12s11 5 11 12M27 40c0-5 3-9 6-9s6 4 6 9"/></svg>'
};
const roleName = {teacher: 'معلّم', student: 'طالب', parent: 'وليّ أمر'};
const roleWhy = {
  teacher: 'يعرض الدرس على السبورة الذكية: تلاوة، رسوم متحركة، مجسمات، وأنشطة يشارك فيها الصف.',
  student: 'يتعلّم بنفسه: يسمع ويحفظ ويلعب ويجمع النجوم، ويكمل من حيث توقف.',
  parent: 'يتابع ابنه: ماذا أنجز، أين يحتاج مراجعة، وكيف يساعده في البيت.'
};

function login() {
  const recent = store.get('profiles', []);
  let role = 'teacher';
  app.innerHTML = `<div class="login">
    <section class="brand">${pat}
      <div>
        <svg class="mark" viewBox="0 0 100 100"><use href="#logo"/></svg>
        <h1>سِراج</h1>
        <p class="sub">المنهج العراقي للمرحلة الابتدائية، كتباً حيّةً تُعرض على السبورة الذكية: تلاواتٌ بأصوات كبار القرّاء، ورسومٌ تتحرك وتشرح، ومجسماتٌ تُدار باللمس.</p>
        <p class="verse">﴿ وَدَاعِيًا إِلَى اللَّهِ بِإِذْنِهِ وَسِرَاجًا مُّنِيرًا ﴾</p>
      </div>
      <div class="facts"><div><b>٦</b>صفوف</div><div><b>٣٤</b>كتاباً</div><div><b>٣</b>قرّاء</div></div>
    </section>
    <section class="form">
      <div><h2>أهلاً بك</h2><p>اختر صفتك وادخل باسمك.</p></div>
      <div class="roles" role="group" aria-label="الصفة">
        ${Object.keys(roleName).map(r => `<button class="role" data-role="${r}" aria-pressed="${r === role}">${roleIcon[r]}${roleName[r]}</button>`).join('')}
      </div>
      <p class="why" id="why">${roleWhy[role]}</p>
      <div><label for="nm" id="nmL">اسم المعلّم</label><input id="nm" autocomplete="name" placeholder="مثال: أ. علي حسن"></div>
      <div><label for="gr">الصف</label><select id="gr">${S.grades.map(g => `<option value="${g.n}">الصف ${g.name} الابتدائي</option>`).join('')}</select></div>
      <button class="btn" id="go" disabled>دخول ←</button>
      ${recent.length ? `<div><label>دخلت سابقاً</label><div class="recent">${recent.map((p, i) => `<button class="chip" data-p="${i}">${esc(p.name)} · ${roleName[p.role]}</button>`).join('')}</div></div>` : ''}
      <p class="note">التقدّم يُحفظ على هذا الجهاز.</p>
    </section></div>`;
  const nm = $('#nm'), go = $('#go');
  app.querySelectorAll('.role').forEach(b => b.onclick = () => {
    role = b.dataset.role; app.querySelectorAll('.role').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('#why').textContent = roleWhy[role];
    $('#nmL').textContent = role === 'parent' ? 'اسم وليّ الأمر' : role === 'teacher' ? 'اسم المعلّم' : 'اسم الطالب';
  });
  nm.oninput = () => go.disabled = !nm.value.trim();
  const enter = p => {
    me = p; store.set('me', p);
    const list = store.get('profiles', []).filter(x => x.id !== p.id); list.unshift(p); store.set('profiles', list.slice(0, 6));
    if (p.role === 'teacher') setBoard(true);
    location.hash = 'home';
  };
  go.onclick = () => enter({id: Date.now().toString(36), name: nm.value.trim(), role, grade: +$('#gr').value});
  nm.onkeydown = e => { if (e.key === 'Enter' && nm.value.trim()) go.click(); };
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => enter(recent[b.dataset.p]));
}

function shell(crumbs, body) {
  app.innerHTML = `<header class="top">
      <button class="home" onclick="location.hash='home'" aria-label="الرئيسية"><svg viewBox="0 0 100 100"><use href="#logo"/></svg><span>سِراج</span></button>
      <nav class="crumbs">${crumbs}</nav>
      <span class="who">${me ? esc(me.name) + ' · ' + roleName[me.role] : ''}</span>
      <div class="tools">
        <button id="tb" title="وضع السبورة" aria-pressed="${document.body.classList.contains('board')}">السبورة</button>
        <button id="fs" title="ملء الشاشة">⛶</button>
        <button id="out" title="خروج">خروج</button>
      </div></header><main>${body}</main>`;
  $('#tb').onclick = () => { setBoard(!document.body.classList.contains('board')); $('#tb').setAttribute('aria-pressed', document.body.classList.contains('board')); };
  $('#fs').onclick = () => { const d = document; (d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen())?.catch?.(() => {}); };
  $('#out').onclick = () => { store.set('me', null); me = null; location.hash = 'login'; };
  setTimeout(() => dispatchEvent(new Event('siraj:shell')));
  return $('main');
}

function home() {
  if (me?.role === 'student') return homeStudent();
  if (me?.role === 'parent') return homeParent();
  return homeTeacher();
}
const gradeName = n => (S.grades.find(g => g.n === n) || S.grades[0]).name;
const readyLessons = n => Object.entries(S.content).filter(([k]) => k.startsWith(n + '-'))
  .flatMap(([k, c]) => Object.keys(c).map(i => ({key: k + '-' + i, h: 'g' + k + '-' + i, t: lessonTitle(k + '-' + i), sub: S.subjects[k.split('-')[1]].short})));
const gradesRow = () => `<h2 class="sec">كل الصفوف</h2><div class="grades">${S.grades.map(g => `<button class="grade" onclick="location.hash='g${g.n}'">${pat}<b>${g.name}</b><span>${ar(Object.keys(g.books).length)} كتب</span></button>`).join('')}</div>`;

function homeTeacher() {
  const last = store.get('last:' + me.id, null), n = me.grade || 1, ready = readyLessons(n);
  shell('لوحة المعلّم', `
    <section class="welcome t">
      <div><span class="tag">لوحة المعلّم · الصف ${gradeName(n)}</span><h1>أهلاً ${esc(me.name)}، حصّتك جاهزة للعرض</h1>
        <p>افتح الدرس على السبورة الذكية. التلاوة تعمل بصوت القارئ، والرسوم تتقدم بلمسة، والأنشطة يحلّها التلاميذ على الشاشة.</p>
        <div class="row">${last ? `<button class="btn gold" onclick="location.hash='${last.h}'">▶ تابِع: ${esc(lessonTitle(last.key))}</button>` : ''}<button class="btn ${last ? 'ghost light' : 'gold'}" onclick="location.hash='g${n}'">كتب الصف ${gradeName(n)}</button></div></div>
      <ol class="how"><li><b>اختر الدرس</b>من كتاب الصف.</li><li><b>اعرضه</b>بوضع السبورة وملء الشاشة.</li><li><b>شارك الصف</b>في الترديد والأنشطة والاختبار.</li></ol>
    </section>
    <h2 class="sec">دروس جاهزة للعرض الآن</h2>
    <div class="quick">${ready.map(l => `<button onclick="location.hash='${l.h}'"><span class="tag">${l.sub}</span><b>${l.t}</b></button>`).join('') || '<p class="note">دروس هذا الصف قيد الإعداد.</p>'}</div>
    ${gradesRow()}`);
}

function homeStudent() {
  const n = me.grade || 1, p = prog(), last = store.get('last:' + me.id, null), ready = readyLessons(n);
  const stars = Object.values(p).reduce((a, b) => a + b, 0), done = Object.keys(p).length;
  const next = ready.find(l => !p[l.key]);
  shell('رحلتي', `
    <section class="welcome s">
      <div><span class="tag">الصف ${gradeName(n)}</span><h1>أهلاً ${esc(me.name)}!</h1>
        <p>كل درس تكمله يعطيك نجوماً. اسمع، واحفظ، والعب، ثم اختبر نفسك.</p>
        <div class="row">${last ? `<button class="btn gold" onclick="location.hash='${last.h}'">▶ أكمل: ${esc(lessonTitle(last.key))}</button>` : ''}
        ${next ? `<button class="btn ${last ? 'ghost light' : 'gold'}" onclick="location.hash='${next.h}'">الدرس التالي: ${next.t}</button>` : ''}</div></div>
      <div class="score"><div><b>${ar(stars)}</b><span>نجمة</span></div><div><b>${ar(done)}</b><span>درساً أكملتُه</span></div></div>
    </section>
    <h2 class="sec">دروسي</h2>
    <div class="quick">${ready.map(l => `<button class="${p[l.key] ? 'did' : ''}" onclick="location.hash='${l.h}'"><span class="tag">${l.sub}</span><b>${l.t}</b><span class="stars">${'★'.repeat(p[l.key] || 0)}${'☆'.repeat(3 - (p[l.key] || 0))}</span></button>`).join('')}</div>`);
}

function homeParent() {
  const kids = store.get('profiles', []).filter(x => x.role === 'student');
  const card = k => {
    const p = store.get('p:' + k.id, {}), t = store.get('t:' + k.id, {}), ready = readyLessons(k.grade || 1);
    const done = ready.filter(l => p[l.key]), weak = ready.filter(l => p[l.key] === 1), todo = ready.filter(l => !p[l.key]);
    const lastT = Math.max(0, ...Object.values(t));
    return `<article class="kid"><header><h3>${esc(k.name)}</h3><span class="tag">الصف ${gradeName(k.grade || 1)} · آخر نشاط: ${lastT ? ago(lastT) : 'لم يبدأ بعد'}</span></header>
      <div class="kbar"><div class="pbar"><i style="width:${ready.length ? done.length / ready.length * 100 : 0}%"></i></div><b>${ar(done.length)} / ${ar(ready.length)}</b></div>
      <div class="cols"><div><h4>أنجز</h4>${done.map(l => `<p>${l.t} <span class="stars">${'★'.repeat(p[l.key])}</span></p>`).join('') || '<p class="note">لا شيء بعد</p>'}</div>
      <div><h4>يحتاج مراجعة</h4>${weak.map(l => `<p>${l.t}</p>`).join('') || '<p class="note">لا شيء، أحسن!</p>'}</div>
      <div><h4>التالي</h4>${todo.slice(0, 3).map(l => `<p><a href="#${l.h}">${l.t}</a></p>`).join('') || '<p class="note">أكمل كل الدروس الجاهزة</p>'}</div></div></article>`;
  };
  shell('متابعة الأبناء', `
    <section class="welcome p"><div><span class="tag">وليّ الأمر</span><h1>أهلاً ${esc(me.name)}، هذا ما أنجزه أبناؤك</h1>
      <p>تظهر هنا حسابات الطلاب التي دخلت على هذا الجهاز. اجلس مع ابنك عشر دقائق: استمعا معاً للسورة، ثم دعه يحلّ النشاط وحده.</p></div></section>
    ${kids.length ? kids.map(card).join('') : `<div class="empty"><h2>لا يوجد طالب على هذا الجهاز بعد</h2><p>اخرج وادخل بصفة «طالب» باسم ابنك، وبعد أن يدرس ارجع هنا لترى تقدّمه.</p><button class="btn" onclick="document.getElementById('out').click()">دخول باسم ابني</button></div>`}
    <h2 class="sec">كيف تساعده في البيت</h2>
    <ol class="how wide"><li><b>اسمعا معاً</b>شغّل التلاوة واطلب منه أن يردّد بعد القارئ، ثم كرّر الآية ثلاث مرات.</li><li><b>دعه يحاول</b>في الأنشطة والاختبار؛ النجوم تشجعه على الإعادة حتى يتقن.</li><li><b>راجع الضعيف</b>الدروس في عمود «يحتاج مراجعة» حصل فيها على نجمة واحدة.</li></ol>`);
}

function grade(n) {
  const g = S.grades.find(x => x.n === n); if (!g) return home();
  const p = prog();
  shell(`<a href="#home">الصفوف</a> ‹ الصف ${g.name}`, `<div class="hero"><div><h1>الصف ${g.name} الابتدائي</h1><p>اختر الكتاب</p></div></div>
    <div class="books">${Object.entries(g.books).map(([k, pages]) => {
      const sub = S.subjects[k], key = n + '-' + k, ls = S.lessons[key] || [], built = S.content[key] ? Object.keys(S.content[key]).length : 0;
      const done = ls.filter((_, i) => p[key + '-' + (i + 1)]).length;
      return `<button class="book" style="--c:${sub.color}" onclick="location.hash='g${n}-${k}'">
        <div class="cover">${S.art ? S.art("cov-" + k) : pat}<h3>${sub.short}</h3><i class="spine"></i><i class="edge"></i></div>
        <div class="meta"><b>${sub.name}</b><span class="tag ${built ? 'on' : ''}">${built ? ar(built) + ' دروس تفاعلية جاهزة' : 'قيد الإعداد'} · ${ar(pages)} صفحة</span>
        ${ls.length ? `<div class="pbar"><i style="width:${done / ls.length * 100}%"></i></div>` : ''}</div></button>`;
    }).join('')}</div>`);
}

function book(n, k) {
  const g = S.grades.find(x => x.n === n), sub = S.subjects[k]; if (!g || !sub) return home();
  const key = n + '-' + k, ls = S.lessons[key] || [], c = S.content[key] || {}, p = prog();
  const body = ls.length ? `<div class="map path">${ls.map((l, i) => {
      const ok = c[i + 1], st = p[key + '-' + (i + 1)] || 0;
      return `<button class="ls ${ok ? '' : 'soon'} ${st ? 'done' : ''}" ${ok ? `onclick="location.hash='g${n}-${k}-${i + 1}'"` : 'disabled'}>
        <span class="n">${ar(i + 1)}</span><span><span class="t">${l.t}</span><br><span class="k">${l.k}${ok ? '' : ' · قيد الإعداد'}</span>${st ? `<br><span class="stars">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span>` : ''}</span></button>`;
    }).join('')}</div>`
    : `<div class="empty"><h2>هذا الكتاب قيد الإعداد</h2><p>كتاب ${sub.name} للصف ${g.name} (${ar(g.books[k])} صفحة) محفوظ في المنصة، ودروسه التفاعلية تُبنى درساً درساً.</p></div>`;
  shell(`<a href="#home">الصفوف</a> ‹ <a href="#g${n}">الصف ${g.name}</a> ‹ ${sub.short}`,
    `<div class="hero"><div><h1>${sub.name}</h1><p>الصف ${g.name} الابتدائي</p></div></div>${body}`);
}

function lesson(n, k, i) {
  const key = n + '-' + k, L = (S.content[key] || {})[i], meta = (S.lessons[key] || [])[i - 1];
  if (!L) return book(n, k);
  S.autoFilm?.(L, k, meta);
  const g = S.grades.find(x => x.n === n), sub = S.subjects[k], total = (S.lessons[key] || []).length;
  let step = 0;
  const main = shell(`<a href="#home">الصفوف</a> ‹ <a href="#g${n}">الصف ${g.name}</a> ‹ <a href="#g${n}-${k}">${sub.short}</a> ‹ الدرس ${ar(i)}`,
    `<div class="lesson">
      <div class="lhead"><div><span class="tag">الدرس ${ar(i)} · ${meta.k}</span><h1>${meta.t}</h1>
        ${meta.g && me?.role !== 'student' ? `<details class="tnote"><summary>هدف الدرس وخطواته</summary><p><b>الهدف:</b> ${meta.g}</p><p><b>الخطوات:</b> ${L.steps.map(x => x.name).join(' ← ')}</p></details>` : ''}</div>
        <div class="steps" role="tablist">${L.steps.map((s, j) => `<button role="tab" data-s="${j}">${s.name}</button>`).join('')}</div></div>
      <section class="stage" id="stage"></section>
      <div class="nav"><button class="btn ghost" id="prev">→ السابق</button><button class="btn" id="next">التالي ←</button></div>
    </div>`);
  store.set('last:' + (me ? me.id : 'guest'), {h: `g${n}-${k}-${i}`, key: key + '-' + i, at: Date.now()});
  const stage = $('#stage');
  /* صفحات الدرس: تُستعمل صورها الحقيقية في الشرح المتحرك */
  try { const tmp = document.createElement('div'); L.steps[0].render(tmp, {done() {}}); const base = tmp.querySelector('img')?.getAttribute('src') || '';
    const ns = [...tmp.querySelectorAll('[data-n]')].map(b => +b.dataset.n); const n0 = +(base.match(/(\d+)\.webp/) || [])[1];
    S.curPages = base ? (ns.length ? ns : [n0]).filter(Boolean).map(x => base.replace(/\d+\.webp$/, x + '.webp')) : []; stopAudio(); } catch (e) { S.curPages = []; }
  const ctx = {done: stars => mark(key + '-' + i, stars)};
  const show = j => {
    stopAudio(); S.cleanup?.(); S.cleanup = null;
    step = j; main.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-selected', +b.dataset.s === j));
    stage.innerHTML = ''; L.steps[j].render(stage, ctx);
    $('#prev').disabled = j === 0 && i === 1;
    $('#next').textContent = j < L.steps.length - 1 ? 'التالي ←' : (i < total ? 'الدرس التالي ←' : 'إنهاء');
  };
  main.querySelectorAll('[data-s]').forEach(b => b.onclick = () => show(+b.dataset.s));
  $('#prev').onclick = () => step > 0 ? show(step - 1) : location.hash = `g${n}-${k}-${i - 1}`;
  $('#next').onclick = () => {
    if (step < L.steps.length - 1) return show(step + 1);
    ctx.done(prog()[key + '-' + i] || 1);
    const nx = (S.content[key] || {})[i + 1];
    location.hash = nx ? `g${n}-${k}-${i + 1}` : `g${n}-${k}`;
  };
  show(0);
}

function route() {
  stopAudio(); S.cleanup?.(); S.cleanup = null;
  const h = location.hash.slice(1);
  if (!me || h === 'login') return login();
  let m;
  if ((m = h.match(/^g(\d)-([a-z]+)-(\d+)$/))) return lesson(+m[1], m[2], +m[3]);
  if ((m = h.match(/^g(\d)-([a-z]+)$/))) return book(+m[1], m[2]);
  if ((m = h.match(/^g(\d)$/))) return grade(+m[1]);
  home();
}
addEventListener('hashchange', () => { route(); scrollTo(0, 0); });

/* =========================================================
   UI components shared by all lessons
   ========================================================= */
S.ui = S.ui || {};

/* Surah: mushaf + recitation synced ayah by ayah */
S.ui.surah = (el, s, opts = {}) => {
  const words = a => a.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  el.innerHTML = `<div class="mushaf ${opts.hide ? 'hide' : ''}">
      <div class="sname">سورة ${s.name}</div>
      ${s.n !== 1 ? '<div class="basm ay" data-a="0">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>' : ''}
      <div class="ayat">${s.ayat.map((a, j) => `<span class="ay" data-a="${j + 1}">${words(a)}</span><span class="num">${ar(j + (s.from || 1))}</span> `).join('')}</div>
    </div>
    <div class="player">
      <button class="btn gold" id="pl">▶ استمع للسورة</button>
      <div class="seg" role="group" aria-label="القارئ">${S.reciters.map(r => `<button data-r="${r.id}" aria-pressed="${r.id === reciter}">${r.name}</button>`).join('')}</div>
      <div class="seg" role="group" aria-label="التكرار">${[1, 3, 5].map(x => `<button data-x="${x}" aria-pressed="${x === 1}">${x === 1 ? 'مرة' : ar(x) + ' مرات'}</button>`).join('')}</div>
      ${opts.hide ? '<button class="btn ghost" id="rv">إظهار الكل</button>' : ''}
    </div>
    <p class="note center">اضغط على أي آية لتسمعها وحدها${opts.hide ? '، وعلى الكلمة المخفية لإظهارها' : ''}. التلاوة من everyayah.com.</p>`;
  const mush = $('.mushaf', el), pl = $('#pl', el);
  let rep = 1, queue = [], playing = false;
  const hl = a => el.querySelectorAll('.ay').forEach(x => x.classList.toggle('now', +x.dataset.a === a));
  const playOne = (a, after) => {
    hl(a);
    if (opts.hide && a) el.querySelectorAll(`.ay[data-a="${a}"] .w`).forEach(w => w.classList.add('shown'));
    audio.src = a === 0 ? `assets/audio/${reciter}/001001.mp3` : file(s.n, a + (s.from || 1) - 1);
    audio.onended = after; audio.play().catch(() => { playing = false; pl.textContent = '▶ استمع للسورة'; });
  };
  const run = () => {
    if (!queue.length) { playing = false; hl(-1); pl.textContent = '▶ استمع للسورة'; opts.onEnd?.(); return; }
    playOne(queue.shift(), run);
  };
  const start = list => { stopAudio(); queue = list; playing = true; pl.textContent = '❚❚ إيقاف'; run(); };
  pl.onclick = () => {
    if (playing) { stopAudio(); playing = false; hl(-1); pl.textContent = '▶ استمع للسورة'; return; }
    const list = s.n !== 1 ? [0] : [];
    for (let j = 1; j <= s.ayat.length; j++) for (let r = 0; r < rep; r++) list.push(j);
    start(list);
  };
  el.querySelectorAll('.ay').forEach(x => x.onclick = e => {
    const w = e.target.closest('.w');
    if (opts.hide && w && !w.classList.contains('shown')) { w.classList.add('shown'); return; }
    const a = +x.dataset.a; start(Array(a === 0 ? 1 : rep).fill(a));
  });
  el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
    reciter = b.dataset.r; store.set('reciter', reciter);
    el.querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-pressed', x === b));
    if (playing) { stopAudio(); playing = false; pl.click(); }
  });
  el.querySelectorAll('[data-x]').forEach(b => b.onclick = () => {
    rep = +b.dataset.x; el.querySelectorAll('[data-x]').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
  $('#rv', el)?.addEventListener('click', () => el.querySelectorAll('.w').forEach(w => w.classList.add('shown')));
  return mush;
};

/* Order the ayat / items */
S.ui.order = (el, items, {title, quran, done} = {}) => {
  const shuffled = items.map((t, j) => ({t, j})).sort(() => Math.random() - .5);
  let next = 0;
  el.innerHTML = `<h3 class="center" style="font-size:30px;margin-bottom:18px">${title}</h3>
    <div class="order">${items.map((_, j) => `<div class="slot" data-j="${j}"><span class="num">${ar(j + 1)}</span></div>`).join('')}</div>
    <div class="pool">${shuffled.map(x => `<button class="tile" style="${quran ? '' : 'font-family:var(--fn)'}" data-j="${x.j}">${x.t}</button>`).join('')}</div>
    <div class="result" id="res"></div>`;
  let miss = 0;
  el.querySelectorAll('.pool .tile').forEach(b => b.onclick = () => {
    if (+b.dataset.j === next) {
      const slot = el.querySelector(`.slot[data-j="${next}"]`);
      slot.classList.add('fill'); slot.insertAdjacentHTML('beforeend', `<span class="${quran ? 'ayah' : ''}" style="font-size:24px">${b.innerHTML}</span>`);
      b.remove(); next++;
      if (next === items.length) { const st = miss === 0 ? 3 : miss < 3 ? 2 : 1; $('#res', el).textContent = 'أحسنت! ' + '★'.repeat(st); done?.(st); }
    } else { miss++; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); }
  });
};

/* Match pairs: tap one on the right, then its partner on the left */
S.ui.match = (el, pairs, {title, done} = {}) => {
  const L = pairs.map((p, j) => ({t: p[0], j})), R = pairs.map((p, j) => ({t: p[1], j})).sort(() => Math.random() - .5);
  el.innerHTML = `<h3 class="center" style="font-size:30px;margin-bottom:18px">${title}</h3>
    <div class="match">${L.map((a, r) => `<button class="tile" data-side="a" data-j="${a.j}">${a.t}</button><button class="tile" data-side="b" data-j="${R[r].j}">${R[r].t}</button>`).join('')}</div>
    <div class="result" id="res"></div>`;
  let sel = null, got = 0, miss = 0;
  el.querySelectorAll('.tile').forEach(b => b.onclick = () => {
    if (!sel || sel.dataset.side === b.dataset.side) { sel?.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
    if (sel.dataset.j === b.dataset.j) {
      sel.classList.replace('sel', 'ok'); b.classList.add('ok'); got++;
      if (got === pairs.length) { const st = miss === 0 ? 3 : miss < 3 ? 2 : 1; $('#res', el).textContent = 'ممتاز! ' + '★'.repeat(st); done?.(st); }
    } else { miss++; [sel, b].forEach(x => { x.classList.remove('no', 'sel'); void x.offsetWidth; x.classList.add('no'); }); }
    sel = null;
  });
};

/* Multiple choice quiz */
S.ui.mcq = (el, qs, {done} = {}) => {
  let q = 0, right = 0;
  const draw = () => {
    if (q === qs.length) {
      const st = right === qs.length ? 3 : right >= qs.length / 2 ? 2 : 1;
      el.innerHTML = `<div class="empty"><h2>${right === qs.length ? 'ما شاء الله، كلها صحيحة!' : 'أحسنت المحاولة'}</h2><p style="font-size:24px">${ar(right)} من ${ar(qs.length)}</p><p class="stars" style="font-size:48px">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</p><button class="btn" id="again">أعد الاختبار</button></div>`;
      done?.(st); $('#again', el).onclick = () => { q = 0; right = 0; draw(); }; return;
    }
    const it = qs[q], opts = it.o.map((t, j) => ({t, j})).sort(() => Math.random() - .5);
    el.innerHTML = `<div class="mcq"><div class="dots">${qs.map((_, j) => `<i class="${j < q ? 'on' : ''}"></i>`).join('')}</div>
      <h3>${it.q}</h3><div class="opts">${opts.map(o => `<button data-j="${o.j}">${o.t}</button>`).join('')}</div><div class="result" id="res"></div></div>`;
    let locked = false;
    el.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
      if (locked) return;
      if (+b.dataset.j === 0) { locked = true; b.classList.add('ok'); right += b.dataset.tried ? 0 : 1; $('#res', el).textContent = 'صحيح ✓'; setTimeout(() => { q++; draw(); }, 900); }
      else { b.classList.add('no'); el.querySelectorAll('.opts button').forEach(x => x.dataset.tried = 1); }
    });
  };
  draw();
};

/* Motion explainer: scenes advance with a click; each scene shows its picture parts and line */
S.ui.motion = (el, svg, lines, {auto = true} = {}) => {
  el.innerHTML = `<div class="motion"><div>${svg}</div><div class="txt">${lines.map(l => `<p>${l}</p>`).join('')}
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="mn">التالي ←</button><button class="btn ghost" id="mr">من البداية</button>${sayBtn(lines.join('، '))}</div></div></div>`;
  let k = -1, tm;
  const ps = el.querySelectorAll('.txt p');
  const go = j => {
    k = Math.min(j, lines.length - 1);
    ps.forEach((p, i) => p.classList.toggle('on', i === k));
    el.querySelectorAll('[data-k]').forEach(g => g.classList.toggle('on', +g.dataset.k <= k));
    $('#mn', el).disabled = k >= lines.length - 1;
  };
  $('#mn', el).onclick = () => { clearInterval(tm); go(k + 1); };
  $('#mr', el).onclick = () => { clearInterval(tm); go(0); };
  go(0);
  if (auto) { tm = setInterval(() => k < lines.length - 1 ? go(k + 1) : clearInterval(tm), 3800); S.cleanup = () => clearInterval(tm); }
};

/* Lines that light up one after another (for chanting together) */
S.ui.poem = (el, lines, {title, note} = {}) => {
  el.innerHTML = `${title ? `<h3 class="center" style="font-size:32px;margin-bottom:6px">${title}</h3>` : ''}${note ? `<p class="note center">${note}</p>` : ''}
    <div class="poem">${lines.map(l => `<div>${l}</div>`).join('')}</div>
    <div class="player"><button class="btn gold" id="pp">▶ نردّد معاً</button>${sayBtn(lines.join('. '))}</div>`;
  let tm;
  $('#pp', el).onclick = () => {
    clearInterval(tm); const ds = el.querySelectorAll('.poem div'); let j = 0;
    const step = () => { ds.forEach((d, i) => d.classList.toggle('now', i === j)); if (j++ >= ds.length) clearInterval(tm); };
    step(); tm = setInterval(step, 2600);
  };
  S.cleanup = () => clearInterval(tm);
};

S.ui.qa = (el, items, title = 'المناقشة') => {
  el.innerHTML = `<h3 class="center" style="font-size:32px;margin-bottom:18px">${title}</h3>
    <div class="qa">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
};

/* 3D viewer (three.js, loaded on demand). build(THREE, scene) adds the model. */
let threeP;
const loadThree = () => threeP ||= new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onload = () => ok(window.THREE); s.onerror = no; document.head.appendChild(s);
});
S.ui.three = (el, build, {hint = 'اسحب لتدوير المجسم · قرّب بإصبعين أو بالأزرار', dist = 9} = {}) => {
  el.innerHTML = `<div class="three"><div class="zb"><button id="zi" aria-label="تكبير">+</button><button id="zo" aria-label="تصغير">−</button><button id="zr" aria-label="دوران تلقائي">⟳</button></div><div class="hint">جارٍ تحميل المجسم…</div></div>`;
  const box = $('.three', el), hintEl = $('.hint', el);
  loadThree().then(THREE => {
    const r = new THREE.WebGLRenderer({antialias: true, alpha: true});
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); box.prepend(r.domElement);
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 200);
    scene.add(new THREE.HemisphereLight(0xfff4dd, 0x30454a, .9));
    const sun = new THREE.DirectionalLight(0xffffff, .8); sun.position.set(6, 10, 4); scene.add(sun);
    const root = new THREE.Group(); scene.add(root); const built = build(THREE, root);
    let yaw = .6, pitch = .38, d = dist, spin = true, alive = true;
    const size = () => { const w = box.clientWidth, h = box.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(size); ro.observe(box); size();
    const pts = new Map(); let pinch = 0;
    box.onpointerdown = e => { box.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); spin = false; };
    box.onpointermove = e => {
      if (!pts.has(e.pointerId)) return;
      const [x, y] = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 1) { yaw -= (e.clientX - x) * .008; pitch = Math.max(-.2, Math.min(1.3, pitch + (e.clientY - y) * .006)); }
      else { const [a, b] = [...pts.values()], dd = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) d = Math.max(dist * .4, Math.min(dist * 2.2, d * pinch / dd)); pinch = dd; }
    };
    box.onpointerup = box.onpointercancel = e => { pts.delete(e.pointerId); pinch = 0; };
    box.onwheel = e => { e.preventDefault(); d = Math.max(dist * .4, Math.min(dist * 2.2, d * (e.deltaY > 0 ? 1.1 : .9))); };
    $('#zi', el).onclick = () => d = Math.max(dist * .4, d * .85);
    $('#zo', el).onclick = () => d = Math.min(dist * 2.2, d * 1.15);
    $('#zr', el).onclick = () => spin = !spin;
    hintEl.textContent = hint;
    const loop = () => {
      if (!alive) return;
      if (spin) yaw += .004;
      built?.tick?.(performance.now() / 1000);
      cam.position.set(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d + 1, Math.cos(yaw) * Math.cos(pitch) * d);
      cam.lookAt(0, 1, 0); r.render(scene, cam); requestAnimationFrame(loop);
    };
    loop();
    S.cleanup = () => { alive = false; ro.disconnect(); r.dispose(); };
  }).catch(() => { hintEl.textContent = 'تعذّر تحميل المجسم. تأكد من الاتصال بالإنترنت.'; });
};

S.lessonTitle = lessonTitle; S.ui.esc = esc; S.ui.ar = ar; S.ui.sayBtn = sayBtn;
route();
}
