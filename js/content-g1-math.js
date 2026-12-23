/* الصف الأول — الرياضيات. المصدر: curriculum/grade1/math.pdf (المحتوى ص4–5). صفحات: assets/pages/g1-math/<page>.webp */
{
const S = window.SIRAJ, ui = () => S.ui, {R, ar} = S.math;
const mcqR = (el, c, mk, n = 5) => ui().mcq(el, Array.from({length: n}, mk), {done: c.done});
const plan = (el, c) => mcqR(el, c, () => {
  const a = R(2, 9), b = R(1, 9), kind = R(0, 2), it = ['تفاحات', 'كرات', 'أقلام'][kind];
  return R(0, 1) ? {q: `عند سارة ${ar(a)} ${it}، وأعطتها أمُّها ${ar(b)}. كم صار عندها؟`, o: [ar(a + b), ar(a + b + 1), ar(Math.abs(a - b))]}
    : {q: `عند علي ${ar(a + b)} ${it}، أعطى صديقه ${ar(b)}. كم بقي عنده؟`, o: [ar(a), ar(a + 1), ar(a + b + b)]};
}, 4);
const frac = (el, c, quarter) => mcqR(el, c, () => {
  const sh = q => `<svg viewBox="0 0 100 100" width="90"><rect x="5" y="5" width="90" height="90" fill="#fff" stroke="#0E4D4F" stroke-width="4"/>${q === 2 ? '<rect x="5" y="5" width="45" height="90" fill="#E3B451"/><path d="M50 5v90" stroke="#0E4D4F" stroke-width="4"/>' : q === 4 ? '<rect x="5" y="5" width="45" height="45" fill="#E3B451"/><path d="M50 5v90M5 50h90" stroke="#0E4D4F" stroke-width="4"/>' : '<rect x="5" y="5" width="60" height="90" fill="#E3B451"/><path d="M65 5v90" stroke="#0E4D4F" stroke-width="4"/>'}</svg>`;
  const right = quarter ? 4 : 2;
  return {q: `أيُّ شكلٍ مُلوَّنٌ ${quarter ? 'رُبعُه (١/٤)' : 'نصفُه (١/٢)'}؟`, o: [sh(right), sh(right === 2 ? 4 : 2), sh(3)]};
}, 3);
const len = (el, c) => mcqR(el, c, () => {
  const a = R(3, 9), b = a + R(1, 4), pen = (w, col) => `<svg viewBox="0 0 200 30" width="${w * 18}" height="30"><rect width="${200 - 20}" height="22" y="4" rx="4" fill="${col}"/><path d="M180 4 l20 11 -20 11Z" fill="#E9C9A0"/></svg>`;
  return R(0, 1) ? {q: 'أيُّ القلمين أطول؟', o: [pen(b, '#C4572E'), pen(a, '#2F6FB0')]} : {q: 'أيُّ القلمين أقصر؟', o: [pen(a, '#3E8A4F'), pen(b, '#B8862B')]};
}, 4);
const plane = (el, c) => { const sh = {'مربّع': '<rect x="15" y="15" width="70" height="70"/>', 'دائرة': '<circle cx="50" cy="50" r="38"/>', 'مثلّث': '<path d="M50 12 L90 88 H10Z"/>', 'مستطيل': '<rect x="5" y="28" width="90" height="44"/>'}, ks = Object.keys(sh);
  mcqR(el, c, () => { const k = ks[R(0, 3)], others = ks.filter(x => x !== k).sort(() => Math.random() - .5).slice(0, 2), svg = x => `<svg viewBox="0 0 100 100" width="90" fill="#2B9C9E" stroke="#0E4D4F" stroke-width="4">${sh[x]}</svg>`;
    return {q: `أين الـ${k}؟`, o: [svg(k), ...others.map(svg)]}; }, 5); };
const spatial = (el, c) => mcqR(el, c, () => {
  const p = [['فوق', 'تحت'], ['يمين', 'يسار'], ['داخل', 'خارج']][R(0, 2)], up = R(0, 1);
  const pic = w => w === 'فوق' ? '🐱<br>📦' : w === 'تحت' ? '📦<br>🐱' : w === 'يمين' ? '🐱 📦' : w === 'يسار' ? '📦 🐱' : w === 'داخل' ? '<span style="border:4px solid #8A5A2B;padding:4px 10px;border-radius:8px">🐱</span>' : '🐱 <span style="border:4px solid #8A5A2B;padding:4px 18px;border-radius:8px"> </span>';
  return {q: `<div style="font-size:60px;line-height:1.1;margin-bottom:10px;direction:ltr">${pic(p[up ? 0 : 1])}</div>أين القطّة بالنسبة للصندوق؟`, o: [p[up ? 0 : 1], p[up ? 1 : 0]]};
}, 5);
const ordinal = (el, c) => mcqR(el, c, () => { const ord = ['الأوّل', 'الثاني', 'الثالث', 'الرابع', 'الخامس'], k = R(0, 4);
  return {q: `<div style="font-size:56px;direction:rtl">${['🚗', '🚌', '🚲', '🚕', '🚚'].map((x, i) => i === k ? `<span style="outline:4px solid #E3B451;border-radius:10px">${x}</span>` : x).join(' ')}</div>ترتيبُ المركبة المحاطة (من اليمين) هو:`, o: [ord[k], ord[(k + 1) % 5], ord[(k + 3) % 5]]}; });
const days = (el, c) => ui().order(el, ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'], {title: 'رتّب أيّام الأسبوع', done: c.done});
const doubles = (el, c) => mcqR(el, c, () => { const a = R(1, 9), p1 = R(0, 1); return {q: `${ar(a)} + ${ar(a + p1)} = ؟ <small class="note">(${p1 ? 'العدد مع نفسه زائد ١' : 'العدد مع نفسه'})</small>`, o: [ar(2 * a + p1), ar(2 * a + p1 + 1), ar(2 * a + p1 - 1)]}; });
const make10 = (el, c) => mcqR(el, c, () => { const a = R(6, 9), b = R(2, 9); return {q: `${ar(a)} + ${ar(b)} = ؟<br><small class="note">كوِّن ١٠: ${ar(a)} + ${ar(10 - a)} = ١٠، ثم أضف ${ar(b - (10 - a))}</small>`, o: [ar(a + b), ar(a + b - 1), ar(a + b + 2)]}; });
const facts = (el, c) => mcqR(el, c, () => { const a = R(1, 9), b = R(1, 9); return {q: `إذا كان ${ar(a)} + ${ar(b)} = ${ar(a + b)}، فإنّ ${ar(a + b)} − ${ar(b)} = ؟`, o: [ar(a), ar(b + 1 === a ? b + 2 : b + 1), ar(a + b)]}; });
const skip = (el, c) => mcqR(el, c, () => { const st = [2, 5, 10][R(0, 2)], s0 = st * R(1, 4), seq = [s0, s0 + st, s0 + 2 * st]; return {q: `أكمل العدَّ بـ${ar(st)}: ${seq.map(ar).join('، ')}، ؟`, o: [ar(s0 + 3 * st), ar(s0 + 3 * st + 1), ar(s0 + 2 * st + 1)]}; });
const zeroAll = (el, c) => mcqR(el, c, () => { const a = R(1, 9), z = R(0, 1); return {q: z ? `${ar(a)} − ٠ = ؟` : `${ar(a)} − ${ar(a)} = ؟`, o: z ? [ar(a), '٠', ar(a - 1)] : ['٠', ar(a), '١']}; });

/* [title, tools...]; tool = [name, fn(el,c)] */
const T = {
  pat: ['نكمل النمط', (el, c) => ui().pattern(el, {done: c.done})],
  cnt: m => ['نعدّ', (el, c) => ui().count(el, {min: m[0], max: m[1], done: c.done})],
  frm: m => ['إطار العشرة', (el, c) => ui().frame(el, {max: m, done: c.done})],
  cmp: m => ['نقارن', (el, c) => ui().compare(el, {max: m, done: c.done})],
  nxt: m => ['العدد التالي', (el, c) => ui().line(el, {max: m, done: c.done})],
  prv: m => ['العدد السابق', (el, c) => ui().line(el, {max: m, mode: 'prev', done: c.done})],
  mid: m => ['بين العددين', (el, c) => ui().line(el, {max: m, mode: 'mid', done: c.done})],
  srt: m => ['نرتّب', (el, c) => ui().sortnum(el, {max: m, done: c.done})],
  add: m => ['نجمع', (el, c) => ui().addsub(el, {max: m, done: c.done})],
  sub: m => ['نطرح', (el, c) => ui().addsub(el, {op: '-', max: m, done: c.done})],
  plan: ['خطة حلّ المسألة', plan], cls: ['نصنّف', (el, c) => ui().classify(el, {done: c.done})], gr: ['مخطّط الصور', (el, c) => ui().graph(el, {done: c.done})],
  clk: ['الساعة', (el, c) => ui().clock(el, {done: c.done})], clk2: ['نصف الساعة', (el, c) => ui().clock(el, {half: true, done: c.done})],
  sol: ['المجسّمات 3D', el => ui().solids(el)], pv: m => ['العشرات والآحاد', (el, c) => ui().place(el, {max: m, done: c.done})]
};
const CH = [
  [7, 32, [['الأنماط', T.pat], ['العددان ١ ، ٢', T.cnt([1, 2])], ['العددان ٣ ، ٤', T.cnt([1, 4])], ['العددان ٥ ، ٦', T.cnt([3, 6])], ['الأعداد ٧ ، ٨ ، ٩', T.cnt([5, 9]), T.frm(9)],
    ['العدد صفر', T.cnt([0, 5])], ['العدد ١٠', T.frm(10), T.cnt([6, 10])], ['الأعداد من ١١ إلى ١٥', T.frm(15), T.cnt([11, 15])], ['الأعداد من ١٦ إلى ٢٠', T.frm(20), T.cnt([14, 20])], ['خطة حلّ المسألة', T.plan]]],
  [33, 54, [['مقارنة الأعداد حتى ٩', T.cmp(9)], ['السابق والتالي وبين العددين حتى ٩', T.nxt(9), T.prv(9), T.mid(9)], ['ترتيب الأعداد حتى ٩', T.srt(9)], ['العدد الترتيبي', ['الأوّل، الثاني...', ordinal]],
    ['خطة حلّ المسألة', T.plan], ['مقارنة الأعداد حتى ٢٠', T.cmp(20)], ['السابق والتالي وبين العددين حتى ٢٠', T.nxt(20), T.prv(20), T.mid(20)], ['ترتيب الأعداد حتى ٢٠', T.srt(20)]]],
  [55, 80, [['قصص الجمع', T.add(5)], ['جمع الصفر وجمع العدد مع نفسه', ['العدد مع نفسه', doubles], T.add(6)], ['تكوين الأعداد والجمع حتى ٦', T.add(6)], ['تكوين الأعداد والجمع حتى ١٠', T.add(10)],
    ['مفهوم الطرح', T.sub(5)], ['حقائق الطرح حتى ٦', T.sub(6)], ['حقائق الطرح حتى ١٠', T.sub(10)], ['الحقائق المترابطة', ['جمع وطرح', facts]], ['طرح الصفر وطرح الكل', ['صفر وكل', zeroAll]], ['خطة حلّ المسألة', T.plan]]],
  [81, 96, [['تصنيف الأشياء بحسب اللون أو الشكل', T.cls], ['تصنيف الأشياء بحسب النوع', T.cls], ['التمثيل بالصور', T.gr], ['قراءة مخطط الصور', T.gr], ['خطة حلّ المسألة', T.plan]]],
  [97, 112, [['الجمع بإضافة ١ ، ٢ ، ٣', T.add(20)], ['الجمع على خط الأعداد', T.nxt(20), T.add(20)], ['جمع العدد مع نفسه ومع نفسه +١', ['مع نفسه', doubles]], ['الجمع بتكوين العدد ١٠', ['نكوّن ١٠', make10]], ['خطة حلّ المسألة', T.plan]]],
  [113, 128, [['الطرح بالعدّ إلى الوراء ١ ، ٢ ، ٣', T.prv(20), T.sub(20)], ['الطرح باستعمال خط الأعداد', T.sub(20)], ['الطرح بالمقارنة', T.cmp(20), T.sub(20)], ['العلاقة بين الجمع والطرح', ['الحقائق المترابطة', facts]], ['خطة حلّ المسألة', T.plan]]],
  [129, 154, [['أيّام الأسبوع', ['نرتّب الأيّام', days]], ['الوقت بالساعات الكاملة', T.clk], ['الكسر ١/٢', ['النصف', (el, c) => frac(el, c)]], ['الكسر ١/٤', ['الربع', (el, c) => frac(el, c, true)]], ['الوقت بنصف الساعة', T.clk2],
    ['الأطوال', ['أطول وأقصر', len]], ['خطة حلّ المسألة', T.plan], ['المجسّمات', T.sol], ['الأشكال المستوية', ['الأشكال', plane]], ['البعد المكاني', ['فوق وتحت', spatial]]]],
  [155, 176, [['العشرات', T.pv(90)], ['الآحاد والعشرات حتى ٩٩', T.pv(99)], ['الأنماط ولوحة المئة', ['العدّ القفزي', skip]], ['مقارنة الأعداد حتى ٩٩', T.cmp(99)], ['السابق والتالي حتى ٩٩', T.nxt(99), T.prv(99)], ['ترتيب الأعداد حتى ٩٩', T.srt(99)], ['خطة حلّ المسألة', T.plan]]],
  [177, 188, [['جمع العشرات وطرحها', T.add(90), T.sub(90)], ['جمع عددين من مرتبتين', T.add(99)], ['طرح عدد من مرتبتين', T.sub(99)], ['خطة حلّ المسألة', T.plan]]]
];
const CHN = ['الأنماط والأعداد حتى ٢٠', 'مقارنة الأعداد وترتيبها', 'الجمع والطرح حتى ١٠', 'التصنيف والتمثيل بمخطّطات الصور', 'الجمع حتى ٢٠', 'الطرح حتى ٢٠', 'الهندسة والقياس', 'الأعداد حتى ٩٩ والقيمة المكانية', 'الجمع والطرح حتى ٩٩'];
const lessons = [], C = S.content['1-math'] = {};
CH.forEach(([a, b, ls], ci) => {
  const span = (b - a - 1) / ls.length;
  ls.forEach(([t, ...tools], j) => {
    const p0 = Math.round(a + 2 + j * span), p1 = Math.max(p0, Math.round(a + 1 + (j + 1) * span));
    lessons.push({t, k: 'الفصل ' + ar(ci + 1) + ': ' + CHN[ci], g: `أن يتقن التلميذ «${t}» بالأدوات التفاعلية ويحلّ تمارين متجدّدة.`});
    const pages = Array.from({length: p1 - p0 + 1}, (_, i) => p0 + i);
    C[lessons.length] = {steps: [
      {name: 'صفحات الكتاب', render: el => {
        el.innerHTML = `<div class="ptabs">${pages.map((n, i) => `<button class="${i ? '' : 'on'}" data-n="${n}">ص ${ar(n)}</button>`).join('')}</div><div id="pg"></div>`;
        const show = n => { ui().page(el.querySelector('#pg'), `assets/pages/g1-math/${n}.webp`); el.querySelectorAll('.ptabs button').forEach(x => x.classList.toggle('on', +x.dataset.n === n)); };
        el.querySelectorAll('.ptabs button').forEach(x => x.onclick = () => show(+x.dataset.n)); show(p0);
      }},
      ...tools.map(([name, fn]) => ({name, render: fn}))]};
  });
});
S.lessons['1-math'] = lessons;
}
