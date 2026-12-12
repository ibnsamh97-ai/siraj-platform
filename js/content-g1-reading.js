/* الصف الأول — قراءتي. المصدر: curriculum/grade1/arabic-reading.pdf (فهرس ص111). صور الصفحات: assets/pages/g1-reading/<page>.webp */
{
const S = window.SIRAJ, ui = () => S.ui;
/* [title, first page, kind]  kind: w=word lesson, m=memorise/chant, c=conversation, p=preparation */
const L = [
  ['التهيئة والإعداد', 4, 'p'], ['دادا', 21], ['دار دادا', 22], ['دادا دور', 23], ['بابا بابا', 26], ['دادا بان', 27], ['ماما ماما', 28],
  ['دعاء', 30, 'm'], ['دار نوري', 31], ['دادا رباب', 33], ['الأسرة', 36, 'c'], ['بوق نديم', 37], ['وز وز', 38], ['مدرستي', 40, 'm'],
  ['مزمار مازن', 41], ['ميزان قدوري', 42], ['دب منير', 45], ['نبيل بقال', 46], ['ريف مناف', 48], ['أمين بناء', 49], ['أصحابي', 51, 'm'],
  ['أصحاب الأعمال', 52, 'c'], ['أم أيمن وأم إقبال', 53], ['بط وطيور', 55], ['أنشودة البط', 56, 'm'], ['ورد لطيف', 57], ['رأينا وردا', 59],
  ['المطر نازل', 61], ['نوال ونور وريم بنات', 63], ['النخلة', 64, 'c'], ['بلال وطلال ودلال أولاد', 65], ['فراس وأنيس وميسون', 67],
  ['سالم مزارع', 68], ['علم بلادي', 69], ['حروفنا الجميلة', 70, 'm'], ['الربيع', 71], ['سلوى وليلى', 72], ['نشيد النور', 73, 'm'],
  ['الجيران', 74, 'c'], ['الفراش بديع', 75], ['شامل شرطي المرور', 76], ['رائد يلعب', 79], ['أستاذ وتلاميذ', 80], ['المعلمون', 81, 'c'],
  ['مالك سماك', 82], ['كتاب مكتوب', 83], ['مياه المطر', 84], ['هلال العيد', 85], ['ناهدة تلميذة', 87], ['هذا ولد', 88], ['طيارة وقاص', 90],
  ['طيارتي', 91, 'm'], ['صلاح فلاح', 92], ['أصباغ هشام', 93], ['غزال وغراب', 94], ['آداب الطعام', 95, 'c'], ['حوض السباحة', 98],
  ['فرج نساج', 100], ['محراث حارث', 101], ['أفراخ الدجاج', 102], ['عندنا خيمة', 103], ['محفوظ وظافر', 105], ['أنا فتى', 106, 'm'],
  ['آمنة تقرأ القرآن', 107], ['هيا نتعلم', 108], ['هشام وفاطمة', 109], ['شكرا لله', 110, 'm']];
const last = 110;
const B = S.letters.base, seen = new Set();
const lessons = L.map(([t, p, k = 'w'], i) => {
  const to = (L[i + 1]?.[1] ?? last + 1) - 1;
  const pages = Array.from({length: Math.max(1, to - p + 1)}, (_, j) => p + j);
  const fresh = k === 'w' ? [...new Set([...B(t)].filter(c => /[ء-ي]/.test(c) && c !== 'ة' && c !== 'ء' && c !== 'ى'))].filter(c => !seen.has(c)) : [];
  if (k === 'w') [...B(t)].forEach(c => seen.add(c));
  return {t, p, k, pages, fresh, words: t.split(/\s+/).filter(w => w.length > 1 && w !== 'و')};
});
const KIND = {w: 'درس', m: 'محفوظة', c: 'محادثة وتعبير', p: 'تهيئة'};
S.lessons['1-reading'] = lessons.map(l => ({t: l.t, k: KIND[l.k] + (l.fresh.length ? ' · حرف ' + l.fresh.join(' ') : ''),
  g: l.k === 'w' ? `أن يقرأ التلميذ «${l.t}» قراءةً سليمة، ويحلّل الكلمات إلى حروفها ويركّبها${l.fresh.length ? '، ويتعرّف على حرف ' + l.fresh.map(c => S.letters.NAMES[c] || c).join(' و') + ' صوتاً وشكلاً ويكتبه' : ''}.`
    : l.k === 'c' ? `أن يتحدّث التلميذ عن الصورة (${l.t}) بجملٍ تامّة.` : l.k === 'm' ? `أن يحفظ التلميذ «${l.t}» ويردّدها جماعياً.` : 'أن يميّز التلميذ الأشكال والأحجام والاتجاهات ويمسك القلم ويخطّ الخطوط تمهيداً للكتابة.'}));

const img = n => `assets/pages/g1-reading/${n}.webp`;
const pageStep = l => ({name: l.pages.length > 1 ? 'صفحات الكتاب' : 'صفحة الكتاب', render: el => {
  if (l.pages.length === 1) return ui().page(el, img(l.p));
  el.innerHTML = `<div class="ptabs">${l.pages.map((n, j) => `<button class="${j ? '' : 'on'}" data-n="${n}">ص ${S.ui.ar(n)}</button>`).join('')}</div><div id="pg"></div>`;
  const show = n => { ui().page(el.querySelector('#pg'), img(n)); el.querySelectorAll('.ptabs button').forEach(b => b.classList.toggle('on', +b.dataset.n === n)); };
  el.querySelectorAll('.ptabs button').forEach(b => b.onclick = () => show(+b.dataset.n)); show(l.p);
}});
const CHAT = {c: ['ماذا ترى في الصورة؟', 'مَن الأشخاص في الصورة؟ وماذا يفعلون؟', 'تحدّث عن الصورة بجملةٍ تامّة.', 'ماذا تتعلّم من هذه الصورة؟']};

const C = S.content['1-reading'] = {};
lessons.forEach((l, i) => {
  const st = [pageStep(l)];
  if (l.k === 'w') {
    st.push({name: 'حلِّل وركِّب', render: el => ui().analyze(el, l.words, l.fresh[0])});
    l.fresh.forEach(c => {
      const ws = lessons.slice(0, i + 1).flatMap(x => x.words).filter(w => B(w).includes(c)).slice(-3);
      st.push({name: 'حرف ' + c, render: el => ui().letter(el, c, {words: ws})});
      st.push({name: 'اكتب ' + c, render: (el, k) => ui().trace(el, c, {done: k.done})});
    });
    if (l.fresh[0]) st.push({name: 'ابحث عن الحرف', render: (el, k) => ui().hunt(el, l.fresh[0], {done: k.done})});
    st.push({name: 'ركِّب الكلمة', render: (el, k) => ui().build(el, l.words[l.words.length - 1] || l.t, {done: k.done})});
    st.push({name: 'نقرأ معاً', render: el => ui().poem(el, [l.t, ...l.words], {title: 'نقرأ معاً', note: 'يقرأ المعلّم ويردّد التلاميذ، والسطرُ المضيء دورُنا.'})});
  } else if (l.k === 'p') {
    st.push({name: 'اكتب الخطوط', render: (el, k) => ui().trace(el, '( ) — | ○', {done: k.done})});
  } else if (l.k === 'c') {
    st.push({name: 'نتحدّث', render: el => ui().qa(el, CHAT.c.map(q => [q, 'إجابةٌ حرّةٌ من التلميذ بجملةٍ تامّة.']), 'المحادثة والتعبير')});
  } else {
    st.push({name: 'نردّد معاً', render: el => { el.innerHTML = `<p class="note center">يقرأ المعلّمُ ${l.t} من الصفحة ويردّد التلاميذ مقطعاً مقطعاً.</p><div id="pg"></div>`; ui().page(el.querySelector('#pg'), img(l.p)); }});
  }
  C[i + 1] = {steps: st};
});
}
