/* سِراج — طبقة الإرشاد: دخول بثلاث لمسات، وجولة تشير إلى الزرّ، وجملة «ماذا أفعل هنا؟» لكل خطوة، وصفحة مساعدة متحركة */
(() => {
const S = window.SIRAJ, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const st = {get: (k, d) => { try { const v = localStorage.getItem('siraj:' + k); return v ? JSON.parse(v) : d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem('siraj:' + k, JSON.stringify(v)); } catch {} }};
const me = () => st.get('me', null), rm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const HAND = `<svg class="sj-hand" viewBox="0 0 80 96" aria-hidden="true"><circle class="tap" cx="30" cy="16" r="13"/><path d="M30 52V17a7.500 7.500 0 0 1 15 0v25l19 5c6 1.600 9.500 7 8.500 13l-3.500 19c-1.200 7-6.500 11-13 11H39c-5 0-9-2-12-6L10 61c-3-4-2-8 1-10.500s8-2 11 1l8 8z" fill="#FFF6E0" stroke="#14302F" stroke-width="4" stroke-linejoin="round"/><path d="M45 42v12M57 46v10" stroke="#14302F" stroke-width="3.500" stroke-linecap="round" opacity=".5"/></svg>`;

/* صوت الإرشادات من الجهاز نفسه. لا يُستعمل للقرآن مطلقاً: يقرأ جمل المساعدة المكتوبة في هذا الملف فقط */
const arVoice = () => window.speechSynthesis?.getVoices().find(v => /^ar\b/i.test(v.lang));
const speak = t => { if (S.hasTts?.()) return S.say(t); const v = arVoice(); if (!v) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = .92; speechSynthesis.speak(u); };
const canSpeak = () => !!(S.hasTts?.() || arVoice());
const flagVoice = () => document.body.classList.toggle('can-say', canSpeak());
flagVoice(); window.speechSynthesis?.addEventListener?.('voiceschanged', flagVoice);
addEventListener('hashchange', () => window.speechSynthesis?.cancel());

const dialog = (cls, html) => {
  $('dialog.sj-dlg')?.remove();
  const d = document.createElement('dialog'); d.className = 'sj-dlg ' + cls; d.innerHTML = html; document.body.append(d);
  d.addEventListener('close', () => d.remove()); d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.showModal(); return d;
};
const X = '<button class="dx" aria-label="إغلاق"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg></button>';

/* ---------- الدخول: مَن أنت؟ أيّ صف؟ ما اسمك؟ ---------- */
const WHO = {student: ['طالب', 'أتعلّم وألعب وأجمع النجوم'], teacher: ['معلّم', 'أعرض الدرس على الصف'], parent: ['وليّ أمر', 'أتابع ما أنجزه ابني']};
S.wizard = role => {
  const d = dialog('wiz', ''); let grade = 1;
  const draw = (n, html, back) => {
    const total = role === 'parent' ? 2 : 3;
    d.innerHTML = `<div class="wz"><header>${back ? `<button class="wb">${S.ic.back} رجوع</button>` : '<span></span>'}<span class="wd" aria-label="الخطوة ${ar(n)} من ${ar(total)}">${Array.from({length: total}, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>${X}</header>${html}</div>`;
    $('.dx', d).onclick = () => d.close(); if (back) $('.wb', d).onclick = back;
  };
  const who = () => { draw(1, `<h2>مَن أنت؟</h2><div class="wr">${Object.entries(WHO).map(([k, [t, p]], i) => `<button data-r="${k}" style="--i:${i}">${S.roleIcon[k]}<b>${t}</b><span>${p}</span></button>`).join('')}</div>`);
    $$('[data-r]', d).forEach(b => b.onclick = () => { role = b.dataset.r; next(); }); };
  const next = () => role === 'parent' ? name() : cls();
  const cls = () => { draw(2, `<h2>${role === 'teacher' ? 'أيّ صفّ تدرّس؟' : 'في أيّ صفّ أنت؟'}</h2><div class="wg">${S.grades.map((g, i) => `<button data-g="${g.n}" style="--i:${i}"><i>${ar(g.n)}</i><b>${g.name}</b></button>`).join('')}</div>`, who);
    $$('[data-g]', d).forEach(b => b.onclick = () => { grade = +b.dataset.g; name(); }); };
  const name = () => {
    draw(role === 'parent' ? 2 : 3, `<h2>ما اسمك؟</h2><form class="wn"><input id="wnm" autocomplete="off" maxlength="24" aria-label="اسمك" placeholder="${role === 'teacher' ? 'أ. علي' : role === 'parent' ? 'أم زينب' : 'زينب'}"><button class="btn gold lg">${S.ic.play} ابدأ</button><button type="button" class="wskip">أكمل بلا اسم</button></form>`, role === 'parent' ? who : cls);
    const go = v => { d.close(); S.enter({id: Date.now().toString(36), name: v || {student: 'صديقي', teacher: 'معلّمنا', parent: 'وليّ الأمر'}[role], role, grade}); };
    $('form', d).onsubmit = e => { e.preventDefault(); go($('#wnm', d).value.trim()); }; $('.wskip', d).onclick = () => go('');
    $('#wnm', d).focus();
  };
  role ? next() : who();
};

/* ---------- ماذا أفعل في هذه الخطوة؟ ---------- */
const HOW = [
  ['.mushaf.hide', 'ear', 'استمع للآيات، ثم اقرأها من حفظك. المس الكلمة المخفيّة لتظهر.'],
  ['.mushaf', 'ear', 'اضغط زرّ التشغيل، ثم ردّد كل آية بعد القارئ.'],
  ['.film', 'eye', 'شاهِد الفيلم حتى نهايته، ثم اضغط «التالي».'],
  ['.bpage', 'book', 'هذه صفحات كتابك. المس الصورة لتكبر، واقرأها.'],
  ['.sort', 'hand', 'المس الشيء أوّلاً، ثم المس المكان الذي يناسبه.'],
  ['.judge', 'hand', 'اقرأ الجملة. اضغط ✓ إن كانت صحيحة، و✗ إن كانت خطأ.'],
  ['.match', 'hand', 'المس بطاقة، ثم المس البطاقة التي تناسبها.'],
  ['.order', 'hand', 'المس البطاقات بالترتيب: الأولى أوّلاً، ثم التي بعدها.'],
  ['.mcq, .mq', 'hand', 'اقرأ السؤال، ثم اضغط الجواب الصحيح.'],
  ['.xpl', 'eye', 'انظر إلى الصورة واقرأ الجملة، ثم اضغط «الصورة التالية».'],
  ['.story', 'eye', 'اضغط زرّ التشغيل، وشاهِد القصة حتى النهاية.'],
  ['.hunt', 'hand', 'ابحث عن الحرف، والمس كل فقاعة تجده فيها.'],
  ['.lchar', 'eye', 'انظر إلى الحرف واسمع اسمه، وتعرّف شكله.'],
  ['.slots, .anz', 'hand', 'المس الحروف بالترتيب لتركّب الكلمة.'],
  ['.trace', 'pen', 'اكتب بإصبعك فوق الخطّ.'],
  ['.wr', 'pen', 'اكتب جوابك هنا، ثم اقرأه بصوتك.'],
  ['.poem', 'ear', 'اضغط زرّ التشغيل، وردّد السطر المضيء.'],
  ['.hadith', 'ear', 'اقرأ الحديث الشريف بهدوء، ثم أعده من حفظك.'],
  ['.ssn', 'hand', 'المس اسم الفصل، وانظر كيف يتغيّر المشهد.'],
  ['.three', 'hand', 'اختر المجسّم من الأزرار، ثم حرّكه بإصبعك لتراه من كلّ جهة.'],
  ['.lab, .iso-plate, .sim, .zb', 'hand', 'جرّب بيدك: المس الأزرار وحرّك الأشياء، وراقب ما يحدث.'],
  ['.parts', 'hand', 'المس كل جزء من الصورة لتعرف اسمه وعمله.'],
  ['.cards', 'hand', 'المس كل بطاقة لتقلبها وتعرف معناها.'],
  ['.talk-card, .qa', 'say', 'اقرأ السؤال، وأجب عنه بصوتك مع معلّمك أو أهلك.'],
  ['.motion', 'eye', 'تابع الرسم واقرأ الجملة المضيئة.'],
  ['.points', 'eye', 'اقرأ النقاط واحدةً واحدة.'],
  ['.names', 'hand', 'المس كل اسم لتقرأ معناه.'],
  ['input[type=range]', 'hand', 'حرّك المؤشّر بإصبعك، وراقب ما يحدث.'],
  ['button', 'hand', 'اقرأ السؤال، وجرّب الأزرار بيدك.'],
  ['', 'eye', 'انظر واقرأ المكتوب بهدوء.']];
S.askFor = host => HOW.find(([q]) => !q || host.querySelector(q));
S.ask = (el, host, j, n) => {
  if (!el) return; const [, ic, t] = S.askFor(host);
  el.innerHTML = `<i>${S.ic[ic]}</i><p><small>الخطوة ${ar(j + 1)} من ${ar(n)}</small>${t}</p><button class="sv" aria-label="اسمع التعليمات">${S.ic.say}</button>`;
  /* زرّ التشغيل نفسه داخل الجملة، فلا يبحث عنه الطالب أسفل الصفحة */
  const main = host.querySelector('#pl, .story [data-a=play], #pp');
  if (main) {
    const b = document.createElement('button'); b.className = 'sgo'; const sync = () => { const on = /إيقاف/.test(main.textContent); b.innerHTML = on ? '<svg viewBox="0 0 24 24"><path d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z" fill="currentColor"/></svg>' : S.ic.play; b.setAttribute('aria-label', on ? 'إيقاف' : 'تشغيل'); };
    sync(); new MutationObserver(sync).observe(main, {childList: true, subtree: true, characterData: true}); b.onclick = () => main.click(); el.append(b);
  }
  el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); $('.sv', el).onclick = () => speak(t);
};

/* ---------- الجولة: إصبع يشير إلى الزرّ المطلوب ---------- */
const TOURS = {
  home: {
    student: [['.welcome .btn', 'ابدأ من هنا. اضغط هذا الزرّ وسيفتح درسك.'], ['.book', 'أو اختر كتاباً، وسترى كل دروسه.'], ['#hp', 'إذا احترت في أيّ وقت، فاضغط «مساعدة».']],
    teacher: [['.sj-tabs', 'اختر المادّة من هنا.'], ['#tq button', 'ثم المس الدرس ليُفتح ويُعرض على الصف.'], ['#hp', 'إذا احترت في أيّ وقت، فاضغط «مساعدة».']],
    parent: [['.kid, .empty', 'هنا ترى ما أنجزه ابنك وما يحتاج مراجعة.'], ['#hp', 'إذا احترت في أيّ وقت، فاضغط «مساعدة».']]},
  book: {any: [['.ls.now', 'هذا درسك. المسه ليُفتح.'], ['.sj-jump', 'ومن هنا تنتقل بين فصول الكتاب.']]},
  lesson: {any: [['#ask', 'هنا نقول لك ماذا تفعل في كل خطوة.'], ['#next', 'حين تنتهي من الخطوة، اضغط هذا الزرّ.'], ['#bk', 'ومن هنا تعود إلى دروس الكتاب.']]}
};
const pageOf = () => { const h = location.hash.slice(1); return !h || h === 'home' ? 'home' : /^g\d-[a-z]+-\d+$/.test(h) ? 'lesson' : /^g\d-[a-z]+$/.test(h) ? 'book' : null; };
let live = null;
S.tour = (force = false) => {
  live?.end(); const u = me(), pg = pageOf(); if (!u || !pg) return;
  const seen = st.get('tours:' + u.id, []); if (!force && (seen.includes(pg) || $('dialog[open]'))) return;
  const list = (TOURS[pg][u.role] || TOURS[pg].any || []).filter(([q]) => { const e = $(q); return e && e.offsetParent !== null || e && getComputedStyle(e).position === 'fixed'; });
  if (!list.length) return;
  const box = document.createElement('div'); box.className = 'sj-tour'; box.innerHTML = `<div class="hole"></div>${HAND}<div class="tb" role="dialog" aria-label="إرشاد"><p></p><div class="row"><button class="btn gold" data-n></button><button class="ts">تخطّي</button><span></span></div></div>`;
  document.body.append(box);
  let k = 0, raf = 0, t = null;
  const place = () => {
    if (!t?.isConnected) return end(); const r = t.getBoundingClientRect(), p = 8, H = $('.hole', box), hand = $('.sj-hand', box), B = $('.tb', box);
    const top = Math.max(4, r.top - p), bot = Math.min(innerHeight - 4, r.bottom + p);
    Object.assign(H.style, {left: r.left - p + 'px', top: top + 'px', width: r.width + 2 * p + 'px', height: Math.max(20, bot - top) + 'px'});
    const cx = r.left + r.width / 2, low = (top + bot) / 2 > innerHeight / 2; box.classList.toggle('up', low);
    hand.style.left = Math.max(6, Math.min(innerWidth - 60, cx - 20)) + 'px'; hand.style.top = (low ? top + (bot - top) / 2 - 66 : Math.min(bot, innerHeight - 60) - 26) + 'px';
    const bw = B.offsetWidth, bh = B.offsetHeight; B.style.left = Math.max(12, Math.min(innerWidth - bw - 12, cx - bw / 2)) + 'px';
    B.style.top = Math.max(8, Math.min(innerHeight - bh - 8, low ? top - bh - 66 : bot + 58)) + 'px';
    raf = requestAnimationFrame(place);
  };
  const show = () => { t = $(list[k][0]); if (!t) return end(); const r = t.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 90) t.scrollIntoView({block: 'center', behavior: 'instant'});
    $('p', box).textContent = list[k][1]; $('[data-n]', box).textContent = k < list.length - 1 ? 'التالي' : 'فهمت'; $('.row span', box).textContent = `${ar(k + 1)} من ${ar(list.length)}`; $('.ts', box).hidden = k === list.length - 1; box.classList.remove('in'); void box.offsetWidth; box.classList.add('in'); };
  const grab = e => { if (box.contains(e.target)) return; if (t?.contains(e.target)) return end(); e.preventDefault(); e.stopPropagation(); box.classList.remove('no'); void box.offsetWidth; box.classList.add('no'); };
  const key = e => { if (e.key === 'Escape') end(); };
  function end() { if (live !== api) return; live = null; cancelAnimationFrame(raf); removeEventListener('click', grab, true); removeEventListener('keydown', key); box.remove(); }
  const api = live = {end};
  st.set('tours:' + u.id, [...new Set([...seen, pg])]);
  addEventListener('click', grab, true); addEventListener('keydown', key);
  $('[data-n]', box).onclick = () => ++k < list.length ? show() : end(); $('.ts', box).onclick = end;
  show(); place(); $('[data-n]', box).focus({preventScroll: true});
};
addEventListener('hashchange', () => live?.end());
/* الدرس المفتوح مباشرةً يُرسم قبل تحميل هذا الملف */
if (S.asked?.[0]?.isConnected && !S.asked[0].firstChild) S.ask(...S.asked);
let tt; addEventListener('siraj:shell', () => { clearTimeout(tt); tt = setTimeout(() => { if (!$('.intro:not(.out)')) S.tour(); else setTimeout(S.tour, 3600); }, 900); });

