/* أدوات مشتركة لبناء دروس الصفوف ٤–٦ بسرعة: S.K */
{
const S = window.SIRAJ, ui = () => S.ui, ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]), SAW = '(صلّى اللهُ عليه وآله وصحبه وسلّم)';
const $ = (s, el) => el.querySelector(s);
const K = S.K = {ar};
K.X = (lines, name = 'شرح متحرك') => ({name, render: el => ui().explain(el, lines.map(t => ['', t]))});
K.MCQ = qs => ({name: 'اختبر نفسك', render: (el, c) => ui().mcq(el, qs.map(([q, ...o]) => ({q, o})), {done: c.done})});
K.J = items => ({name: 'صح أم خطأ', render: (el, c) => ui().judge(el, items, {title: 'ضع ✓ أمام الصحيح و ✗ أمام الخطأ', done: c.done})});
K.ORDER = (title, items) => ({name: 'رتّب', render: (el, c) => ui().order(el, items, {title, done: c.done})});
K.SORT = (title, bins, items) => ({name: 'صنّف', render: (el, c) => ui().sort(el, bins.map(b => [b, '']), items.map(([n, b]) => ['', b, n]), {title, done: c.done})});
K.MATCH = (title, pairs) => ({name: 'صِل', render: (el, c) => ui().match(el, pairs, {title, done: c.done})});
K.QA = items => ({name: 'المناقشة', render: el => ui().qa(el, items)});
K.SIM = (name, fn, o) => ({name, render: (el, c) => S.ui[fn](el, {...o, done: c.done})});
K.FILM = (shots, title) => S.filmStep(shots, title);
const hadith = (txt, who) => `<div class="hadith"><small>${who || 'قال رسولُ الله ' + SAW}:</small>«${txt}»<small style="margin:8px 0 0">صدق رسولُ الله</small></div>`;
K.H = (txt, points) => ({name: 'الحديث الشريف', render: el => { el.innerHTML = hadith(txt) + '<div id="pp"></div>'; ui().points($('#pp', el), points); }});
K.MEM = txt => ({name: 'أحفظ الحديث', render: el => {
  const w = txt.split(' '); let hid = 0;
  const draw = () => { el.innerHTML = `<h3 class="center" style="font-size:28px">أحفظ الحديث: كلّما ضغطتَ اختفت كلمة، ردّد من حفظك</h3>
    <div class="hadith" style="font-size:calc(34px*var(--fs))">${w.map((x, i) => i < hid ? `<span style="color:transparent;border-bottom:3px dotted #B8862B">${x}</span>` : x).join(' ')}</div>
    <div class="player"><button class="btn gold" id="h1">أخفِ كلمة</button><button class="btn ghost" id="h0">أظهر الكلّ</button></div>`;
    $('#h1', el).onclick = () => { hid = Math.min(w.length, hid + 1); draw(); }; $('#h0', el).onclick = () => { hid = 0; draw(); }; };
  draw();
}});
K.MEAN = m => ({name: 'معاني الكلمات', render: el => {
  el.innerHTML = `<h3 class="center" style="font-size:30px;margin:0 0 18px">معاني الكلمات <small class="note">(اضغط على الكلمة)</small></h3><div class="cards">${m.map(([w, d]) => `<button class="card"><div class="cap ayah" style="font-size:40px">${w}</div><div class="more" style="font-size:24px">${d}</div></button>`).join('')}</div>`;
  el.querySelectorAll('.card').forEach((c, i) => c.onclick = () => { c.classList.toggle('open'); if (c.classList.contains('open')) S.say?.(m[i][1]); });
}});
K.WORDS = (title, m) => ({...K.MEAN(m), name: title});
K.SURAH = (s, mean, rest = []) => [...S.surahSteps(s).slice(0, 1), K.MEAN(mean), ...S.surahSteps(s).slice(1), ...rest];
/* L: [title, unit, firstPage, steps]; folder: assets/pages/<folder>; last: آخر صفحة */
K.build = (key, folder, last, L, goal = t => `أن يفهم التلميذ «${t}» ويعبّر عنه بلغته.`, maxP = 8) => {
  const C = S.content[key] = {};
  S.lessons[key] = L.map(([t, k, p0, tools], i) => {
    const p1 = (L[i + 1]?.[2] ?? last + 1) - 1, pages = Array.from({length: Math.max(1, Math.min(p1 - p0 + 1, maxP))}, (_, j) => p0 + j);
    C[i + 1] = {steps: [{name: 'صفحات الكتاب', render: el => {
      el.innerHTML = `<div class="ptabs">${pages.map((n, j) => `<button class="${j ? '' : 'on'}" data-n="${n}">ص ${ar(n)}</button>`).join('')}</div><div id="pg"></div>`;
      const show = n => { ui().page(el.querySelector('#pg'), `assets/pages/${folder}/${n}.webp`); el.querySelectorAll('.ptabs button').forEach(x => x.classList.toggle('on', +x.dataset.n === n)); };
      el.querySelectorAll('.ptabs button').forEach(x => x.onclick = () => show(+x.dataset.n)); show(p0);
    }}, ...tools.map(x => Array.isArray(x) ? {name: x[0], render: x[1]} : x)]};
    return {t, k, g: goal(t)};
  });
};
}
