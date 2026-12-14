/* سِراج+: صفحة المطوّر، البحث الشامل، تحدّي اليوم، المراجعة الذكية، الشهادات. */
(() => {
const S = window.SIRAJ, $ = (s, r = document) => r.querySelector(s), ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const st = k => { try { return JSON.parse(localStorage.getItem('siraj:' + k)); } catch { return null; } };
const me = () => st('me'), esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const norm = s => String(s).replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase();
const all = () => Object.entries(S.lessons).flatMap(([k, L]) => { const [g, s] = k.split('-'); return L.map((l, i) => ({k, g: +g, s, i: i + 1, t: l.t, h: `g${g}-${s}-${i + 1}`, ok: !!S.content[k]?.[i + 1]})); }).filter(x => x.ok);
const gname = n => (S.grades.find(g => g.n === n) || {}).name;
const sub = s => S.subjects[s]?.short || s;
const prog = () => st('p:' + (me()?.id || 'guest')) || {}, times = () => st('t:' + (me()?.id || 'guest')) || {};
const PAGES = ['about', 'search', 'daily', 'review'];

const css = document.createElement('style');
css.textContent = `
.plusbar{display:flex;gap:8px;flex-wrap:wrap}.plusbar button{background:color-mix(in srgb,var(--gold2) 22%,transparent);color:inherit;border:1px solid color-mix(in srgb,var(--gold2) 50%,transparent);border-radius:999px;padding:6px 14px;font:inherit;font-size:15px;cursor:pointer}
.pg{max-width:1100px;margin:0 auto;display:block;width:100%}.pg h1{font-size:clamp(28px,4vw,42px);margin:6px 0 14px}
.dev{display:grid;grid-template-columns:minmax(220px,340px) 1fr;gap:clamp(20px,4vw,48px);align-items:center;background:var(--teal);color:#F7EFD8;border-radius:28px;padding:clamp(22px,4vw,48px);position:relative;overflow:hidden}
.dev .pat{position:absolute;inset:0;color:var(--gold);opacity:.12;pointer-events:none}
.dev figure{margin:0;position:relative}.dev img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:24px;border:4px solid var(--gold2);box-shadow:0 20px 50px #0007}
.dev figure:after{content:"";position:absolute;inset:-14px;border:2px dashed color-mix(in srgb,var(--gold2) 60%,transparent);border-radius:32px;pointer-events:none}
.dev .tag{color:var(--gold2);font-weight:700;letter-spacing:.5px}.dev h1{color:#fff;margin:8px 0}.dev p{font-size:19px;line-height:1.9;opacity:.95}
.dev blockquote{margin:18px 0 0;padding:14px 18px;border-inline-start:4px solid var(--gold2);background:#0003;border-radius:12px;font-size:18px}
.nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin:26px 0}
.nums div{background:var(--card);border-radius:20px;padding:20px;text-align:center;box-shadow:0 6px 18px #0001;border-top:4px solid var(--gold)}
.nums b{display:block;font-size:40px;color:var(--teal);line-height:1.1}.nums span{opacity:.8}
.feats{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}.feats div{background:var(--card);border-radius:18px;padding:18px 20px;box-shadow:0 4px 14px #0001}
.feats b{display:block;font-size:19px;color:var(--teal);margin-bottom:4px}
.srch{width:100%;font:inherit;font-size:22px;padding:14px 20px;border-radius:16px;border:2px solid var(--gold);background:var(--card);color:inherit}
.res{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin-top:16px}
.res button{text-align:start;background:var(--card);border:1px solid #0001;border-radius:16px;padding:14px 16px;font:inherit;color:inherit;cursor:pointer;box-shadow:0 3px 10px #0001}
.res button small{display:block;color:var(--gold);font-weight:700}.res mark{background:color-mix(in srgb,var(--gold2) 45%,transparent);color:inherit;border-radius:4px}
.chal{background:var(--card);border-radius:24px;padding:clamp(14px,3vw,30px);box-shadow:0 8px 24px #0001;margin-top:14px}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.chips button{border-radius:999px;border:1px solid var(--gold);background:none;padding:6px 14px;font:inherit;color:inherit;cursor:pointer}.chips button.on{background:var(--teal);color:#fff}
.cert{background:#FFFDF6;color:#16292A;border:10px double var(--gold);border-radius:20px;padding:40px;text-align:center;position:relative;overflow:hidden}
.cert h1{color:var(--teal);font-size:44px}.cert .nm{font-size:40px;color:var(--gold);font-weight:800;margin:10px 0}
@media print{header.top,.plusbar,.noprint,.mascot{display:none!important}.cert{border-width:8px}}
@media (max-width:700px){.dev{grid-template-columns:1fr}}`;
document.head.append(css);

/* أزرار في الشريط العلوي */
addEventListener('siraj:shell', () => {
  const tools = $('header.top .tools'); if (!tools || $('.plusbar')) return;
  const b = document.createElement('div'); b.className = 'plusbar';
  b.innerHTML = `<button data-h="search">بحث</button>${me()?.role === 'student' ? '<button data-h="daily">تحدّي اليوم</button><button data-h="review">مراجعتي</button>' : '<button data-h="daily">تحدّي الصف</button>'}<button data-h="about">عن المنصّة</button>`;
  b.querySelectorAll('button').forEach(x => x.onclick = () => location.hash = x.dataset.h);
  tools.before(b);
});
addEventListener('siraj:shell', () => setTimeout(go, 30));

const pat = '<svg class="pat" width="100%" height="100%"><rect width="100%" height="100%" fill="url(#girih)"/></svg>';
const crumbs = t => { const c = $('header.top .crumbs'); if (c) c.innerHTML = `<a href="#home">الرئيسية</a> ‹ ${t}`; };

function about(m) {
  crumbs('عن المنصّة');
  const L = all(), books = Object.keys(S.lessons).filter(k => S.content[k]).length;
  m.innerHTML = `<div class="pg">
  <section class="dev">${pat}
    <figure><img src="assets/developer.webp" alt="مؤمن العبيدي، مطوّر منصّة سِراج"></figure>
    <div style="position:relative"><span class="tag">مطوّر المنصّة ومؤسّسها</span><h1>مؤمن العبيدي</h1>
      <p>صمّم منصّة <b>سِراج</b> لتكون رفيق المعلّم على السبورة الذكية، ورفيق التلميذ في البيت: المنهج العراقي الابتدائي كاملاً، من الصفّ الأوّل إلى السادس، بصورة دروس تفاعلية تُرى وتُسمع وتُلمس.</p>
      <p>الفكرة بسيطة: الطفل يفهم حين يرى الفكرة تتحرّك أمامه، ويحفظ حين يشارك، ويثبت ما تعلّمه حين يختبر نفسه ويرى تقدّمه.</p>
      <blockquote>﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾</blockquote>${S.social?.() || ''}</div>
  </section>
  <div class="nums"><div><b>${ar(6)}</b><span>صفوف</span></div><div><b>${ar(books)}</b><span>كتاباً تفاعلياً</span></div><div><b>${ar(L.length)}</b><span>درساً جاهزاً</span></div><div><b>${ar(7)}</b><span>مواد دراسية</span></div></div>
  <h2 class="sec">ماذا تقدّم سِراج؟</h2>
  <div class="feats">
    <div><b>المنهج كاملاً</b>كلّ كتب الابتدائية: الإسلامية، القراءة، القواعد، الرياضيات، العلوم، الاجتماعيات، والإنكليزي، مع صفحات الكتاب الأصلية داخل كلّ درس.</div>
    <div><b>شرح متحرّك</b>أفلام سبّورة وموشن غرافيك ومجسّمات ثلاثية الأبعاد ترسم الفكرة خطوة بخطوة.</div>
    <div><b>القرآن بأصوات القرّاء</b>تلاوة الحصري والمنشاوي وعبد الباسط فقط، آيةً آية، مع معاني المفردات. لا صوت آليّ للقرآن أبداً.</div>
    <div><b>مختبر افتراضي</b>تجارب علوم تفاعلية: الدائرة الكهربائية، المغناطيس، الضوء، القلب والرئتين، الصفائح الأرضية…</div>
    <div><b>تمارين لا تنتهي</b>أسئلة رياضيات تتولّد من جديد في كلّ مرّة، وأنشطة صِل وصنّف ورتّب وصح أو خطأ.</div>
    <div><b>تحدّي اليوم والمراجعة الذكية</b>أسئلة يومية من دروسك، وقائمة مراجعة تذكّرك بما يحتاج تقوية.</div>
    <div><b>نجوم وأوسمة وشهادات</b>كلّ درس يعطي نجوماً، والكتاب المكتمل يعطي شهادة قابلة للطباعة.</div>
    <div><b>للمعلّم والتلميذ والوليّ</b>وضع السبورة للصفّ، ولوحة تقدّم للتلميذ، ومتابعة أسبوعية للوليّ.</div>
    <div><b>يعمل على كلّ جهاز</b>السبورة الذكية والحاسوب والهاتف، بالعربية ومن اليمين إلى اليسار.</div>
  </div>
  <p class="note center" style="margin:30px 0">منصّة سِراج — تطوير مؤمن العبيدي · ${ar(new Date().getFullYear())}</p></div>`;
  S.fxSocial?.(m);
}

function search(m) {
  crumbs('البحث');
  const L = all();
  m.innerHTML = `<div class="pg"><h1>ابحث في كلّ دروس المنصّة</h1>
    <input class="srch" id="q" placeholder="اكتب: الكسور، سورة الملك، الضوء، بغداد…" autofocus>
    <div class="chips" id="gf"><button class="on" data-g="0">كلّ الصفوف</button>${S.grades.map(g => `<button data-g="${g.n}">${g.name}</button>`).join('')}</div>
    <p class="note" id="cnt"></p><div class="res" id="res"></div></div>`;
  let G = 0;
  const run = () => {
    const q = norm($('#q').value.trim()), words = q.split(/\s+/).filter(Boolean);
    const r = L.filter(x => (!G || x.g === G) && words.every(w => norm(x.t + ' ' + sub(x.s)).includes(w))).slice(0, 120);
    $('#cnt').textContent = words.length ? `${ar(r.length)} نتيجة` : 'اكتب كلمة للبحث';
    $('#res').innerHTML = words.length ? r.map(x => `<button data-h="${x.h}"><small>الصف ${gname(x.g)} · ${sub(x.s)}</small>${esc(x.t)}</button>`).join('') : '';
    $('#res').querySelectorAll('button').forEach(b => b.onclick = () => location.hash = b.dataset.h);
  };
  $('#q').oninput = run;
  $('#gf').querySelectorAll('button').forEach(b => b.onclick = () => { G = +b.dataset.g; $('#gf').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); run(); });
  run();
}

/* تحدّي اليوم: ثلاثة أنشطة من دروس الصف، تتغيّر كلّ يوم */
const QUIZ = /اختبر|صنّف|صِل|صح أم خطأ|رتّب|الضرب|الجمع|القسمة|تمارين|المقارنة/;
function daily(m) {
  crumbs('تحدّي اليوم');
  const u = me(), n = u?.grade || 1, day = new Date().toISOString().slice(0, 10);
  let seed = [...day + n].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7);
  const rnd = k => (seed = (seed * 1103515245 + 12345) >>> 0) % k;
  const pool = all().filter(x => x.g === n).map(x => ({...x, step: S.content[x.k][x.i].steps.find(s => QUIZ.test(s.name))})).filter(x => x.step);
  const picks = []; while (picks.length < 3 && pool.length) picks.push(pool.splice(rnd(pool.length), 1)[0]);
  const doneK = 'daily:' + (u?.id || 'guest') + ':' + day; let got = st(doneK) || [];
  m.innerHTML = `<div class="pg"><h1>تحدّي اليوم — الصف ${gname(n)}</h1><p class="note">ثلاثة أنشطة من دروسك، تتجدّد كلّ يوم. أكملها لتربح نجوماً إضافية.</p>
    <div class="chips" id="tabs">${picks.map((p, j) => `<button data-j="${j}">${ar(j + 1)}. ${esc(p.t)} ${got.includes(j) ? '✓' : ''}</button>`).join('')}</div>
    <div class="chal" id="st"></div><p class="noprint"><button class="btn ghost" id="go">افتح الدرس كاملاً</button></p></div>`;
  let cur = 0;
  const show = j => { cur = j; $('#tabs').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.j === j));
    const el = $('#st'); el.innerHTML = '';
    picks[j].step.render(el, {done: () => { if (!got.includes(j)) { got.push(j); localStorage.setItem('siraj:' + doneK, JSON.stringify(got)); S.cheer?.(got.length === picks.length ? 'أكملتَ تحدّي اليوم! بطل 🏆' : 'أحسنت! انتقل للتحدّي التالي', 'badge'); show(j); } }, mark: () => {}, say: S.say});
  };
  $('#tabs').querySelectorAll('button').forEach(b => b.onclick = () => show(+b.dataset.j));
  $('#go').onclick = () => location.hash = picks[cur].h;
  picks.length ? show(0) : ($('#st').textContent = 'لا توجد أنشطة لهذا الصف بعد.');
}