/* ---------- زرّ «مساعدة» ---------- */
S.help = () => {
  live?.end(); const u = me() || {}, pg = pageOf(), ask = $('#ask p');
  const d = dialog('hlp', `<div class="hp"><header><h2>كيف أساعدك؟</h2>${X}</header>
    ${ask ? `<div class="hnow"><b>أنت الآن في الدرس</b><p>${ask.lastChild.textContent}</p></div>` : ''}
    <div class="hg">
      ${pg && TOURS[pg] ? `<button data-a="tour"><i>${S.ic.hand}</i><span><b>أرِني على الشاشة</b>نشير لك إلى الأزرار واحداً واحداً</span></button>` : ''}
      <button data-a="page"><i>${S.ic.play}</i><span><b>كيف أستعمل سِراج؟</b>شرح متحرّك قصير</span></button>
      ${u.role === 'parent' ? '' : `<button data-a="grade"><i>${S.ic.book}</i><span><b>غيّر الصف</b>صفّك الآن: ${S.grades.find(g => g.n === (u.grade || 1)).name}</span></button>`}
      <button data-a="out"><i>${S.ic.user}</i><span><b>ادخل باسم آخر</b>تقدّم ${esc(u.name)} يبقى محفوظاً</span></button>
      <button data-a="full"><i>${S.ic.full}</i><span><b>ملء الشاشة</b>أو العودة منه</span></button>
      <button data-a="about"><i>${S.ic.about}</i><span><b>عن المنصّة</b>والمطوّر ${S.dev.name}</span></button>
    </div>
    <div class="hgr" hidden><b>اختر صفّك:</b><div>${S.grades.map(g => `<button data-g="${g.n}" ${g.n === u.grade ? 'aria-current="true"' : ''}>${g.name}</button>`).join('')}</div></div>
    <p class="hc">واجهتك مشكلة؟ راسلنا ${S.social(true)}</p></div>`);
  $('.dx', d).onclick = () => d.close();
  const A = {tour: () => S.tour(true), page: () => location.hash = 'help', out: () => S.logout(), about: () => location.hash = 'about', full: () => $('#fs')?.click()};
  $$('[data-a]', d).forEach(b => b.onclick = () => { const a = b.dataset.a; if (a === 'grade') { $('.hgr', d).hidden = false; $('.hgr', d).scrollIntoView({block: 'nearest'}); return; } d.close(); A[a](); });
  $$('[data-g]', d).forEach(b => b.onclick = () => { d.close(); S.setGrade(+b.dataset.g); });
};
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

/* ---------- صفحة المساعدة: جهاز صغير يمثّل الاستعمال ---------- */
const cov = k => `<span class="mc" style="--c:${S.subjects[k].color}">${S.art?.('cov-' + k) || ''}<b>${S.subjects[k].short}</b></span>`;
const tap = (x, y) => `<span class="mt" style="left:${x}%;top:${y}%">${HAND}</span>`;
const SC = {
  books: () => `<div class="ms mbk"><h5>كتبي</h5><div>${['islamic', 'reading', 'math', 'science'].map(cov).join('')}</div>${tap(66, 34)}</div>`,
  path: () => `<div class="ms mpt"><h5>الرياضيات</h5>${['الدرس الأوّل', 'الدرس الثاني', 'الدرس الثالث'].map((t, i) => `<p class="${i ? '' : 'now'}"><i>${ar(i + 1)}</i>${t}</p>`).join('')}${tap(52, 25)}</div>`,
  film: () => `<div class="ms film2"><p class="do">${S.ic.eye}شاهِد الفيلم</p><div class="scr">${S.art?.('cov-science') || ''}<u></u></div><span class="nx">التالي ←</span>${tap(48, 82)}</div>`,
  quiz: () => `<div class="ms quiz2"><p class="do">${S.ic.hand}اضغط الجواب الصحيح</p><h5 dir="rtl">٣ + ٢ = ؟</h5><div><b>٤</b><b class="ok">٥</b><b>٦</b></div><span class="st">${S.ic.star.repeat(3)}</span>${tap(48, 40)}</div>`,
  board: () => `<div class="ms brd"><span class="tb2">${S.ic.board}السبورة</span><div class="scr">${S.art?.('cov-islamic') || ''}</div>${tap(28, 8)}</div>`,
  tools: () => `<div class="ms brd mtl"><div class="scr">${S.art?.('cov-math') || ''}<svg class="ink" viewBox="0 0 200 120"><path d="M30 80q40-60 70-10t70-30" pathLength="1"/></svg></div><span class="dk2">${S.ic.pen}${S.ic.eye}${S.ic.daily}</span>${tap(8, 34)}</div>`,
  login: () => `<div class="ms mpt"><h5>مَن أنت؟</h5>${['طالب', 'معلّم', 'وليّ أمر'].map((t, i) => `<p class="${i ? '' : 'now'}"><i>${S.ic.user}</i>${t}</p>`).join('')}${tap(52, 25)}</div>`,
  watch: () => `<div class="ms mwk"><h5>زينب</h5>${S.ring(.62, null, 'lg')}<div>${'سحنثرخج'.split('').map((x, i) => `<i class="${i < 5 ? 'on' : ''}">${i < 5 ? S.ic.check : ''}</i>`).join('')}</div></div>`
};
const GUIDE = {
  student: [['books', 'اختر كتاباً', 'المس غلاف الكتاب الذي تريده.'], ['path', 'افتح الدرس', 'الدرس المضاء بالذهبيّ هو درسك التالي.'], ['film', 'شاهِد ثم «التالي»', 'أكمل كل خطوة، ثم اضغط زرّ «التالي» في الأسفل.'], ['quiz', 'أجِب واجمع النجوم', 'الجواب الصحيح من أوّل مرّة يعطيك ثلاث نجوم.']],
  teacher: [['books', 'اختر المادّة', 'من لوحة المعلّم، أو من كتب الصف.'], ['path', 'افتح الدرس', 'المس الدرس ليظهر لتلاميذك.'], ['board', 'اضغط «السبورة»', 'تكبر الكتابة وتتّسع للشاشة الذكية. وزرّ «ملء الشاشة» بجانبه.'], ['tools', 'استعمل أدواتك', 'قلم، وبقعة ضوء، ومؤقّت، وعجلة أسماء، من الشريط الجانبيّ.']],
  parent: [['login', 'أدخل ابنك أوّلاً', 'اضغط «مساعدة» ثم «ادخل باسم آخر»، واختر «طالب» واكتب اسمه.'], ['film', 'دعه يدرس', 'يفتح الدرس ويمشي على خطواته.'], ['login', 'ارجع إلى حسابك', 'من شاشة البداية المس اسمك.'], ['watch', 'شاهِد ما أنجز', 'ترى دروسه وأيّام دراسته وما يحتاج مراجعة.']]
};
const FAQ = [['لا أسمع الصوت، ماذا أفعل؟', 'ارفع صوت الجهاز وتأكّد أنه ليس على الصامت، ثم اضغط زرّ «استمع» مرّة ثانية. التلاوة تحتاج إلى الإنترنت.'],
  ['كيف أغيّر صفّي؟', 'اضغط «مساعدة» في أعلى الشاشة، ثم «غيّر الصف».'],
  ['هل يضيع تقدّمي إن خرجت؟', 'لا. تقدّمك محفوظ على هذا الجهاز وهذا المتصفّح. وإن فتحت المنصّة من جهاز آخر فستبدأ من جديد هناك.'],
  ['كيف أحصل على ثلاث نجوم؟', 'أجب عن أسئلة الدرس من أوّل مرّة. ويمكنك إعادة الدرس متى شئت، وتُحفظ لك أفضل نتيجة.'],
  ['هل أحتاج إلى الكتاب الورقيّ؟', 'لا. صفحات الكتاب موجودة في أوّل خطوة من الدرس، والمس الصفحة لتكبر.'],
  ['كيف أبحث عن درس؟', 'اضغط «بحث» واكتب كلمة من اسم الدرس، مثل: الكسور.']];