/* المراجعة الذكية + الشهادات */
function review(m) {
  crumbs('مراجعتي');
  const p = prog(), t = times(), u = me(), L = all();
  const weak = L.filter(x => p[x.k + '-' + x.i] && p[x.k + '-' + x.i] < 3);
  const old = L.filter(x => p[x.k + '-' + x.i] === 3 && t[x.k + '-' + x.i] && Date.now() - t[x.k + '-' + x.i] > 5 * 864e5);
  const books = Object.keys(S.content).map(k => { const ls = L.filter(x => x.k === k), d = ls.filter(x => p[x.k + '-' + x.i]).length; return {k, n: ls.length, d}; }).filter(b => b.d);
  const card = x => `<button data-h="${x.h}"><small>الصف ${gname(x.g)} · ${sub(x.s)} ${'★'.repeat(p[x.k + '-' + x.i] || 0)}</small>${esc(x.t)}</button>`;
  m.innerHTML = `<div class="pg"><h1>مراجعتي الذكية</h1>
    <h2 class="sec">دروس تحتاج تقوية (أقلّ من ٣ نجوم)</h2><div class="res">${weak.map(card).join('') || '<p class="note">ممتاز! لا توجد دروس ضعيفة.</p>'}</div>
    <h2 class="sec">حان وقت مراجعتها (مضى عليها أكثر من ٥ أيام)</h2><div class="res">${old.slice(0, 30).map(card).join('') || '<p class="note">لا شيء الآن.</p>'}</div>
    <h2 class="sec">تقدّمي في الكتب والشهادات</h2><div class="res">${books.map(b => { const [g, s] = b.k.split('-'), pc = Math.round(b.d / b.n * 100);
      return `<div class="chal" style="margin:0"><small style="color:var(--gold);font-weight:700">الصف ${gname(+g)}</small><h3 style="margin:4px 0">${S.subjects[s].name}</h3>
      <div style="background:#0001;border-radius:99px;height:12px"><div style="width:${pc}%;background:var(--teal);height:100%;border-radius:99px"></div></div>
      <p class="note">${ar(b.d)} من ${ar(b.n)} درساً (${ar(pc)}٪)</p>${pc >= 80 ? `<button class="btn gold" data-c="${b.k}">شهادتي</button>` : '<small class="note">أكمل ٨٠٪ لتحصل على شهادة</small>'}</div>`; }).join('') || '<p class="note">ابدأ أوّل درس لترى تقدّمك هنا.</p>'}</div></div>`;
  m.querySelectorAll('[data-h]').forEach(b => b.onclick = () => location.hash = b.dataset.h);
  m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => cert(m, b.dataset.c, u));
}
function cert(m, k, u) {
  const [g, s] = k.split('-'), p = prog(), stars = Object.entries(p).filter(([x]) => x.startsWith(k + '-')).reduce((a, [, v]) => a + v, 0);
  m.innerHTML = `<div class="pg"><div class="cert">${pat.replace('class="pat"', 'class="pat" style="position:absolute;inset:0;color:var(--gold);opacity:.08"')}
    <svg viewBox="0 0 100 100" width="90"><use href="#logo"/></svg><h1>شهادة إتمام</h1><p style="font-size:20px">تشهد منصّة سِراج بأنّ التلميذ/ة</p>
    <div class="nm">${esc(u?.name || '')}</div><p style="font-size:22px">قد أتمّ كتاب <b>${S.subjects[s].name}</b> للصفّ <b>${gname(+g)}</b> الابتدائي<br>وجمع <b>${ar(stars)}</b> نجمة. بارك الله فيه وزاده علماً.</p>
    <p style="margin-top:30px;display:flex;justify-content:space-between"><span>التاريخ: ${new Date().toLocaleDateString('ar-IQ')}</span><span>مطوّر المنصّة: مؤمن العبيدي</span></p></div>
    <p class="center noprint"><button class="btn gold" onclick="print()">اطبع الشهادة</button> <button class="btn ghost" onclick="location.hash='review';dispatchEvent(new HashChangeEvent('hashchange'))">رجوع</button></p></div>`;
}

const R = {about, search, daily, review};
function go() { const h = location.hash.slice(1); if (!PAGES.includes(h) || !me()) return; const m = $('main'); if (m && !m.dataset.plus) { m.dataset.plus = h; m.style.display = 'block'; R[h](m); } }
})();