let gt;
function page(m) {
  clearInterval(gt); const c = $('header.top .crumbs'); if (c) c.innerHTML = '<a href="#home">الرئيسية</a> ‹ المساعدة';
  let role = me()?.role || 'student', k = 0;
  m.innerHTML = `<div class="sjp hpg"><h1>كيف أستعمل سِراج؟</h1><div class="sj-tabs" role="tablist" aria-label="الصفة">${Object.keys(WHO).map(r => `<button role="tab" data-k="${r}" style="--c:var(--teal)"><span>${WHO[r][0]}</span></button>`).join('')}</div>
    <div class="hdemo"><div class="mph"><div class="msc"></div></div><ol></ol></div>
    <button class="btn gold lg" id="hgo">${S.ic.play} فهمت، لنبدأ</button>
    <h2 class="sec">أسئلة يسألها الناس</h2><div class="hfaq">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
    <p class="hc">لم تجد جوابك؟ راسلنا ${S.social(true)}</p></div>`;
  const scr = $('.msc', m), ol = $('ol', m);
  const show = j => { k = j; scr.innerHTML = SC[GUIDE[role][k][0]](); $$('li', ol).forEach((l, i) => { l.classList.toggle('on', i === k); i === k ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current'); }); };
  const run = () => { clearInterval(gt); if (!rm()) gt = setInterval(() => m.isConnected && location.hash === '#help' ? show((k + 1) % 4) : clearInterval(gt), 3600); };
  const set = r => { role = r; $$('[data-k]', m).forEach(b => b.setAttribute('aria-selected', b.dataset.k === r)); ol.innerHTML = GUIDE[r].map(([, t, p], i) => `<li><button data-j="${i}"><i>${ar(i + 1)}</i><span><b>${t}</b>${p}</span></button></li>`).join('');
    $$('[data-j]', ol).forEach(b => b.onclick = () => { show(+b.dataset.j); run(); }); show(0); run(); };
  $$('[data-k]', m).forEach(b => b.onclick = () => set(b.dataset.k)); $('#hgo', m).onclick = () => location.hash = 'home';
  set(role);
}
addEventListener('siraj:shell', () => { if (location.hash === '#help') page($('main')); });
})();
